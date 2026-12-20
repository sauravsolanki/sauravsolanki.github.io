# Project Context

## Overview
Personal portfolio website for Saurav Solanki, Machine Learning Engineer. Built with Next.js and the Tailwind Nextjs Starter Blog template.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Content**: MDX with Contentlayer
- **Deployment**: GitHub Pages

## Key Directories
- `app/` - Next.js app router pages
- `components/` - React components
- `data/blog/` - Blog posts in MDX format
- `data/authors/` - Author information (default.mdx is the main author)
- `data/projectsData.ts` - Work shown on the home page (`featured`) and `/projects`
- `data/focusData.ts`, `leadershipData.ts`, `experienceData.ts`, `openSourceData.ts` - Other home and work page content
- `data/siteMetadata.js` - Site configuration and metadata
- `public/static/images/` - Static images and assets

## Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run serve` - Serve production build locally

## Notes
- The site uses `avatar.jpg` (not `avatar.png`) for the author avatar
- Blog posts should be placed in `data/blog/` directory
- Projects are configured in `data/projectsData.ts`
- Side projects (Dash, Munim) are in `components/RealProblems.tsx`, shown on the home page and `/projects`
- Accent colours are CSS variables in `css/tailwind.css` (`--primary`), with separate light and dark values
- Tab icons are in `public/static/favicons/` and `public/favicon.ico`; bump the `?v=` number in `app/layout.tsx` when they change
- Pushing to `main` deploys to GitHub Pages

## Cleanup History
- 2026-12-20: Redesigned the site as a single column; removed the project cards, 1 MB header logo and template icons
- 2026-01-18: Removed template/example content (blog-template/, sparrowhawk.mdx, faq/, unused images)
