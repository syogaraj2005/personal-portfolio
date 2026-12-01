export interface ShowcaseProject {
  id: string;
  indexLabel: string;
  year: string;
  name: string;
  title: string;
  subtitle: string;
  tag: string;
  caption: string;
  paragraphs: string[];
  technologies: string[];
  image: string;
  secondaryImage: string;
  tilt: string;
  accentColor: string;
  websiteUrl: string;
  githubUrl: string;
}

export const PROJECTS_DATA: ShowcaseProject[] = [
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
