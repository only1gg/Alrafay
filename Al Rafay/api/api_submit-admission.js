/**
 * Al Rafay Academy - Admission Form Submission Handler
 * 
 * This serverless function:
 * 1. Validates form data
 * 2. Submits to Google Forms via formResponse endpoint
 * 3. Sends confirmation email to applicant
 * 4. Sends notification to admin
 * 5. Optionally saves to Airtable CRM
 */

const https = require('https');
const querystring = require('querystring');

// Helper: Send HTTP request
function sendRequest(options, postData) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        resolve({ statusCode: res.statusCode, data });
      });
    });
    req.on('error', reject);
    if (postData) req.write(postData);
    req.end();
  });
}

// Helper: Validate email
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Helper: Validate phone
function isValidPhone(phone) {
  const re = /^[\d\s\-\+\(\)]+$/;
  return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// Helper: Sanitize input
function sanitize(str) {
  if (typeof str !== 'string') return '';
  return str.trim().replace(/[<>]/g, '');
}

// Send email via SendGrid
async function sendEmail(to, subject, html) {
  const apiKey = process.env.SENDGRID_API_KEY;
  const fromEmail = process.env.SENDGRID_FROM_EMAIL || 'noreply@alrafayacademy.com';
  
  if (!apiKey) {
    console.warn('SendGrid API key not configured');
    return;
  }

  const payload = JSON.stringify({
    personalizations: [{ to: [{ email: to }] }],
    from: { email: fromEmail, name: 'Al Rafay Academy' },
    subject,
    content: [{ type: 'text/html', value: html }]
  });

  try {
    await sendRequest({
      hostname: 'api.sendgrid.com',
      path: '/v3/mail/send',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    }, payload);
    console.log(`Email sent to ${to}`);
  } catch (error) {
    console.error('SendGrid error:', error.message);
  }
}

// Submit to Google Forms
async function submitToGoogleForm(formData) {
  const formId = process.env.GOOGLE_FORM_ID;
  
  if (!formId) {
    throw new Error('Google Form ID not configured');
  }

  const entries = {
    [process.env.GOOGLE_FORM_ENTRY_NAME || 'entry.1']: formData.name,
    [process.env.GOOGLE_FORM_ENTRY_EMAIL || 'entry.2']: formData.email,
    [process.env.GOOGLE_FORM_ENTRY_PHONE || 'entry.3']: formData.phone,
    [process.env.GOOGLE_FORM_ENTRY_COURSE || 'entry.4']: formData.course,
    [process.env.GOOGLE_FORM_ENTRY_TIME || 'entry.5']: formData.preferredTime,
    [process.env.GOOGLE_FORM_ENTRY_MESSAGE || 'entry.6']: formData.message || ''
  };

  const postData = querystring.stringify(entries);

  try {
    await sendRequest({
      hostname: 'docs.google.com',
      path: `/forms/d/e/${formId}/formResponse`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
      }
    }, postData);
    console.log('Google Form submission successful');
  } catch (error) {
    console.error('Google Form error:', error.message);
    // Don't throw - continue even if Google Form fails
  }
}

// Save to Airtable (optional)
async function saveToAirtable(formData) {
  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_TABLE_NAME || 'Admissions';

  if (!apiKey || !baseId) {
    console.log('Airtable not configured, skipping');
    return;
  }

  const payload = JSON.stringify({
    records: [{
      fields: {
        'Name': formData.name,
        'Email': formData.email,
        'Phone': formData.phone,
        'Course': formData.course,
        'Preferred Time': formData.preferredTime,
        'Message': formData.message || '',
        'Submitted At': new Date().toISOString(),
        'Status': 'New'
      }
    }]
  });

  try {
    await sendRequest({
      hostname: 'api.airtable.com',
      path: `/v0/${baseId}/${encodeURIComponent(tableName)}`,
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    }, payload);
    console.log('Airtable record created');
  } catch (error) {
    console.error('Airtable error:', error.message);
  }
}

