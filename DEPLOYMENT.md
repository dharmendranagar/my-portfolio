# Deployment Guide for Vercel

## Step-by-Step Deployment Instructions

### Prerequisites
- GitHub account
- Vercel account (sign up at [vercel.com](https://vercel.com))

### 1. Prepare Your Repository

1. **Initialize Git** (if not already done):
```bash
git init
git add .
git commit -m "Initial commit - Portfolio website"
```

2. **Create a GitHub repository**:
   - Go to GitHub and create a new repository
   - Don't initialize it with README, .gitignore, or license

3. **Push your code**:
```bash
git remote add origin https://github.com/your-username/portfolio.git
git branch -M main
git push -u origin main
```

### 2. Prepare Files

1. **Add Profile Image**:
   - Place your profile image as `public/profile.jpg`
   - Recommended size: 800x800px, square format
   - If you don't have one, the site will use a generated avatar

2. **Add Resume**:
   - Place your resume PDF as `public/resume.pdf`
   - Ensure it's named exactly `resume.pdf`

3. **Update Social Links**:
   - Edit `data/bio.ts` and update:
     - `linkedin`: Your full LinkedIn URL
     - `github`: Your full GitHub URL
     - `instagram`: Already set to https://instagram.com/nagar0.07

4. **Update Project Links** (optional):
   - Edit `data/projects.ts` and add actual GitHub and live demo URLs

### 3. Set Up Email (Contact Form)

#### Option A: Using Gmail SMTP

1. **Enable 2-Step Verification**:
   - Go to your Google Account settings
   - Security → 2-Step Verification → Turn on

2. **Generate App Password**:
   - Google Account → Security → App passwords
   - Select "Mail" and "Other (Custom name)"
   - Name it "Portfolio Contact Form"
   - Copy the 16-character password

3. **Environment Variables**:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASSWORD=your-16-char-app-password
   CONTACT_EMAIL=your-email@gmail.com
   ```

#### Option B: Using Resend (Recommended for Production)

1. **Sign up at [resend.com](https://resend.com)**
2. **Create an API key**
3. **Update `app/api/contact/route.ts`**:
   ```typescript
   // Replace nodemailer code with Resend
   import { Resend } from 'resend'
   const resend = new Resend(process.env.RESEND_API_KEY)
   
   await resend.emails.send({
     from: 'contact@yourdomain.com',
     to: process.env.CONTACT_EMAIL,
     subject: `Portfolio Contact: ${subject}`,
     html: `...`,
   })
   ```
4. **Environment Variable**:
   ```
   RESEND_API_KEY=re_your_api_key
   CONTACT_EMAIL=your-email@gmail.com
   ```

### 4. Deploy to Vercel

1. **Go to [vercel.com](https://vercel.com)** and sign in with GitHub

2. **Click "New Project"**

3. **Import your GitHub repository**:
   - Select your portfolio repository
   - Click "Import"

4. **Configure Project**:
   - Framework Preset: **Next.js** (auto-detected)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)
   - Install Command: `npm install` (default)

5. **Add Environment Variables**:
   - Click "Environment Variables"
   - Add each variable:
     - `SMTP_HOST` = `smtp.gmail.com`
     - `SMTP_PORT` = `587`
     - `SMTP_USER` = `your-email@gmail.com`
     - `SMTP_PASSWORD` = `your-app-password`
     - `CONTACT_EMAIL` = `your-email@gmail.com`
   - Select environment: **Production**, **Preview**, and **Development**

6. **Click "Deploy"**

7. **Wait for deployment** (usually 1-2 minutes)

8. **Visit your site** at `https://your-project-name.vercel.app`

### 5. Custom Domain (Optional)

1. **Go to your project settings** in Vercel
2. **Click "Domains"**
3. **Add your domain** (e.g., `yourname.com`)
4. **Update DNS records** as instructed by Vercel
5. **Wait for DNS propagation** (up to 24 hours)

### 6. Post-Deployment Checklist

- [ ] Test all pages navigation
- [ ] Test contact form (send a test email)
- [ ] Test resume download
- [ ] Verify all social links work
- [ ] Check mobile responsiveness
- [ ] Test dark/light mode toggle
- [ ] Verify SEO meta tags (use browser dev tools)
- [ ] Check page load speed (use Lighthouse)

### 7. Update SEO Metadata

Edit `app/metadata.ts`:
- Update `url` with your actual domain
- Update Twitter `creator` handle (if you have one)

### Troubleshooting

**Contact form not working?**
- Check environment variables are set correctly
- Verify SMTP credentials
- Check Vercel function logs (in Vercel dashboard)

**Resume download not working?**
- Ensure `public/resume.pdf` exists
- Check file size (should be under 10MB)

**Images not loading?**
- Verify image paths in `public` folder
- Check Next.js image configuration in `next.config.js`

**Build errors?**
- Check Vercel build logs
- Ensure all dependencies are in `package.json`
- Run `npm install` locally to test

### Need Help?

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- Check Vercel deployment logs for specific errors

---

**Your portfolio is now live! 🎉**

