# 📁 Portfolio Website — Agent Context File
> **Owner**: Abhishek Kalimath  
> **Stack**: React + Vite (Frontend) · Node.js + Express (Backend)  
> **Styling**: Custom CSS (no Tailwind, no component libraries)  
> **Language**: JavaScript (no TypeScript)

---

## 👤 About the Owner

| Field | Value |
|---|---|
| Name | Abhishek Kalimath |
| Location | Chikhali, Pune, Maharashtra 411062 |
| Phone | +91 74985 73477 |
| Email | abhishekkalimath08@gmail.com |
| LinkedIn | linkedin.com/in/abhishek-kalimath-6779ba2ba |
| GitHub | github.com/Abhishekk108 |
| College | PES Modern College of Engineering, Pune |
| Degree | B.Tech – Artificial Intelligence & Data Science |
| Year | 2024–2028 (currently 3rd year start) |
| CGPA | 8.52 / 10 |

---

## 🎨 Design Direction

- **Aesthetic**: Dark-themed, developer portfolio — think terminal + clean modern UI  
- **Vibe**: Serious but creative; shows both technical depth and design taste  
- **Colors**: Deep dark background (`#0a0a0f`), accent neon-cyan (`#00e5ff`) or electric-indigo, white text  
- **Fonts**: Monospace for code/labels (e.g. `JetBrains Mono`), clean sans-serif for body (e.g. `Sora` or `DM Sans`)  
- **Motion**: Subtle scroll reveal animations, hover glow effects on cards  
- **Layout**: Single-page with smooth scroll sections + fixed navbar

---

## 🗂️ Sections & Content

### 1. Hero Section (`#hero`)
- Full-viewport intro
- Large heading: `"Hi, I'm Abhishek Kalimath"`
- Subtitle: `"AI & Data Science Student · Full Stack Developer · Hackathon Builder"`
- Short bio: `"3rd year B.Tech student at PES Modern College of Engineering, building real-world systems in fraud detection, blood donation, and AI-powered welfare tools."`
- CTA Buttons: `[View Projects]` `[Download Resume]`
- Animated typing effect or subtle background grid
- Social links: GitHub, LinkedIn, Email

### 2. About Section (`#about`)
- Two-column layout: left = text, right = skills radar or stat cards
- Content:
  - Currently pursuing AI & DS at PES Modern College, Pune
  - Passionate about full-stack development, graph algorithms, data visualization
  - Hackathon enthusiast — top finishes at national-level events
  - CGPA: 8.52 | Batch: 2024–2028
- Relevant Coursework chips: Data Structures & Algorithms, Computer Networks, Artificial Intelligence, Operating Systems, Object Oriented Programming, Data Science

### 3. Projects Section (`#projects`)

#### Project 1: Fraud Netra – Financial Fraud Detection System
- **Tags**: React, Node.js, Express, Graphs, Visualization
- **Date**: Jan 2026
- **GitHub link**: yes
- **Description**: Web-based Financial Forensics Engine that detects money muling networks using graph-based pattern detection
- **Bullet points**:
  - Detection of circular fund routing, smurfing (fan-in/fan-out), and layered shell account chains
  - Processed datasets up to 10K transactions with optimized backend logic under strict time constraints
  - Interactive 2D and 3D network visualizations to highlight suspicious accounts and fraud rings
  - Downloadable JSON reports with risk scoring for identified accounts
- **Highlight badge**: 🏆 Built at RIFT 2026 Hackathon

#### Project 2: BloodConnect – Blood Donor Management System
- **Tags**: React 19, Firebase Auth, Firestore, Leaflet
- **Date**: Dec 2025
- **GitHub link**: yes
- **Description**: Web-based blood donor management system enabling real-time donor registration, eligibility validation, and availability tracking
- **Bullet points**:
  - Secure authentication using Firebase Auth + Firestore-backed donor profile storage
  - Interactive donor map using Leaflet and React-Leaflet for location-based visualization
  - Availability management with eligibility checks (90-day donation gap validation)
  - Toast-based real-time notifications for user feedback and action handling

