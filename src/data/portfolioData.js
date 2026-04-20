// ══════════════════════════════════════════════
//  PORTFOLIO DATA — Edit everything here easily
// ══════════════════════════════════════════════
 
import image from '../image/img.png'

export const personal = {
  name: {
    first: 'Ahmed',
    last: 'EL-Herawe',
  },
  title: 'Frontend Developer',
  tagline: 'Crafting pixel-perfect digital experiences',
  taglineHighlight: 'pixel-perfect',
  bio: 'Frontend Developer passionate about UI/UX and performance. I build fast, beautiful, and accessible web apps — from zero to production.',
  about: [
    `I'm <strong>Ahmed EL-Herawe</strong>, a Frontend Developer with a genuine passion for <strong>UI/UX</strong> and building blazing-fast web experiences.`,
    `I love taking a project from <strong>zero to production</strong> — handling architecture, component design, and performance optimization all the way through.`,
    `My stack revolves around the <strong>React ecosystem</strong>, and I'm always learning new tools to stay sharp and deliver the best possible result.`,
  ],
  email: 'a7med.el.herawe@gmail.com',
  github: 'https://github.com/Ahmed-ELHerawe',
  linkedin: 'https://www.linkedin.com/in/ahmed-el-herawe',
  status: 'Available for work',
  // Replace null with the path to your photo e.g. '/photo.jpg'
  // Put the photo inside the /public folder
  photo: image,
  stats: [
    { number: '1+', label: 'Years Exp' },
    { number: '4',  label: 'Certifications' },
    { number: '10+', label: 'Projects' },
  ],
}

export const skills = [
  { name: 'HTML / CSS',    pct: 95, w: 0.95 },
  { name: 'JavaScript',    pct: 84, w: 0.84 },
  { name: 'React / Next.js', pct: 87, w: 0.87 },
  { name: 'Tailwind CSS',  pct: 93, w: 0.93 },
  { name: 'UI/UX Thinking', pct: 82, w: 0.82 },
  { name: 'Git / Tooling', pct: 80, w: 0.80 },
]

export const techChips = [
  { label: 'HTML5',         color: '' },
  { label: 'CSS3',          color: '' },
  { label: 'Tailwind CSS',  color: 'g' },
  { label: 'JavaScript',    color: '' },
  { label: 'React',         color: 'g' },
  { label: 'Next.js',       color: '' },
  { label: 'TypeScript',    color: 'p' },
  { label: 'Redux Toolkit', color: '' },
  { label: 'Zustand',       color: 'g' },
  { label: 'React Query',   color: '' },
  { label: 'Framer Motion', color: 'p' },
  { label: 'Axios / REST',  color: '' },
  { label: 'Git / GitHub',  color: 'g' },
  { label: 'Vite',          color: '' },
  { label: 'Figma',         color: '' },
  { label: 'React Router',  color: 'g' },
  { label: 'GSAP',          color: 'p' },
  { label: 'Sass / SCSS',   color: '' },
]

