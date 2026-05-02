const nodemailer = require('nodemailer');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { name, phone, email, plan, amount, action } = req.body || {};

  // For 'payment_initiated' action — owner already got the payment/initiate email
  // This endpoint is for any additional reporting/logging
  console.log(`Customer report: [${action}] ${name} (${phone}) — ${plan} ₹${amount}`);

  // Only send a separate email for actions other than payment_initiated
  // (payment/initiate.js already handles that)
  if (action && action !== 'payment_initiated') {
    const ownerEmail = process.env.OWNER_EMAIL || 'genzrecreations@gmail.com';

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#0d0d0d;color:#f0f0f0;border-radius:8px;overflow:hidden">
        <div style="background:#111;border-top:3px solid #e50914;padding:20px 28px">
          <h2 style="margin:0;color:#e50914;letter-spacing:2px;font-size:1.1rem">GENZ FITNESS · Customer Activity</h2>
        </div>
        <div style="padding:24px">
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:8px 0;color:#777;width:120px">Action</td><td style="padding:8px 0;font-weight:700;color:#e50914;text-transform:uppercase">${action}</td></tr>
            <tr><td style="padding:8px 0;color:#777">Name</td><td style="padding:8px 0;font-weight:600">${name || 'N/A'}</td></tr>
            <tr><td style="padding:8px 0;color:#777">Phone</td><td style="padding:8px 0">${phone || 'N/A'}</td></tr>
            ${email ? `<tr><td style="padding:8px 0;color:#777">Email</td><td style="padding:8px 0">${email}</td></tr>` : ''}
            ${plan ? `<tr><td style="padding:8px 0;color:#777">Plan</td><td style="padding:8px 0">${plan}</td></tr>` : ''}
            ${amount ? `<tr><td style="padding:8px 0;color:#777">Amount</td><td style="padding:8px 0">₹${amount}</td></tr>` : ''}
            <tr><td style="padding:8px 0;color:#777">Time</td><td style="padding:8px 0;font-size:0.85rem">${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</td></tr>
          </table>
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
        from: `"GENZ FITNESS Reports" <${process.env.GMAIL_USER}>`,
        to: ownerEmail,
        subject: `📊 Customer Activity: ${action} — ${name || 'Unknown'}`,
        html,
      });
    } catch (err) {
      console.error('Customer report email error:', err.message);
    }
  }

  return res.status(200).json({ success: true });
};
