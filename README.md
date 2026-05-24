<div align="center">

```
██████╗ ██████╗  ██████╗ ███╗   ██╗ ██████╗ ██████╗ 
██╔══██╗██╔══██╗██╔═══██╗████╗  ██║██╔═══██╗██╔══██╗
██████╔╝██████╔╝██║   ██║██╔██╗ ██║██║   ██║██████╔╝
██╔═══╝ ██╔══██╗██║   ██║██║╚██╗██║██║   ██║██╔══██╗
██║     ██║  ██║╚██████╔╝██║ ╚████║╚██████╔╝██████╔╝
╚═╝     ╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═══╝ ╚═════╝ ╚═════╝ 
```

# ✦ Pronob Bhattacharjee ✦
### Full-Stack Developer · 3D Enthusiast · Creative Technologist

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=22&pause=1000&color=00D9FF&center=true&vCenter=true&width=600&lines=React+%2B+Vite+Portfolio;3D+Visuals+%26+Globe+Analytics;Worldwide+Visitor+Tracking;Built+with+%E2%9D%A4%EF%B8%8F+and+JavaScript" alt="Typing SVG" />

---

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Redis](https://img.shields.io/badge/Upstash_Redis-00C38A?style=for-the-badge&logo=redis&logoColor=white)

[![Live Demo](https://img.shields.io/badge/🌍_Live_Demo-Visit_Portfolio-00D9FF?style=for-the-badge)](https://bhattacharjee2103.github.io)
[![GitHub](https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github)](https://github.com/bhattacharjee2103)

</div>

---

<div align="center">

## ✨ What Makes This Portfolio Special

</div>

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                   │
│   🌐  3D Interactive Globe  →  Real-time visitor city markers    │
│   📊  Live Analytics        →  Worldwide visitor counter         │
│   ⚡  Blazing Fast          →  Vite-powered React app            │
│   📱  Fully Responsive      →  Looks great on every device       │
│   🎨  3D Visuals            →  Immersive visual experience       │
│   🔒  Serverless API        →  Vercel + Upstash Redis            │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

```bash
# 📦 Clone the repository
git clone https://github.com/bhattacharjee2103/my-portfolio.git

# 📂 Navigate into the project
cd my-portfolio

# ⬇️  Install dependencies
npm install

# 🔥 Start local dev server
npm run dev

# 🌐 Start with network access (share on local WiFi)
npm run dev -- --host
```

> Open **http://localhost:5173** in your browser and explore! 🎉

---

## 🏗️ Build for Production

```bash
# 🔨 Create optimized production build
npm run build

# 👀 Preview the production build locally
npm run preview
```

The `dist/` folder is ready to deploy anywhere.

---

## 🌍 Worldwide Visitor Counter

This portfolio features a **live global visitor tracker** powered by:

```
┌──────────────┐     REST API      ┌─────────────────┐
│   React App  │ ──────────────▶   │  Vercel Function │
│  (Frontend)  │ ◀──────────────   │   /api/visits    │
└──────────────┘   visit counts    └────────┬────────┘
                                            │
                                     Redis  │  Store
                                            ▼
                                  ┌─────────────────┐
                                  │  Upstash Redis  │
                                  │  (Persistent DB) │
                                  └─────────────────┘
```

### Setup in 3 Steps

**1️⃣ Create a free database** at [upstash.com](https://upstash.com)

**2️⃣ Add environment variables** to your Vercel project:

```env
UPSTASH_REDIS_REST_URL=your_upstash_rest_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_rest_token
```

**3️⃣ Deploy — it works automatically ✅**

| Environment | Behavior |
|---|---|
| 🌐 **Production (Vercel)** | Real worldwide visit counts + city markers on globe |
| 💻 **Local Development** | Falls back to browser-local stats + demo globe marker |

---

## 🗂️ Project Structure

```
my-portfolio/
│
├── 📁 public/               # Static assets
├── 📁 src/
│   ├── 📁 components/       # Reusable React components
│   ├── 📁 pages/            # Portfolio pages
│   ├── 📁 assets/           # Images, icons, 3D models
│   └── 📄 main.jsx          # App entry point
│
├── 📁 api/
│   └── 📄 visits.js         # Vercel serverless function
│
├── 📄 vite.config.js        # Vite configuration
├── 📄 package.json          # Dependencies & scripts
└── 📄 index.html            # HTML entry point
```

---

## ☁️ Deploy to Vercel

The fastest way to go live:

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy with one command
vercel
```

Or connect your GitHub repo directly at [vercel.com](https://vercel.com) for **automatic deployments** on every push 🚀

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run dev -- --host` | Start with local network access |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| ⚛️ Frontend Framework | React 18 |
| ⚡ Build Tool | Vite |
| 🎨 3D Visuals | Three.js / React Three Fiber |
| 🌍 Globe | Custom WebGL Globe |
| 🗄️ Database | Upstash Redis (REST) |
| ☁️ Hosting | Vercel (Serverless) |
| 📦 Package Manager | npm |

---

<div align="center">

## 🌟 Star This Repo

If you like this portfolio, consider giving it a ⭐ on GitHub — it really helps!

[![Star on GitHub](https://img.shields.io/github/stars/bhattacharjee2103/my-portfolio?style=social)](https://github.com/bhattacharjee2103/my-portfolio)

---

**Made with ❤️ by [Pronob Bhattacharjee](https://github.com/bhattacharjee2103)**

*"Code is poetry written in logic."*

</div>
