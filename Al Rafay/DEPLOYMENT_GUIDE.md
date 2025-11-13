# 🚀 Al Rafay Academy - Complete Deployment Guide

This guide will walk you through deploying your Al Rafay Academy website to Vercel with full functionality including the admission form, email notifications, and Google Forms integration.

## 📋 Prerequisites Checklist

Before you begin, make sure you have:

- [ ] Google Form created with the correct fields
- [ ] SendGrid account with API key
- [ ] Vercel account (free tier is sufficient)
- [ ] Node.js 18+ installed locally (for testing)
- [ ] Git installed

## 🔧 Step 1: Set Up Google Form

### 1.1 Create Your Google Form

1. Go to [Google Forms](https://forms.google.com)
2. Create a new form titled "Al Rafay Academy Admission"
3. Add the following fields **in this exact order**:

   - **Full Name** (Short answer, Required)
   - **Email** (Short answer, Required, Email validation)
   - **Phone / WhatsApp** (Short answer, Required)
   - **Select Course** (Multiple choice, Required)
     - Options: Beginner Reading, Tajweed, Hifz Program
   - **Preferred Time** (Multiple choice, Required)
     - Options: Morning, Afternoon, Evening, Flexible
   - **Message** (Paragraph, Optional)

### 1.2 Find Your Form ID

1. Click "Send" in your Google Form
2. Copy the form URL - it will look like:
   ```
   https://docs.google.com/forms/d/e/1FAIpQLSdGHdaCBmV5G1062qjhNcM6v9Z723EzD4Xwm2dmDz5-xuJExg/viewform
   ```
3. Extract the Form ID (the long string between `/d/e/` and `/viewform`)
4. Save this - you'll need it later

### 1.3 Find Entry IDs for Each Field

**Important:** This step is crucial for the serverless function to work!

1. Open your form in preview mode (eye icon)
2. Open browser Developer Tools:
   - Chrome/Edge: Press `F12` or `Ctrl+Shift+I` (Windows) / `Cmd+Option+I` (Mac)
   - Firefox: Press `F12` or `Ctrl+Shift+I` (Windows) / `Cmd+Option+I` (Mac)
3. Go to the **Network** tab
4. **Fill out each field** in your form with test data
5. Click **Submit**
6. In the Network tab, find and click on the request named `formResponse`
7. Click on the **Payload** or **Request** tab
8. Look for entries like:
   ```
   entry.123456789: John Doe
   entry.987654321: john@example.com
   entry.456789123: +1234567890
   ...
   ```
9. Map these entry IDs to their corresponding fields:
   - `entry.XXXXXX` next to your name = `GOOGLE_FORM_ENTRY_NAME`
   - `entry.XXXXXX` next to email = `GOOGLE_FORM_ENTRY_EMAIL`
   - `entry.XXXXXX` next to phone = `GOOGLE_FORM_ENTRY_PHONE`
   - `entry.XXXXXX` next to course = `GOOGLE_FORM_ENTRY_COURSE`
   - `entry.XXXXXX` next to time = `GOOGLE_FORM_ENTRY_TIME`
   - `entry.XXXXXX` next to message = `GOOGLE_FORM_ENTRY_MESSAGE`

10. **Write these down!** You'll need them in Step 4.

## 📧 Step 2: Set Up SendGrid

### 2.1 Create SendGrid Account

1. Go to [SendGrid](https://sendgrid.com) and sign up for a free account
2. Complete email verification
3. Complete sender authentication (important for deliverability)

### 2.2 Create API Key

1. In SendGrid dashboard, go to **Settings** > **API Keys**
2. Click **Create API Key**
3. Name it "Al Rafay Academy API"
4. Select **Full Access** permission
5. Click **Create & View**
6. **Copy the API key immediately** - you won't see it again!
7. Save it securely (you'll need it in Step 4)

### 2.3 Verify Sender Identity

1. Go to **Settings** > **Sender Authentication**
2. Click **Verify a Single Sender**
3. Fill in:
   - From Name: `Al Rafay Academy`
   - From Email: `noreply@alrafayacademy.com` (or your domain)
   - Reply To: `info@alrafayacademy.com`
4. Complete verification via email

**Note:** If using a custom domain, you'll need to add DNS records. For testing, you can use a personal email.

## 🚢 Step 3: Deploy to Vercel

### 3.1 Install Vercel CLI

Open your terminal and run:

```bash
npm install -g vercel
```

### 3.2 Login to Vercel

```bash
vercel login
```

Follow the prompts to authenticate.

### 3.3 Deploy Your Site

From your project directory:

```bash
vercel
```

Follow the prompts:
- **Set up and deploy?** Yes
- **Which scope?** Select your account
- **Link to existing project?** No
- **Project name?** `al-rafay-academy` (or your choice)
- **Directory?** `.` (current directory)
- **Override settings?** No

Vercel will deploy your site and give you a URL like:
```
https://al-rafay-academy.vercel.app
```

### 3.4 Deploy to Production

```bash
vercel --prod
```

This creates your production deployment.

## ⚙️ Step 4: Configure Environment Variables

### 4.1 Via Vercel Dashboard (Recommended)

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project (al-rafay-academy)
3. Go to **Settings** > **Environment Variables**
4. Add each variable:

#### Required Variables:

| Variable Name | Value | Environment |
|--------------|-------|-------------|
| `SENDGRID_API_KEY` | Your SendGrid API key from Step 2.2 | Production, Preview, Development |
| `SENDGRID_FROM_EMAIL` | `noreply@alrafayacademy.com` | Production, Preview, Development |
| `ADMIN_EMAIL` | `admin@alrafayacademy.com` | Production, Preview, Development |
| `GOOGLE_FORM_ID` | Your Form ID from Step 1.2 | Production, Preview, Development |
| `GOOGLE_FORM_ENTRY_NAME` | `entry.XXXXXX` from Step 1.3 | Production, Preview, Development |
| `GOOGLE_FORM_ENTRY_EMAIL` | `entry.XXXXXX` from Step 1.3 | Production, Preview, Development |
| `GOOGLE_FORM_ENTRY_PHONE` | `entry.XXXXXX` from Step 1.3 | Production, Preview, Development |
| `GOOGLE_FORM_ENTRY_COURSE` | `entry.XXXXXX` from Step 1.3 | Production, Preview, Development |
| `GOOGLE_FORM_ENTRY_TIME` | `entry.XXXXXX` from Step 1.3 | Production, Preview, Development |
| `GOOGLE_FORM_ENTRY_MESSAGE` | `entry.XXXXXX` from Step 1.3 | Production, Preview, Development |

#### Optional Variables (for Airtable CRM):

| Variable Name | Value | Environment |
|--------------|-------|-------------|
| `AIRTABLE_API_KEY` | Your Airtable API key | Production, Preview, Development |
| `AIRTABLE_BASE_ID` | Your Airtable base ID | Production, Preview, Development |
| `AIRTABLE_TABLE_NAME` | `Admissions` | Production, Preview, Development |

5. After adding all variables, click **Save**

### 4.2 Redeploy After Adding Variables

After adding environment variables:

```bash
vercel --prod
```

This redeploys with the new environment variables.

## 🧪 Step 5: Test Your Deployment

### 5.1 Test the Website

1. Visit your production URL (e.g., `https://al-rafay-academy.vercel.app`)
2. Check that all pages load correctly
3. Test navigation between pages
4. Verify mobile responsiveness

### 5.2 Test the Admission Form

1. Go to the Admission page (`/admission`)
2. Fill out the form with **real test data** (use your own email!)
3. Submit the form
4. Verify:
   - [ ] No new tab opens
   - [ ] Success message appears
   - [ ] You receive confirmation email (check spam folder)
   - [ ] Admin receives notification email
   - [ ] Submission appears in Google Forms responses
   - [ ] (If using Airtable) Record created in Airtable

### 5.3 Common Issues & Solutions

**Issue:** Form submits but no emails received
- **Solution:** Check SendGrid dashboard for send attempts and errors
- Verify sender email is verified in SendGrid
- Check spam/junk folders

**Issue:** Form doesn't submit / gets error
- **Solution:** Check browser console (F12) for errors
- Verify all environment variables are set correctly in Vercel
- Check Vercel function logs in dashboard

**Issue:** Data not appearing in Google Form
- **Solution:** Double-check entry IDs match exactly
- Ensure Google Form ID is correct
- Try manually submitting form and comparing entry IDs again

## 🌐 Step 6: Custom Domain (Optional)

### 6.1 Add Custom Domain

1. In Vercel dashboard, go to **Settings** > **Domains**
2. Click **Add Domain**
3. Enter your domain (e.g., `alrafayacademy.com`)
4. Follow DNS configuration instructions
5. Update `SENDGRID_FROM_EMAIL` to use your domain

### 6.2 Update DNS Records

Add these records to your domain provider:

**For Vercel:**
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**For SendGrid (if using custom domain for emails):**
Follow SendGrid's domain authentication instructions.

## 📊 Step 7: Set Up Analytics (Optional)

### 7.1 Google Analytics 4

1. Create GA4 property at [Google Analytics](https://analytics.google.com)
2. Get your Measurement ID (G-XXXXXXXXXX)
3. Add to all HTML pages in the `<head>` section:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 7.2 Vercel Analytics

1. In Vercel dashboard, go to **Analytics**
2. Click **Enable Analytics**
3. Enjoy built-in performance monitoring!

## 🔒 Step 8: Security & Performance

### 8.1 Enable HTTPS

Vercel automatically provides SSL certificates. Verify by visiting:
```
https://your-domain.vercel.app
```

### 8.2 Set Up Rate Limiting (Optional)

For production, consider adding rate limiting to prevent abuse.

In `api/submit-admission.js`, you can add a simple rate limiting check or use a service like Upstash Redis.

### 8.3 Monitor Performance

Use these tools:
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- Vercel Analytics (built-in)

Target scores:
- Performance: > 90
- Accessibility: > 95
- SEO: > 95

## 📱 Step 9: Test on Multiple Devices

Test your site on:
- [ ] Desktop (Chrome, Firefox, Safari, Edge)
- [ ] Mobile (iOS Safari, Android Chrome)
- [ ] Tablet (iPad, Android tablet)
- [ ] Different screen sizes

Use Chrome DevTools device emulation for quick testing.

## 📞 Step 10: Update Contact Information

Make sure to update:
- [ ] WhatsApp number in floating button
- [ ] Phone numbers in footer and contact page
- [ ] Email addresses
- [ ] Physical address
- [ ] Social media links

## ✅ Final Checklist

Before going live:

- [ ] All environment variables configured
- [ ] Form submissions working end-to-end
- [ ] Emails being sent and received
- [ ] Google Form receiving data
- [ ] Mobile responsive on all devices
- [ ] All navigation links working
- [ ] SEO meta tags on all pages
- [ ] Accessibility tested (keyboard navigation, screen readers)
- [ ] Performance score > 90
- [ ] Custom domain configured (if applicable)
- [ ] Analytics set up
- [ ] Privacy policy and terms of service updated
- [ ] Contact information verified

## 🆘 Getting Help

If you encounter issues:

1. **Check Vercel Logs:**
   - Dashboard > Your Project > Deployments > Click on deployment > Functions tab

2. **Check Browser Console:**
   - Press F12 > Console tab for client-side errors

3. **Vercel Documentation:**
   - [https://vercel.com/docs](https://vercel.com/docs)

4. **SendGrid Support:**
   - [https://docs.sendgrid.com](https://docs.sendgrid.com)

## 🎉 You're Live!

Congratulations! Your Al Rafay Academy website is now live and accepting admissions.

### Next Steps:

1. **Marketing:** Share your site on social media
2. **SEO:** Submit sitemap to Google Search Console
3. **Monitoring:** Set up uptime monitoring (e.g., UptimeRobot)
4. **Backup:** Regular backup of Google Form responses
5. **Updates:** Keep content fresh with blog posts and updates

---

**Need modifications?** All code is in your project directory. Update and redeploy with `vercel --prod`.

**Questions?** Contact your development team or refer to the README.md for technical details.

---

© 2024 Al Rafay Academy - Built with ❤️ for the Ummah
