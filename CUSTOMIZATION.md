# 🎨 Customization Guide

Complete guide to customize the portfolio for your own use.

## 📝 Quick Customization Steps

### Step 1: Update Personal Information

Open `public/index.html` and find these sections:

#### Hero Section (Around line 295+)
```javascript
// Change the name
<h1>
    YOUR_FIRST_NAME<br/>
    <span>YOUR_LAST_NAME</span>
</h1>

// Change subtitle and description
<p className="hero-subtitle">Your Title | Your Specialty | Your Value</p>
<p className="hero-description">Your professional description here</p>
```

#### Contact Information (Around line 295-303)
```javascript
const handleWhatsApp = () => {
    window.open('https://wa.me/YOUR_NUMBER_HERE', '_blank');
};

const handleEmail = () => {
    window.location.href = 'mailto:YOUR_EMAIL@example.com';
};

const handleInstagram = () => {
    window.open('https://instagram.com/YOUR_HANDLE', '_blank');
};
```

### Step 2: Update Skills

Find the `skillCategories` array (around line 167):

```javascript
const skillCategories = [
    {
        title: 'Frontend',
        icon: '🎨',
        skills: ['YOUR', 'SKILLS', 'HERE']
    },
    // Add more categories...
];
```

### Step 3: Update Projects

Find the `projects` array (around line 214):

```javascript
const projects = [
    {
        title: 'Your Project Name',
        description: 'Your detailed project description',
        icon: '💡' // Use emoji or icon
    },
    // Add more projects...
];
```

### Step 4: Update About Section

Find `AboutSection()` function (around line 129):

```javascript
<p>
    Your professional bio here. Talk about your <span className="about-highlight">experience</span> 
    and <span className="about-highlight">approach</span> to development.
</p>
```

### Step 5: Update Benefits

Find the `benefits` array (around line 240):

```javascript
const benefits = [
    { 
        icon: '✨', 
        title: 'Your Benefit', 
        description: 'Description of your benefit' 
    },
    // Add more benefits...
];
```

## 🎨 Color Customization

### Method 1: CSS Variables (Recommended)

Find the main CSS section and update these colors:

```css
:root {
    --primary: #1a1a1a;      /* Dark charcoal */
    --accent: #d4af37;       /* Luxury gold */
    --background: #ffffff;    /* Pure white */
    --secondary: #f8f8f8;    /* Light grey */
}
```

### Method 2: Direct CSS Update

Search for these color values and replace:
- `#1a1a1a` → Primary color
- `#d4af37` → Accent color
- `#ffffff` → Background
- `#f8f8f8` → Secondary background

### Color Palette Examples

**Professional Blue Theme:**
```css
--primary: #0a3d62;      /* Deep blue */
--accent: #3498db;       /* Bright blue */
--background: #ecf0f1;   /* Light grey-blue */
```

**Modern Purple Theme:**
```css
--primary: #2d3436;      /* Dark grey */
--accent: #a29bfe;       /* Soft purple */
--background: #f5f6fa;   /* Lavender white */
```

**Vibrant Orange Theme:**
```css
--primary: #2d3436;      /* Dark grey */
--accent: #ff7675;       /* Coral orange */
--background: #fff5f5;   /* Soft pink */
```

## 🔤 Font Customization

### Current Fonts:
- **Headings:** Playfair Display (serif, elegant)
- **Body:** Poppins (sans-serif, modern)

### Change Fonts:

1. Find the font import (around line 17):
```html
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONT:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

2. Update CSS (search for font-family):
```css
.hero h1 {
    font-family: 'YOUR_FONT', serif;
}

body {
    font-family: 'YOUR_FONT', sans-serif;
}
```

### Recommended Font Combinations:

**Modern Minimal:**
- Headings: Inter
- Body: Inter

**Professional Classic:**
- Headings: Merriweather
- Body: Roboto

**Luxury Elegant:**
- Headings: Playfair Display (current)
- Body: Lato

**Creative Bold:**
- Headings: Montserrat
- Body: Open Sans

## 🖼️ Add Custom Images

### For About Section:
Replace the emoji placeholder with a real image:

```javascript
<div className="about-image">
    <img src="/images/your-photo.jpg" alt="About Me" />
</div>
```

Then update CSS:
```css
.about-image {
    background: transparent;
}

.about-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 20px;
}
```

### For Project Cards:
```javascript
<div className="project-image">
    <img src="/images/project-preview.jpg" alt="Project" />
