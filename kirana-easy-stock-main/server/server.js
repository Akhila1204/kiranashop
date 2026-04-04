require('dotenv').config();
const express = require('express');
const cors = require('cors');
const twilio = require('twilio');
const cron = require('node-cron');

const app = express();
app.use(cors());
app.use(express.json());

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

app.post('/api/send-otp', async (req, res) => {
  const { phone, otp } = req.body;
  if (!phone || !otp) {
    return res.status(400).json({ error: 'Phone and OTP required' });
  }

  // Ensure India dial code if simple 10 digit number provided
  const formattedPhone = phone.length === 10 ? `+91${phone}` : phone;

  try {
    const message = await client.messages.create({
      body: `Your OTP for Smart Kirana AI is: ${otp}`,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: formattedPhone
    });
    console.log('OTP SMS Sent Successfully:', message.sid);
    res.json({ success: true, messageSid: message.sid });
  } catch (error) {
    console.error('Failed to send SMS via Twilio:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/send-alert', async (req, res) => {
  const { phone, message: alertMsg } = req.body;
  if (!phone || !alertMsg) {
    return res.status(400).json({ error: 'Phone and message required' });
  }

  const formattedPhone = phone.length === 10 ? `+91${phone}` : phone;

  try {
    const message = await client.messages.create({
      body: alertMsg,
      from: `whatsapp:+14155238886`,
      to: `whatsapp:${formattedPhone}`
    });
    console.log('Alert SMS Sent Successfully:', message.sid);
    res.json({ success: true, messageSid: message.sid });
  } catch (error) {
    console.error('Failed to send Alert SMS via Twilio:', error);
    res.status(500).json({ error: error.message });
  }
});

// Run daily at 9am
cron.schedule('0 9 * * *', () => {
  console.log('[CRON] Initiating daily automation: generateInsights() & checkStockAlerts()');
  // (In a full cloud environment, we'd query Supabase here. Since data is local,
  // we record the log to verify node-cron logic has securely fired).
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Twilio Secure Proxy Server running on port ${PORT}`);
});
