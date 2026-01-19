const nodemailer = require('nodemailer');

// Validate required environment variables at startup
const requiredEnvVars = [
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_SECURE',
  'SMTP_USER',
  'SMTP_PASS',
  'ALERT_FROM_EMAIL',
  'ALERT_TO_EMAIL'
];

for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    throw new Error(`Missing required environment variable: ${envVar}`);
  }
}

// Create transporter with SMTP configuration
// Using nodemailer with SMTP transport for reliability across providers like Gmail, Outlook
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT, 10),
  secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

/**
 * Sends an email alert when an Instagram profile transitions to public.
 * @param {string} profileUrl - The URL of the profile that became public.
 * @returns {Promise<void>} Resolves on success, throws on failure.
 */
async function sendPublicAlert(profileUrl) {
  const mailOptions = {
    from: process.env.ALERT_FROM_EMAIL,
    to: process.env.ALERT_TO_EMAIL,
    subject: 'Instagram Profile Now Public',
    text: `The Instagram profile ${profileUrl} has transitioned from private to public.`
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Email alert sent for ${profileUrl}`);
  } catch (error) {
    console.error(`Failed to send email for ${profileUrl}:`, error.message);
    throw error;
  }
}

module.exports = { sendPublicAlert };