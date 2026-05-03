# Portfolio Images

Place your images here in the `public/` folder:

- `FAV2.png` - ✅ **DONE** - Your profile photo (831KB, placed correctly)
- `hero-bg.jpg` - Background image for the hero section / "Rasoi template" (recommended size: 1920x1080px or larger)

## For the "Rasoi Template" Background Image:

The hero section (which I believe you call the "Rasoi template") currently expects a background image named `hero-bg.jpg`.

**To add your background image:**

1. Place your background image file in this `public/` folder
2. Name it `hero-bg.jpg` (or let me know if you prefer a different name)
3. The image will automatically appear as the background of the hero section

If you have the background image ready, please place it here as `hero-bg.jpg`.

To enable email notifications, you need to set up EmailJS:

1. Go to [EmailJS](https://www.emailjs.com/) and create an account
2. Create a new email service (Gmail, Outlook, etc.)
3. Create an email template with these variables:
   - `{{from_name}}` - Sender's name
   - `{{from_email}}` - Sender's email
   - `{{message}}` - Message content
   - `{{to_email}}` - Your email (ddbrothers.in@gmail.com)
4. Get your Service ID, Template ID, and Public Key
5. Replace the placeholders in `src/components/portfolio/Contact.tsx`:
   - `YOUR_SERVICE_ID`
   - `YOUR_TEMPLATE_ID`
   - `YOUR_PUBLIC_KEY`

## Adding Images

1. Add your profile photo as `public/profile-photo.jpg`
2. Add your hero background as `public/hero-bg.jpg`
3. The site will automatically use these images
