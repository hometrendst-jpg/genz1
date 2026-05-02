const nodemailer = require('nodemailer');

module.exports = async (req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { name, phone, email, age, plan, message } = req.body || {};

  if (!name || !phone) {
    return res.status(400).json({ error: 'Name and phone are required' });
  }

  const ownerEmail = process.env.OWNER_EMAIL || 'genzrecreations@gmail.com';

  // Build email HTML
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#0d0d0d;color:#f0f0f0;border-radius:8px;overflow:hidden">
      <div style="background:#e50914;padding:20px 28px">
        <h1 style="margin:0;font-size:1.6rem;letter-spacing:3px;color:#fff">GENZ FITNESS</h1>
        <p style="margin:4px 0 0;color:rgba(255,255,255,0.8);font-size:0.85rem">New Contact Form Submission</p>
      </div>
      <div style="padding:28px">
        <table style="width:100%;border-collapse:collapse">
          <tr><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;color:#777;width:130px">Name</td><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;font-weight:600">${name}</td></tr>
          <tr><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;color:#777">Phone</td><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;font-weight:600">${phone}</td></tr>
          ${email ? `<tr><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;color:#777">Email</td><td style="padding:10px 0;border-bottom:1px solid #1e1e1e">${email}</td></tr>` : ''}
          ${age ? `<tr><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;color:#777">Age</td><td style="padding:10px 0;border-bottom:1px solid #1e1e1e">${age}</td></tr>` : ''}
          ${plan ? `<tr><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;color:#777">Interested Plan</td><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;color:#e50914;font-weight:700">${plan}</td></tr>` : ''}
          ${message ? `<tr><td style="padding:10px 0;color:#777;vertical-align:top">Message</td><td style="padding:10px 0">${message}</td></tr>` : ''}
        </table>
        <div style="margin-top:24px;background:#111;border-left:3px solid #e50914;padding:14px 18px;border-radius:3px">
          <p style="margin:0;font-size:0.85rem;color:#777">Submitted on: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>
        </div>
        <a href="https://wa.me/91${phone.replace(/\D/g, '')}" style="display:inline-block;margin-top:20px;background:#25D366;color:#fff;padding:12px 24px;border-radius:4px;text-decoration:none;font-weight:700;letter-spacing:1px">
          📱 Reply on WhatsApp
        </a>
      </div>
    </div>
  `;

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"GENZ FITNESS Website" <${process.env.GMAIL_USER}>`,
      to: ownerEmail,
      subject: `🏋️ New Enquiry from ${name} — GENZ FITNESS`,
      html,
    });

    console.log(`Contact form submitted by ${name} (${phone})`);
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Email send error:', err.message);
    // Still return success to user — don't break UX if email fails
    return res.status(200).json({ success: true });
  }
};
