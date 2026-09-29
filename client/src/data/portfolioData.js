export const personalInfo = {
  name: 'Abhishek Kalimath',
  email: 'abhishekkalimath08@gmail.com',
  phone: '+91 74985 73477',
  linkedin: 'https://www.linkedin.com/in/abhishek-kalimath-6779ba2ba/',
  github: 'https://github.com/Abhishekk108',
  leetcode: 'https://leetcode.com/u/AbhishekKalimath18/',
  location: 'Chikhali, Pune, Maharashtra 411062'
}

export const education = {
  college: 'PES Modern College of Engineering, Pune',
  degree: 'B.Tech – Artificial Intelligence & Data Science',
  cgpa: '8.52 / 10',
  year: '2024–2028',
  currentYear: '3rd year'
}

export const coursework = [
  'Data Structures & Algorithms',
  'Computer Networks',
  'Artificial Intelligence',
  'Machine Learning',
  'Operating Systems',
  'Data Science',
  'Object Oriented Programming',
  'Database Management Systems',
  'Probability & Statistics',
  'Discrete Mathematics',
  'Software Engineering',
  'Web Technologies'
]

export const projects = [
  {
    id: 1,
    title: 'Fraud Netra',
    subtitle: 'Financial Fraud Detection System',
    summary: 'AI-powered fraud intelligence platform for detecting suspicious money movement patterns and hidden fraud rings.',
    tags: ['React', 'Node.js', 'Express', 'Graphs', 'Visualization'],
    date: 'Jan 2026',
    github: 'https://github.com/Abhishekk108/fraud-netra',
    description: 'Web-based Financial Forensics Engine that detects money muling networks using graph-based pattern detection',
    bullets: [
      'Detection of circular fund routing, smurfing (fan-in/fan-out), and layered shell account chains',
      'Processed datasets up to 10K transactions with optimized backend logic under strict time constraints',
      'Interactive 2D and 3D network visualizations to highlight suspicious accounts and fraud rings',
      'Downloadable JSON reports with risk scoring for identified accounts'
    ],
    highlight: '🏆 Built at RIFT 2026 Hackathon',
    visual: 'Fraud Netra',
    image: '/projects/fraud-netra.jpg',
    visualStyle: {
      background: 'linear-gradient(135deg, rgba(59,130,246,0.26), rgba(15,23,42,0.9))'
    }
  },
  {
    id: 2,
    title: 'BloodConnect',
    subtitle: 'Blood Donor Management System',
    summary: 'Live donor discovery and availability tracking system that connects blood seekers with nearby donors faster.',
    tags: ['React 19', 'Firebase Auth', 'Firestore', 'Leaflet'],
    date: 'Dec 2025',
    github: 'https://github.com/Abhishekk108/bloodconnect',
    description: 'Web-based blood donor management system enabling real-time donor registration, eligibility validation, and availability tracking',
    bullets: [
      'Secure authentication using Firebase Auth + Firestore-backed donor profile storage',
      'Interactive donor map using Leaflet and React-Leaflet for location-based visualization',
      'Availability management with eligibility checks (90-day donation gap validation)',
      'Toast-based real-time notifications for user feedback and action handling'
    ],
    highlight: null,
    visual: 'BloodConnect',
    image: '/projects/bloodconnect.png',
    visualStyle: {
      background: 'linear-gradient(135deg, rgba(236,72,153,0.24), rgba(15,23,42,0.9))'
    }
  },
  {
    id: 3,
    title: 'Shortify',
    subtitle: 'Full-Stack URL Shortener & Analytics Platform',
    summary: 'URL shortener with custom aliases, per-user click analytics, and JWT authentication for guest and registered users.',
    tags: ['React 19', 'FastAPI', 'PostgreSQL', 'JWT', 'Recharts'],
    date: '2025',
    github: 'https://github.com/Abhishekk108/Shortify',
    description: 'URL shortener with custom aliases, per-user click analytics, and JWT authentication supporting both guest and registered users, built on a FastAPI backend with a React dashboard.',
    bullets: ['Custom aliasing', 'Click analytics', 'JWT auth', 'Rate-limited guest flow'],
    highlight: null,
    visual: 'Shortify',
    image: '/projects/shortify.png',
    visualStyle: {
      background: 'linear-gradient(135deg, rgba(14,165,233,0.25), rgba(15,23,42,0.88))'
    }
  },
  {
    id: 4,
    title: 'TaskPilot',
    subtitle: 'AI-Powered Task Management Agent',
    summary: 'CLI-based AI todo agent that turns natural-language commands into managed tasks using LLM interpretation and persisted schemas.',
    tags: ['Node.js', 'Groq LLM', 'PostgreSQL', 'Drizzle ORM', 'Docker'],
    date: '2025',
    github: 'https://github.com/Abhishekk108/TaskPilot',
    description: 'CLI-based AI todo agent that manages tasks through natural language, using an LLM to interpret commands and a Postgres-backed store with schema-driven migrations for persistence.',
    bullets: ['Natural-language task handling', 'Postgres persistence', 'Schema migrations', 'LLM orchestration'],
    highlight: null,
    visual: 'TaskPilot',
    visualStyle: {
      background: 'linear-gradient(135deg, rgba(45,212,191,0.2), rgba(15,23,42,0.9))'
    }
  },
  {
    id: 5,
    title: 'ContIq',
    subtitle: 'RAG-Powered Document Q&A Platform',
    summary: 'Document Q&A system that turns PDFs into a source-grounded knowledge base with local embeddings and streaming answers.',
    tags: ['React', 'Node.js', 'Express', 'Qdrant', 'Groq LLM', 'MongoDB'],
    date: '2025',
    github: 'https://github.com/Abhishekk108/ContIq',
    description: 'Full-stack Retrieval-Augmented Generation app that turns uploaded PDFs into an interactive, source-grounded knowledge base using local embeddings, vector search, and streaming LLM answers with cited sources to minimize hallucinations.',
    bullets: ['PDF ingestion', 'Vector search', 'Cited answers', 'RAG pipeline'],
    highlight: null,
    visual: 'ContIq',
    visualStyle: {
      background: 'linear-gradient(135deg, rgba(168,85,247,0.22), rgba(15,23,42,0.9))'
    }
  },
  {
    id: 6,
    title: 'NotesHub',
    subtitle: 'Notes Management System',
    summary: 'Core PHP notes app with CRUD, categories, and dashboard summaries built using PDO and prepared statements.',
    tags: ['PHP', 'MySQL', 'PDO', 'Bootstrap 5', 'JavaScript'],
    date: '2024',
    github: 'https://github.com/Abhishekk108/NotesHub',
    description: 'Core PHP notes app with full CRUD, category-based organization, and a dashboard with summary stats built as a clean, foundational project around PDO and prepared statements.',
    bullets: ['CRUD notes', 'Category organization', 'Dashboard stats', 'Secure SQL queries'],
    highlight: null,
    visual: 'NotesHub',
    image: '/projects/Noteshub.png',
    visualStyle: {
      background: 'linear-gradient(135deg, rgba(251,146,60,0.22), rgba(15,23,42,0.9))'
    }
  },
  {
    id: 7,
    title: 'CloudCast',
    subtitle: 'AI Weather Agent',
    summary: 'Conversational weather assistant that chooses tools, compares cities, and streams grounded answers from weather APIs.',
    tags: ['React 19', 'Node.js', 'Express', 'Groq LLM', 'WeatherAPI', 'Zod'],
    date: '2025',
    github: 'https://github.com/Abhishekk108/CloudCast',
    description: 'Full-stack conversational weather assistant where an LLM acts as a tool-calling orchestrator deciding which weather APIs to query, chaining calls for multi-city comparisons, and streaming grounded natural-language answers back token-by-token.',
    bullets: ['Tool-calling LLM', 'Multi-city analysis', 'Streaming responses', 'API orchestration'],
    highlight: null,
    visual: 'CloudCast',
    image: '/projects/CloudCast.png',
    visualStyle: {
      background: 'linear-gradient(135deg, rgba(96,165,250,0.2), rgba(15,23,42,0.9))'
    }
  },
  {
    id: 8,
    title: 'Eligify',
    subtitle: 'Multilingual Welfare Scheme Discovery Engine',
    summary: 'AI-driven welfare discovery engine that helps people find eligible government schemes using rule matching and multilingual explanations.',
    tags: ['React', 'Node.js', 'Express', 'Groq AI', 'PWA'],
    date: '2026',
    github: 'https://github.com/Abhishekk108/Eligify',
    description: 'AI-driven platform built at Pragyantra Hackathon that helps persons with disabilities in India discover government welfare schemes they qualify for using rule-based eligibility matching and AI-generated multilingual explanations, with offline PWA support.',
    bullets: ['Eligibility matching', 'Multilingual explanations', 'Offline PWA', 'Hackathon project'],
    highlight: null,
    visual: 'Eligify',
    image: '/projects/eligify.jpg',
    visualStyle: {
      background: 'linear-gradient(135deg, rgba(34,197,94,0.2), rgba(15,23,42,0.9))'
    }
  }
]

