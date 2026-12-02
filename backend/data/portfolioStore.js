const fs = require('fs');
const path = require('path');

const STORAGE_DIR = process.env.PORTFOLIO_STORAGE_DIR
  ? path.resolve(process.env.PORTFOLIO_STORAGE_DIR)
  : path.join(__dirname, '..', 'storage');
const STATS_FILE = path.join(STORAGE_DIR, 'stats.json');
const MESSAGES_FILE = path.join(STORAGE_DIR, 'messages.json');

const PROFILE_DATA = {
  name: 'Yogaraj S',
  title: 'Software Engineer & Developer',
  animatedTitles: [
    'Software Engineer & Developer',
    'Java Full Stack Developer',
    'Frontend & Angular Developer',
    'AI Application Builder'
  ],
  location: 'Tirupur, Tamil Nadu, India',
  email: 'syogaraj2005@gmail.com',
  phone: '+91 936-314-5633',
  degree: 'B.E. Computer Science and Engineering',
  college: 'Shree Venkateshwara Hi-Tech Engineering College, Erode',
  graduationPeriod: '2023 - 2027',
  graduationYear: 2027,
  description:
    "I'm a Computer Science Engineering student crafting resilient Java/Python backends, Angular & React UI systems, and practical AI applications.",
  socials: {
    github: {
      username: 'syogaraj2005',
      url: 'https://github.com/syogaraj2005'
    },
    linkedin: {
      username: 'yogaraj-s2005',
      url: 'https://linkedin.com/in/yogaraj-s2005'
    }
  }
};

