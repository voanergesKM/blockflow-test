# BlockFlow – React Onboarding Wizard

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## Overview

BlockFlow is a sleek, three‑step onboarding wizard built with **React 18**, **TypeScript**, **Vite**, and **Tailwind CSS**. It demonstrates modern UI patterns using **shadcn/ui**, state management with **Zustand**, and data persistence via **localStorage** (ready for Firebase deployment). The wizard guides users through selection, weight input, and progress tracking with smooth animations and responsive design.

## Features

- **Three-step flow**: selection, weight input, animated progress screen.
- **State management** with Zustand, automatically persisted to `localStorage`.
- **Custom reusable components**: star rating, progress indicator, dynamic placeholders, and more.
- **Animations** powered by Framer Motion for fluid transitions.
- **Ready for Firebase** hosting – just add your config.
- **Accessible** components following WCAG best practices.

## Tech Stack

- **React 19**
- **TypeScript**
- **Vite**
- **Tailwind CSS**
- **shadcn/ui** (Radix‑based component library)
- **Zustand** for global state
- **Framer Motion** for animations
- **Firebase** (optional, for deployment)

## Getting Started

### Prerequisites

- Node.js **≥ 18**
- **pnpm** (recommended) – you can also use npm or yarn.

### Installation

```bash
# Clone the repository
git clone https://github.com/your‑username/blockflow.git
cd blockflow

# Install dependencies
pnpm install   # or npm install / yarn install
```

### Development

```bash
pnpm dev   # Starts Vite dev server at http://localhost:5173
```

The app will automatically reload as you edit files.

### Build for Production

```bash
pnpm build   # Generates optimized assets in the ./dist folder
```

### Preview Production Build

```bash
pnpm preview   # Serves the built app locally
```

## Project Structure

```
src/
├─ components/          # Reusable UI components (Onboarding steps, Progress, StarRating, etc.)
│   ├─ Onboarding.tsx
│   ├─ Step1.tsx
│   ├─ Step2.tsx
│   ├─ Step3.tsx
│   └─ ui/             # shadcn/ui wrappers and custom variants
├─ store/               # Zustand stores and persistence logic
├─ hooks/               # Custom hooks (e.g., usePersistedState)
├─ pages/               # Top‑level pages if using a router
├─ styles/              # Tailwind & global CSS (including gradient variables)
├─ App.tsx
└─ main.tsx
```

Feel free to explore the folder for additional utilities and component variants that were added throughout the development process.

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/awesome-feature`).
3. Make your changes and ensure the code passes linting (`pnpm lint`).
4. Commit with clear messages and open a Pull Request.

## License

This project is licensed under the MIT License – see the [LICENSE](LICENSE) file for details.

---

_Generated on 2026‑05‑30_
