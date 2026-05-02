const nodemailer = require('nodemailer');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { name, phone, email, plan, amount, timestamp } = req.body || {};

  if (!name || !phone) {
    return res.status(400).json({ error: 'Name and phone are required' });
  }

  const ownerEmail = process.env.OWNER_EMAIL || 'genzrecreations@gmail.com';

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#0d0d0d;color:#f0f0f0;border-radius:8px;overflow:hidden">
      <div style="background:#e50914;padding:20px 28px">
        <h1 style="margin:0;font-size:1.6rem;letter-spacing:3px;color:#fff">GENZ FITNESS</h1>
        <p style="margin:4px 0 0;color:rgba(255,255,255,0.8);font-size:0.85rem">💰 Payment Initiated</p>
      </div>
      <div style="padding:28px">
        <p style="color:#e50914;font-size:1.1rem;font-weight:700;margin-top:0">A customer has initiated a payment!</p>
        <table style="width:100%;border-collapse:collapse">
          <tr><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;color:#777;width:130px">Customer</td><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;font-weight:600">${name}</td></tr>
          <tr><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;color:#777">Phone</td><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;font-weight:600">${phone}</td></tr>
          ${email ? `<tr><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;color:#777">Email</td><td style="padding:10px 0;border-bottom:1px solid #1e1e1e">${email}</td></tr>` : ''}
          <tr><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;color:#777">Plan</td><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;color:#e50914;font-weight:700">${plan || 'N/A'}</td></tr>
          <tr><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;color:#777">Amount</td><td style="padding:10px 0;border-bottom:1px solid #1e1e1e;font-size:1.2rem;font-weight:700;color:#fff">₹${amount || 'N/A'}</td></tr>
          <tr><td style="padding:10px 0;color:#777">Time</td><td style="padding:10px 0">${timestamp ? new Date(timestamp).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</td></tr>
        </table>
        <div style="margin-top:24px;background:#111;border-left:3px solid #e50914;padding:14px 18px;border-radius:3px">
          <p style="margin:0;font-size:0.9rem;color:#aaa">⚠️ Ask the customer to share their payment screenshot on WhatsApp to confirm membership.</p>
        </div>
        <a href="https://wa.me/91${(phone || '').replace(/\D/g, '')}" style="display:inline-block;margin-top:20px;background:#25D366;color:#fff;padding:12px 24px;border-radius:4px;text-decoration:none;font-weight:700;letter-spacing:1px">
          📱 WhatsApp Customer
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
      from: `"GENZ FITNESS Payments" <${process.env.GMAIL_USER}>`,
      to: ownerEmail,
      subject: `💰 Payment Initiated — ${name} · ₹${amount} · ${plan}`,
      html,
    });

    console.log(`Payment initiated: ${name} (${phone}) — ₹${amount} for ${plan}`);
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Payment email error:', err.message);
    return res.status(200).json({ success: true });
  }
};
