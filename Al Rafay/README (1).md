# Al Rafay Academy - Premium Online Quran Learning Platform

A world-class, accessible, and high-converting website for Al Rafay Academy's online Quran education services.

## 🎨 Design Specifications

### Color Palette
```css
--emerald-primary: #047857  /* Primary brand color */
--emerald-dark: #065f46     /* Dark accent */
--emerald-light: #10b981    /* Light accent */
--gold-accent: #D4AF37      /* Gold highlights */
--gold-light: #F4E4BC       /* Light gold */
--neutral-50: #FAFAFA       /* Background */
--neutral-100: #F5F5F5      /* Secondary background */
--neutral-800: #262626      /* Text primary */
--white: #FFFFFF            /* White */
```

### Typography
- **Body Text**: Poppins (300, 400, 500, 600, 700, 800)
- **Headings**: Merriweather (300, 400, 700, 900)
- **Arabic/Brand**: Cairo (300, 400, 600, 700, 800)

## 🚀 Deployment Instructions

### Prerequisites
- Node.js 18+ 
- Vercel CLI (recommended) or Netlify CLI
- Google Form with proper entry IDs mapped
- SendGrid API key for email notifications
- Admin email address

### Environment Variables

Create a `.env` file with the following:

```env
# SendGrid Configuration
SENDGRID_API_KEY=your_sendgrid_api_key_here
SENDGRID_FROM_EMAIL=noreply@alrafayacademy.com
ADMIN_EMAIL=admin@alrafayacademy.com

# Google Form Configuration
GOOGLE_FORM_ID=1FAIpQLSdGHdaCBmV5G1062qjhNcM6v9Z723EzD4Xwm2dmDz5-xuJExg
GOOGLE_FORM_ENTRY_NAME=entry.123456789
GOOGLE_FORM_ENTRY_EMAIL=entry.987654321
GOOGLE_FORM_ENTRY_PHONE=entry.456789123
GOOGLE_FORM_ENTRY_COURSE=entry.789123456
GOOGLE_FORM_ENTRY_TIME=entry.321654987
GOOGLE_FORM_ENTRY_MESSAGE=entry.654987321

# Optional: Airtable for CRM
AIRTABLE_API_KEY=your_airtable_key
AIRTABLE_BASE_ID=your_base_id
AIRTABLE_TABLE_NAME=Admissions
```

### Finding Google Form Entry IDs

1. Open your Google Form in edit mode
2. Click "Preview" (eye icon)
3. Open browser Developer Tools (F12)
4. Go to Network tab
5. Fill out one field and submit
6. Look for the `formResponse` request
7. In the payload, find `entry.XXXXXXX` for each field
8. Map these to your form fields in `.env`

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Set environment variables in Vercel dashboard
# Project Settings > Environment Variables
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod

# Set environment variables in Netlify dashboard
# Site Settings > Environment Variables
```

## 📁 Project Structure

```
al-rafay-academy/
├── index.html              # Home page
├── admission.html          # Multi-step admission form
├── courses.html            # Courses listing
├── tutors.html            # Tutors profiles
├── testimonials.html      # Student testimonials
├── about.html             # About page
├── contact.html           # Contact page
├── faq.html               # FAQ page
├── blog.html              # Blog/Resources
├── privacy.html           # Privacy policy
├── terms.html             # Terms of service
├── schedule.html          # Class schedule
├── api/
│   └── submit-admission.js # Serverless admission handler
├── vercel.json            # Vercel configuration
├── netlify.toml           # Netlify configuration
├── package.json           # Dependencies
└── README.md              # This file
```

## 🔌 Serverless API

### `/api/submit-admission.js`

Handles admission form submissions:
- Validates input data server-side
- Forwards to Google Forms (no new tab)
- Sends confirmation email to applicant via SendGrid
- Sends notification email to admin
- Optional: Saves to Airtable CRM

## ✅ QA Checklist

### Accessibility (WCAG AA)
- [ ] All images have alt text
- [ ] Semantic HTML5 elements used
- [ ] ARIA labels on interactive elements
- [ ] Keyboard navigation works everywhere
- [ ] Focus indicators visible
- [ ] Skip to main content link
- [ ] Sufficient color contrast (4.5:1 minimum)
- [ ] Reduced motion fallback implemented

### SEO
- [ ] Meta description on all pages
- [ ] Semantic heading hierarchy (H1 > H2 > H3)
- [ ] Schema.org markup for courses
- [ ] Open Graph tags for social sharing
- [ ] Sitemap.xml generated
- [ ] Robots.txt configured
- [ ] Mobile-friendly (Google Mobile Test)
- [ ] Page speed optimized (< 3s load time)

### Functionality
- [ ] All navigation links work
- [ ] Admission form validates properly
- [ ] Form submission doesn't open new tab
- [ ] Confirmation email sent to applicant
- [ ] Admin notification sent
- [ ] Google Form receives data
- [ ] Mobile menu toggles correctly
- [ ] WhatsApp button works
- [ ] All CTAs lead to admission page
- [ ] Cross-browser tested (Chrome, Firefox, Safari, Edge)

### Performance
- [ ] Images optimized and lazy-loaded
- [ ] CSS minified in production
- [ ] JavaScript minified in production
- [ ] Fonts preloaded
- [ ] No console errors
- [ ] Lighthouse score > 90

## 🎓 Course Schema.org Markup

Each course page includes structured data:

```json
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Tajweed Course",
  "description": "Master Quranic recitation with proper Tajweed rules",
  "provider": {
    "@type": "Organization",
    "name": "Al Rafay Academy",
    "sameAs": "https://alrafayacademy.com"
  },
  "offers": {
    "@type": "Offer",
    "category": "Online Course"
  }
}
```

## 📧 Email Templates

### Confirmation Email (to applicant)
Subject: "Welcome to Al Rafay Academy - Application Received"

### Admin Notification
Subject: "New Admission Application - [Student Name]"

## 🔒 Security

- Input validation on both client and server
- XSS protection via escaping
- CORS properly configured
- Rate limiting on API endpoints
- HTTPS enforced
- No sensitive data in client code

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px
- Large Desktop: > 1400px

## 🎭 Animation Guidelines

- Page load: Fade in hero content (1s ease)
- Scroll: Fade in cards on intersection (0.6s ease)
- Hover: Transform scale/translate (0.3s ease)
- Focus: Outline visible (2px solid, 4px offset)
- Reduced motion: All animations < 0.01ms

## 📞 Contact Information

**Al Rafay Academy**
- Address: Chota Chok, China Market, Dhoke Hassu, Rawalpindi
- Phone: 03125228265, 03185453185
- Email: info@alrafayacademy.com
- WhatsApp: +92 312 5228265

## 🛠️ Tech Stack

- **Frontend**: Pure HTML5, CSS3, Vanilla JavaScript
- **Fonts**: Google Fonts (Poppins, Cairo, Merriweather)
- **Icons**: Font Awesome 6.4
- **Forms**: Custom multi-step with localStorage persistence
- **Backend**: Serverless Functions (Vercel/Netlify)
- **Email**: SendGrid API
- **CRM**: Optional Airtable integration
- **Hosting**: Vercel (primary), Netlify (alternative)
- **Analytics**: Google Analytics 4 (optional)

## 📄 License

© 2024 Al Rafay Academy. All Rights Reserved.