</div>
```

## ✍️ Update Meta Tags (SEO)

Find the `<head>` section and update:

```html
<title>YOUR NAME | Your Title</title>

<meta name="description" content="Your professional description">
<meta name="keywords" content="Your, Keywords, Here">
<meta name="author" content="Your Name">

<meta property="og:title" content="Your Name - Your Title">
<meta property="og:description" content="Your description">
<meta property="og:type" content="website">
```

## 🎯 Add Social Links

Update `config.json`:

```json
"social": {
    "linkedin": "https://linkedin.com/in/yourprofile",
    "twitter": "https://twitter.com/yourhandle",
    "github": "https://github.com/yourprofile",
    "dribbble": "https://dribbble.com/yourprofile"
}
```

## 📊 Add Analytics

Add Google Analytics to `<head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_GA_ID');
</script>
```

## 🎬 Customize Animations

### Change Animation Speed:

Find AOS initialization:
```javascript
AOS.init({
    duration: 800,  // Change this (in milliseconds)
    offset: 100,    // Change this
    once: false     // Set to true to animate only once
});
```

### Disable Animations:

Comment out AOS.init():
```javascript
// AOS.init({...});
```

## 📱 Mobile Customization

### Adjust Breakpoints:

Find media queries and adjust values:
```css
@media (max-width: 768px) {
    /* Tablet styles */
}

@media (max-width: 480px) {
    /* Mobile styles */
}
```

## 🔘 Modify Button Styles

```css
.btn {
    padding: 0.9rem 2.5rem;      /* Change padding */
    border-radius: 50px;          /* Change border radius */
    font-size: 1rem;              /* Change font size */
}

.btn:hover {
    /* Change hover effects */
}
```

## 📧 Add Contact Form

Add to contact section:

```javascript
<form onSubmit={handleSubmit}>
    <input type="email" placeholder="Your Email" required />
    <textarea placeholder="Your Message"></textarea>
    <button type="submit" className="btn btn-primary">Send Message</button>
</form>
```

## 🎓 Add Certifications Section

Add new section:

```javascript
function CertificationsSection() {
    const certifications = [
        { title: 'Certification Name', issuer: 'Organization', date: '2024' },
    ];
    
    return (
        <section id="certifications">
            <h2 className="section-title">Certifications</h2>
            {/* List certifications */}
        </section>
    );
}
```

## 💼 Add Experience Timeline

Similar structure to certifications, but with employment history:

```javascript
const experience = [
    { company: 'Company Name', role: 'Your Role', period: '2023-Present' },
];
```

## 🏆 Add Testimonials Section

New section for client/colleague quotes:

```javascript
function TestimonialsSection() {
    const testimonials = [
        { quote: 'Great work!', author: 'Client Name', company: 'Company' },
    ];
    
    return (
        <section className="testimonials">
            {/* Display testimonials */}
        </section>
    );
}
```

## 📝 Update Footer

Find footer section:
```javascript
<p>© 2026 Your Name. All rights reserved. | Your tagline here</p>
```

## 🔄 Dark Mode (Optional)

Add toggle button and CSS:

```javascript
const [darkMode, setDarkMode] = useState(false);

useEffect(() => {
    if (darkMode) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
}, [darkMode]);
```

```css
body.dark-mode {
    background: #1a1a1a;
    color: #ffffff;
}
```

## ✅ Testing Your Changes

1. **Open file:** Double-click `public/index.html`
2. **Refresh:** Press F5 or Ctrl+R
3. **Test sections:** Click navbar links
4. **Test buttons:** Verify all interactions work
5. **Test mobile:** Right-click → Inspect → Toggle device toolbar (Ctrl+Shift+M)

## 🚀 Performance Tips

1. **Minimize CSS/JS** for faster loading
2. **Optimize images** to under 100KB each
3. **Lazy load images** for slow connections
4. **Use CDN** for third-party libraries
5. **Enable GZIP compression** on server

## 💡 Pro Customization Tips

- Use [Coolors.co](https://coolors.co) to generate color palettes
- Use [Google Fonts](https://fonts.google.com) for typography
- Use [Feathericons](https://feathericons.com) for clean SVG icons
- Use [Unsplash](https://unsplash.com) for free high-quality images
- Test with [PageSpeed Insights](https://pagespeed.web.dev)

## 🆘 Need Help?

Check these files:
- `README.md` - General information
- `DEPLOYMENT.md` - Deployment instructions
- `config.json` - Configuration data
- Browser Console (F12) - Error messages

---

**Make it your own!** ✨
