import {
  Activity,
  ArrowUpRight,
  AtSign,
  BarChart3,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  Code2,
  Database,
  Download,
  Eye,
  ExternalLink,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { HashRouter, Link, NavLink, Route, Routes } from 'react-router-dom'
import * as THREE from 'three'

const profile = {
  name: 'Pronob Bhattacharjee',
  title: 'M.Tech AI student and software developer',
  location: 'IIT Roorkee, Uttarakhand, India',
  email: 'bhattacharjeep2103@gmail.com',
  phone: '+91 9084713020',
  image: '/profile.png',
  github: 'https://github.com/bhattacharjee2103',
  linkedin: 'https://www.linkedin.com/in/pranab-bhattacharjee-66b345278/',
  twitter: 'https://x.com/bhattacharjeep2',
  instagram: 'https://www.instagram.com/bhattacharjee_um/',
  resume: '/resume.pdf',
}

const socials = [
  { label: 'LinkedIn', handle: 'pranab-bhattacharjee', href: profile.linkedin, icon: BriefcaseBusiness },
  { label: 'GitHub', handle: 'bhattacharjee2103', href: profile.github, icon: Code2 },
  { label: 'X', handle: 'bhattacharjeep2', href: profile.twitter, icon: Globe },
  { label: 'Instagram', handle: 'bhattacharjee_um', href: profile.instagram, icon: AtSign },
]

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/education', label: 'Education' },
  { to: '/contact', label: 'Contact' },
]

const stats = [
  { value: '3+', label: 'Research and software projects' },
  { value: '2', label: 'National institutes' },
  { value: 'AI', label: 'Current M.Tech focus' },
]

const skills = [
  'C++',
  'Python',
  'JavaScript',
  'SQL',
  'ReactJS',
  'ExpressJS',
  'MySQL',
  'MongoDB',
  'DSA',
  'OOP',
  'DBMS',
  'Operating Systems',
  'Probability Theory',
  'Excel',
]

const projects = [
  {
    title: 'Secure Chatting System',
    meta: 'Final year project · May 2024',
    icon: ShieldCheck,
    color: 'from-emerald-500 to-cyan-500',
    summary:
      'Designed a web-based chat application using Elliptic Curve Diffie-Hellman to address end-to-end encryption gaps in common messaging systems.',
    points: [
      'Focused on robust key exchange and secure communication workflows.',
      'Built around practical web application constraints and privacy-first architecture.',
      'Explored security measures missing from many everyday chat platforms.',
    ],
  },
  {
    title: 'Fast Lossless Compression',
    meta: 'Internship project · June - July 2023',
    icon: Database,
    color: 'from-amber-500 to-rose-500',
    summary:
      'Researched fast lossless compression with cascading Bloom filters for large-scale data domains such as genomics.',
    points: [
      'Targeted rapid compression while preserving data fidelity.',
      'Studied false-positive and false-negative behavior in filter cascades.',
      'Positioned the method for scalable, reliable data management.',
    ],
  },
  {
    title: 'Diffusion Source Detection',
    meta: 'Research project · January - June 2023',
    icon: Brain,
    color: 'from-indigo-500 to-sky-500',
    summary:
      'Created an algorithm to locate multiple diffusion sources in infected graphs using overlapping community detection.',
    points: [
      'Estimated source count, partitioned graphs, and localized sources per partition.',
      'Optimized an impact factor to balance influence range and graph structure.',
      'Applied the approach to networks including Zachary’s Karate Club.',
    ],
  },
]

const experiences = [
  {
    role: 'Data Science Intern',
    org: 'Brainwave Matrix Solution',
    place: 'Remote',
    time: 'June 2024 - August 2024',
    points: [
      'Worked on real-world data science projects using Python and relevant frameworks.',
      'Collaborated with a team to analyze data and build machine learning models.',
      'Strengthened applied problem solving and data-driven decision making.',
    ],
  },
  {
    role: 'Java Training Participant',
    org: 'NIT Silchar and IIT Bombay Spoken Tutorial Project',
    place: 'NIT Silchar',
    time: 'April 2022',
    points: [
      'Completed Java programming fundamentals training and online assessment.',
      'Earned 4 credits with a score of 65.00%.',
      'Built a stronger foundation in core Java and structured programming.',
    ],
  },
]

const education = [
  {
    school: 'Indian Institute of Technology Roorkee',
    degree: 'M.Tech in Artificial Intelligence',
    place: 'Uttarakhand, India',
    time: 'July 2025 - Present',
  },
  {
    school: 'National Institute of Technology Silchar',
    degree: 'B.Tech in Computer Science and Engineering · CGPA 7.7/10',
    place: 'Assam, India',
    time: 'Nov 2020 - May 2024',
  },
  {
    school: 'Birshreshtha Noor Mohammad Public College',
    degree: 'Higher Secondary Certificate · 74.5%',
    place: 'Dhaka, Bangladesh',
    time: '2017 - 2019',
  },
  {
    school: 'Imam Bari High School',
    degree: 'Secondary School Certificate · 90%',
    place: 'Sherpur, Bangladesh',
    time: '2016',
  },
]

