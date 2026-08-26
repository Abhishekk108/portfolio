# 🚀 Abhishek Kalimath - Portfolio Website

A modern, dark-themed developer portfolio showcasing projects, skills, and achievements. Built with React, Vite, Node.js, and Express with custom CSS styling.

## ✨ Features

- **Responsive Design**: Fully responsive across all devices
- **Dark Theme**: Modern dark aesthetic with neon-cyan accents
- **Smooth Animations**: Scroll reveal animations and hover effects
- **Contact Form**: Functional contact form with email integration
- **Single Page Application**: Smooth scroll navigation between sections
- **Custom CSS**: No frameworks - pure custom styling

## 🛠️ Tech Stack

### Frontend
- React 19
- Vite
- Custom CSS (no Tailwind or component libraries)
- JavaScript (no TypeScript)

### Backend
- Node.js
- Express.js
- Nodemailer (email functionality)
- CORS

## 📁 Project Structure

```
abhishek-portfolio/
├── client/                 # React frontend
│   ├── public/
│   │   ├── resume.pdf
│   │   └── favicon.ico
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── styles/         # Component-specific CSS
│   │   ├── data/           # Static content
│   │   ├── hooks/          # Custom React hooks
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── server/                 # Express backend
    ├── routes/
    ├── middleware/
    ├── index.js
    └── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/abhishekkalimath/portfolio.git
cd portfolio
```

2. **Install Frontend Dependencies**
```bash
cd client
npm install
```

3. **Install Backend Dependencies**
```bash
cd ../server
npm install
```

4. **Setup Environment Variables**

Create a `.env` file in the `server` directory:
```env
PORT=5000
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
NODE_ENV=development
```

**Note**: For Gmail, you need to use an [App Password](https://support.google.com/accounts/answer/185833) instead of your regular password.

### Running the Application

**Development Mode:**

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

The application will be available at:
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

### Building for Production

**Build Frontend:**
```bash
cd client
npm run build
```

The production-ready files will be in `client/dist/`

## 📧 Contact Form Setup

The contact form uses Nodemailer to send emails. To set it up:

1. Use a Gmail account
2. Enable 2-Factor Authentication
3. Generate an App Password
4. Add credentials to `.env` file

## 🎨 Customization

### Colors
Edit CSS variables in `client/src/styles/global.css`:
```css
:root {
  --bg-primary: #0a0a0f;
  --accent: #00e5ff;
  /* ... other variables */
}
```

### Content
Update portfolio data in `client/src/data/portfolioData.js`

## 📱 Sections

1. **Hero** - Introduction with animated typing effect
2. **About** - Education, bio, and coursework
3. **Projects** - Featured projects with details
4. **Skills** - Categorized technical skills
5. **Achievements** - Leadership and hackathon experiences
6. **Contact** - Contact form and social links
7. **Footer** - Quick links and social media

## 🌐 Deployment

### Frontend (Vercel)
```bash
cd client
npm run build
# Deploy the dist/ folder to Vercel
```

### Backend (Render/Railway)
- Deploy the `server/` directory
- Set environment variables in the hosting platform
- Update the Vite proxy configuration to point to production backend URL

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Abhishek Kalimath**
- Email: abhishekkalimath08@gmail.com
- LinkedIn: [linkedin.com/in/abhishek-kalimath-6779ba2ba](https://www.linkedin.com/in/abhishek-kalimath-6779ba2ba/)
- GitHub: [github.com/Abhishekk108](https://github.com/Abhishekk108)

## 🙏 Acknowledgments

- Font: JetBrains Mono & Sora from Google Fonts
- Icons: Custom SVG icons
- Inspiration: Modern developer portfolios

---

Built with ❤️ by Abhishek Kalimath
