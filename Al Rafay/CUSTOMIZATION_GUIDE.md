# 🎨 Al Rafay Academy - Customization Guide

This guide shows you **exactly where** to add your images, videos, and social media links in the website code.

---

## 📍 **1. ADD YOUR LOGO**

**Location:** Line ~1068 in `index.html`

**Look for this comment:**
```html
<!-- 
==========================================
🎨 ADD YOUR ACADEMY LOGO HERE
==========================================
Replace the icon below with your logo image
Recommended size: 180px x 60px (PNG with transparent background)

Example:
<div class="logo" onclick="showPage('home')">
    <img src="your-logo.png" alt="Al Rafay Academy" style="height: 60px;">
    <span>Al Rafay Academy</span>
</div>
==========================================
-->
```

**What to do:**
1. Replace `<i class="fas fa-book-quran"></i>` with `<img src="YOUR_LOGO.png" alt="Al Rafay Academy" style="height: 60px;">`
2. Upload your logo file to the same folder as index.html
3. Name it something like `logo.png` or `academy-logo.png`

---

## 📸 **2. ADD YOUR HERO IMAGE**

**Location:** Line ~1125 in `index.html`

**Look for this comment:**
```html
<!-- 
==========================================
📸 ADD YOUR HERO IMAGE HERE
==========================================
Replace the src with your own image
Recommended size: 800px x 600px (landscape orientation)
Supported formats: JPG, PNG, WebP
==========================================
-->
<img src="https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=800&h=600&fit=crop&q=80" alt="Quran Learning">
```

**What to do:**
1. Replace the Unsplash URL with your image: `<img src="hero-image.jpg" alt="Quran Learning">`
2. Use an image that shows students learning Quran or your academy
3. Recommended size: 800px x 600px

---

## 🎥 **3. ADD YOUR YOUTUBE VIDEO**

**Location:** Around line ~1346 in `index.html`

**Find this section:**
```html
<!-- Video Section -->
<section class="video-section" id="video">
    <div class="video-wrapper">
        <!-- Replace YOUR_VIDEO_ID with your actual YouTube video ID -->
        <iframe src="https://www.youtube.com/embed/YOUR_VIDEO_ID" allowfullscreen></iframe>
```

**What to do:**
1. Go to your YouTube video
2. Click "Share" → "Embed"
3. Copy the video ID from the URL. For example:
   - If your video URL is: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
   - Your video ID is: `dQw4w9WgXcQ`
4. Replace `YOUR_VIDEO_ID` with your actual video ID

**Example:**
```html
<iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" allowfullscreen></iframe>
```

---

## 👨‍🏫 **4. ADD YOUR TUTOR PHOTOS**

**Location:** Tutors page, around line ~1621 in `index.html`

**Find these sections (there are 4 tutors):**
```html
<div class="tutor-image">
    <img src="https://i.pravatar.cc/300?img=33" alt="Qari Muhammad Rafay">
</div>
```

**What to do:**
1. Take professional photos of your tutors (or use existing ones)
2. Recommended size: 300px x 300px (square)
3. Save them as `tutor1.jpg`, `tutor2.jpg`, `tutor3.jpg`, `tutor4.jpg`
4. Replace each tutor image URL:

```html
<!-- Tutor 1 -->
<img src="tutor1.jpg" alt="Qari Muhammad Rafay">

<!-- Tutor 2 -->
<img src="tutor2.jpg" alt="Ustadh Ahmed Hassan">

<!-- Tutor 3 -->
<img src="tutor3.jpg" alt="Ustadha Fatima Zahra">

<!-- Tutor 4 -->
<img src="tutor4.jpg" alt="Hafiz Usman Ali">
```

---

## 🌐 **5. ADD YOUR SOCIAL MEDIA LINKS**

**Location:** Footer section, around line ~2066 in `index.html`

**Find this code:**
```html
<div class="social-links">
    <a href="#"><i class="fab fa-facebook-f"></i></a>
    <a href="#"><i class="fab fa-twitter"></i></a>
    <a href="#"><i class="fab fa-instagram"></i></a>
    <a href="#"><i class="fab fa-youtube"></i></a>
</div>
```

**What to do:**
Replace `#` with your actual social media URLs:

```html
<div class="social-links">
    <a href="https://facebook.com/alrafayacademy" target="_blank"><i class="fab fa-facebook-f"></i></a>
    <a href="https://twitter.com/alrafayacademy" target="_blank"><i class="fab fa-twitter"></i></a>
    <a href="https://instagram.com/alrafayacademy" target="_blank"><i class="fab fa-instagram"></i></a>
    <a href="https://youtube.com/@alrafayacademy" target="_blank"><i class="fab fa-youtube"></i></a>
</div>
```

**Note:** Add `target="_blank"` to open links in new tabs

---

## 📷 **6. OPTIONAL: REPLACE COURSE IMAGES**

**Location:** Throughout the courses section

**Find these (multiple times):**
```html
<img src="https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=600&h=400&fit=crop&q=80" alt="Beginner Reading">
```

**What to do:**
1. Take photos of your actual classes or use Islamic-themed images
2. Recommended size: 600px x 400px
3. Replace Unsplash URLs with your images:

```html
<img src="course-beginner.jpg" alt="Beginner Reading">
<img src="course-tajweed.jpg" alt="Tajweed Course">
<img src="course-hifz.jpg" alt="Hifz Program">
```

---

## 📂 **FILE ORGANIZATION**

Create a folder structure like this:

```
your-website/
├── index.html
├── logo.png (180x60px)
├── hero-image.jpg (800x600px)
├── tutor1.jpg (300x300px)
├── tutor2.jpg (300x300px)
├── tutor3.jpg (300x300px)
├── tutor4.jpg (300x300px)
├── course-beginner.jpg (600x400px)
├── course-tajweed.jpg (600x400px)
├── course-hifz.jpg (600x400px)
└── images/
    └── (any additional images)
```

---

## ✅ **QUICK CHECKLIST**

Before going live, make sure you've:

- [ ] Added your academy logo
- [ ] Replaced hero image with your photo
- [ ] Added your YouTube video ID
- [ ] Uploaded tutor photos (all 4)
- [ ] Updated social media links (Facebook, Instagram, YouTube, Twitter)
- [ ] (Optional) Replaced course images
- [ ] (Optional) Updated tutor names and details to match your team
- [ ] Tested all images load correctly
- [ ] Tested YouTube video plays
- [ ] Tested social media links open correctly

---

## 🆘 **NEED HELP?**

### **How to find line numbers:**
1. Open `index.html` in a text editor like VS Code, Notepad++, or Sublime Text
2. Press `Ctrl + G` (Windows) or `Cmd + G` (Mac) to go to a specific line
3. Look for the comment blocks (they start with `<!--` and end with `-->`)

### **Image size recommendations:**
- **Logo:** 180px x 60px (PNG with transparent background)
- **Hero Image:** 800px x 600px (JPG or PNG)
- **Tutor Photos:** 300px x 300px (JPG, square, professional headshots)
- **Course Images:** 600px x 400px (JPG or PNG)
- **YouTube Thumbnail:** YouTube handles this automatically

### **Where to get free images:**
- [Unsplash](https://unsplash.com) - Free high-quality photos
- [Pexels](https://pexels.com) - Free stock photos
- [Pixabay](https://pixabay.com) - Free images

---

## 🎉 **YOU'RE DONE!**

Once you've made these changes, your website will be fully customized with your branding! 

**Remember to test everything before going live.**