const SKILLS_DATA = [
  { id: 'java', name: 'Java', subtitle: 'Core Java & OOPs', gradient: 'linear-gradient(145deg, #2b1305 0%, #140802 100%)', glow: 'rgba(248, 152, 32, 0.35)', accentColor: '#f89820' },
  { id: 'js', name: 'JavaScript', subtitle: 'Modern ES6+ Web Logic', gradient: 'linear-gradient(145deg, #2c2505 0%, #131002 100%)', glow: 'rgba(247, 223, 30, 0.35)', accentColor: '#f7df1e' },
  { id: 'python', name: 'Python', subtitle: 'Scripting & AI Backends', gradient: 'linear-gradient(145deg, #0c2238 0%, #05101c 100%)', glow: 'rgba(75, 155, 229, 0.36)', accentColor: '#4b9be5' },
  { id: 'html', name: 'HTML5', subtitle: 'Semantic Web Markup', gradient: 'linear-gradient(145deg, #381205 0%, #170602 100%)', glow: 'rgba(241, 101, 41, 0.36)', accentColor: '#f16529' },
  { id: 'css', name: 'CSS3', subtitle: 'Grid, Flex & Animations', gradient: 'linear-gradient(145deg, #071d38 0%, #020b18 100%)', glow: 'rgba(41, 169, 223, 0.36)', accentColor: '#29a9df' },
  { id: 'react', name: 'React', subtitle: 'Component UI & Hooks', gradient: 'linear-gradient(145deg, #06202b 0%, #020d12 100%)', glow: 'rgba(97, 218, 251, 0.38)', accentColor: '#61dafb' },
  { id: 'tailwind', name: 'Tailwind CSS', subtitle: 'Utility-First Styling', gradient: 'linear-gradient(145deg, #052230 0%, #020e14 100%)', glow: 'rgba(56, 189, 248, 0.36)', accentColor: '#38bdf8' },
  { id: 'springboot', name: 'Spring Boot', subtitle: 'Java Microservices', gradient: 'linear-gradient(145deg, #0c2912 0%, #041207 100%)', glow: 'rgba(109, 179, 63, 0.38)', accentColor: '#6db33f' },
  { id: 'restapi', name: 'REST API', subtitle: 'Backend Endpoints & JSON', gradient: 'linear-gradient(145deg, #331906 0%, #140902 100%)', glow: 'rgba(251, 146, 60, 0.38)', accentColor: '#fb923c' },
  { id: 'flask', name: 'Flask', subtitle: 'Python Web APIs', gradient: 'linear-gradient(145deg, #1f1f24 0%, #0c0c0f 100%)', glow: 'rgba(255, 255, 255, 0.25)', accentColor: '#f5f5f5' },
  { id: 'mysql', name: 'MySQL', subtitle: 'Relational Databases', gradient: 'linear-gradient(145deg, #06212b 0%, #020c10 100%)', glow: 'rgba(0, 163, 204, 0.35)', accentColor: '#22b8dc' },
  { id: 'mongodb', name: 'MongoDB', subtitle: 'NoSQL Document Store', gradient: 'linear-gradient(145deg, #072916 0%, #021209 100%)', glow: 'rgba(74, 222, 128, 0.36)', accentColor: '#4ade80' },
  { id: 'redis', name: 'Redis', subtitle: 'In-Memory Caching', gradient: 'linear-gradient(145deg, #380b0e 0%, #170305 100%)', glow: 'rgba(239, 68, 68, 0.38)', accentColor: '#f43f5e' },
  { id: 'firebase', name: 'Firebase', subtitle: 'Auth, DB & Cloud Hosting', gradient: 'linear-gradient(145deg, #361b05 0%, #170a01 100%)', glow: 'rgba(245, 158, 11, 0.38)', accentColor: '#fbbf24' },
  { id: 'postman', name: 'Postman', subtitle: 'API Testing & Docs', gradient: 'linear-gradient(145deg, #381307 0%, #170702 100%)', glow: 'rgba(249, 115, 22, 0.38)', accentColor: '#f97316' },
  { id: 'gcloud', name: 'Google Cloud', subtitle: 'Cloud Infra & Deploy', gradient: 'linear-gradient(145deg, #0a1f3d 0%, #030b1a 100%)', glow: 'rgba(96, 165, 250, 0.38)', accentColor: '#60a5fa' },
  { id: 'streamlit', name: 'Streamlit', subtitle: 'Python AI Data Apps', gradient: 'linear-gradient(145deg, #331e08 0%, #170c02 100%)', glow: 'rgba(251, 191, 36, 0.36)', accentColor: '#fbbf24' },
  { id: 'cohere', name: 'Cohere AI', subtitle: 'LLM & NLP Inference', gradient: 'linear-gradient(145deg, #330c24 0%, #14040e 100%)', glow: 'rgba(244, 114, 182, 0.38)', accentColor: '#f472b6' },
  { id: 'opencv', name: 'OpenCV', subtitle: 'Computer Vision', gradient: 'linear-gradient(145deg, #0d1f2d 0%, #050d14 100%)', glow: 'rgba(56, 189, 248, 0.34)', accentColor: '#7dd3fc' },
  { id: 'oops', name: 'OOPs', subtitle: 'Clean Object Design', gradient: 'linear-gradient(145deg, #240e38 0%, #0f0518 100%)', glow: 'rgba(192, 132, 252, 0.36)', accentColor: '#c084fc' },
  { id: 'git', name: 'Git', subtitle: 'Version Control', gradient: 'linear-gradient(145deg, #33100a 0%, #140503 100%)', glow: 'rgba(240, 80, 51, 0.36)', accentColor: '#f05033' },
  { id: 'github', name: 'GitHub', subtitle: 'Repos & Collaboration', gradient: 'linear-gradient(145deg, #161922 0%, #08090d 100%)', glow: 'rgba(255, 255, 255, 0.25)', accentColor: '#ffffff' },
  { id: 'vscode', name: 'VS Code', subtitle: 'Primary Code Editor', gradient: 'linear-gradient(145deg, #061c36 0%, #020a16 100%)', glow: 'rgba(34, 166, 242, 0.38)', accentColor: '#22a6f2' },
  { id: 'docker', name: 'Docker', subtitle: 'Containers & DevOps', gradient: 'linear-gradient(145deg, #062238 0%, #020c18 100%)', glow: 'rgba(36, 150, 237, 0.38)', accentColor: '#2496ed' }
];

