# Alumni Network Portal

A fully responsive static website for connecting alumni, sharing job opportunities, and building professional networks.

## 🎯 Project Overview

The Alumni Network Portal is a comprehensive digital platform designed to:
- ✅ Connect graduates and alumni globally
- ✅ Enable batchmate search and professional networking
- ✅ Provide a job board for career opportunities
- ✅ Facilitate mentorship and professional development
- ✅ Host networking events and community engagement

## 📋 Features

### Pages
- **Home (index.html)** — Hero section, features, statistics, testimonials, and call-to-action
- **About (about.html)** — Mission, vision, values, and embedded alumni networking video
- **Services (services.html)** — Job opportunities, registration, networking events, mentorship, and alumni directory
- **Contact (contact.html)** — Contact form with validation, location map, and support information

### Interactive Elements
- ✅ Sticky navigation bar with anchor links
- ✅ Contact form with real-time validation
- ✅ Scroll animations and parallax effects
- ✅ Responsive YouTube video embed
- ✅ Google Maps integration
- ✅ Social media links

### Design
- **Colors:** Primary: `#0d6efd` (Blue), Secondary: `#0a58ca` (Dark Blue)
- **Typography:** Poppins (headings), Inter (body text)
- **Framework:** Bootstrap 5.3.2
- **Icons:** Font Awesome 6.4.0
- **Animations:** CSS keyframes and scroll-triggered animations

## 📱 Responsiveness

Fully responsive design with breakpoints for:
- ✅ Desktop (1024px+)
- ✅ Tablet (641px - 1023px)
- ✅ Mobile (481px - 640px)
- ✅ Small Mobile (≤480px)

Mobile-first approach ensures optimal viewing on all devices.

## 🔍 SEO Optimization

- ✅ Semantic HTML5 structure
- ✅ Comprehensive meta tags (description, keywords, Open Graph, Twitter Card)
- ✅ Descriptive alt text on images
- ✅ Proper heading hierarchy
- ✅ Fast-loading optimized assets
- ✅ Mobile-friendly design (SEO best practice)

## 📂 File Structure

```
Alumini-portal/
├── index.html              # Home page
├── about.html              # About page
├── services.html           # Services page
├── contact.html            # Contact page
├── assets/
│   ├── css/
│   │   └── style.css      # Global styles
│   ├── js/
│   │   └── script.js     # JavaScript interactivity
│   └── images/            # Image assets folder
├── figma-assets/           # Wireframes + design spec
├── README.md               # This file
```

## 🚀 Deployment Guide

### Option 1: GitHub Pages (Recommended)

1. **Create a GitHub repository:**
   - Go to [github.com/new](https://github.com/new)
   - Name it `alumni-network-portal` or similar
   - Click "Create repository"

2. **Push your code:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Alumni Network Portal"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/alumni-network-portal.git
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to repository **Settings** → **Pages**
   - Select `main` branch as source
   - Click **Save**
   - Your site will be live at: `https://YOUR_USERNAME.github.io/alumni-network-portal`

### Option 2: Netlify

1. **Sign up at [netlify.com](https://netlify.com)**

2. **Deploy via drag & drop:**
   - Log in to Netlify
   - Drag and drop your project folder
   - Your site goes live instantly
   - Example URL: `https://random-name.netlify.app`

3. **Or connect GitHub:**
   - Click "Connect to Git"
   - Select your GitHub repository
   - Auto-deploys on every push to main

### Option 3: Vercel

1. **Sign up at [vercel.com](https://vercel.com)**

2. **Import project:**
   - Click "New Project"
   - Select your GitHub repository
   - Click "Deploy"
   - Live at: `https://project-name.vercel.app`

## 💻 Local Development

1. **Clone or download the project**

2. **Open in a browser:**
   - Double-click `index.html` to open locally
   - Or use a local server:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Python 2
     python -m SimpleHTTPServer 8000
     
     # Node.js (if installed)
     npx http-server
     ```

3. **Access at:** `http://localhost:8000`

## 📦 Dependencies

All dependencies are loaded via CDN (no installation needed):
- Bootstrap 5.3.2 CSS & JS
- Font Awesome 6.4.0
- Google Fonts (Poppins, Inter)

## ✨ Customization

### Change Colors
Edit CSS variables in `assets/css/style.css`:
```css
:root {
    --primary: #0d6efd;      /* Change this */
    --secondary: #0a58ca;    /* Change this */
}
```

### Change Fonts
Update Google Fonts link in HTML `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@600;700&display=swap" rel="stylesheet">
```

### Update Content
Edit text directly in HTML files:
- `index.html` — Home content
- `about.html` — About and video
- `services.html` — Service descriptions
- `contact.html` — Contact information

## 🎨 Design Features

- **Gradient backgrounds** for visual depth
- **Hover animations** on cards and buttons
- **Smooth scroll behavior** across the site
- **Parallax effects** on hero section
- **Icon animations** (bouncing service icons)
- **Form validation** with error messages
- **Accessibility features** (ARIA labels, semantic HTML)

## 📞 Contact

**Developer:** Chada Srija  
**Email:** alumni@portal.com  
**Phone:** +91 ***********

## 📄 License

This project is open-source. Feel free to modify and use as needed.

---

**Last Updated:** December 31, 2025  
**Version:** 1.0.0
