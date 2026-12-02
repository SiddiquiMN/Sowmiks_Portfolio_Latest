# M N Alam Siddiqui — Developer Portfolio

A modern, cybersecurity-inspired full-stack software engineering portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lenis**, **MySQL**, and **Nodemailer**.

## Overview

This portfolio showcases backend & full-stack engineering work, ERP systems, SQA & security assessments, peer-reviewed IEEE/Springer Nature research publications, and technical leadership—built with a responsive folder-style HUD interface over a binary Matrix digital rain canvas.

## Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lenis Smooth Scroll, Lucide React
- **Backend API:** Next.js Route Handlers (`/api/contact`)
- **Database:** MySQL (`mysql2/promise`) — compatible with local XAMPP (`portfolio_messages`) and cloud MySQL providers (TiDB Cloud, Aiven, Railway)
- **Email Service:** Nodemailer via Gmail SMTP

## Key Features

- **Folder-Style HUD Design & Binary Matrix Rain:** Custom folder-tab cards (`HudCard`), highlighted `0`/`1` canvas rain (`MatrixRain`), and smooth Lenis scroll navigation.
- **Interactive System Shell:** Built-in CLI supporting `help`, `whoami`, `education`, `experience`, `ls projects`, `skills`, `publications`, and `contact`.
- **Career, Education & Research:** Highlights Backend Developer experience at EndowTech, Ministry of Defence, Grameenphone, academic credentials (MIST, Adamjee Cantonment College & Public School), and IEEE / Springer Nature publications.
- **Software & SQA Portfolio Inspector:** Category-filtered project cards with repository links, live demos, and an interactive folder detail modal.
- **Contact Backend (`POST /api/contact`):** Validates submissions, stores message logs with timestamps in MySQL (`portfolio_messages.contact_messages`), and sends email notifications via Gmail SMTP.

## Local Setup (XAMPP / MySQL)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create the MySQL database in XAMPP (`portfolio_messages`) or import [`database/schema.sql`](./database/schema.sql).
3. Copy `.env.example` to `.env.local` and configure your database and Gmail App Password (`SMTP_PASS`):
   ```env
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=portfolio_messages

   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_USER=siddiqui.work26@gmail.com
   SMTP_PASS=your-16-char-gmail-app-password
   CONTACT_TO_EMAIL=siddiqui.work26@gmail.com
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

## Deployment

Designed for one-click deployment on **Vercel** with a free cloud MySQL database (such as TiDB Cloud Serverless or Aiven) using `DATABASE_URL`, `DB_SSL=true`, and Gmail SMTP environment variables.