const EXPERIENCES_DATA = [
  {
    title: 'Consistent Problem Solving',
    description: 'Practicing DSA and competitive problem solving on LeetCode.'
  },
  {
    title: 'Full-Stack Project Development',
    description: 'Built real-world applications across frontend, backend, databases, and AI.'
  },
  {
    title: 'Hackathon Participation',
    description: 'Participated in technical hackathons and collaborative software development challenges.'
  },
  {
    title: 'Industry Internship',
    description: 'Gained practical industry exposure through professional internship experience.'
  }
];

const CERTIFICATIONS_DATA = [
  { title: 'Java Full Stack Development', authority: 'Certification Authority', year: '2024' },
  { title: 'SQL & Relational Databases', authority: 'Certification Authority', year: '2025' },
  { title: 'Prompt Engineering', authority: 'Technical Platform', year: '2026' }
];

const PROJECTS_DATA = [
  {
    id: 'techmart',
    indexLabel: '01',
    year: '2026',
    name: 'TECHMART',
    title: 'TECHMART — Commerce to Intelligence',
    subtitle: 'AI-POWERED E-COMMERCE PLATFORM',
    tag: 'Go WASM • Groq AI',
    caption: 'Smart e-commerce with instant Llama 3 product picks and an AI shopping bot.',
    paragraphs: [
      'I built TECHMART to turn traditional online shopping into a fast, conversational discovery experience powered by client-side WebAssembly and modern LLM inference.',
      'Smart search ranking, product comparison, and multilingual chat assistance work together deliberately—not just for novelty, but to help shoppers find the exact tech product in seconds. Go compiled to WASM handles fast client execution while Groq Llama 3 powers real-time guidance.'
    ],
    technologies: ['Go', 'WebAssembly', 'JavaScript', 'HTML5', 'CSS3', 'Groq API', 'Llama 3'],
    image: 'assets/projects/techmart.jpg',
    secondaryImage: 'assets/projects/career-copilot.jpg',
    tilt: 'rotate(-4deg) translateY(6px)',
    accentColor: '#eab308',
    websiteUrl: 'https://github.com/syogaraj2005',
    githubUrl: 'https://github.com/syogaraj2005'
  },
  {
    id: 'bookmind',
    indexLabel: '02',
    year: '2026',
    name: 'BookMind',
    title: 'BookMind — Discovery to Collection',
    subtitle: 'INTELLIGENT BOOK MANAGEMENT PLATFORM',
    tag: 'Java • Spring Boot • MySQL',
    caption: 'Intelligent book discovery & collection manager built for avid readers.',
    paragraphs: [
      'BookMind is designed for readers who want a thoughtful space to organize personal libraries, share titles, and uncover curated recommendations based on reading interests.',
      'Java and Spring Boot power a clean, structured REST backend backed by relational MySQL schemas for shelves, authors, and reviews. Every API contract and responsive frontend screen is built for clarity and reliable data integrity.'
    ],
    technologies: ['Java', 'Spring Boot', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'OOPs'],
    image: 'assets/projects/bookmind.jpg',
    secondaryImage: 'assets/projects/bookshare.jpg',
    tilt: 'rotate(2.8deg) translateY(-10px)',
    accentColor: '#dc2626',
    websiteUrl: 'https://bookshare-app.onrender.com/',
    githubUrl: 'https://github.com/syogaraj2005'
  },
  {
    id: 'tn-ridex-pro',
    indexLabel: '03',
    year: '2025',
    name: 'TN RideX Pro',
    title: 'TN RideX Pro — Fleet to Ride',
    subtitle: 'SMART BIKE RENTAL PLATFORM',
    tag: 'Java • MySQL • Web',
    caption: 'Seamless smart bike rental & live fleet booking platform across cities.',
    paragraphs: [
      'TN RideX Pro simplifies urban two-wheeler discovery, instant slot booking, and fleet inventory control through a clean full-stack architecture.',
      'From real-time bike availability checks to transparent fare calculation and reservation validation, the platform uses Java OOP principles and MySQL persistence paired with an intuitive, responsive booking interface.'
    ],
    technologies: ['Java', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'REST APIs'],
    image: 'assets/projects/tn-ridex-pro.jpg',
    secondaryImage: 'assets/projects/ridex.jpg',
    tilt: 'rotate(-3.4deg) translateY(4px)',
    accentColor: '#ea580c',
    websiteUrl: 'https://ridex-tn-pro.onrender.com/profile',
    githubUrl: 'https://github.com/syogaraj2005'
  },
  {
    id: 'ai-interview-bot',
    indexLabel: '04',
    year: '2025',
    name: 'AI Interview Bot',
    title: 'AI Interview Bot — Prep to Confidence',
    subtitle: 'SMART TECHNICAL INTERVIEW ASSISTANT',
    tag: 'Python • Streamlit • Cohere',
    caption: 'Practice technical interviews with real-time AI feedback & scoring.',
    paragraphs: [
      'Preparing for technical interviews often lacks realistic mock feedback. AI Interview Bot simulates domain-specific technical rounds and evaluates responses immediately.',
      'Built using Python and Streamlit with Cohere NLP models, it generates contextual follow-up questions, highlights missing technical concepts, and guides candidates toward sharper, structured answers.'
    ],
    technologies: ['Python', 'Flask', 'Streamlit', 'Cohere API', 'NLP'],
    image: 'assets/projects/ai-interview-bot.jpg',
    secondaryImage: 'assets/projects/interview-ai.jpg',
    tilt: 'rotate(3.5deg) translateY(-4px)',
    accentColor: '#2563eb',
    websiteUrl: 'https://github.com/syogaraj2005/Interview-AI-bot/blob/main/project.py',
    githubUrl: 'https://github.com/syogaraj2005/Interview-AI-bot'
  },
  {
    id: 'vehicle-rental',
    indexLabel: '05',
    year: '2025',
    name: 'Vehicle Rental System',
    title: 'Vehicle Rental — Listing to Dispatch',
    subtitle: 'VEHICLE FLEET & BOOKING ENGINE',
    tag: 'Java • JDBC • MySQL',
    caption: 'Transactional fleet listings, reservations & customer billing engine.',
    paragraphs: [
      'Engineered to handle end-to-end vehicle rental workflows, this system manages multi-category vehicle listings, customer verification, rental schedules, and automated billing.',
      'Object-oriented Java business logic and ACID-compliant MySQL tables prevent double-bookings and keep maintenance logs, return tracking, and payment records tightly synchronized.'
    ],
    technologies: ['Java', 'OOPs', 'MySQL', 'JDBC', 'HTML5', 'CSS3', 'JavaScript'],
    image: 'assets/projects/vehicle-rental.jpg',
    secondaryImage: 'assets/projects/tn-ridex-pro.jpg',
    tilt: 'rotate(-2.5deg) translateY(8px)',
    accentColor: '#b91c1c',
    websiteUrl: 'https://github.com/syogaraj2005/vehicle-rental-management/blob/main/vehicle.java',
    githubUrl: 'https://github.com/syogaraj2005/vehicle-rental-management'
  },
  {
    id: 'career-copilot',
    indexLabel: '06',
    year: '2025',
    name: 'AI Career Copilot',
    title: 'AI Career Copilot — Skills to Career',
    subtitle: 'INTELLIGENT CAREER GUIDANCE APP',
    tag: 'React / Angular • Node • AI',
    caption: 'Multilingual career guide helping students map skills & goals.',
    paragraphs: [
      'AI Career Copilot helps computer science students bridge the gap between classroom knowledge and industry engineering roles with tailored skill roadmaps and resume insights.',
      'A responsive single-page frontend communicates with RESTful backend services and Cohere AI endpoints, translating career goals into concrete learning milestones and actionable project suggestions.'
    ],
    technologies: ['React JS', 'Angular', 'Python', 'JavaScript', 'Cohere API'],
    image: 'assets/projects/career-copilot.jpg',
    secondaryImage: 'assets/projects/ai-interview-bot.jpg',
    tilt: 'rotate(4deg) translateY(-6px)',
    accentColor: '#059669',
    websiteUrl: 'https://career-copilot-9ihc.onrender.com/',
    githubUrl: 'https://github.com/syogaraj2005'
  }
];

