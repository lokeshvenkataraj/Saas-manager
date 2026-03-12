# Email Configuration Guide for OptiSaaS

## Overview
OptiSaaS uses Flask-Mail to send 2FA codes and notifications. The application supports SMTP (Simple Mail Transfer Protocol) for sending emails.

## Gmail SMTP Setup (Recommended for Development)

### Step 1: Enable 2-Step Verification
1. Go to myaccount.google.com
2. Click "Security" in the left menu
3. Scroll to "How you sign in to Google"
4. Enable "2-Step Verification"

### Step 2: Generate App Password
1. Go to myaccount.google.com/apppasswords
2. Select "Mail" and "Windows Computer"
3. Google will generate a 16-character password
4. Copy this password

### Step 3: Set Environment Variables
Create a `.env` file in the optisaas directory or set system environment variables:

```
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
MAIL_DEFAULT_SENDER=noreply@optisaas.com
```

### Step 4: Run OptiSaaS
```bash
python app.py
```

## Alternative Email Providers

### SendGrid
```
MAIL_SERVER=smtp.sendgrid.net
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USERNAME=apikey
MAIL_PASSWORD=SG.xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
MAIL_DEFAULT_SENDER=noreply@optisaas.com
```

### Outlook/Office365
```
MAIL_SERVER=smtp-mail.outlook.com
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USERNAME=your-email@outlook.com
MAIL_PASSWORD=your-password
MAIL_DEFAULT_SENDER=your-email@outlook.com
```

### Custom SMTP Server
```
MAIL_SERVER=smtp.yourdomain.com
MAIL_PORT=587 (or 465 for SSL)
MAIL_USE_TLS=True (or False for SSL)
MAIL_USERNAME=your-username
MAIL_PASSWORD=your-password
MAIL_DEFAULT_SENDER=noreply@yourdomain.com
```

## Features Using Email

### 1. Two-Factor Authentication (2FA)
- Users with 2FA enabled receive a 6-digit code via email
- Code must be entered within 10 minutes
- Secure, password-less second factor

### 2. Support Ticket Notifications (Coming Soon)
- Email confirmations when tickets are created
- Status update notifications
- Admin notifications for new tickets

### 3. Subscription Approval Notifications (Coming Soon)
- Email when requests are submitted
- Approval status updates
- Requester notifications

## Testing Email Locally

To test without actual SMTP credentials, you can:

1. Use the console output (default if no credentials set)
2. Use a service like Mailtrap.io:
   - Create free account at mailtrap.io
   - Generate SMTP credentials
   - Use those credentials in environment variables

## Troubleshooting

### "SMTP connection refused"
- Check if MAIL_SERVER is correct
- Verify MAIL_PORT matches the server
- Ensure TLS is enabled if using port 587

### "Authentication failed"
- Verify MAIL_USERNAME and MAIL_PASSWORD
- For Gmail, ensure you're using the 16-character App Password, not your regular password
- Check if Less Secure App Access is allowed

### "Connection timeout"
- Your firewall might be blocking port 587 or 465
- Contact your network administrator
- Try a different email service

## Production Recommendations

1. **Use SendGrid or Twilio**: More reliable for production
2. **Implement Email Queue**: Use Celery for background email sending
3. **Monitor Delivery**: Track bounce rates and delivery failures
4. **Set up SPF/DKIM/DMARC**: Improve email deliverability
5. **Use environment-specific configs**: Different email settings for dev/staging/production

## Database Schema for Email Notifications

The audit log automatically tracks all email-related activities:
- 2FA Code Sent
- 2FA Code Send Failed
- Support Ticket Created
- Approval State Changed
- Email Notification Sent

View these in: `/audit-logs` (authenticated users only)
