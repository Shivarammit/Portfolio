# Shivaram M - Portfolio Website

A modern, dark-themed portfolio website showcasing my work as a Computer Science Engineer.

## Tech Stack

- **React 18** - Modern UI framework
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Clean, consistent icons

## Features

- Fully responsive design (mobile, tablet, desktop)
- Dark theme with professional color scheme
- Smooth scrolling navigation
- Clean component architecture
- Production-ready performance
- Accessible UI components

## Project Structure

```
src/
├── components/
│   ├── Navigation.tsx    # Sticky navigation bar
│   ├── Hero.tsx          # Hero section with photo and intro
│   ├── About.tsx         # Professional summary
│   ├── Skills.tsx        # Technical skills grid
│   ├── Experience.tsx    # Work experience
│   ├── Projects.tsx      # Project showcase
│   ├── Education.tsx     # Academic background
│   ├── Achievements.tsx  # Awards and recognition
│   └── Contact.tsx       # Contact information
├── App.tsx               # Main application component
├── main.tsx              # Application entry point
└── index.css             # Global styles and Tailwind config
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

Build the optimized production bundle:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Development

### Type Checking

Run TypeScript type checking:
```bash
npm run typecheck
```

### Linting

Run ESLint:
```bash
npm run lint
```

## Deployment

The built files in the `dist/` directory can be deployed to any static hosting service:

- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Azure Static Web Apps

## Design Philosophy

- **Big Tech Standards**: Clean, professional design matching expectations of top tech companies
- **Minimal & Focused**: No unnecessary animations or flashy effects
- **Performance First**: Optimized for fast loading and smooth interactions
- **Accessibility**: Semantic HTML and keyboard navigation support
- **Responsive**: Mobile-first approach with breakpoints for all screen sizes

## Color Palette

- Background: `#0f172a` (slate-950)
- Surface: `#1e293b` (slate-800)
- Border: `#334155` (slate-700)
- Text Primary: `#e5e7eb` (gray-200)
- Text Secondary: `#9ca3af` (gray-400)
- Accent: `#14b8a6` (teal-500)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

Built with React, TypeScript, and Tailwind CSS