function ensureStorageReady() {
  if (!fs.existsSync(STORAGE_DIR)) {
    fs.mkdirSync(STORAGE_DIR, { recursive: true });
  }

  if (!fs.existsSync(STATS_FILE)) {
    const initialProjects = {};
    PROJECTS_DATA.forEach((p, idx) => {
      initialProjects[p.id] = { views: 24 + idx * 5, likes: 6 + (5 - idx) };
    });
    const initialStats = {
      portfolioVisits: 142,
      projects: initialProjects,
      updatedAt: new Date().toISOString()
    };
    fs.writeFileSync(STATS_FILE, JSON.stringify(initialStats, null, 2), 'utf8');
  }

  if (!fs.existsSync(MESSAGES_FILE)) {
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify([], null, 2), 'utf8');
  }
}

function readJsonFile(filePath, fallbackValue) {
  ensureStorageReady();
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallbackValue;
  }
}

function writeJsonAtomic(filePath, payload) {
  ensureStorageReady();
  const serialized = JSON.stringify(payload, null, 2);
  const tempPath = `${filePath}.${process.pid}.tmp`;
  fs.writeFileSync(tempPath, serialized, 'utf8');
  try {
    fs.renameSync(tempPath, filePath);
  } catch {
    fs.writeFileSync(filePath, serialized, 'utf8');
    if (fs.existsSync(tempPath)) {
      fs.unlinkSync(tempPath);
    }
  }
}

