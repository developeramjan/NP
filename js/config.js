/* =========================================================
   Designed & Coded by developeramjan
   ---------------------------------------------------------
   ✏️ SINGLE EDIT FILE — Sudhu ei file edit korlei hobe!
   Kono info (naam, bio, email, phone, skills, projects,
   links, CV) update korte chaile ekhane change kore GitHub-e
   push korlei tomar live portfolio auto-update hoye jabe.
   ========================================================= */
window.PORTFOLIO_CONFIG = {
  // Basic identity & SEO
  name: 'SAYED RAMJAN ISLAM',
  brand: 'developeramjan',
  title: 'SAYED RAMJAN ISLAM (developeramjan) — Web Developer Portfolio',
  metaDescription:
    'Portfolio of SAYED RAMJAN ISLAM (developeramjan) — a web developer building fast, modern and responsive websites with clean code.',

  // Hero section
  availability: 'Available for freelance work',
  roles: ['Web Developer', 'Frontend Developer', 'MERN Stack Developer', 'Freelancer'],
  heroDescription:
    'Web developer focused on building fast, accessible and beautiful web experiences. I turn ideas into reality with clean code and pixel-perfect design.',

  // Hero code card (developer.js)
  codeCard: {
    file: 'developer.js',
    role: 'Web Developer',
    skills: ['React', 'Node.js', 'MongoDB'],
    passion: 'Clean code & great UI',
    hireable: true,
  },

  // About section
  about: {
    paragraphs: [
      "I'm a passionate web developer who loves turning complex problems into simple, elegant solutions. My journey started with curiosity about how websites work — now I build full-stack applications that people actually use.",
      "I care deeply about performance, accessibility and clean code. When I'm not coding, you'll find me exploring new technologies, contributing to open source, or sipping a cup of tea ☕.",
    ],
    locationBadge: 'Khulna, Bangladesh 🇧🇩',
    freelanceStatus: 'Available ✅',
    avatarUrl: 'assets/avatar.jpg',
    // ✏️ CV PDF ta portfolio/assets/cv.pdf e rakhle ekhane 'assets/cv.pdf' likho
    cvUrl: '#',
  },

  // Stats counters
  stats: [
    { target: 2, suffix: '+', label: 'Years Experience' },
    { target: 25, suffix: '+', label: 'Projects Completed' },
    { target: 15, suffix: '+', label: 'Happy Clients' },
    { target: 500, suffix: '+', label: 'Cups of Tea' },
  ],

  // Skills & percentages
  skills: [
    { name: 'HTML5', percent: 95, icon: 'fa-brands fa-html5' },
    { name: 'CSS3 / Tailwind', percent: 92, icon: 'fa-brands fa-css3-alt' },
    { name: 'JavaScript (ES6+)', percent: 88, icon: 'fa-brands fa-square-js' },
    { name: 'React', percent: 84, icon: 'fa-brands fa-react' },
    { name: 'Node.js / Express', percent: 80, icon: 'fa-brands fa-node-js' },
    { name: 'MongoDB / SQL', percent: 76, icon: 'fa-solid fa-database' },
    { name: 'Git & GitHub', percent: 86, icon: 'fa-brands fa-git-alt' },
    { name: 'Responsive Design', percent: 90, icon: 'fa-solid fa-wind' },
  ],
  extraSkills: [
    'REST APIs',
    'Firebase',
    'Bootstrap',
    'WordPress',
    'Figma',
    'SEO Basics',
    'Vercel / Netlify',
  ],

  // Projects — notun project add korte ekta block copy kore niche add koro
  projects: [
    {
      title: 'ShopEase — E-Commerce Store',
      description:
        'Full-featured online store with cart, checkout, admin panel and payment integration.',
      tags: ['React', 'Node.js', 'MongoDB'],
      icon: 'fa-solid fa-cart-shopping',
      gradient: 'linear-gradient(135deg,#818cf8,#6366f1)',
      codeUrl: 'https://github.com/developeramjan',
      liveUrl: 'https://developeramjan.github.io',
    },
    {
      title: 'SkyCast — Weather Dashboard',
      description:
        'Real-time weather app with search, forecast charts and geolocation support.',
      tags: ['JavaScript', 'REST API', 'CSS'],
      icon: 'fa-solid fa-cloud-sun',
      gradient: 'linear-gradient(135deg,#a78bfa,#7c3aed)',
      codeUrl: 'https://github.com/developeramjan',
      liveUrl: 'https://developeramjan.github.io',
    },
    {
      title: 'TaskFlow — Task Manager',
      description:
        'Drag-and-drop kanban task manager with authentication and realtime sync.',
      tags: ['React', 'Firebase'],
      icon: 'fa-solid fa-list-check',
      gradient: 'linear-gradient(135deg,#22d3ee,#0ea5e9)',
      codeUrl: 'https://github.com/developeramjan',
      liveUrl: 'https://developeramjan.github.io',
    },
    {
      title: 'BlogNest — Blog Platform',
      description:
        'Markdown-powered blog with categories, search and a clean reading experience.',
      tags: ['Next.js', 'Markdown', 'Tailwind'],
      icon: 'fa-solid fa-pen-nib',
      gradient: 'linear-gradient(135deg,#6366f1,#a78bfa)',
      codeUrl: 'https://github.com/developeramjan',
      liveUrl: 'https://developeramjan.github.io',
    },
    {
      title: 'ChatVerse — Realtime Chat',
      description:
        'Realtime chat app with rooms, typing indicators and message history.',
      tags: ['Socket.io', 'Express', 'React'],
      icon: 'fa-solid fa-comments',
      gradient: 'linear-gradient(135deg,#0ea5e9,#818cf8)',
      codeUrl: 'https://github.com/developeramjan',
      liveUrl: 'https://developeramjan.github.io',
    },
    {
      title: 'StatBoard — Analytics Dashboard',
      description:
        'Interactive dashboard with charts, filters and dark mode for business metrics.',
      tags: ['React', 'Chart.js', 'REST API'],
      icon: 'fa-solid fa-chart-line',
      gradient: 'linear-gradient(135deg,#8b5cf6,#4f46e5)',
      codeUrl: 'https://github.com/developeramjan',
      liveUrl: 'https://developeramjan.github.io',
    },
  ],

  // ✏️ Contact info & Social links (tomar asol email, phone, ar links boshao)
  contact: {
    email: 'official.ramjanislam@gmail.com',
    phone: '+8801517066887',
    location: 'Khulna, Bangladesh',
  },
  socials: {
    github: 'https://github.com/developeramjan',
    linkedin: 'https://www.linkedin.com/in/developeramjan/',
    facebook: 'https://www.facebook.com/developeramjan/',
    whatsapp: 'https://wa.me/8801517066887',
    telegram: 'https://t.me/developeramjan',
    upwork: 'https://www.upwork.com/freelancers/~01c423e7b1acbdf68a',
  },
  hireMeUrl: 'https://www.upwork.com/freelancers/~01c423e7b1acbdf68a',

  // Footer author credit
  footer: {
    author: 'developeramjan',
  },
};
