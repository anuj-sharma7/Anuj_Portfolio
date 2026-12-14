<div align="center">

# Anuj Sharma — Systems, Full-Stack & Applied AI Portfolio

**Interactive 3D Glassmorphic Portfolio · Built with React 19, TypeScript, Tailwind CSS v4 & Framer Motion**

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Spring_UI-0055FF?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)

[GitHub](https://github.com/anuj-sharma7) · [LinkedIn](https://www.linkedin.com/in/anuj-sharma-705687350/) · [Email](mailto:anujsharma3622@gmail.com)

</div>

---

## Overview

A senior-engineer-grade portfolio showcasing systems engineering, quantitative infrastructure, Deep Reinforcement Learning research, and production full-stack AI applications.

Designed with a **dark-first obsidian & emerald aesthetic**, frosted glassmorphism, chamfered architectural cuts, and 60fps interactive telemetry.

---

## Key Features

- **Interactive 3D Orbital Systems Core (`Hero3DVisual`)** — Mouse-reactive 3D perspective stage (`rotateX` / `rotateY` spring physics), multi-axis orbital rings, and floating telemetry nodes (`UAV-DRL`, `HELIOS LOB`, `AtmosGuard`, `Viridian AI`).
- **3D Tilt Frosted Glass Cards (`TiltGlassCard`)** — Perspective mouse-tilt, cursor-following radial spotlight, corner reticles, and `.clip-chamfer` architectural cuts.
- **Animated Engineering Telemetry (`EngineeringTelemetry`)** —
  - **UAV-MEC Deep RL Policy**: Animated SVG convergence curve with interactive `DRL` vs `Heuristic` toggle.
  - **AtmosGuard SHAP Attribution**: Animated horizontal feature-importance bars (`GFS/GEFS`, `ERA5`, `MODIS`, `CAPE`).
  - **HELIOS Limit Order Book**: Animated bid/ask depth bars representing matching-engine queue levels.
- **Keyboard-First Command Palette (`Ctrl+K` / `Cmd+K`)** — Jump to sections, open any project's Architecture Deep-Dive, copy contact info, open GitHub/LinkedIn, or toggle Dark/Light mode.
- **Architecture Deep-Dive Modals (`ProjectModal`)** — Structured case studies covering *Problem Statement*, *System Architecture & Engineering*, *Key Outcomes*, and *Technical Stack*.
- **Accessible & Responsive** — Full Dark/Light theme support, category count badges, and `@media (prefers-reduced-motion: reduce)` support.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19 + TypeScript 5.7 |
| **Build Tool** | Vite 6 |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **Animations** | Framer Motion (spring physics, `layoutId`, scroll progress, SVG path drawing) |
| **Icons** | Lucide React |
| **Typography** | Inter & JetBrains Mono |

---

## Project Structure

```text
portfolio/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── index.css
    ├── App.tsx
    ├── data/
    │   └── portfolio.ts              # Profile, projects, experience, achievements & skills
    └── components/
        ├── Navbar.tsx                # Sticky glass navbar + theme & Ctrl+K triggers
        ├── Hero3DVisual.tsx          # 3D interactive orbital core & telemetry HUD
        ├── TiltGlassCard.tsx         # 3D perspective tilt + cursor spotlight glass card
        ├── EngineeringTelemetry.tsx  # Animated DRL, SHAP & LOB visualizations
        ├── CommandPalette.tsx        # Keyboard-navigable Ctrl+K / Cmd+K palette
        └── ProjectModal.tsx          # Spring-animated architecture deep-dive modal
```

---

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/anuj-sharma7/Anuj_Portfolio.git
cd Anuj_Portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Type-check and build for production
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## Deployment

This project is static-build ready and deploys in one click on **Vercel**:

1. Import `anuj-sharma7/Anuj_Portfolio` in [vercel.com/new](https://vercel.com/new).
2. Keep the detected **Vite** preset (`npm run build` → `dist`).
3. Click **Deploy**.

---

## Contact

- **Anuj Sharma** — B.Tech Computer Science, BIT Mesra (Expected May 2028)
- **Email**: [anujsharma3622@gmail.com](mailto:anujsharma3622@gmail.com)
- **GitHub**: [@anuj-sharma7](https://github.com/anuj-sharma7)
- **LinkedIn**: [Anuj Sharma](https://www.linkedin.com/in/anuj-sharma-705687350/)
