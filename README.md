# Instagram Profile Privacy Checker

This Node.js application checks Instagram profiles for privacy status and sends email alerts when a profile transitions from private to public.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Copy the environment file:
   ```
   cp .env.example .env
   ```

3. Edit `.env` with your SMTP settings.

### SMTP Setup for Gmail

- Go to your Google Account settings.
- Enable 2-Factor Authentication.
- Generate an App Password: Search for "App passwords" in Google Account settings.
- Use the app password as `SMTP_PASS`.
- Set:
  ```
  SMTP_HOST=smtp.gmail.com
  SMTP_PORT=587
  SMTP_SECURE=false
  SMTP_USER=your-gmail@gmail.com
  SMTP_PASS=your-app-password
  ALERT_FROM_EMAIL=your-gmail@gmail.com
  ALERT_TO_EMAIL=your-email@example.com
  ```

### SMTP Setup for Outlook

- Use:
  ```
  SMTP_HOST=smtp-mail.outlook.com
  SMTP_PORT=587
  SMTP_SECURE=false
  SMTP_USER=your-outlook@outlook.com
  SMTP_PASS=your-password
  ALERT_FROM_EMAIL=your-outlook@outlook.com
  ALERT_TO_EMAIL=your-email@example.com
  ```

4. Add Instagram URLs to `urls.json` (copy from `urls.json.sample`).

5. Run the checker:
   ```
   node index.js
   ```

The app will check profiles, update state, and send emails on transitions.