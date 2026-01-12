# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Add Your Files
- **Profile Image**: Place your photo as `public/profile.jpg` (recommended: 800x800px, square)
- **Resume**: Place your resume as `public/resume.pdf`

> **Note**: If you don't add these files, the site will use default placeholders.

### 3. Update Your Information

Edit these files to personalize your portfolio:

#### `data/bio.ts`
- Update LinkedIn URL (if different)
- Update GitHub URL (if different)
- Instagram is already set to `https://instagram.com/nagar0.07`

#### `data/projects.ts`
- Add your actual GitHub URLs
- Add your live demo URLs (if available)
- Update project details

### 4. Run Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your portfolio!

### 5. Configure Email (Optional)

For the contact form to work, create `.env.local`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-gmail-app-password
CONTACT_EMAIL=your-email@gmail.com
```

> **How to get Gmail App Password:**
> 1. Enable 2-Step Verification in Google Account
> 2. Go to Security → App passwords
> 3. Generate a new app password
> 4. Use that password in `.env.local`

### 6. Deploy to Vercel

See `DEPLOYMENT.md` for detailed instructions.

---

**That's it! Your portfolio is ready! 🎉**

For more details, check `README.md` and `DEPLOYMENT.md`.

