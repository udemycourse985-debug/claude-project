# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **`npm run dev`** - Start development server (runs at http://localhost:3000, auto-reloads on file changes)
- **`npm run build`** - Build for production
- **`npm start`** - Start production server
- **`npm run lint`** - Run ESLint

## Architecture & Structure

### App Router Pattern
This project uses Next.js 16 App Router (not Pages Router):
- **`app/page.tsx`** - Home page (main entry point)
- **`app/layout.tsx`** - Root layout defining HTML structure, fonts, and metadata
- **`app/globals.css`** - Global styles with Tailwind imports and theme variables

### TypeScript Configuration
- **Strict mode enabled** - All type checking rules enforced
- **Path alias:** `@/*` maps to project root (e.g., `import { foo } from '@/lib/utils'`)
- **Target:** ES2017
- **JSX:** React 19 (react-jsx)
- **Module resolution:** bundler

### Styling System
- **Tailwind CSS v4** with PostCSS
- **Dark mode:** Use Tailwind's `dark:` prefix (e.g., `dark:bg-black`)
- **CSS custom properties:** `--background` and `--foreground` defined in globals.css
- **Fonts:** Geist font family loaded via next/font and available as CSS variables

## Project Context
- This is a fresh Next.js 16 starter project with minimal customization
- No API routes, middleware, or custom components exist yet
- Static assets go in the `public/` directory
