<div align="center">

# ⚡ TaskFlow Dashboard

**A premium SaaS task-management dashboard** — built to look and feel like a real
product from a modern startup. Real-time KPIs, sophisticated analytics, dark/light
theming and buttery microinteractions.

Consumes the production **TaskFlow API** (Node · Express · PostgreSQL · JWT).

[Stack](#-stack) · [Features](#-features) · [Getting started](#-getting-started) · [Deploy](#-deploy) · [Architecture](#-architecture)

</div>

---

## ✨ Overview

TaskFlow Dashboard is a fully functional frontend that authenticates against a real
REST API, manages tasks end-to-end (full CRUD) and turns your data into a living
analytics experience. No mocks — every number and chart is computed from the tasks
returned by the API.

The visual language draws from Linear, Vercel, Stripe and Supabase: a deep premium
sidebar, glassmorphism surfaces, gradient accents, animated transitions and a
carefully tuned design system that works in both light and dark mode.

## 🧱 Stack

| Layer | Tech |
| --- | --- |
| Framework | **React 18** + **TypeScript** (strict) |
| Build | **Vite 6** |
| Styling | **Tailwind CSS** (custom design tokens via CSS variables) |
| Routing | **React Router DOM v6** |
| HTTP | **Axios** (interceptors + JWT) |
| State | **Zustand** (auth, tasks, theme, settings, toasts) |
| Forms | **React Hook Form** |
| Charts | **Recharts** |
| Animation | **Framer Motion** |
| Icons | **Lucide React** |
| Dates | **date-fns** (pt-BR locale) |

## 🚀 Features

### Authentication
- JWT login & registration against the real API
- Axios request interceptor attaches `Authorization: Bearer <token>`
- Response interceptor auto-logs-out on `401`
- Protected routes + public-only routes with redirect preservation
- Session persistence in `localStorage`, restored on reload

### Dashboard (real KPIs)
- Total · Pending · In progress · Completed
- Completion rate · Weekly & monthly productivity · High-priority backlog
- Animated **weekly goal** radial ring (configurable in Settings)

### Analytics (Recharts)
- **Productivity evolution** — created vs. completed (area, 14 days)
- **Status distribution** — donut with center total
- **Priority distribution** — horizontal bars
- **Completions per period** — current week, by day
- **Performance trend** — 6-week comparison (line)

### Tasks module
- List · search · filter by status & priority · sort · paginate
- Full CRUD: create, view, edit, delete — all against the API
- One-click status cycling, optimistic delete with rollback
- Confirm-before-delete dialog

### Experience
- Skeleton loading · empty states · error states with retry
- Toast notifications · animated modals · instant feedback
- Page transitions, card entrance animations, animated sidebar, elegant hovers
- Fully responsive (mobile drawer sidebar) · light & dark theme (no flash)

## 🛠 Getting started

> Requires **Node 18+**.

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
# edit .env if you point to a different API

# 3. Run the dev server
npm run dev          # http://localhost:5173
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint (zero warnings) |
| `npm run typecheck` | TypeScript strict check |
| `npm run format` | Prettier |

## 🔐 Environment

| Variable | Description | Default |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Base URL of the TaskFlow API | `https://taskflow-api-yq85.onrender.com` |

The app reads `import.meta.env.VITE_API_BASE_URL`; if unset it falls back to the
production API above.

### API contract consumed

```
POST   /auth/register     { name, email, password }
POST   /auth/login        { email, password }
GET    /tasks
GET    /tasks/:id
POST   /tasks             { title, description, status, priority, dueDate }
PUT    /tasks/:id
DELETE /tasks/:id
```

The service layer (`src/services`) **normalizes** responses defensively — it
accepts the token under `token` / `accessToken` / nested `data`, and maps task
`status`/`priority` from several common representations to the canonical unions
(`pending | in_progress | completed`, `low | medium | high`). Adjust the mappings
in `src/services/tasks.service.ts` if your API uses different values.

## ☁️ Deploy

### Frontend → Vercel
1. Import the repository in Vercel.
2. Framework preset: **Vite** (auto-detected; `vercel.json` is included).
3. Add the environment variable **`VITE_API_BASE_URL`** with your API URL.
4. Deploy. SPA routing is handled by the rewrite in `vercel.json`.

```bash
# or via CLI
npm i -g vercel
vercel
vercel --prod
```

### Backend → Render
The TaskFlow API is already deployed on Render. To run your own instance, deploy
the Node/Express + PostgreSQL service on Render and point
`VITE_API_BASE_URL` at it. Ensure the API enables **CORS** for your Vercel domain.

## 🏗 Architecture

```
src/
├─ assets/         # static assets
├─ components/
│  ├─ ui/          # design-system primitives (Button, Input, Modal, Toaster…)
│  ├─ layout/      # Sidebar, Header, Logo
│  ├─ dashboard/   # KPI cards, chart cards, charts/
│  └─ tasks/       # TaskCard, TaskFilters, TaskFormModal, TaskViewModal
├─ context/        # AppProviders (composition seam)
├─ hooks/          # useDebounce, useMediaQuery, useFilteredTasks
├─ layouts/        # DashboardLayout, AuthLayout
├─ pages/          # Login, Register, Dashboard, Tasks, Profile, Settings, NotFound
├─ routes/         # AppRoutes, ProtectedRoute
├─ services/       # api (Axios), auth.service, tasks.service
├─ store/          # Zustand: auth, tasks, theme, settings, toast
├─ types/          # shared domain types
└─ utils/          # cn, format, stats, constants
```

**Design system.** Theming is driven by CSS variables (`--bg`, `--surface`,
`--fg`…) flipped by a `.dark` class on `<html>`. Tailwind maps them to semantic
color utilities (`bg-surface`, `text-muted`…), so every component is theme-aware
by default. The persisted theme is applied before first paint to avoid flashing.

**Quality.** TypeScript `strict`, ESLint with zero warnings, clean production
build, fully componentized and scalable.

---

<div align="center">
<sub>Built with care to impress on first open. © TaskFlow.</sub>
</div>
