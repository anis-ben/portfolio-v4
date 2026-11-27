# Portfolio v4 — Mohamed Vance

<div dir="rtl">

**بورتفوليو شخصي حديث وسريع (Frontend فقط)** مبني بمعمارية معيارية حديثة باستخدام Next.js App Router و React 19 و TypeScript و Tailwind CSS v4 مع مشاهد ثلاثية الأبعاد (Three.js / React Three Fiber) وحركات تفاعلية عبر GSAP و Lenis.

> **ملاحظة:** المشروع **واجهة أمامية فقط (Frontend-Only 100%)** — جميع البيانات (المشاريع، الخدمات، خطوات العمل، والتوصيات) مُدارة محلياً عبر ملفات TypeScript مُتحقق منها بواسطة Zod دون الحاجة لخادم خلفي (Backend) أو قاعدة بيانات.

</div>

---

A modern, high-performance **frontend-only** portfolio web application built with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, Three.js / React Three Fiber, and GSAP.

> **Note:** This project is **100% frontend-only** — all portfolio content, projects, services, process steps, and testimonials are driven by local typed data modules validated with Zod (no backend or database required).

## Tech Stack / التقنيات المستخدمة

- **Framework:** Next.js 16 (App Router + Turbopack)
- **UI & Language:** React 19 (with React Compiler) & TypeScript
- **Styling:** Tailwind CSS v4
- **3D & WebGL:** Three.js, React Three Fiber, Drei (with `WebGLErrorBoundary` & fallbacks)
- **Animation & Scroll:** GSAP, Motion, Lenis Smooth Scroll
- **Validation & Icons:** Zod, Lucide React

## Architecture / المعمارية

The codebase follows a **feature-driven + atomic component architecture** designed for maintainability, strict type safety, and fast rendering:

<div dir="rtl">

يتبع المشروع **معمارية قائمة على الميزات (Feature-Driven) ومكونات ذرية (Atomic Design)** لضمان سرعة الأداء وسهولة الصيانة وفصل المسؤوليات:

</div>

```text
src/
├── app/          # Next.js App Router routes (/, /projects/[slug])
├── features/     # Self-contained feature modules (hero, about, projects, services, etc.) with typed contracts
├── components/   # Reusable UI atoms, molecules, and global providers
├── data/         # Local typed data sources & Zod validation schemas
└── lib/          # Shared utilities, GSAP config, motion presets, and hooks
```

## Getting Started / التشغيل محلياً

```bash
# Install dependencies / تثبيت الاعتماديات
npm install

# Run development server (Turbopack) / تشغيل خادم التطوير
npm run dev

# Type-check & lint / فحص الأنواع وجودة الكود
npm run typecheck
npm run lint

# Build for production / بناء نسخة الإنتاج
npm run build
```
