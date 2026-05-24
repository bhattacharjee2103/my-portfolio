const sendJson = (response, status, body) => {
  response.statusCode = status
  response.setHeader('Content-Type', 'application/json')
  response.setHeader('Cache-Control', 'no-store')
  response.end(JSON.stringify(body))
}

const redisRequest = async (command) => {
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN

  if (!url || !token) {
    throw new Error('Missing Upstash Redis REST environment variables')
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
  })

  if (!response.ok) {
    throw new Error(`Redis request failed: ${response.status}`)
  }

  const data = await response.json()
  return data.result
}

const getNumber = async (key) => Number((await redisRequest(['GET', key])) || 0)

const decodeHeader = (value) => {
  if (!value) return ''
  try {
    return decodeURIComponent(String(value))
  } catch {
    return String(value)
  }
}

const parseLocationRows = (rows) => {
  if (!Array.isArray(rows)) return []

  const locations = []
  for (let index = 0; index < rows.length; index += 2) {
    const rawLocation = rows[index]
    const count = Number(rows[index + 1]) || 0

    try {
      locations.push({ ...JSON.parse(rawLocation), count })
    } catch {
      // Ignore old or malformed location rows.
    }
  }

  return locations.sort((a, b) => b.count - a.count).slice(0, 12)
}

const getVisitorLocation = (headers) => {
  const latitude = Number(headers['x-vercel-ip-latitude'])
  const longitude = Number(headers['x-vercel-ip-longitude'])
  const city = decodeHeader(headers['x-vercel-ip-city'])
  const country = decodeHeader(headers['x-vercel-ip-country'])
  const region = decodeHeader(headers['x-vercel-ip-country-region'])

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return null
  }

  return {
    label: [city, region || country].filter(Boolean).join(', ') || country || 'Unknown place',
    city,
    region,
    country,
    latitude: Number(latitude.toFixed(4)),
    longitude: Number(longitude.toFixed(4)),
  }
}

const getStats = async () => {
  const [totalVisits, uniqueVisitors, returningVisits, mobileVisits, desktopVisits, lastVisit, locationRows] =
    await Promise.all([
      getNumber('portfolio:visits:total'),
      getNumber('portfolio:visits:unique'),
      getNumber('portfolio:visits:returning'),
      getNumber('portfolio:visits:mobile'),
      getNumber('portfolio:visits:desktop'),
      redisRequest(['GET', 'portfolio:visits:last']),
      redisRequest(['HGETALL', 'portfolio:visits:locations']),
    ])

  return {
    totalVisits,
    uniqueVisitors,
    returningVisits,
    mobileVisits,
    desktopVisits,
    lastVisit,
    locations: parseLocationRows(locationRows),
  }
}

export default async function handler(request, response) {
  try {
    if (request.method === 'POST') {
      const body = request.body || {}
      const visitorId = String(body.visitorId || '').slice(0, 120)
      const device = body.device === 'mobile' ? 'mobile' : 'desktop'
      const now = new Date().toISOString()
      const location = getVisitorLocation(request.headers)

      if (!visitorId) {
        return sendJson(response, 400, { error: 'visitorId is required' })
      }

      const visitorWasAdded = await redisRequest(['SADD', 'portfolio:visitors', visitorId])

      await Promise.all([
        redisRequest(['INCR', 'portfolio:visits:total']),
        redisRequest(['INCR', device === 'mobile' ? 'portfolio:visits:mobile' : 'portfolio:visits:desktop']),
        visitorWasAdded
          ? redisRequest(['INCR', 'portfolio:visits:unique'])
          : redisRequest(['INCR', 'portfolio:visits:returning']),
        redisRequest(['SET', 'portfolio:visits:last', now]),
        location
          ? redisRequest(['HINCRBY', 'portfolio:visits:locations', JSON.stringify(location), 1])
          : Promise.resolve(),
      ])
    } else if (request.method !== 'GET') {
      return sendJson(response, 405, { error: 'Method not allowed' })
    }

    return sendJson(response, 200, await getStats())
  } catch (error) {
    return sendJson(response, 500, { error: error.message || 'Visitor counter failed' })
  }
}
