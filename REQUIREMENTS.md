# Project Specification: M N Alam Siddiqui — Cybersecurity & Full-Stack Portfolio

## 1. Project Overview
Build a high-impact, modern, professional portfolio website for **M N Alam Siddiqui** inspired by clean Cybersecurity & Cyberpunk HUD design. The portfolio highlights backend & full-stack software engineering, ERP architecture, SQA/security testing, research publications, and technical leadership—excluding unrelated graphics/illustration work.

## 2. Tech Stack & Architecture
- **Framework:** Next.js 16 (App Router) with TypeScript
- **Styling:** Tailwind CSS v4 (with custom utilities for clip-path HUD borders, subtle neon glows, and scanlines)
- **Animations:** Framer Motion + HTML5 Canvas (subtle Matrix digital rain background)
- **Icons:** Lucide React
- **Typography:** `JetBrains Mono` (terminals, tags, metrics, headers) & `Space Grotesk` (readable body copy)

## 3. Color Palette & Visual System
- **Primary Background:** `#010302` (Deep Obsidian Black)
- **Secondary Surface / Cards:** `#070D0A` with `rgba(0, 248, 21, 0.16)` border & backdrop-blur
- **Primary Accent (Neon Hacker Green):** `#00F815`
- **Secondary Accent (Cyber Cyan):** `#03E6F2`
- **Muted/Dark Green Accent:** `#1E6025` / `#059E12`
- **Primary Text:** `#F8F8F8`
- **Secondary Text:** `#9AA29E`

## 4. Core Features & Sections
1. **Global HUD & Matrix Canvas:**
   - Prominent binary (`0` / `1`) Matrix digital rain canvas with highlighted neon bits and smooth Lenis inertia scrolling.
   - Top floating HUD Navbar with live system status (`STATUS: ONLINE`, `ENCRYPTION: AES-256`, current local time) and quick navigation (`SYS_PROFILE`, `EXPERIENCE`, `ARSENAL`, `DEPLOYMENTS`, `RESEARCH`, `TRANSMIT`).
2. **Hero Section, Professional Portrait & Interactive Terminal:**
   - Cyber-decryption / Glitch text animation for the main name headline.
   - Large, highlighted folder-framed 1:1 dark-studio portrait (`/profile.jpg`) with HUD corner brackets.
   - Interactive CLI widget supporting `help`, `whoami`, `education`, `experience`, `ls projects`, `skills`, `publications`, `contact`, and `clear`.
3. **System Profile & Leadership (`AboutSystem.tsx`):**
   - Folder-styled cards displaying full Education (B.Sc. in CSE at MIST 2020–2023 CGPA 3.00/4.00; HSC at Adamjee Cantonment College 2019 GPA 5.00/5.00; SSC at Adamjee Cantonment Public School 2017 GPA 5.00/5.00), Engineering Focus, and Technical/Club Leadership (MIST Mars Rover Society, MIST Cyber Security Club, MIST Computer Club, URC 2020 1st Globally, ARC 2023 5th Globally).
4. **Professional Experience Timeline (`ExperienceTimeline.tsx`):**
   - **Backend Developer** — EndowTech, Endow Corporation Ltd. (Aug 2026 – Present)
   - **Assistant Maintenance Engineer (IT Officer)** — Ministry of Defence of Bangladesh (Mar 2024 – Jun 2025)
   - **Industrial Attachment** — Grameenphone Corporate Headquarters (Jan 2023 – Feb 2023)
5. **Tech Arsenal / Skills Matrix (`SkillsMatrix.tsx`):**
   - Backend & Core Languages, Frontend & Mobile, Databases & Analytics, and SQA, DevOps & Engineering Tools.
6. **Featured Deployments / Projects (`ProjectsGrid.tsx`):**
   - Filterable grid (`All`, `ERP & Full-Stack`, `SQA & Security`, `AI / ML & Data`, `Frontend & UI`) with direct GitHub repository links and live demos where available.
7. **Peer-Reviewed Publications (`PublicationsSection.tsx`):**
   - IEEE & Springer Nature research papers with DOIs.
