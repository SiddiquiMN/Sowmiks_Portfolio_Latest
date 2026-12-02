# Developer Portfolio — Cybersecurity & Orbital HUD

A modern, cybersecurity-inspired full-stack developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lenis**, **MySQL**, and **Nodemailer**.

## Screenshots

### Hero Overview & Interactive CLI
![Hero Overview](./docs/screenshots/hero-overview.png)

### Interactive Cyber Solar System Project Showcase
![Orbital Project System](./docs/screenshots/solar-system-projects.png)

## Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lenis Smooth Scroll, Lucide React
- **Backend API:** Next.js Route Handlers (`/api/contact`)
- **Database:** MySQL (`mysql2/promise`)
- **Email Service:** Nodemailer (SMTP)

## Key Features

- **Orbital Solar System & Folder Grid:** Interactive tilted elliptical orbit showcase for projects with pause/play/step controls, live detail panel, folder inspector modal, and switchable category-filtered Folder Grid view.
- **Cyberpunk Folder HUD & Binary Matrix Rain:** Custom folder-tab card components over a high-contrast `0`/`1` Matrix canvas background.
- **Interactive System CLI:** Built-in terminal shell supporting quick navigation commands (`help`, `whoami`, `education`, `experience`, `ls projects`, `skills`, `publications`, `contact`, `clear`).
- **Smooth Scrolling:** Lenis-powered wheel and anchor navigation with `prefers-reduced-motion` support and Back-to-Top controls.
- **Contact Backend (`POST /api/contact`):** Validates form inputs, stores submissions in MySQL, and sends SMTP email notifications.

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Database setup:**
   Create a MySQL database and import [`database/schema.sql`](./database/schema.sql) (or configure your cloud MySQL URL).

3. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your credentials:
   ```env
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_USER=your_db_user
   DB_PASSWORD=your_db_password
   DB_NAME=your_database_name
   DB_SSL=false

   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_USER=your-email@example.com
   SMTP_PASS=your-app-password
   CONTACT_TO_EMAIL=your-email@example.com
   ```

4. **Run locally:**
   ```bash
   npm run dev
   ```

## Deployment

Compatible with full-stack Next.js hosting platforms (such as Vercel) using `DATABASE_URL` with a managed/cloud MySQL database and SMTP environment variables.
