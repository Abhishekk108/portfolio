# 🚀 Quick Start Guide

Get your portfolio up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
# Install frontend dependencies
cd client
npm install

# Install backend dependencies
cd ../server
npm install
```

## Step 2: Setup Environment Variables

Create a `.env` file in the `server` directory:

```env
PORT=5000
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
NODE_ENV=development
```

### Getting Gmail App Password:
1. Go to your Google Account settings
2. Enable 2-Factor Authentication
3. Go to Security → 2-Step Verification → App passwords
4. Generate a new app password for "Mail"
5. Copy the 16-character password to your `.env` file

## Step 3: Add Your Resume

Place your resume PDF file at:
```
client/public/resume.pdf
```

## Step 4: Run the Application

Open **two terminal windows**:

### Terminal 1 - Backend Server
```bash
cd server
npm run dev
```
You should see: `Server listening on http://localhost:5000`

### Terminal 2 - Frontend Server
```bash
cd client
npm run dev
```
You should see: `Local: http://localhost:5173`

## Step 5: Open in Browser

Navigate to: **http://localhost:5173**

You should see your portfolio with all sections working!

## 🎨 Customization

### Update Personal Information
Edit `client/src/data/portfolioData.js`:
- Personal info (name, email, phone, links)
- Education details
- Projects
- Skills
- Achievements

### Change Colors
Edit `client/src/styles/global.css`:
```css
:root {
  --bg-primary: #0a0a0f;      /* Main background */
  --accent: #00e5ff;           /* Accent color */
  /* ... other colors */
}
```

### Update Content
All content is in `client/src/data/portfolioData.js` - just edit the JavaScript objects!

## 🧪 Testing the Contact Form

1. Make sure your `.env` file has correct Gmail credentials
2. Fill out the contact form on your portfolio
3. Click "Send Message"
4. Check your email inbox for the message

## 🐛 Troubleshooting

### Backend won't start
- Check if port 5000 is already in use
- Verify `.env` file exists in `server/` directory
- Run `npm install` in the server directory

### Frontend won't start
- Check if port 5173 is already in use
- Run `npm install` in the client directory
- Clear browser cache

### Contact form not working
- Verify Gmail App Password is correct
- Check backend console for error messages
- Ensure backend server is running

### Styles not loading
- Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser console for errors
- Verify all CSS files exist in `client/src/styles/`

## 📱 Mobile Testing

Test on mobile by:
1. Find your local IP address
2. Access `http://YOUR_IP:5173` from your phone
3. Make sure phone and computer are on same network

## 🚀 Ready to Deploy?

See the main README.md for deployment instructions to:
- **Frontend**: Vercel, Netlify, or GitHub Pages
- **Backend**: Render, Railway, or Heroku

## 📚 Next Steps

1. ✅ Test all sections and links
2. ✅ Update content with your information
3. ✅ Add your resume PDF
4. ✅ Test contact form
5. ✅ Customize colors if desired
6. ✅ Deploy to production

---

**Need help?** Check the full README.md or IMPLEMENTATION_SUMMARY.md for detailed information.