// Main handler
module.exports = async (req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Parse request body
    const body = req.body || {};

    // Validate required fields
    const requiredFields = ['name', 'email', 'phone', 'course', 'preferredTime'];
    const missing = requiredFields.filter(field => !body[field]);
    
    if (missing.length > 0) {
      return res.status(400).json({
        error: 'Missing required fields',
        missing
      });
    }

    // Sanitize inputs
    const formData = {
      name: sanitize(body.name),
      email: sanitize(body.email),
      phone: sanitize(body.phone),
      course: sanitize(body.course),
      preferredTime: sanitize(body.preferredTime),
      message: sanitize(body.message || '')
    };

    // Validate email
    if (!isValidEmail(formData.email)) {
      return res.status(400).json({ error: 'Invalid email address' });
    }

    // Validate phone
    if (!isValidPhone(formData.phone)) {
      return res.status(400).json({ error: 'Invalid phone number' });
    }

    // Validate course selection
    const validCourses = ['Beginner Reading', 'Tajweed', 'Hifz Program'];
    if (!validCourses.includes(formData.course)) {
      return res.status(400).json({ error: 'Invalid course selection' });
    }

    // Validate time preference
    const validTimes = ['Morning', 'Afternoon', 'Evening', 'Flexible'];
    if (!validTimes.includes(formData.preferredTime)) {
      return res.status(400).json({ error: 'Invalid time preference' });
    }

    // Submit to Google Form
    await submitToGoogleForm(formData);

    // Send confirmation email to applicant
    const confirmationHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Poppins', Arial, sans-serif; line-height: 1.6; color: #262626; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #047857, #065f46); color: white; padding: 40px 20px; text-align: center; border-radius: 10px 10px 0 0; }
          .header h1 { margin: 0; font-size: 28px; }
          .content { background: #ffffff; padding: 30px; border: 1px solid #E5E5E5; }
          .footer { background: #F5F5F5; padding: 20px; text-align: center; font-size: 14px; color: #666; border-radius: 0 0 10px 10px; }
          .button { display: inline-block; padding: 12px 30px; background: #D4AF37; color: white; text-decoration: none; border-radius: 25px; margin: 20px 0; }
          .info-box { background: #F5F5F5; padding: 20px; border-left: 4px solid #D4AF37; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🕌 Welcome to Al Rafay Academy</h1>
          </div>
          <div class="content">
            <h2>As-salamu alaykum, ${formData.name}!</h2>
            <p>Thank you for your interest in learning the Quran with Al Rafay Academy. We have received your admission application.</p>
            
            <div class="info-box">
              <strong>Your Application Details:</strong><br>
              <strong>Course:</strong> ${formData.course}<br>
              <strong>Preferred Time:</strong> ${formData.preferredTime}<br>
              <strong>Email:</strong> ${formData.email}<br>
              <strong>Phone:</strong> ${formData.phone}
            </div>

            <p><strong>What happens next?</strong></p>
            <ul>
              <li>Our team will review your application within 24 hours</li>
              <li>We'll contact you to schedule a free trial class</li>
              <li>You'll meet your assigned tutor and begin your journey</li>
            </ul>

            <p>If you have any questions, feel free to contact us:</p>
            <p>
              📞 Phone: 03125228265, 03185453185<br>
              📧 Email: info@alrafayacademy.com<br>
              💬 WhatsApp: +92 312 5228265
            </p>

            <p>JazakAllah Khair for choosing Al Rafay Academy!</p>
          </div>
          <div class="footer">
            <p>Al Rafay Academy<br>Chota Chok, China Market, Dhoke Hassu, Rawalpindi</p>
            <p>&copy; 2024 Al Rafay Academy. All Rights Reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    await sendEmail(
      formData.email,
      'Welcome to Al Rafay Academy - Application Received',
      confirmationHtml
    );

    // Send notification to admin
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@alrafayacademy.com';
    const notificationHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #262626; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #047857; color: white; padding: 20px; text-align: center; }
          .content { background: #ffffff; padding: 30px; border: 1px solid #E5E5E5; }
          .info-box { background: #F5F5F5; padding: 15px; margin: 10px 0; border-left: 4px solid #D4AF37; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>🎓 New Admission Application</h2>
          </div>
          <div class="content">
            <h3>Application Details</h3>
            <div class="info-box">
              <strong>Name:</strong> ${formData.name}<br>
              <strong>Email:</strong> ${formData.email}<br>
              <strong>Phone:</strong> ${formData.phone}<br>
              <strong>Course:</strong> ${formData.course}<br>
              <strong>Preferred Time:</strong> ${formData.preferredTime}<br>
              <strong>Message:</strong> ${formData.message || 'None'}<br>
              <strong>Submitted:</strong> ${new Date().toLocaleString()}
            </div>
            <p><strong>Action Required:</strong> Contact the applicant within 24 hours to schedule a trial class.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    await sendEmail(
      adminEmail,
      `New Admission Application - ${formData.name}`,
      notificationHtml
    );

    // Optionally save to Airtable
    await saveToAirtable(formData);

    // Success response
    return res.status(200).json({
      success: true,
      message: 'Application submitted successfully! Check your email for confirmation.'
    });

  } catch (error) {
    console.error('Submission error:', error);
    return res.status(500).json({
      error: 'An error occurred while processing your application. Please try again.',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
