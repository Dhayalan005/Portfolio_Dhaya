# EmailJS Setup Guide - For Message Sending

Your contact form is ready to send emails! Follow these steps to enable email notifications:

## Step 1: Create an EmailJS Account

1. Go to [EmailJS](https://www.emailjs.com/)
2. Click "Sign Up Free"
3. Create an account using your email

## Step 2: Add an Email Service

1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider:
   - **Gmail**: Select "Gmail" and follow OAuth authorization
   - **Other Email**: Select your provider (Outlook, Yahoo, etc.)
4. Click **Create Service**
5. Note your **Service ID** (it looks like `service_xxxxx`)

## Step 3: Create an Email Template

1. Go to **Email Templates**
2. Click **Create New Template**
3. In the template editor, use these variables:
   - `{{from_name}}` - Sender's name
   - `{{from_email}}` - Sender's email
   - `{{message}}` - Message content

### Example Template:

```
Subject: New Portfolio Message from {{from_name}}

Message from: {{from_name}}
Email: {{from_email}}

Message:
{{message}}
```

4. Send test email to: `ddbrothers.in@gmail.com`
5. Click **Save** and note your **Template ID** (it looks like `template_xxxxx`)

## Step 4: Get Your Public Key

1. Go to **Account** → **API Keys**
2. Copy your **Public Key** (looks like `xxxxx_public_key`)

## Step 5: Update Your Portfolio Code

Open `src/components/portfolio/Contact.tsx` and replace these three placeholders:

```typescript
await emailjs.send(
  "YOUR_SERVICE_ID", // ← Replace with your Service ID
  "YOUR_TEMPLATE_ID", // ← Replace with your Template ID
  {
    from_name: formData.get("name"),
    from_email: formData.get("email"),
    message: formData.get("message"),
    to_email: "ddbrothers.in@gmail.com",
  },
  "YOUR_PUBLIC_KEY", // ← Replace with your Public Key
);
```

### Example (after filling in):

```typescript
await emailjs.send(
  "service_a1b2c3d4",
  "template_z9y8x7w6",
  {
    from_name: formData.get("name"),
    from_email: formData.get("email"),
    message: formData.get("message"),
    to_email: "ddbrothers.in@gmail.com",
  },
  "Abc123_public_key",
);
```

## Step 6: Test Your Form

1. Save the changes
2. Go to `http://localhost:8081/` (your local site)
3. Scroll to the **Contact** section
4. Fill out and submit the form
5. Check your email (`ddbrothers.in@gmail.com`) for the message

---

## Troubleshooting

**Message still not sending?**

- Make sure you're using the **Public Key**, not the Private Key
- Check that the Service ID and Template ID are correct
- Verify your email service is connected in EmailJS
- Check browser console (F12) for error messages

**Not receiving emails?**

- Check spam/junk folder
- Make sure the receiving email is correct: `ddbrothers.in@gmail.com`
- Verify the email service is properly authorized

**Need help?**

- Check [EmailJS Docs](https://www.emailjs.com/docs/)
- Make sure your email service allows third-party apps

---

## Your Contact Information Added ✅

✅ GitHub: https://github.com/Dhayalan005
✅ LinkedIn: https://www.linkedin.com/in/dhayalan-r-a386343bb/
✅ Email: ddbrothers.in@gmail.com
✅ Phone: +91 8925207524
✅ Location: Coimbatore, India

All social media icons are now clickable in the Contact section!
