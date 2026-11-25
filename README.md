# Mohamed Vance Portfolio

A modern, high-performance **frontend-only** portfolio web application built with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, Three.js / React Three Fiber, and GSAP.

> **Note:** This project is **100% frontend-only** — all portfolio content, projects, services, process steps, and testimonials are driven by local typed data modules validated with Zod (no backend or database required).

## Tech Stack

- **Framework:** Next.js 16 (App Router + Turbopack)
- **UI & Language:** React 19 (with React Compiler) & TypeScript
- **Styling:** Tailwind CSS v4
- **3D & WebGL:** Three.js, React Three Fiber, Drei (with error boundaries & fallbacks)
- **Animation & Scroll:** GSAP, Motion, Lenis Smooth Scroll
- **Validation & Icons:** Zod, Lucide React

## Architecture

The codebase follows a **feature-driven + atomic component architecture** designed for maintainability, strict type safety, and fast rendering:

```text
src/
├── app/          # Next.js App Router routes (/, /projects/[slug])
├── features/     # Self-contained feature modules (hero, about, projects, services, etc.) with typed contracts
├── components/   # Reusable UI atoms, molecules, and global providers
├── data/         # Local typed data sources & Zod validation schemas
└── lib/          # Shared utilities, GSAP config, motion presets, and hooks
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server (Turbopack)
npm run dev

# Type-check & lint
npm run typecheck
npm run lint

# Build for production
npm run build
```