function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-[#f6f3ee] text-zinc-950">
        <div className="fixed inset-0 -z-10 bg-[linear-gradient(115deg,rgba(15,23,42,0.06),transparent_35%),radial-gradient(circle_at_18%_10%,rgba(20,184,166,0.22),transparent_25rem),radial-gradient(circle_at_85%_18%,rgba(244,63,94,0.16),transparent_24rem),radial-gradient(circle_at_58%_88%,rgba(245,158,11,0.13),transparent_28rem),linear-gradient(180deg,#fffaf2,#edf7f4)]" />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/education" element={<Education />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  )
}

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/75 shadow-sm shadow-slate-950/5 backdrop-blur-2xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid size-12 overflow-hidden rounded-xl bg-slate-950 ring-2 ring-white">
            <img src={profile.image} alt={profile.name} className="h-full w-full object-cover object-[50%_22%]" />
          </span>
          <span>
            <span className="block text-sm font-black leading-tight">{profile.name}</span>
            <span className="block text-xs font-semibold text-slate-500">AI · Data · Full stack</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 rounded-xl border border-slate-200/80 bg-white/70 p-1 shadow-sm md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-bold transition ${
                  isActive
                    ? 'bg-teal-100 text-slate-950 shadow-sm ring-1 ring-teal-200'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <a
          href={profile.resume}
          className="hidden items-center gap-2 rounded-xl bg-slate-950 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-slate-950/15 transition hover:-translate-y-0.5 hover:bg-teal-700 lg:flex"
        >
          <Download size={16} />
          Resume
        </a>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-xl border border-slate-200 bg-white md:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-white/95 px-5 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-3 text-sm font-bold ${
                    isActive ? 'bg-teal-100 text-slate-950 ring-1 ring-teal-200' : 'text-slate-700'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

function Home() {
  return (
    <>
      <section className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-10 overflow-hidden px-5 py-8 sm:py-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:px-8">
        <NeuralCanvas />
        <div className="relative z-10">
          <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-teal-200 bg-white/75 px-3 py-2 text-xs font-bold text-teal-800 shadow-sm backdrop-blur sm:mb-6 sm:px-4 sm:text-sm">
            <Sparkles size={16} />
            <span>Open to AI, data science, and software engineering roles</span>
          </div>
          <h1 className="max-w-4xl text-4xl font-black leading-[1.03] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            Building secure, intelligent systems from research to product.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
            I am {profile.name}, an M.Tech Artificial Intelligence student at IIT Roorkee with a Computer
            Science background from NIT Silchar. My work spans graph algorithms, secure web systems, data
            science, and full-stack development.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-black text-slate-950 shadow-xl shadow-teal-900/15 ring-1 ring-teal-400/70 transition hover:-translate-y-0.5 hover:bg-teal-200 active:bg-teal-400 active:text-slate-950"
            >
              View projects
              <ArrowUpRight size={17} />
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-bold text-slate-950 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-slate-950"
            >
              <Mail size={17} />
              Contact me
            </a>
          </div>
          <div className="mt-7 flex flex-wrap gap-2">
            {socials.map((social) => (
              <SocialPill key={social.label} social={social} compact />
            ))}
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/70 bg-white/75 p-4 shadow-lg shadow-slate-950/5 backdrop-blur">
                <strong className="block text-2xl font-black text-slate-950">{stat.value}</strong>
                <span className="mt-1 block text-xs leading-5 text-slate-500">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative z-10">
          <HeroVisual />
        </div>
      </section>
      <HorizontalShowcase />
      <VisitorAnalytics />
      <SkillsBand />
      <FeaturedProjects />
    </>
  )
}

function NeuralCanvas({ compact = false }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    if (!compact && window.matchMedia('(max-width: 1023px)').matches) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.set(0, 0, 11)

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      canvas,
      preserveDrawingBuffer: true,
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    const group = new THREE.Group()
    scene.add(group)

    const ambient = new THREE.AmbientLight(0xffffff, 1.8)
    const keyLight = new THREE.DirectionalLight(0x99f6e4, 3.4)
    keyLight.position.set(3, 4, 6)
    const pinkLight = new THREE.PointLight(0xfb7185, 24, 18)
    pinkLight.position.set(-3, -2, 4)
    scene.add(ambient, keyLight, pinkLight)

    const nodeGeometry = new THREE.SphereGeometry(0.12, 24, 24)
    const nodeMaterial = new THREE.MeshStandardMaterial({
      color: 0x14b8a6,
      emissive: 0x0f766e,
      emissiveIntensity: 0.35,
      roughness: 0.22,
      metalness: 0.55,
    })
    const accentMaterial = new THREE.MeshStandardMaterial({
      color: 0xfb7185,
      emissive: 0xbe123c,
      emissiveIntensity: 0.45,
      roughness: 0.18,
      metalness: 0.5,
    })
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x0f766e,
      transparent: true,
      opacity: 0.5,
    })
    const coreGeometry = new THREE.TorusKnotGeometry(1.05, 0.27, 140, 18)
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0x0f766e,
      emissiveIntensity: 0.22,
      roughness: 0.2,
      metalness: 0.72,
    })
    const core = new THREE.Mesh(coreGeometry, coreMaterial)
    group.add(core)

    const points = Array.from({ length: 28 }, (_, index) => {
      const angle = index * 1.73
      const radius = 1.5 + (index % 6) * 0.38
      return new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle * 0.86) * 1.8,
        Math.sin(angle) * radius * 0.52,
      )
    })

    points.forEach((point, index) => {
      const node = new THREE.Mesh(nodeGeometry, index % 7 === 0 ? accentMaterial : nodeMaterial)
      node.position.copy(point)
      group.add(node)
    })

    for (let index = 0; index < points.length; index += 1) {
      const next = (index + 5) % points.length
      const geometry = new THREE.BufferGeometry().setFromPoints([points[index], points[next]])
      group.add(new THREE.Line(geometry, lineMaterial))
    }

    const mouse = { x: 0, y: 0 }
    const handlePointerMove = (event) => {
      mouse.x = (event.clientX / window.innerWidth - 0.5) * 0.8
      mouse.y = (event.clientY / window.innerHeight - 0.5) * 0.8
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const width = Math.max(rect.width, 1)
      const height = Math.max(rect.height, 1)
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }

    let animationFrame = 0
    const clock = new THREE.Clock()
    const animate = () => {
      const elapsed = clock.getElapsedTime()
      group.rotation.x += (mouse.y * 0.28 - group.rotation.x) * 0.035
      group.rotation.y += (mouse.x * 0.42 + elapsed * 0.08 - group.rotation.y) * 0.035
      group.position.y = Math.sin(elapsed * 0.9) * 0.15
      core.rotation.x = elapsed * 0.42
      core.rotation.z = elapsed * 0.22
      renderer.render(scene, camera)
      animationFrame = window.requestAnimationFrame(animate)
    }

    resize()
    animate()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', handlePointerMove)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      nodeGeometry.dispose()
      coreGeometry.dispose()
      nodeMaterial.dispose()
      accentMaterial.dispose()
      coreMaterial.dispose()
      lineMaterial.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={
        compact
          ? 'pointer-events-none absolute inset-0 h-full w-full opacity-100'
          : 'pointer-events-none absolute bottom-0 right-[-8%] top-0 z-0 hidden h-full w-2/3 opacity-95 lg:block'
      }
      aria-hidden="true"
      data-testid={compact ? 'hero-3d-canvas' : 'neural-canvas'}
    />
  )
}

function GalaxyTitleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 100)
    camera.position.set(0, 0, 8)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, canvas })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    const starCount = 900
    const positions = new Float32Array(starCount * 3)
    const colors = new Float32Array(starCount * 3)
    const color = new THREE.Color()

    for (let index = 0; index < starCount; index += 1) {
      const i = index * 3
      const radius = Math.random() ** 0.62 * 4.8
      const branch = index % 5
      const spin = radius * 1.45
      const angle = branch * ((Math.PI * 2) / 5) + spin + (Math.random() - 0.5) * 0.34
      const scatter = (Math.random() - 0.5) * Math.max(0.2, radius * 0.18)

      positions[i] = Math.cos(angle) * radius + scatter
      positions[i + 1] = (Math.random() - 0.5) * 0.72
      positions[i + 2] = Math.sin(angle) * radius + scatter

      color.set(index % 7 === 0 ? '#fb7185' : index % 5 === 0 ? '#67e8f9' : '#ccfbf1')
      colors[i] = color.r
      colors[i + 1] = color.g
      colors[i + 2] = color.b
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const material = new THREE.PointsMaterial({
      size: 0.045,
      transparent: true,
      opacity: 0.9,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const galaxy = new THREE.Points(geometry, material)
    galaxy.rotation.x = 1.05
    galaxy.rotation.z = -0.22
    scene.add(galaxy)

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const width = Math.max(rect.width, 1)
      const height = Math.max(rect.height, 1)
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }

    let animationFrame = 0
    const animate = () => {
      galaxy.rotation.y += 0.0026
      galaxy.rotation.z += 0.0012
      renderer.render(scene, camera)
      animationFrame = window.requestAnimationFrame(animate)
    }

    resize()
    animate()
    window.addEventListener('resize', resize)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute -inset-x-8 -inset-y-10 -z-10 opacity-95"
      aria-hidden="true"
      data-testid="galaxy-title-canvas"
    />
  )
}

