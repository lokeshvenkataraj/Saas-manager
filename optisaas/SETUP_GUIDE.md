# OptiSaaS - Complete Setup & Configuration Guide

## Quick Start (5 minutes)

### 1. Install Dependencies
```bash
pip install -r requirements.txt
```

### 2. Configure Email (Optional but Recommended for 2FA)

#### Option A: Gmail (Easiest for Development)
1. Go to [Google Account](https://myaccount.google.com)
2. Enable 2-Step Verification: Security → 2-Step Verification
3. Generate App Password: [App passwords](https://myaccount.google.com/apppasswords)
4. The app will generate a 16-character password

#### Option B: Use Environment File
Create `.env` file in the optisaas folder:
```
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
MAIL_DEFAULT_SENDER=noreply@optisaas.com
```

Or set Windows environment variables:
```powershell
$env:MAIL_SERVER="smtp.gmail.com"
$env:MAIL_PORT="587"
$env:MAIL_USE_TLS="True"
$env:MAIL_USERNAME="your-email@gmail.com"
$env:MAIL_PASSWORD="your-16-char-app-password"
$env:MAIL_DEFAULT_SENDER="noreply@optisaas.com"
```

### 3. Run the Application
```bash
python app.py
```

The browser should open automatically at `http://localhost:5000`

---

## Feature Configuration

### 2FA Authentication ✅
- **Status**: Ready to use
- **How it works**: 
  1. Users enable 2FA in their profile
  2. Login triggers email with 6-digit code
  3. Code must be entered to complete login
  4. Requires email configuration to work

### Support Tickets ✅
- **Status**: Ready to use
- **Features**:
  - Create tickets with priority (low/normal/high)
  - Email confirmation on ticket creation
  - View ticket history
  - Audit logging of all activities

### Subscription Approvals ✅
- **Status**: Fully functional with admin dashboard
- **Admin Features**:
  - View pending approval requests
  - Approve or reject with optional comments
  - Auto-send approval decision emails
  - Track approval history
- **Access**: http://localhost:5000/admin/approvals
- **Who can access**: First user automatically becomes admin

### API Keys ✅
- **Status**: Ready to use
- **Features**:
  - Auto-generated per user
  - Regenerate anytime
  - Copy to clipboard
  - Rate limited (5000 requests/hour)

### Import CSV ✅
- **Status**: Ready to use
- **Required Columns**:
  - app_name
  - plan_name
  - price
  - billing_cycle
  - total_licenses
  - active_users
  - department
  - start_date

### Audit Logs ✅
- **Status**: Ready to use
- **Tracked Events**:
  - Login/logout
  - 2FA activities
  - Approval decisions
  - API key changes
  - CSV imports
  - Support tickets
  - All admin actions

---

## User Roles

### Admin (First User)
- Access to admin approvals dashboard
- Can approve/reject subscription requests
- Full audit log access
- Can manage all features

### Regular User
- Can request subscriptions
- Can create support tickets
- Can view own audit logs
- Can generate API keys
- Can import CSV files

---

## First Time Setup Walkthrough

### Step 1: Create Admin Account
1. Click "Sign Up"
2. Enter email, password, company name
3. First user automatically becomes admin
4. Log in

### Step 2: Configure Email (to enable 2FA)
1. Settings → Gmail app password
2. Copy environment variables to `.env`
3. Restart app: `python app.py`

### Step 3: Enable 2FA (Optional)
1. Profile → Two-Factor Authentication
2. Click "Enable 2FA"
3. Next login will require 6-digit code

### Step 4: Create Some Data
1. Import CSV: Dashboard → Import CSV
2. Manual add: Dashboard → Add Subscription
3. View stats: Dashboard → Overview

### Step 5: Test Approvals (Optional)
1. Request new subscription: Request Approval
2. Admin views at: `/admin/approvals`
3. Approve/reject request
4. Both admin and requester get emails

---

## Environment Variables Reference

| Variable | Required | Default | Example |
|----------|----------|---------|---------|
| MAIL_SERVER | Optional | smtp.gmail.com | smtp.sendgrid.net |
| MAIL_PORT | Optional | 587 | 465 (for SSL) |
| MAIL_USE_TLS | Optional | True | False (for SSL) |
| MAIL_USERNAME | Optional | your-email@gmail.com | apikey (for SendGrid) |
| MAIL_PASSWORD | Optional | your-app-password | SG.xxxxx (for SendGrid) |
| MAIL_DEFAULT_SENDER | Optional | noreply@optisaas.com | noreply@company.com |

### How to Set in PowerShell
```powershell
# Set for current session only
$env:MAIL_USERNAME = "your-email@gmail.com"

# Set permanently (requires admin)
[Environment]::SetEnvironmentVariable("MAIL_USERNAME", "your-email@gmail.com", "User")
```

### How to Set in .env File
```
# Copy .env.example to .env and edit
cp .env.example .env
# Then edit with your email settings
```

---

## Email Provider Setup Guide

### Gmail (Recommended for Development)
**Pros**: Easy setup, reliable, good for testing
**Cons**: Not ideal for production at scale

Setup steps:
1. 2-Step Verification: myaccount.google.com/security
2. App Passwords: myaccount.google.com/apppasswords
3. Select "Mail" and "Windows Computer"
4. Copy the 16-character password
5. Settings:
```
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
```

### SendGrid (Recommended for Production)
**Pros**: High reliability, good deliverability, affordable
**Cons**: Requires account setup

Setup steps:
1. Create account: sendgrid.com
2. Plan: Free tier gives 100 emails/day
3. Get API key from Settings → API Keys
4. Settings:
```
MAIL_SERVER=smtp.sendgrid.net
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USERNAME=apikey
MAIL_PASSWORD=SG.xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Outlook/Office365
**Pros**: Works with corporate email
**Cons**: May require additional configuration

Settings:
```
MAIL_SERVER=smtp-mail.outlook.com
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USERNAME=your-email@outlook.com
MAIL_PASSWORD=your-password
```

### Custom SMTP Server
**For self-hosted or corporate email:**
```
MAIL_SERVER=smtp.yourdomain.com
MAIL_PORT=587 (or 465 for SSL)
MAIL_USE_TLS=True (or False for SSL)
MAIL_USERNAME=your-username
MAIL_PASSWORD=your-password
```

---

## Troubleshooting

### ❌ "SMTP connection refused"
**Cause**: Server, port, or TLS setting incorrect
**Solution**:
1. Verify MAIL_SERVER is correct
2. Check MAIL_PORT matches provider (usually 587 for TLS, 465 for SSL)
3. Verify MAIL_USE_TLS setting

### ❌ "Authentication failed"
**Cause**: Wrong username/password
**Solution**:
1. For Gmail: Ensure you're using 16-char App Password, not regular password
2. For SendGrid: Ensure username is exactly "apikey"
3. Double-check for spaces or typos

### ❌ "2FA code not received"
**Cause**: Email not configured
**Solution**:
1. Set Gmail app password as described above
2. Or configure different email provider
3. Check spam folder
4. Restart app: `python app.py`

### ❌ "Can't access admin approvals"
**Cause**: Not logged in as admin
**Solution**:
1. Delete users.json: `rm data/users.json`
2. Sign up again - first user is admin
3. Restart app: `python app.py`

### ❌ "Import CSV fails"
**Cause**: Wrong column names
**Solution**:
1. Check CSV has all required columns:
   - app_name, plan_name, price, billing_cycle, total_licenses, active_users, department, start_date
2. Ensure headers are exact (lowercase)
3. Sample provided in Import CSV interface

---

## Production Checklist

- [ ] Change `app.secret_key` from default
- [ ] Set up SendGrid or production email service
- [ ] Implement proper database (PostgreSQL recommended)
- [ ] Add HTTPS/SSL support
- [ ] Set up email bounce handling
- [ ] Implement rate limiting
- [ ] Add proper logging
- [ ] Set up backups
- [ ] Configure admin accounts properly
- [ ] Test disaster recovery

---

## Database Files (Local Development)

All data stored in JSON files in `data/` folder:
- `subscriptions.json` - SaaS subscriptions
- `users.json` - User accounts and credentials
- `support_tickets.json` - Support tickets
- `approvals.json` - Approval requests
- `api_keys.json` - API access keys
- `audit_log.json` - Activity log
- `contact_messages.csv` - Contact form submissions

⚠️ **Important**: Never commit these files to Git! Add to .gitignore

---

## Next Steps

1. **Set up email** for 2FA and notifications
2. **Create admin account** (first signup)
3. **Test 2FA** by enabling in profile
4. **Import sample CSV** to populate subscriptions
5. **Test approvals** workflow with second user
6. **Configure production email** before deploying

---

## Support

For issues:
1. Check FEATURES_IMPLEMENTED.md for feature overview
2. Check EMAIL_SETUP.md for detailed email configuration
3. Review audit logs: Profile → Audit Logs
4. Check console output for error messages

---

## Quick Commands

```bash
# Install dependencies
pip install -r requirements.txt

# Run app
python app.py

# Run in debug mode
python -c "from app import app; app.run(debug=True)"

# Reset database (delete all data)
rm data/*.json data/*.csv

# Test email configuration
python -c "from app import mail, Message; m = Message('Test', recipients=['you@example.com'], body='test'); mail.send(m)"
```
