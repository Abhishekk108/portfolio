# 📄 Resume Upload Guide

## Where to Place Your Resume

Your resume should be placed in the **`client/public/`** folder with the filename **`resume.pdf`**

### Step-by-Step Instructions

#### Option 1: Manual Upload (Recommended)
1. **Prepare your resume**:
   - Make sure it's in PDF format
   - Name it exactly: `resume.pdf`
   - Recommended size: Under 5MB for fast downloads

2. **Navigate to the folder**:
   ```
   your-portfolio/
   └── client/
       └── public/
           └── resume.pdf  ← Place your file here
   ```

3. **Copy your resume**:
   - Copy your `resume.pdf` file
   - Paste it into `client/public/` folder
   - Replace the existing file if there's a placeholder

4. **Verify the file**:
   - File location: `client/public/resume.pdf`
   - File name: Must be exactly `resume.pdf` (lowercase)
   - File format: PDF only

#### Option 2: Using Command Line

**Windows (PowerShell):**
```powershell
# Navigate to your project
cd path\to\your-portfolio

# Copy your resume to the public folder
Copy-Item "C:\path\to\your\resume.pdf" -Destination "client\public\resume.pdf"
```

**Mac/Linux (Terminal):**
```bash
# Navigate to your project
cd path/to/your-portfolio

# Copy your resume to the public folder
cp ~/path/to/your/resume.pdf client/public/resume.pdf
```

## How It Works

### Download Locations in Your Portfolio

Your resume is downloadable from **3 places**:

1. **Navbar** (Top right)
   - "Resume" button
   - Always visible while scrolling

2. **Hero Section** (First section)
   - "Download Resume" button
   - Large, prominent CTA button

3. **Footer** (Bottom of page)
   - Quick access link

### Technical Details

The resume is served as a **static file** from the public folder:
- URL: `http://localhost:5173/resume.pdf` (development)
- URL: `https://yourdomain.com/resume.pdf` (production)

When users click the download button:
```jsx
<a href="/resume.pdf" download>
  Download Resume
</a>
```

The browser will:
1. Fetch the file from `/public/resume.pdf`
2. Prompt the user to download it
3. Save it as `resume.pdf` on their device

## File Requirements

### ✅ Recommended Specifications

| Property | Recommendation |
|----------|----------------|
| **Format** | PDF only |
| **Filename** | `resume.pdf` (lowercase) |
| **Size** | Under 5MB (ideally 1-2MB) |
| **Pages** | 1-2 pages recommended |
| **Orientation** | Portrait (standard) |
| **Quality** | High resolution, readable text |

### ❌ Common Mistakes to Avoid

- ❌ Wrong filename: `Resume.pdf`, `RESUME.PDF`, `my-resume.pdf`
- ❌ Wrong format: `.docx`, `.doc`, `.txt`
- ❌ Wrong location: `client/src/`, `client/`, `public/`
- ❌ Too large: Over 10MB (slow downloads)

## Testing Your Resume

### Local Testing (Development)

1. **Start your development server**:
   ```bash
   cd client
   npm run dev
   ```

2. **Test the direct URL**:
   - Open browser: `http://localhost:5173/resume.pdf`
   - Your resume should display/download

3. **Test the download buttons**:
   - Click "Resume" in navbar
   - Click "Download Resume" in hero section
   - Both should download your PDF

### Production Testing (After Deployment)

1. **Direct URL**:
   - Visit: `https://yourdomain.com/resume.pdf`
   - Should display/download your resume

2. **Download buttons**:
   - Test all three locations (navbar, hero, footer)
   - Verify the correct file downloads

## Updating Your Resume

### When You Need to Update

To update your resume later:

1. **Replace the file**:
   - Delete old `client/public/resume.pdf`
   - Add new `resume.pdf` with same name

2. **No code changes needed**:
   - The links automatically point to the new file
   - No need to update any component files

3. **Clear browser cache** (if testing):
   ```
   Hard refresh: Ctrl+Shift+R (Windows)
   Hard refresh: Cmd+Shift+R (Mac)
   ```

4. **Redeploy** (if already in production):
   - Rebuild: `npm run build`
   - Deploy the new build

## File Structure Reference

```
your-portfolio/
├── client/
│   ├── public/              ← Static files folder
│   │   ├── favicon.ico
│   │   └── resume.pdf       ← YOUR RESUME GOES HERE
│   ├── src/
│   │   ├── components/
│   │   └── ...
│   └── package.json
└── server/
```

## Troubleshooting

### Resume Not Downloading?

**Problem**: 404 error when clicking download
- ✅ Check file exists: `client/public/resume.pdf`
- ✅ Check filename is exactly: `resume.pdf` (lowercase)
- ✅ Restart dev server: `npm run dev`

**Problem**: Wrong file downloads
- ✅ Clear browser cache
- ✅ Check you replaced the correct file
- ✅ Hard refresh: Ctrl+Shift+R

**Problem**: File too large / slow download
- ✅ Compress your PDF (use online tools)
- ✅ Aim for under 2MB
- ✅ Remove unnecessary images/graphics

### Resume Not Displaying in Browser?

Some browsers display PDFs, others download them directly. This is normal browser behavior.

To force download (already implemented):
```jsx
<a href="/resume.pdf" download>
```

## Alternative: Using Google Drive or Dropbox

If you prefer hosting your resume externally:

### Google Drive Method

1. **Upload to Google Drive**
2. **Get shareable link**:
   - Right-click file → Share
   - Change to "Anyone with the link"
   - Copy link

3. **Update the code**:
   ```jsx
   // In Navbar.jsx, Hero.jsx
   <a 
     href="https://drive.google.com/file/d/YOUR_FILE_ID/view" 
     target="_blank"
     rel="noopener noreferrer"
   >
     Resume
   </a>
   ```

### Dropbox Method

1. **Upload to Dropbox**
2. **Get public link**
3. **Update the code** (same as above)

**Note**: Local hosting (public folder) is recommended for:
- ✅ Faster loading
- ✅ No external dependencies
- ✅ Works offline
- ✅ Better privacy control

## Security & Privacy

### Public Access
- Your resume will be **publicly accessible**
- Anyone with the link can download it
- This is normal for portfolio websites

### What to Include/Exclude
- ✅ Include: Name, email, phone, LinkedIn, GitHub
- ✅ Include: Education, experience, skills
- ❌ Exclude: Full address (city/state is fine)
- ❌ Exclude: Sensitive personal information
- ❌ Exclude: References (provide on request)

## Quick Checklist

Before going live:
- [ ] Resume is in PDF format
- [ ] File is named exactly `resume.pdf`
- [ ] File is in `client/public/` folder
- [ ] File size is under 5MB
- [ ] Tested direct URL: `http://localhost:5173/resume.pdf`
- [ ] Tested navbar download button
- [ ] Tested hero section download button
- [ ] Content is up-to-date and error-free
- [ ] No sensitive information included

## Summary

**📍 Location**: `client/public/resume.pdf`  
**📝 Format**: PDF only  
**💾 Size**: Under 5MB recommended  
**🔗 Access**: 3 download buttons (navbar, hero, footer)  
**🔄 Updates**: Just replace the file, no code changes needed

---

**Ready to upload?** Just place your `resume.pdf` in `client/public/` and you're done! 🎉
