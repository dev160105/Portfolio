# Dev Dalsania Portfolio

Pixel-art inspired portfolio with animated cloud backgrounds, glassmorphism UI panels, and a theme switcher.

## Tech Stack

- Next.js (App Router)
- React
- Tailwind CSS
- Framer Motion

## Features

- Animated cloud layers with multiple themes
- Glassmorphism cards and navigation
- Responsive sections: Hero, About, Projects, Tech Stack, Contact
- Theme-aware accents (including profile frame)
- Resume download

## Resume

The resume is served from:

- public/Resume/Dev_Resume_2026_1.pdf

## Development

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Build and start:

```bash
npm run build
npm run start
```

## Project Structure

- app/ - App Router pages and components
- app/context/ThemeContext.jsx - Theme palette and switcher state
- public/screenshots/ - Theme cloud assets
- public/Resume/ - Resume PDFs