### 4. Skills Section (`#skills`)

Organize into categories with visual badges/bars:

| Category | Technologies |
|---|---|
| Languages | Python, Java, C, C++, JavaScript, SQL |
| Frontend | React.js, HTML5, CSS3, Bootstrap |
| Backend | Node.js, Express.js, REST APIs |
| Databases | MongoDB, Firebase Firestore |
| Python Libraries | NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn |
| Tools & Platforms | Git, GitHub, VS Code, Google Cloud Platform, Vercel |
| Technologies | Firebase Authentication, Leaflet, Graph Algorithms, Data Visualization |

### 5. Leadership / Extracurricular (`#achievements`)

#### RIFT 2026 Hackathon – Team Lead
- **Date**: Jan 2026 | India
- National-Level Hackathon Participant
- Shortlisted among Top 2000 teams out of 8000+ nationwide registrations
- Led 3-member team to build "Fraud Netra", real-time financial fraud detection system
- Designed architecture and optimized backend to process 10K+ transactions under strict time constraints (10s)
- Coordinated task allocation, debugging, and final deployment in a 24-hour hackathon window

#### Pragyantra Hackathon – Team Lead
- **Date**: April 2026 | India
- National-Level Hackathon Participant
- Led 3-member team to build "SaarthiYantra" — AI-powered welfare scheme discovery engine for persons with disabilities
- Designed and implemented rule-based eligibility matching and scoring system (0–100) achieving 80% precision in recommendations
- Full-stack architecture using React, Node.js, Express with multilingual AI explanations via Groq API
- Offline support using Service Workers + PDF document generation for improved accessibility

### 6. Contact Section (`#contact`)
- Heading: `"Let's Build Something Together"`
- Contact form: Name, Email, Message (POST to Express backend → email or store)
- Direct links: Email button, LinkedIn, GitHub
- Location: Pune, Maharashtra, India

---

## 🗃️ Folder Structure

```
abhishek-portfolio/
├── client/                        # React + Vite frontend
│   ├── public/
│   │   ├── resume.pdf             # Downloadable resume
│   │   └── favicon.ico
│   ├── src/
│   │   ├── assets/                # Images, icons, logos
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── ProjectCard.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Achievements.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Footer.jsx
│   │   ├── styles/
│   │   │   ├── global.css         # CSS variables, reset, base
│   │   │   ├── navbar.css
│   │   │   ├── hero.css
│   │   │   ├── about.css
│   │   │   ├── projects.css
│   │   │   ├── skills.css
│   │   │   ├── achievements.css
│   │   │   ├── contact.css
│   │   │   └── footer.css
│   │   ├── data/
│   │   │   └── portfolioData.js   # All static content: projects, skills, achievements
│   │   ├── hooks/
│   │   │   └── useScrollReveal.js # Intersection Observer scroll animation hook
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                        # Node.js + Express backend
│   ├── routes/
│   │   └── contact.js             # POST /api/contact
│   ├── middleware/
│   │   └── validateContact.js     # Input validation middleware
│   ├── .env                       # EMAIL_USER, EMAIL_PASS, PORT
│   ├── index.js                   # Express entry point
│   └── package.json
│
├── context.md                     # THIS FILE — agent reference
└── README.md
```

---

## 🔌 API Endpoints (Express Backend)

### `POST /api/contact`
Receives contact form submissions and sends email notification.

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "message": "string"
}
```

**Response:**
```json
{ "success": true, "message": "Message received!" }
```

**Implementation**: Use `nodemailer` to forward messages to `abhishekkalimath08@gmail.com`. Store `.env` keys: `EMAIL_USER`, `EMAIL_PASS`, `PORT=5000`.

---

## ⚙️ Tech Config Notes

### Vite Config (`vite.config.js`)
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:5000'  // proxy to Express backend
    }
  }
})
```