8. **Encrypted Transmission & Backend (`ContactTerminal.tsx`, `/api/contact`):**
   - Direct contact details (Email `siddiqui.work26@gmail.com`, Phone, LinkedIn, GitHub) + terminal-styled contact form backed by Next.js API Route (`POST /api/contact`).
   - Persists every message with timestamp and delivery status into MySQL (`portfolio_messages.contact_messages` — works locally with XAMPP and on free cloud MySQL providers via `DATABASE_URL`) and sends email notifications to `siddiqui.work26@gmail.com` via Gmail SMTP (`nodemailer`).

## 5. Folder Structure
- `database/schema.sql` (MySQL table schema for `portfolio_messages`)
- `public/profile.jpg` (Processed dark-studio professional portrait)
- `public/resume.pdf` (Latest CV PDF)
- `src/app/api/contact/route.ts` (Backend endpoint for DB persistence + email notification)
- `src/lib/db.ts`, `src/lib/mailer.ts` (MySQL pool & Nodemailer transport)
- `src/data/portfolioData.ts` (Centralized, typed portfolio data)
- `src/components/canvas/`, `src/components/ui/`, `src/components/layout/`, `src/components/sections/`

## 6. Personal & Portfolio Content
- **Name:** M N Alam Siddiqui
- **Handle / Alias:** `~/siddiquimn`
- **Role / Tagline:** Backend & Full-Stack Software Engineer | PHP & Laravel ERP · Next.js · SQA & Cybersecurity
- **Location:** Dhaka, Bangladesh
- **Email:** `siddiqui.work26@gmail.com`
- **Phone:** `+8801700808277`
- **GitHub:** `https://github.com/SiddiquiMN`
- **LinkedIn:** `https://www.linkedin.com/in/m-n-alam-siddiqui-832b761ba`
- **Software, Full-Stack, SQA & ML Projects (with GitHub Links):**
  1. **Pharmacy Management System** (`https://github.com/SiddiquiMN/Pharmacy_Project`) — Laravel, PHP, Blade, MySQL, MVC, RBAC
  2. **Assignment Submission Management** (`https://github.com/SiddiquiMN/Assignment_Submission_Management`) — Next.js, React, TypeScript, ASP.NET Core (.NET 10), C#, MongoDB, JWT
  3. **Thaura AI — Comprehensive SQA & Security Assessment** (`https://github.com/SiddiquiMN/Thuara_app_SQA_Practice`) — Functional, API, Security, Performance & Cross-Browser Testing
  4. **MIST Reader's Club Book Management System** (`https://github.com/SiddiquiMN/MIST_READER-S_CLUB_DBMS_project`) — PHP, Oracle DB, HTML, CSS, Bootstrap
  5. **Siamese-LSTM Green Space Predictive Framework** (`https://github.com/SiddiquiMN/Siamese-LSTM-Framework`) — Python, Deep Learning, Satellite Image Analysis (Springer Nature)
  6. **Garibook Responsive Homepage** (`https://github.com/SiddiquiMN/Garibook_home_page_clone` | Live: `https://siddiquimn.github.io/Garibook_home_page_clone/`) — React, JavaScript, Vite, GSAP
  7. **Power BI Business Analytics Dashboards** (`https://github.com/SiddiquiMN/PowerBI_Projects`) — Power BI, Business KPI Analytics
  8. **Anchor Eye — IoT & ML Aquaculture Capstone** — Flutter, Dart, Machine Learning, Image Processing, Raspberry Pi (1st Prize Esonance 2023, 1st Runner-Up Robo Carnival 2024)
  9. **Attendance Management System** (`https://github.com/SiddiquiMN/Javaproject`) — Java, OOP
  10. **Explore 360 — Travel Information Website** (`https://github.com/SiddiquiMN/Travel_Vlog-Website` | Live: `https://siddiquimn.github.io/Travel_Vlog-Website/`) — HTML, CSS, Bootstrap
- **Publications:**
  1. *An Ensemble Based Approach for Green Area Segmentation from Satellite Images* — IEEE ICAEEE 2024 (`DOI: 10.1109/ICAEEE62219.2024.10561836`)
  2. *Siamese-LSTM: A predictive model for predicting green space of a location through historical image analysis* — Springer Nature, Earth Science Informatics, Dec 2024 (`DOI: 10.1007/s12145-024-01625-8`)
  3. *Exploring the Usability of Vending Machines through Multi-Method Evaluation Techniques* — IEEE ECCE 2025, Feb 2025
