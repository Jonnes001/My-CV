# Professional Portfolio Website

A complete, modern, responsive portfolio website for an ICT professional built with HTML5, CSS3, and JavaScript (no frameworks or backend required).

## 📁 Project Structure

```
Portfolio-Website/
│
├── index.html                    # Home page with hero section
├── profile.html                  # Professional profile
├── education.html                # Education & qualifications
├── skills.html                   # Technical & soft skills
├── projects.html                 # Project showcase
├── internship.html               # Work experience & internships
├── certifications.html           # Professional certifications
├── referees.html                 # Professional references
├── contact.html                  # Contact form & information
│
├── css/
│   ├── style.css                 # Main styles & layout
│   ├── animations.css            # Animation effects
│   └── responsive.css            # Mobile & responsive design
│
├── js/
│   ├── script.js                 # Core functionality
│   ├── typing.js                 # Typing animations
│   ├── scroll.js                 # Scroll effects & parallax
│   └── theme.js                  # Dark mode & theme management
│
├── images/
│   ├── profile.jpg               # Profile photo (add your image)
│   ├── background.jpg            # Background image
│   ├── projects/                 # Project screenshots
│   ├── certificates/             # Certificate images
│   └── icons/                    # Icon images
│
└── assets/
    └── Philip_Otieno_CV.pdf      # CV file for download
```

## 🚀 Quick Start

### Installation
1. Extract the files to your desired location
2. Open `index.html` in your web browser (no server required!)

### Adding Your Content

1. **Profile Image**: Replace `images/profile.jpg` with your photo
2. **Background Image**: Add your background to `images/background.jpg`
3. **CV File**: Replace `assets/Philip_Otieno_CV.pdf` with your CV
4. **Contact Information**: Update email, phone, and social links in all HTML files
5. **Project Images**: Add project screenshots to `images/projects/`

## 🎨 Features

✅ **Fully Responsive Design**
- Desktop, tablet, and mobile optimized
- Flexbox & CSS Grid layouts
- Touch-friendly navigation

✅ **Interactive Elements**
- Dark/Light mode toggle
- Smooth scroll animations
- Typing effect on hero section
- Animated progress bars
- Hover effects on cards
- Mobile hamburger menu

✅ **Professional Design**
- Modern color scheme (Blue & Teal)
- Glassmorphism cards
- Gradient backgrounds
- Professional typography
- Consistent spacing

✅ **Performance Optimized**
- Lightweight (no frameworks)
- Fast loading times
- Optimized animations
- SEO-friendly HTML

✅ **Accessibility**
- WCAG compliant
- Keyboard navigation
- High contrast mode
- Reduced motion support
- Semantic HTML

## 🛠️ Customization

### Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary: #2563EB;      /* Main blue color */
    --secondary: #0F172A;    /* Dark navy */
    --accent: #14B8A6;       /* Teal accent */
    --background: #F8FAFC;   /* Light background */
    --text: #1E293B;         /* Dark text */
}
```

### Typography
All text uses the "Poppins" font from Google Fonts. To change:
1. Update the font-family in `css/style.css`
2. Update the Google Fonts import in HTML files

### Content Updates
Each HTML file contains placeholder content that you can edit:
- Update contact information in footer
- Replace project descriptions
- Update skill percentages
- Add your internship details
- Include your certifications

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px to 1023px
- **Mobile**: Below 768px
- **Extra Small**: Below 480px

## 🌙 Dark Mode

The website includes a built-in dark mode toggle:
- Located in the navigation bar
- Preferences are saved to browser localStorage
- Respects system dark mode preferences
- Smooth transition between modes

## 📝 Pages Overview

### 1. **Home (index.html)**
- Hero section with profile photo
- Call-to-action buttons
- Animated typing effect
- Social media links
- Download CV button

### 2. **Profile (profile.html)**
- Professional summary
- Career objective
- Personal strengths
- Professional qualities
- Timeline layout

### 3. **Education (education.html)**
- Tertiary education (Diploma)
- Secondary education (KCSE)
- Timeline format
- Key modules listed

### 4. **Skills (skills.html)**
- Networking skills
- Programming languages
- Database management
- Operating systems
- Soft skills
- Animated progress bars

### 5. **Projects (projects.html)**
- Project cards with images
- Project descriptions
- Technologies used
- GitHub and demo links
- Hover animations

### 6. **Internship (internship.html)**
- Work experience timeline
- Responsibilities listed
- Skills gained
- Two internship positions

### 7. **Certifications (certifications.html)**
- Certificate cards
- Institution and status
- Certificate images
- Download options

### 8. **Referees (referees.html)**
- Professional references
- Contact information
- Phone and email links
- Position and institution

### 9. **Contact (contact.html)**
- Contact form with validation
- Contact information
- Social media links
- Google Maps placeholder

## 🔗 Navigation

All pages are linked together via the main navigation menu:
- Home
- Profile
- Education
- Skills
- Projects
- Internship
- Certifications
- Referees
- Contact

The navigation is **sticky** (stays at top) and **responsive** (hamburger menu on mobile).

## 💻 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📦 No Dependencies

This website uses **only HTML, CSS, and JavaScript**:
- No frameworks (React, Vue, etc.)
- No build tools (Webpack, Gulp, etc.)
- No package managers (npm, yarn, etc.)
- No server required

Simply open `index.html` in your browser!

## 📧 Contact Form

The contact form includes:
- Form validation
- Error messages
- Success notification
- Email input validation
- Message character limits

**Note**: To make the form functional, you'll need to integrate an email service like:
- EmailJS
- Formspree
- Netlify Forms
- Your own backend

## 🔐 Privacy & Security

- No tracking scripts
- No cookies (except localStorage for preferences)
- Form data is not sent anywhere by default
- All processing happens locally

## 📄 License

Free to use and modify for personal portfolio purposes.

## 🎯 Tips for Best Results

1. **Profile Photo**: Use a professional headshot (200x200px)
2. **Project Images**: Use high-quality screenshots (at least 300x250px)
3. **Content**: Keep descriptions concise and relevant
4. **Mobile Testing**: Test on real devices using your phone's browser
5. **Dark Mode**: Test both light and dark modes
6. **Links**: Update all social media and external links
7. **PDF CV**: Ensure your PDF file is properly formatted

## 🚀 Deployment

You can host this website for free on:
- **GitHub Pages**: Push to GitHub repo
- **Netlify**: Drag and drop your folder
- **Vercel**: Connect your GitHub repo
- **Any static hosting**: AWS S3, Google Cloud, Azure

No backend or database required!

## 📧 Support & Updates

For customization help or feature requests, ensure to:
1. Read all HTML files for content placeholders
2. Check CSS variables for easy theme customization
3. Review JavaScript files for available functions
4. Test on multiple devices and browsers

---

**Created**: 2024
**Version**: 1.0
**Status**: Ready to use & customize

Happy building! 🎉