function getStats() {
  const stats = readJsonFile(STATS_FILE, { portfolioVisits: 142, projects: {} });
  if (!stats.projects) stats.projects = {};
  PROJECTS_DATA.forEach((p) => {
    if (!stats.projects[p.id]) {
      stats.projects[p.id] = { views: 18, likes: 4 };
    }
  });
  return stats;
}

function getProjectsWithStats() {
  const stats = getStats();
  return PROJECTS_DATA.map((p) => ({
    ...p,
    metrics: stats.projects[p.id] || { views: 0, likes: 0 }
  }));
}

function incrementPortfolioVisit() {
  const stats = getStats();
  stats.portfolioVisits = (stats.portfolioVisits || 0) + 1;
  stats.updatedAt = new Date().toISOString();
  writeJsonAtomic(STATS_FILE, stats);
  return stats;
}

function recordProjectInteraction(projectId, action) {
  const exists = PROJECTS_DATA.some((p) => p.id === projectId);
  if (!exists) return null;

  const stats = getStats();
  const current = stats.projects[projectId] || { views: 0, likes: 0 };

  if (action === 'like') {
    current.likes += 1;
  } else {
    current.views += 1;
  }

  stats.projects[projectId] = current;
  stats.updatedAt = new Date().toISOString();
  writeJsonAtomic(STATS_FILE, stats);
  return current;
}

function saveContactMessage({ name, email, subject, message }) {
  const messages = readJsonFile(MESSAGES_FILE, []);
  const now = new Date().toISOString();
  const referenceId = `MSG-${Date.now().toString(36).toUpperCase()}`;

  const entry = {
    referenceId,
    name: String(name).trim(),
    email: String(email).trim(),
    subject: subject ? String(subject).trim() : 'Portfolio Inquiry',
    message: String(message).trim(),
    createdAt: now,
    status: 'received'
  };

  messages.unshift(entry);
  writeJsonAtomic(MESSAGES_FILE, messages.slice(0, 500));
  return entry;
}

function getMessagesSummary() {
  const messages = readJsonFile(MESSAGES_FILE, []);
  return {
    totalMessages: messages.length,
    latestReceivedAt: messages[0]?.createdAt || null
  };
}

module.exports = {
  PROFILE_DATA,
  SKILLS_DATA,
  EXPERIENCES_DATA,
  CERTIFICATIONS_DATA,
  PROJECTS_DATA,
  ensureStorageReady,
  getStats,
  getProjectsWithStats,
  incrementPortfolioVisit,
  recordProjectInteraction,
  saveContactMessage,
  getMessagesSummary
};
