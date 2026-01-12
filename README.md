# Open Science Foundation Website

A modern website built with Next.js, TypeScript, and Tailwind CSS, following the same deployment approach as the Cursor website. The site features a video background hero section, comprehensive project showcases, and a clean, professional design.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Custom CSS (dark theme, professional design)
- **Hosting**: Vercel (with GitHub integration)
- **CI/CD**: GitHub Actions

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment to Vercel

This project is configured to deploy automatically to Vercel when you push to GitHub.

### Initial Setup

1. **Push to GitHub**: 
   - Create a new repository on GitHub
   - Push this code to your repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will automatically detect Next.js and configure the project
   - Click "Deploy"

3. **Automatic Deployments**:
   - Every push to `main` branch will trigger a production deployment
   - Pull requests will get preview deployments automatically

### Vercel Configuration

The project includes a `vercel.json` file with optimal settings:
- Framework detection: Next.js
- Build command: `npm run build`
- Development command: `npm run dev`
- Region: US East (iad1)

## Project Structure

```
.
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Root layout with metadata
│   │   ├── page.tsx        # Main page with all sections
│   │   └── globals.css      # Global styles
│   └── components/         # React components
│       ├── Hero.tsx         # Hero section with video background
│       ├── Values.tsx       # Values section
│       ├── Projects.tsx     # Projects showcase
│       ├── Funding.tsx      # Funding information
│       ├── RecentWork.tsx   # Recent publications/work
│       ├── Team.tsx         # Team section
│       ├── Contact.tsx      # Contact form and social links
│       └── Footer.tsx       # Footer with navigation
├── public/
│   └── Mein_Film_18.mp4    # Hero video background
├── .github/
│   └── workflows/          # GitHub Actions CI/CD
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── vercel.json             # Vercel deployment configuration
```

## Website Sections

1. **Hero Section** - Full-screen video background with main messaging
2. **Values Section** - Four core values (Openness, Transparency, Reproducibility, Collaboration)
3. **Projects Section** - Four featured projects with detailed descriptions and science references
4. **Funding Section** - Funding streams, eligibility, and platform information
5. **Recent Work Section** - Publications and working papers
6. **Team Section** - Organizational structure
7. **Contact Section** - Contact form and social media links
8. **Footer** - Navigation and legal links

## Customization

### Update Contact Form

The contact form uses Formspree. To make it functional:

1. Go to [formspree.io](https://formspree.io)
2. Create a free account and get your form ID
3. Update `src/components/Contact.tsx`:
   ```tsx
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```

### Update Social Media Links

Edit `src/components/Contact.tsx` to update social media links and contact information.

### Add/Modify Projects

Edit the `projects` array in `src/components/Projects.tsx` to add or modify projects.

### Replace Video

To use a different background video:
1. Replace `public/Mein_Film_18.mp4` with your video
2. Update the video source in `src/components/Hero.tsx` if the filename changes

## Features

- ✅ TypeScript for type safety
- ✅ Custom CSS with dark theme
- ✅ ESLint for code quality
- ✅ GitHub Actions for CI/CD
- ✅ Vercel integration for automatic deployments
- ✅ React Server Components support
- ✅ Optimized production builds
- ✅ Smooth scroll animations
- ✅ Intersection Observer for fade-in effects
- ✅ Parallax scrolling on hero section
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Video background with overlay
- ✅ SEO optimized with metadata

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Performance Optimization

The site is optimized for performance:
- Video is lazy-loaded and optimized
- CSS is optimized and minified in production
- Images (when added) should use Next.js Image component
- Code splitting is handled automatically by Next.js

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Deployment Guide](https://vercel.com/docs)
- [React Documentation](https://react.dev)

---

**Built for Open Science Foundation**  
Following the same modern deployment approach as Cursor's website
