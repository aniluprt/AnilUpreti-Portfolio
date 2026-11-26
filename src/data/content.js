// All content in this file is taken from Anil Upreti's resume or from
// verified public GitHub repository data (see README for the audit notes).

export const profile = {
  name: 'Anil Upreti',
  role: 'Computer Science Student | Full-Stack Developer | Software Developer',
  email: 'uprtanil@gmail.com',
  phone: '9810320122',
  location: 'Kathmandu, Nepal',
  linkedin: 'https://www.linkedin.com/in/anil-upreti-6883663b3/',
  github: 'https://github.com/aniluprt',
  githubApi: 'https://api.github.com/users/aniluprt/repos?per_page=100&sort=updated',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const aboutCards = [
  {
    label: 'Education',
    value: "Bachelor's in Computer Science",
    icon: 'GraduationCap',
  },
  { label: 'University', value: "Taylor's University", icon: 'Building2' },
  { label: 'Location', value: 'Kathmandu, Nepal', icon: 'MapPin' },
  { label: 'Development Training', value: 'Buddha Tech Pvt. Ltd.', icon: 'Terminal' },
]

export const skillGroups = [
  {
    title: 'Development & Technologies',
    subtitle: 'Tools and patterns used across the featured projects.',
    items: [
      { name: 'React Native', icon: 'Smartphone' },
      { name: 'Laravel', icon: 'Server' },
      { name: 'RESTful API', icon: 'Network' },
      { name: 'JWT Authentication', icon: 'KeyRound' },
      { name: 'Laravel Sanctum', icon: 'ShieldCheck' },
      { name: 'MVC Architecture', icon: 'Layers' },
      { name: 'Role-Based Access Control', icon: 'UserCog' },
      { name: 'Database Management', icon: 'Database' },
    ],
  },
  {
    title: 'Professional Skills',
    subtitle: 'Ways of working developed through projects and training.',
    items: [
      { name: 'Project Management', icon: 'KanbanSquare' },
      { name: 'Teamwork', icon: 'Users' },
      { name: 'Leadership', icon: 'Crown' },
      { name: 'Time Management', icon: 'Clock3' },
      { name: 'Communication', icon: 'MessageSquare' },
      { name: 'Critical Thinking', icon: 'Lightbulb' },
      { name: 'Quick Learning', icon: 'Zap' },
    ],
  },
]

// Verified repository URLs from the GitHub API on 26 Nov 2026.
// Curated descriptions only use wording from the repository data or resume.
export const featuredProjects = [
  {
    id: 'nfc-bus',
    name: 'NFC Bus Fare Management System',
    repoName: 'NFC-BUS-APP',
    url: 'https://github.com/aniluprt/NFC-BUS-APP',
    description:
      'A cross-platform React Native NFC bus fare system with cashless payments, JWT authentication, role-based access control, Khalti wallet integration, multilingual support, and customizable themes.',
    highlights: [
      'Admin analytics dashboard with revenue tracking and peak travel hour analysis',
      'Real-time transaction monitoring for transportation operations',
    ],
    tags: ['React Native', 'NFC', 'JWT', 'Khalti', 'RBAC'],
    accent: 'blue',
  },
  {
    id: 'blog-management',
    name: 'Blog Management System',
    repoName: 'Blog',
    url: 'https://github.com/aniluprt/Blog',
    description:
      'A Laravel-based Blog Management System following MVC architecture with secure authentication, role-based access control, and RESTful API integration.',
    highlights: [
      'Database-driven RBAC with nine interconnected tables and Admin, Editor, and User roles',
      'Sanctum authentication, validation, rate limiting, pagination, and full-text search',
    ],
    tags: ['Laravel', 'PHP', 'MVC', 'REST API', 'Laravel Sanctum', 'MySQL'],
    accent: 'violet',
  },
]

// Extra metadata keyed by GitHub repository name. Repos not listed here are
// rendered with their own GitHub description and primary language instead.
export const repoMetadata = {
  'web-scrapper': {
    description:
      'An AI-powered web scraping and content analysis platform with authentication and payment integration.',
    tags: ['React', 'Node.js', 'Express', 'Redis', 'Stripe'],
    accent: 'blue',
  },
  'NFC-BUS-ADMIN': {
    description:
      'Admin dashboard for the NFC-based cashless bus fare system, with user and route management, transaction history, and statistics.',
    tags: ['React', 'Recharts', 'React Router', 'Express', 'MongoDB'],
    accent: 'blue',
  },
  'Workshop-protfolio': {
    description: 'A portfolio built during a workshop using HTML, CSS, and JavaScript.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    accent: 'silver',
  },
  'Blog-CRUD': {
    description: 'A Laravel blog website for thoughts, tutorials, and projects.',
    tags: ['Laravel', 'PHP'],
    accent: 'violet',
  },
  laravelsetup: {
    description: 'A documented Laravel setup process to help get a project running quickly.',
    tags: ['Laravel', 'PHP', 'MySQL'],
    accent: 'violet',
  },
  Agrinest: {
    description: 'An HTML, CSS, and JavaScript front-end concept with dashboard views.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    accent: 'silver',
  },
  'login-html': {
    description: 'A simple HTML and CSS login form exercise.',
    tags: ['HTML', 'CSS'],
    accent: 'silver',
  },
  'Hand-Gesture-': {
    description: 'A hand gesture recognition experiment built in Python with OpenCV and MediaPipe.',
    tags: ['Python', 'OpenCV', 'MediaPipe'],
    accent: 'blue',
  },
  LOGINPAGELARA: {
    description: 'A Laravel login page application.',
    tags: ['Laravel', 'PHP'],
    accent: 'violet',
  },
}

// Only used when the GitHub API cannot be reached. These are the two resume
// projects and their verified repository URLs.
export const fallbackProjects = featuredProjects.map((project) => ({
  ...project,
  updated_at: null,
}))

export const experience = [
  {
    role: 'Frontend and Backend Development Training',
    organization: 'Buddha Tech Pvt. Ltd.',
    location: 'Jawalakhel, Lalitpur',
    duration: 'April 2026 – May 2026',
    description:
      'Completed frontend and backend development training, gaining practical exposure to application development and implementation.',
  },
]

export const education = [
  {
    degree: "Bachelor's Degree in Computer Science",
    school: "Taylor's University",
    detail: 'Computer Science',
  },
  {
    degree: '+2 Computer Science',
    school: 'Takshashila Academy',
    detail: 'Previous education',
  },
]

export const resumeAsset = `${import.meta.env.BASE_URL}assets/Anil_Upreti_Resume.pdf`