### Environment Variables
- **Server** (`server/.env`): `PORT=5000`, `EMAIL_USER=`, `EMAIL_PASS=`
- **Client**: No `.env` needed (all content is static in `portfolioData.js`)

---

## 🎨 CSS Design System (`global.css`)

```css
:root {
  --bg-primary: #0a0a0f;
  --bg-secondary: #10101a;
  --bg-card: #14141f;
  --accent: #00e5ff;
  --accent-soft: rgba(0, 229, 255, 0.1);
  --accent-glow: 0 0 20px rgba(0, 229, 255, 0.3);
  --text-primary: #f0f0f0;
  --text-secondary: #9ca3af;
  --text-muted: #6b7280;
  --border: rgba(255, 255, 255, 0.08);
  --radius: 12px;
  --font-display: 'JetBrains Mono', monospace;
  --font-body: 'Sora', sans-serif;
  --transition: 0.3s ease;
  --max-width: 1100px;
}
```

---

## 🚀 Build & Run Steps

### Step 1: Initialize Project
```bash
mkdir abhishek-portfolio && cd abhishek-portfolio
mkdir client server
```

### Step 2: Setup React + Vite (Frontend)
```bash
cd client
npm create vite@latest . -- --template react
npm install
```

### Step 3: Setup Express (Backend)
```bash
cd ../server
npm init -y
npm install express cors dotenv nodemailer
npm install --save-dev nodemon
```
Add to `server/package.json` scripts:
```json
"scripts": {
  "dev": "nodemon index.js",
  "start": "node index.js"
}
```

### Step 4: Install Google Fonts (in `index.html`)
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Sora:wght@300;400;600;700&display=swap" rel="stylesheet">
```

### Step 5: Build Order
Build components in this order:
1. `global.css` — design tokens, reset, scroll behavior
2. `portfolioData.js` — all static data
3. `Navbar.jsx` + `navbar.css` — fixed nav with smooth scroll
4. `Hero.jsx` + `hero.css` — typing animation, CTA buttons
5. `About.jsx` + `about.css` — bio + coursework chips
6. `Projects.jsx` + `ProjectCard.jsx` + `projects.css`
7. `Skills.jsx` + `skills.css` — categorized skill badges
8. `Achievements.jsx` + `achievements.css` — hackathon timeline
9. `Contact.jsx` + `contact.css` — form + Express POST
10. `Footer.jsx` + `footer.css`
11. `server/index.js` + `routes/contact.js`

### Step 6: Run Development Servers
```bash
# Terminal 1 — Backend
cd server && npm run dev

# Terminal 2 — Frontend
cd client && npm run dev
```
Frontend: `http://localhost:5173`  
Backend: `http://localhost:5000`

### Step 7: Deploy (Optional)
- **Frontend**: Deploy `client/` to **Vercel** (`npm run build` → dist folder)
- **Backend**: Deploy `server/` to **Railway** or **Render** (free tier)
- Update Vite proxy to production server URL before deploying

---

## 📝 `portfolioData.js` Structure Reference

```js
export const personalInfo = { name, email, phone, linkedin, github, location }
export const education = { college, degree, cgpa, year }
export const projects = [ { id, title, subtitle, tags, date, github, description, bullets, highlight } ]
export const skillCategories = [ { label, skills: [] } ]
export const achievements = [ { title, role, date, location, type, bullets } ]
export const coursework = []
```

---

## 🤖 Agent Instructions

When building this project:
1. **Always refer to this file** for content, data, and design direction
2. **Do not invent data** — use only what's defined above
3. **Custom CSS only** — no Tailwind, no styled-components, no MUI
4. **JavaScript only** — no TypeScript
5. **Each component gets its own CSS file** in `src/styles/`
6. **All static data lives in `portfolioData.js`** — components import from there
7. **Scroll animations** use the `useScrollReveal` hook (IntersectionObserver)
8. **Contact form** POSTs to `http://localhost:5000/api/contact`
9. **Resume download** links to `public/resume.pdf`
10. Keep components **focused and single-responsibility**