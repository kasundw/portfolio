# Kasun Dweerasinghe — Portfolio Website

## 📁 File Structure
```
portfolio/
├── index.html       ← Main HTML file
├── style.css        ← All styles (dark/light mode, responsive)
├── script.js        ← All JavaScript (animations, form, typewriter)
├── README.md        ← This file
└── images/
    ├── profile.jpg  ← Hero section photo (recommended: 500×500px, square)
    ├── about.jpg    ← About section photo (recommended: 600×800px, portrait)
    ├── project1.jpg ← Project screenshots (recommended: 800×450px, 16:9)
    ├── project2.jpg
    ├── project3.jpg
    ├── project4.jpg
    ├── project5.jpg
    └── project6.jpg
```

## 🚀 Getting Started
1. Add your photos to the `images/` folder (see sizes above)
2. Open `index.html` in a browser — it works without any build step
3. To go live: upload all files to your web host (Netlify, Vercel, cPanel, etc.)

## ✉️ Email Form Setup (EmailJS)
1. Sign up free at https://www.emailjs.com
2. Add an Email Service (Gmail recommended)
3. Create an Email Template with variables:
   - `{{from_name}}` — sender name
   - `{{from_email}}` — sender email
   - `{{message}}` — message body
4. In `script.js`, replace:
   ```js
   const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';
   const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';
   const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
   ```
   > Without EmailJS setup, the form falls back to opening the user's mail client.

## 🔗 Update Your Links
In `index.html`, search and replace placeholder URLs:
- GitHub: `https://github.com/` → your GitHub profile
- LinkedIn: `https://linkedin.com/` → your LinkedIn profile
- Facebook: `https://facebook.com/` → your Facebook profile
- Project links: update `href="#"` on each Live Demo / Source Code button

## 🌙 Dark/Light Mode
- Defaults to the visitor's OS preference
- Toggle saved to `localStorage`
- Toggle button in the top navigation bar

## 📱 Responsive Breakpoints
- Desktop: 900px+
- Tablet: 768px – 900px
- Mobile: <480px
