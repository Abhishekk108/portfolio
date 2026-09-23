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
    visualStyle: {
      background: 'linear-gradient(135deg, rgba(236,72,153,0.24), rgba(15,23,42,0.9))'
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
