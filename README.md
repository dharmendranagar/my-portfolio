# Portfolio Website

A modern, premium full-stack developer portfolio built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and Shadcn UI.

## 🚀 Features

- ✨ Modern, premium UI/UX design
- 🌙 Dark/Light mode toggle
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 Smooth animations with Framer Motion
- 📧 Contact form with email functionality
- 📄 Resume download
- 🔍 SEO optimized
- ⚡ Fast performance with Next.js 14 App Router

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI
- **Animations**: Framer Motion
- **Theming**: next-themes
- **Icons**: React Icons, Lucide React
- **Email**: Nodemailer

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file in the root directory:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
CONTACT_EMAIL=your-contact-email@gmail.com
```

3. Add your profile image:
   - Place your profile image as `public/profile.jpg`
   - Or update the path in `data/bio.ts`

4. Add your resume:
   - Place your resume as `public/resume.pdf`

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Configuration

### Update Social Links

Edit `data/bio.ts` to update your social media links:
- LinkedIn URL
- GitHub URL
- Instagram URL
- Email and phone

### Update Projects

Edit `data/projects.ts` to add/update your projects with:
- Project details
- GitHub and live demo links
- Tech stack
- Features

### Update Skills

Edit `data/skills.ts` to add/remove skills and categorize them.

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub

2. Go to [Vercel](https://vercel.com) and sign in

3. Click "New Project" and import your GitHub repository

4. Add environment variables:
   - `SMTP_HOST`
   - `SMTP_PORT`
   - `SMTP_USER`
   - `SMTP_PASSWORD`
   - `CONTACT_EMAIL`

5. Click "Deploy"

### Alternative: Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `.next` folder to Netlify

3. Add environment variables in Netlify dashboard

## 📧 Email Setup (Gmail)

For Gmail SMTP:
1. Enable 2-Step Verification on your Google account
2. Generate an App Password: Google Account → Security → App passwords
3. Use the app password in `SMTP_PASSWORD`

For other email providers, update the SMTP settings accordingly.

## 🎨 Customization

- **Colors**: Edit `app/globals.css` to customize theme colors
- **Animations**: Adjust Framer Motion animations in individual pages
- **Layout**: Modify components in the `components` folder
- **Content**: Update data files in the `data` folder

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Dharmendra Nagar**
- Email: dharmendranagar2002@gmail.com
- LinkedIn: [Your LinkedIn Profile]
- GitHub: [Your GitHub Profile]

---

Made with ❤️ using Next.js and Tailwind CSS