function HorizontalShowcase() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const progressRef = useRef(null)
  const percentRef = useRef(null)
  const metricsRef = useRef({ distance: 0, progress: 0 })
  const frameRef = useRef(0)
  const [sectionHeight, setSectionHeight] = useState('auto')
  const [isDesktop, setIsDesktop] = useState(false)

  const cards = [
    { title: 'Secure chat', detail: 'ECDH key exchange and privacy-first messaging', tone: 'bg-teal-300' },
    { title: 'Graph AI', detail: 'Diffusion source detection in infected networks', tone: 'bg-rose-300' },
    { title: 'Compression', detail: 'Cascading Bloom filters for large-scale data', tone: 'bg-amber-300' },
    { title: 'Data science', detail: 'Python analysis and machine learning workflows', tone: 'bg-cyan-300' },
    { title: 'Full stack', detail: 'React, Express, MySQL, and MongoDB systems', tone: 'bg-lime-300' },
  ]

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)')
    const updateMode = () => setIsDesktop(mediaQuery.matches)

    updateMode()
    mediaQuery.addEventListener('change', updateMode)

    return () => mediaQuery.removeEventListener('change', updateMode)
  }, [])

  useEffect(() => {
    if (!isDesktop) {
      setSectionHeight('auto')
      return undefined
    }

    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return undefined

    const update = () => {
      const rect = section.getBoundingClientRect()
      const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1)
      const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1)
      const viewportWidth = window.innerWidth
      const maxDistance = Math.max(track.scrollWidth - viewportWidth, 0)
      const distance = metricsRef.current.distance || maxDistance

      metricsRef.current.progress = progress
      track.style.transform = `translate3d(${-distance * progress}px, 0, 0)`
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`
      if (percentRef.current) percentRef.current.textContent = `${Math.round(progress * 100)}%`
      frameRef.current = 0
    }

    const requestUpdate = () => {
      if (frameRef.current) return
      frameRef.current = window.requestAnimationFrame(update)
    }

    const measure = () => {
      const viewportWidth = window.innerWidth
      const lastCard = track.lastElementChild
      const maxDistance = Math.max(track.scrollWidth - viewportWidth, 0)
      const centeredEndDistance = lastCard
        ? lastCard.offsetLeft - (viewportWidth - lastCard.clientWidth) / 2
        : maxDistance
      const distance = Math.min(Math.max(centeredEndDistance, 0), maxDistance)
      metricsRef.current.distance = distance
      setSectionHeight(`calc(100svh + ${Math.round(distance * 0.58)}px)`)
      requestUpdate()
    }

    measure()
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(track)
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', measure)

    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current)
      frameRef.current = 0
      resizeObserver.disconnect()
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', measure)
    }
  }, [isDesktop])

  if (!isDesktop) {
    return (
      <section className="relative border-y border-slate-900 bg-slate-950 px-5 py-10 text-white" data-testid="horizontal-showcase">
        <div className="relative z-10 [perspective:900px]">
          <GalaxyTitleCanvas />
          <p className="text-xs font-black uppercase text-teal-200">Vertical scroll, horizontal motion</p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-white [text-shadow:0_0_24px_rgba(94,234,212,0.42)]">
            Keep scrolling down. The work moves sideways.
          </h2>
        </div>

        <div className="mt-8 grid gap-4">
          {cards.map((card, index) => (
            <article
              key={card.title}
              className="min-h-56 rounded-2xl border border-white/10 bg-white/8 p-5 shadow-2xl shadow-black/20 backdrop-blur"
            >
              <span className={`grid size-11 place-items-center rounded-xl ${card.tone} text-base font-black text-slate-950`}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-7 text-2xl font-black">{card.title}</h3>
              <p className="mt-3 text-base leading-7 text-slate-300">{card.detail}</p>
            </article>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section
      ref={sectionRef}
      className="relative border-y border-slate-900 bg-slate-950 text-white"
      style={{ height: sectionHeight }}
      data-testid="horizontal-showcase"
    >
      <div className="sticky top-20 h-[calc(100svh-5rem)] overflow-hidden">
        <div className="absolute left-0 right-0 top-6 z-10 mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div className="relative z-10 max-w-3xl [perspective:900px]">
              <GalaxyTitleCanvas />
              <p className="text-sm font-black uppercase text-teal-200">Vertical scroll, horizontal motion</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight tracking-tight text-white [text-shadow:0_0_26px_rgba(94,234,212,0.42)] [transform:rotateX(7deg)_rotateY(-8deg)_translateZ(18px)] sm:text-5xl">
                Keep scrolling down. The work moves sideways.
              </h2>
            </div>
            <div className="hidden items-center gap-3 text-sm font-bold text-teal-100 sm:flex">
              <span ref={percentRef}>0%</span>
              <ArrowUpRight className="text-teal-200" size={28} />
            </div>
          </div>
          <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              ref={progressRef}
              className="h-full origin-left rounded-full bg-teal-300"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>

        <div
          ref={trackRef}
          className="absolute left-0 top-60 flex w-max gap-4 px-5 will-change-transform sm:top-64 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
          style={{ transform: 'translate3d(0, 0, 0)' }}
          data-testid="horizontal-track"
        >
          {cards.map((card, index) => (
            <article
              key={card.title}
              className="min-h-72 w-[78vw] max-w-[28rem] shrink-0 rounded-3xl border border-white/10 bg-white/8 p-6 shadow-2xl shadow-black/20 backdrop-blur transition hover:-translate-y-1 sm:w-[30rem]"
            >
              <span className={`grid size-12 place-items-center rounded-2xl ${card.tone} text-lg font-black text-slate-950`}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-8 text-3xl font-black">{card.title}</h3>
              <p className="mt-4 text-lg leading-8 text-slate-300">{card.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function createVisitorSnapshot() {
  if (typeof window === 'undefined') {
    return normalizeVisitorStats({ source: 'Loading' })
  }

  const storageKey = 'pronob-portfolio-visitor-stats'
  const visitorKey = 'pronob-portfolio-visitor-id'
  const sessionKey = 'pronob-portfolio-session-counted'
  const now = new Date()
  const isMobile = window.matchMedia('(max-width: 767px)').matches
  const existingVisitor = window.localStorage.getItem(visitorKey)
  const visitorId = existingVisitor || createVisitorId()
  const sessionCounted = window.sessionStorage.getItem(sessionKey) === 'true'

  if (!existingVisitor) window.localStorage.setItem(visitorKey, visitorId)

  const storedStats = JSON.parse(
    window.localStorage.getItem(storageKey) ||
      '{"totalVisits":0,"uniqueVisitors":0,"returningVisits":0,"mobileVisits":0,"desktopVisits":0,"locations":[],"firstVisit":"","lastVisit":""}',
  )

  const stats = {
    ...storedStats,
    totalVisits: Number(storedStats.totalVisits) || 0,
    uniqueVisitors: Number(storedStats.uniqueVisitors) || 0,
    returningVisits: Number(storedStats.returningVisits) || 0,
    mobileVisits: Number(storedStats.mobileVisits) || 0,
    desktopVisits: Number(storedStats.desktopVisits) || 0,
    locations: Array.isArray(storedStats.locations) ? storedStats.locations : [],
  }

  if (!sessionCounted) {
    stats.totalVisits += 1
    stats.uniqueVisitors += existingVisitor ? 0 : 1
    stats.returningVisits += existingVisitor ? 1 : 0
    stats.mobileVisits += isMobile ? 1 : 0
    stats.desktopVisits += isMobile ? 0 : 1
    stats.firstVisit = stats.firstVisit || now.toISOString()
    stats.lastVisit = now.toISOString()
    window.localStorage.setItem(storageKey, JSON.stringify(stats))
    window.sessionStorage.setItem(sessionKey, 'true')
  }

  return normalizeVisitorStats({
    ...stats,
    visitorId,
    isMobile,
    isReturning: Boolean(existingVisitor),
    source: 'Local fallback',
  })
}

function createVisitorId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `visitor-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function normalizeVisitorStats(stats = {}) {
  const totalVisits = Math.max(Number(stats.totalVisits) || 0, 1)
  const uniqueVisitors = Math.max(Number(stats.uniqueVisitors) || 0, stats.visitorId ? 1 : 0)
  const returningVisits = Number(stats.returningVisits) || 0
  const mobileVisits = Number(stats.mobileVisits) || 0
  const desktopVisits = Number(stats.desktopVisits) || 0
  const locations = Array.isArray(stats.locations) ? stats.locations : []
  const mobileRatio = Math.round((mobileVisits / totalVisits) * 100)

  return {
    totalVisits,
    uniqueVisitors,
    returningVisits,
    mobileVisits,
    desktopVisits,
    locations,
    visitorId: stats.visitorId || '',
    isMobile: Boolean(stats.isMobile),
    isReturning: Boolean(stats.isReturning),
    source: stats.source || 'Worldwide counter',
    visitRatio: Math.min(Math.round((uniqueVisitors / totalVisits) * 100), 100),
    returnRatio: Math.round((returningVisits / totalVisits) * 100),
    mobileRatio,
    desktopRatio: Math.max(0, 100 - mobileRatio),
    lastVisit: stats.lastVisit
      ? new Intl.DateTimeFormat(undefined, {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date(stats.lastVisit))
      : 'Just now',
  }
}

function VisitorAnalytics() {
  const [analytics, setAnalytics] = useState(() => createVisitorSnapshot())

  useEffect(() => {
    const localSnapshot = createVisitorSnapshot()
    setAnalytics(localSnapshot)

    const syncWorldwideStats = async () => {
      try {
        const remoteSessionKey = 'pronob-portfolio-remote-session-counted'
        const shouldCountVisit = window.sessionStorage.getItem(remoteSessionKey) !== 'true'
        const response = await fetch('/api/visits', {
          method: shouldCountVisit ? 'POST' : 'GET',
          headers: shouldCountVisit ? { 'Content-Type': 'application/json' } : undefined,
          body: shouldCountVisit
            ? JSON.stringify({
                visitorId: localSnapshot.visitorId,
                device: localSnapshot.isMobile ? 'mobile' : 'desktop',
                returning: localSnapshot.isReturning,
              })
            : undefined,
        })

        if (!response.ok) throw new Error('Visitor API unavailable')

        const remoteStats = await response.json()
        if (shouldCountVisit) window.sessionStorage.setItem(remoteSessionKey, 'true')
        setAnalytics(
          normalizeVisitorStats({
            ...remoteStats,
            visitorId: localSnapshot.visitorId,
            isMobile: localSnapshot.isMobile,
            isReturning: localSnapshot.isReturning,
            source: 'Worldwide counter',
          }),
        )
      } catch {
        setAnalytics(localSnapshot)
      }
    }

    syncWorldwideStats()
  }, [])

  const ratioCards = [
    {
      label: 'Unique ratio',
      value: `${analytics.visitRatio}%`,
      detail: `${analytics.uniqueVisitors} unique / ${analytics.totalVisits} visits`,
      color: 'bg-teal-300',
    },
    {
      label: 'Return ratio',
      value: `${analytics.returnRatio}%`,
      detail: `${analytics.returningVisits} returning sessions`,
      color: 'bg-rose-300',
    },
    {
      label: 'Mobile ratio',
      value: `${analytics.mobileRatio}%`,
      detail: `${analytics.mobileVisits} phone visits`,
      color: 'bg-cyan-300',
    },
    {
      label: 'Laptop ratio',
      value: `${analytics.desktopRatio}%`,
      detail: `${analytics.desktopVisits} desktop visits`,
      color: 'bg-amber-300',
    },
  ]

  return (
    <section className="bg-[#f6f3ee] px-5 py-14 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-6 text-white shadow-2xl shadow-slate-950/15 sm:p-8">
          <VisitorOrbit locations={analytics.locations} />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-black uppercase text-teal-100">
              <Eye size={17} />
              Portfolio visits
            </div>
            <p className="mt-8 text-sm font-bold text-slate-300">{analytics.source}</p>
            <div className="mt-2 flex items-end gap-3">
              <strong className="text-7xl font-black leading-none tracking-tight sm:text-8xl">
                {analytics.totalVisits}
              </strong>
              <span className="pb-2 text-lg font-bold text-teal-200">visits</span>
            </div>
            <p className="mt-5 max-w-md leading-7 text-slate-300">
              A polished visitor meter for this portfolio. When deployed with the visit API, it shows real worldwide totals across devices.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <MiniMetric icon={Users} label="Visitors" value={analytics.uniqueVisitors} />
              <MiniMetric icon={MapPin} label="Top place" value={analytics.locations[0]?.label || 'Detecting'} />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {(analytics.locations.length
                ? analytics.locations.slice(0, 3)
                : [{ label: 'IIT Roorkee', count: 1 }]
              ).map((location) => (
                <span
                  key={location.label}
                  className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-bold text-teal-100"
                >
                  {location.label} · {location.count}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/70 bg-white/80 p-5 shadow-xl shadow-slate-950/5 backdrop-blur sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-black uppercase text-teal-800">
                <BarChart3 size={17} />
                Visit ratio
              </div>
              <h2 className="mt-4 text-3xl font-black leading-tight text-slate-950 sm:text-4xl">
                Wonderful detailing for portfolio traffic.
              </h2>
            </div>
            <span className="w-fit rounded-2xl bg-slate-950 px-4 py-3 text-sm font-black text-white">
              {analytics.totalVisits} total
            </span>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {ratioCards.map((card) => (
              <article key={card.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-black uppercase text-slate-500">{card.label}</p>
                    <strong className="mt-2 block text-4xl font-black text-slate-950">{card.value}</strong>
                  </div>
                  <span className={`size-4 rounded-full ${card.color}`} />
                </div>
                <p className="mt-3 text-sm font-semibold leading-6 text-slate-500">{card.detail}</p>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full rounded-full ${card.color}`} style={{ width: card.value }} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function MiniMetric({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
      <Icon className="text-teal-200" size={20} />
      <p className="mt-3 text-xs font-black uppercase text-slate-400">{label}</p>
      <strong className="mt-1 block text-lg font-black text-white">{value}</strong>
    </div>
  )
}

function VisitorOrbit({ locations = [] }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100)
    camera.position.set(0, 0, 7)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, canvas })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    const group = new THREE.Group()
    scene.add(group)

    const globe = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.35, 2),
      new THREE.MeshStandardMaterial({
        color: 0x14b8a6,
        emissive: 0x0f766e,
        emissiveIntensity: 0.28,
        metalness: 0.55,
        roughness: 0.24,
        wireframe: true,
      }),
    )
    group.add(globe)

    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.35 })
    const rings = [0, 0.65, -0.65].map((rotation) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.012, 10, 96), ringMaterial)
      ring.rotation.x = Math.PI / 2
      ring.rotation.y = rotation
      group.add(ring)
      return ring
    })

    const dots = new THREE.Group()
    const dotGeometry = new THREE.SphereGeometry(0.045, 12, 12)
    const dotMaterial = new THREE.MeshBasicMaterial({ color: 0xfde68a })
    const markerLocations = locations.length
      ? locations
      : [{ label: 'IIT Roorkee', latitude: 29.8543, longitude: 77.888, count: 1 }]

    markerLocations.slice(0, 24).forEach((location) => {
      const dot = new THREE.Mesh(dotGeometry, dotMaterial)
      const latitude = Number(location.latitude) || 0
      const longitude = Number(location.longitude) || 0
      const phi = (90 - latitude) * (Math.PI / 180)
      const theta = (longitude + 180) * (Math.PI / 180)
      const radius = 1.78

      dot.position.set(
        -radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta),
      )
      dot.scale.setScalar(1 + Math.min(Number(location.count) || 1, 8) * 0.12)
      dots.add(dot)
      return dot
    })
    group.add(dots)

    scene.add(new THREE.AmbientLight(0xffffff, 1.7))
    const light = new THREE.PointLight(0x5eead4, 18, 12)
    light.position.set(2, 2, 4)
    scene.add(light)

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const width = Math.max(rect.width, 1)
      const height = Math.max(rect.height, 1)
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }

    let animationFrame = 0
    const animate = () => {
      group.rotation.y += 0.006
      globe.rotation.x += 0.003
      rings.forEach((ring, index) => {
        ring.rotation.z += 0.002 + index * 0.0008
      })
      renderer.render(scene, camera)
      animationFrame = window.requestAnimationFrame(animate)
    }

    resize()
    animate()
    window.addEventListener('resize', resize)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
      group.traverse((item) => {
        if (item.geometry) item.geometry.dispose()
      })
      globe.material.dispose()
      ringMaterial.dispose()
      dotMaterial.dispose()
      renderer.dispose()
    }
  }, [locations])

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-70" aria-hidden="true" />
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -left-6 top-12 hidden h-40 w-40 rounded-full bg-teal-300/30 blur-3xl sm:block" />
      <div className="absolute -right-6 bottom-20 hidden h-48 w-48 rounded-full bg-rose-300/25 blur-3xl sm:block" />
      <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-slate-950 shadow-2xl shadow-slate-950/25">
        <img
          src={profile.image}
          alt={profile.name}
          className="h-[30rem] w-full object-cover object-[50%_22%] sm:h-[40rem]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_42%,rgba(2,6,23,0.92))]" />
        <div className="absolute right-4 top-20 h-40 w-40 rounded-full border border-white/20 bg-slate-950/35 shadow-2xl shadow-teal-500/25 backdrop-blur-sm sm:h-52 sm:w-52">
          <NeuralCanvas compact />
        </div>
        <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
          <span className="rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-white backdrop-blur">
            Portfolio
          </span>
          <span className="rounded-full bg-emerald-300 px-3 py-2 text-xs font-black text-slate-950">
            Available
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
          <div className="rounded-2xl border border-white/15 bg-white/12 p-5 text-white shadow-2xl backdrop-blur-xl">
            <p className="text-sm font-semibold text-cyan-100">Current focus</p>
            <div className="mt-2 flex items-end justify-between gap-4">
              <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Artificial Intelligence</h2>
              <Brain className="shrink-0 text-cyan-200" size={46} />
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {['Secure systems', 'Graph AI', 'Data science'].map((item) => (
                <span key={item} className="rounded-xl bg-white/12 px-3 py-2 text-center text-xs font-bold text-slate-100">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SkillsBand() {
  return (
    <section className="border-y border-slate-800 bg-slate-950 py-10 text-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-cyan-200">
          <Code2 size={18} />
          Technical toolkit
        </div>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span key={skill} className="rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm font-semibold text-slate-100 shadow-sm">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeaturedProjects() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
      <SectionHeading
        eyebrow="Selected work"
        title="Projects shaped by security, algorithms, and data."
        text="A focused view of the strongest work from the resume."
      />
      <ProjectGrid limit={3} />
    </section>
  )
}

function Projects() {
  return (
    <PageShell
      icon={BriefcaseBusiness}
      eyebrow="Projects"
      title="Research-minded engineering work"
      text="Each project solves a different systems problem: secure communication, scalable compression, and diffusion source detection."
    >
      <ProjectGrid />
    </PageShell>
  )
}

function ProjectGrid({ limit }) {
  const visibleProjects = limit ? projects.slice(0, limit) : projects

  return (
    <div className="mt-10 grid gap-5 lg:grid-cols-3">
      {visibleProjects.map((project) => {
        const Icon = project.icon
        return (
          <article key={project.title} className="group rounded-3xl border border-white/70 bg-white/78 p-5 shadow-xl shadow-slate-950/5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-950/10">
            <div className={`mb-5 grid size-14 place-items-center rounded-2xl bg-gradient-to-br ${project.color} text-white shadow-lg shadow-slate-950/15`}>
              <Icon size={26} />
            </div>
            <p className="text-sm font-semibold text-slate-500">{project.meta}</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950">{project.title}</h2>
            <p className="mt-4 leading-7 text-slate-600">{project.summary}</p>
            <ul className="mt-5 space-y-3">
              {project.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-6 text-slate-600">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-teal-500" />
                  {point}
                </li>
              ))}
            </ul>
          </article>
        )
      })}
    </div>
  )
}

function Experience() {
  return (
    <PageShell
      icon={BriefcaseBusiness}
      eyebrow="Experience"
      title="Applied work in data science and programming"
      text="Hands-on experience that connects classroom foundations with practical data analysis, machine learning, and team workflows."
    >
      <Timeline items={experiences} />
    </PageShell>
  )
}

function Education() {
  return (
    <PageShell
      icon={GraduationCap}
      eyebrow="Education"
      title="A foundation across AI and computer science"
      text="From Bangladesh to NIT Silchar and IIT Roorkee, the path is grounded in rigorous technical study."
    >
      <Timeline items={education} />
    </PageShell>
  )
}

function Contact() {
  return (
    <PageShell
      icon={Mail}
      eyebrow="Contact"
      title="Let’s build something thoughtful"
      text="Reach out for AI, data science, software engineering, internship, research, or collaboration opportunities."
    >
      <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-3xl border border-white/70 bg-white/78 p-6 shadow-xl shadow-slate-950/5 backdrop-blur">
          <h2 className="text-2xl font-black text-slate-950">Contact details</h2>
          <div className="mt-6 grid gap-4">
            <ContactRow icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
            <ContactRow icon={Phone} label="Phone" value={profile.phone} href={`tel:${profile.phone.replaceAll(' ', '')}`} />
            <ContactRow icon={MapPin} label="Location" value={profile.location} />
          </div>
          <div className="mt-8 grid gap-3">
            {socials.map((social) => (
              <SocialPill key={social.label} social={social} />
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl border border-white/70 bg-white/78 shadow-xl shadow-slate-950/5 backdrop-blur">
          <div className="flex items-center justify-between border-b border-slate-200 p-5">
            <div>
              <h2 className="text-xl font-black text-slate-950">Resume preview</h2>
              <p className="mt-1 text-sm text-slate-500">The original PDF is included with this portfolio.</p>
            </div>
            <a
              href={profile.resume}
              className="grid size-10 place-items-center rounded-md bg-slate-950 text-white"
              aria-label="Download resume"
            >
              <Download size={18} />
            </a>
          </div>
          <object data={profile.resume} type="application/pdf" className="h-[34rem] w-full">
            <a className="m-5 inline-flex text-teal-700" href={profile.resume}>
              Open resume PDF
            </a>
          </object>
        </div>
      </div>
    </PageShell>
  )
}

function Timeline({ items }) {
  return (
    <div className="mt-10 grid gap-5">
      {items.map((item) => (
        <article key={`${item.role || item.school}-${item.time}`} className="rounded-3xl border border-white/70 bg-white/78 p-6 shadow-xl shadow-slate-950/5 backdrop-blur">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase text-teal-700">{item.time}</p>
              <h2 className="mt-2 text-2xl font-black text-slate-950">{item.role || item.school}</h2>
              <p className="mt-1 font-semibold text-slate-700">{item.org || item.degree}</p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-600">
              <MapPin size={15} />
              {item.place}
            </span>
          </div>
          {item.points && (
            <ul className="mt-6 grid gap-3">
              {item.points.map((point) => (
                <li key={point} className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-3 size-2 shrink-0 rounded-full bg-rose-500" />
                  {point}
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  )
}

function PageShell({ icon: Icon, eyebrow, title, text, children }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/75 px-4 py-2 text-sm font-bold text-teal-700 shadow-sm backdrop-blur">
          <Icon size={17} />
          {eyebrow}
        </div>
        <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl">{title}</h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">{text}</p>
      </div>
      {children}
    </section>
  )
}

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-black uppercase text-teal-700">{eyebrow}</p>
      <h2 className="mt-3 text-4xl font-black leading-tight tracking-tight text-slate-950">{title}</h2>
      <p className="mt-4 text-lg leading-8 text-slate-600">{text}</p>
    </div>
  )
}

function ContactRow({ icon: Icon, label, value, href }) {
  const content = (
    <>
      <span className="grid size-10 place-items-center rounded-xl bg-slate-100 text-slate-700">
        <Icon size={18} />
      </span>
      <span>
        <span className="block text-sm font-semibold text-slate-500">{label}</span>
        <span className="block font-bold text-slate-950">{value}</span>
      </span>
    </>
  )

  return href ? (
    <a className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white/60 p-4 transition hover:border-teal-400" href={href}>
      {content}
    </a>
  ) : (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white/60 p-4">{content}</div>
  )
}

function SocialPill({ social, compact = false }) {
  const Icon = social.icon

  return (
    <a
      href={social.href}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/75 font-bold text-slate-950 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-teal-400 hover:bg-white ${
        compact ? 'px-3 py-2 text-sm' : 'px-4 py-3'
      }`}
    >
      <span className="inline-flex min-w-0 items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-slate-950 text-white">
          <Icon size={17} />
        </span>
        <span className="min-w-0">
          <span className="block leading-tight">{social.label}</span>
          {!compact && <span className="block truncate text-sm font-semibold text-slate-500">@{social.handle}</span>}
        </span>
      </span>
      {!compact && <ExternalLink className="shrink-0 text-slate-400 transition group-hover:text-teal-600" size={17} />}
    </a>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/70 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <span>Designed and built for {profile.name}.</span>
        <div className="flex flex-wrap gap-4">
          <span className="inline-flex items-center gap-2">
            <BookOpen size={16} />
            AI portfolio
          </span>
          <a className="font-semibold text-slate-700 hover:text-teal-700" href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="font-semibold text-slate-700 hover:text-teal-700" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="font-semibold text-slate-700 hover:text-teal-700" href={profile.resume}>
            Resume PDF
          </a>
        </div>
      </div>
    </footer>
  )
}

export default App