export const skillCategories = [
  {
    label: 'Languages',
    skills: ['Python', 'Java', 'C', 'C++', 'JavaScript', 'SQL']
  },
  {
    label: 'Frontend',
    skills: ['React.js', 'HTML5', 'CSS3', 'Bootstrap']
  },
  {
    label: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs']
  },
  {
    label: 'Databases',
    skills: ['MongoDB', 'Firebase Firestore']
  },
  {
    label: 'AI & ML',
    skills: ['RAG', 'LLM Workflows', 'Prompt Engineering', 'Vector Search', 'Model Fine-tuning', 'NLP', 'Computer Vision']
  },
  {
    label: 'Python Libraries',
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Scikit-learn']
  },
  {
    label: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'VS Code', 'Google Cloud Platform', 'Vercel']
  },
  {
    label: 'Technologies',
    skills: ['Firebase Authentication', 'Leaflet', 'Graph Algorithms', 'Data Visualization']
  }
]

export const achievements = [
  {
    title: 'RIFT 2026 Hackathon',
    role: 'Team Lead',
    date: 'Jan 2026',
    location: 'India',
    type: 'National-Level Hackathon Participant',
    bullets: [
      'Shortlisted among Top 2000 teams out of 8000+ nationwide registrations',
      'Led 3-member team to build "Fraud Netra", real-time financial fraud detection system',
      'Designed architecture and optimized backend to process 10K+ transactions under strict time constraints (10s)',
      'Coordinated task allocation, debugging, and final deployment in a 24-hour hackathon window'
    ]
  },
  {
    title: 'Pragyantra Hackathon',
    role: 'Team Lead',
    date: 'April 2026',
    location: 'India',
    type: 'National-Level Hackathon Participant',
    bullets: [
      'Led 3-member team to build "SaarthiYantra" — AI-powered welfare scheme discovery engine for persons with disabilities',
      'Designed and implemented rule-based eligibility matching and scoring system (0–100) achieving 80% precision in recommendations',
      'Full-stack architecture using React, Node.js, Express with multilingual AI explanations via Groq API',
      'Offline support using Service Workers + PDF document generation for improved accessibility'
    ]
  }
]