export const projects = [
  {
    id: '01',
    slug: 'ecommerce-platform',          // ← URL: /projects/ecommerce-platform
    title: 'E-COMMERCE PLATFORM',
    shortDesc: 'Full-featured online store with product filtering, cart management, and smooth checkout flow.',
    // ── Full project page details ──
    overview: `A production-ready e-commerce platform built from scratch. The goal was to create a seamless shopping experience with blazing-fast performance and a clean, modern UI. The app supports product filtering, a persistent cart, and a full checkout flow — all without any page reloads.`,
    features: [
      'Product catalog with multi-filter & search',
      'Persistent cart with Zustand (survives refresh)',
      'Smooth checkout flow with form validation',
      'Responsive on all screen sizes',
      'SSR with Next.js for fast initial load',
      'Optimized images with next/image',
    ],
    tags: [
      { label: 'React',    color: '' },
      { label: 'Tailwind', color: 'g' },
      { label: 'Next.js',  color: '' },
      { label: 'Zustand',  color: 'p' },
    ],
    tools: ['React 19', 'Next.js 14', 'Tailwind CSS', 'Zustand', 'Axios', 'Vercel'],
    liveUrl: '#',       // ← رابط الموقع الحقيقي
    githubUrl: '#',     // ← رابط GitHub
    // ── Media ──
    // Put files in /public/projects/ecommerce/
    video: null,        // e.g. '/projects/ecommerce/demo.mp4'
    images: [           // e.g. '/projects/ecommerce/screen1.jpg'
      null, null, null, null,
    ],
    featured: true,
  },
  {
    id: '02',
    slug: 'task-manager',
    title: 'TASK MANAGER APP',
    shortDesc: 'Kanban board with drag-and-drop, filters, and real-time updates.',
    overview: `A powerful task management app built around a kanban-style board. Users can create, move, and manage tasks across columns with smooth drag-and-drop. Designed for individuals and small teams who need a clean, distraction-free workspace.`,
    features: [
      'Drag-and-drop kanban board',
      'Task priority levels & due dates',
      'Filter by status, priority, or assignee',
      'REST API integration',
      'Fully responsive layout',
    ],
    tags: [
      { label: 'React',    color: '' },
      { label: 'REST API', color: 'g' },
    ],
    tools: ['React', 'JavaScript', 'CSS3', 'REST API', 'Git'],
    liveUrl: '#',
    githubUrl: '#',
    video: null,
    images: [null, null, null, null],
    featured: false,
  },
  {
    id: '03',
    slug: 'animated-portfolio',
    title: 'ANIMATED PORTFOLIO',
    shortDesc: 'Smooth animated portfolio template with page transitions and dark mode.',
    overview: `A fully animated portfolio template built with React and Framer Motion. Features cinematic page transitions, scroll-triggered animations, dark/light mode toggle, and a mobile-first layout. Built to impress clients and recruiters from the first second.`,
    features: [
      'Cinematic page transitions',
      'Scroll-triggered reveal animations',
      'Dark / light mode toggle',
      'Mobile-first responsive design',
      'Custom animated cursor',
      'Particle background effect',
    ],
    tags: [
      { label: 'Framer Motion', color: 'p' },
      { label: 'Tailwind',      color: 'g' },
    ],
    tools: ['React', 'Framer Motion', 'Tailwind CSS', 'Vite'],
    liveUrl: '#',
    githubUrl: '#',
    video: null,
    images: [null, null, null, null],
    featured: false,
  },
  {
    id: '04',
    slug: 'weather-dashboard',
    title: 'WEATHER DASHBOARD',
    shortDesc: 'Real-time weather app with 5-day forecast and geolocation.',
    overview: `A real-time weather application that detects your location automatically and shows current conditions plus a 5-day forecast. Dynamic backgrounds change based on weather state — sunny, rainy, cloudy, or stormy — creating an immersive experience.`,
    features: [
      'Auto geolocation detection',
      '5-day weather forecast',
      'Dynamic background per weather state',
      'Search any city worldwide',
      'Temperature unit toggle (°C / °F)',
    ],
    tags: [
      { label: 'JavaScript', color: '' },
      { label: 'CSS3',       color: 'g' },
    ],
    tools: ['JavaScript', 'HTML5', 'CSS3', 'OpenWeather API'],
    liveUrl: '#',
    githubUrl: '#',
    video: null,
    images: [null, null, null, null],
    featured: false,
  },
]

export const experience = [
  {
    date: '2024 — PRESENT',
    role: 'Frontend Developer',
    company: 'Freelance / Personal Projects — Egypt',
    desc: 'Building web applications using React, Next.js, and Tailwind. Focused on pixel-perfect UI, performance, and clean architecture. Delivered multiple projects from design to deployment.',
  },
  {
    date: '2023 — 2024',
    role: 'Frontend Trainee',
    company: 'Bootcamps & Self-Learning — Egypt',
    desc: 'Completed intensive full-stack and frontend programs at Eraa Soft, Zero Web School, and Metec. Built 10+ projects from landing pages to full React applications.',
  },
]

export const certifications = [
  { icon: 'FULL', name: 'Full Stack Web Development Course', issuer: 'Eraa Soft Company' },
  { icon: 'FULL', name: 'Full Stack Web Development Course', issuer: 'Zero Web School' },
  { icon: 'C++',  name: 'C++ Programming Course',            issuer: 'Zero Web School' },
  { icon: 'FE',   name: 'Front-End Development Course',       issuer: 'Metec Platform' },
]
