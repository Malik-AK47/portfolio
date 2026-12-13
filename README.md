# Malik Nadeem - Personal Portfolio

[![Live Website](https://img.shields.io/badge/Live%20Website-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://malik-nadeem.netlify.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Malik--AK47-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Malik-AK47)

A responsive personal portfolio for **Malik Nadeem**, a Java Spring Boot developer who builds secure REST APIs and scalable backend applications.

**Live:** https://malik-nadeem.netlify.app/

## Overview

The portfolio presents my profile, education, technical skills, resume, and selected backend and frontend projects. It includes responsive navigation, animated text, contact options, and direct links to live deployments and source code.

## Features

- Responsive layout for mobile, tablet, and desktop
- Animated hero section with rotating role descriptions
- Profile and technical skills overview
- Education timeline
- Detailed project cards with source-code links
- Downloadable PDF resume
- Contact form powered by Formspree
- Social profile links
- Scroll-to-top control

## Featured Projects

| Project | Description | Repository |
| --- | --- | --- |
| Portfolio Website | React and Vite portfolio with a responsive, component-based interface | [GitHub](https://github.com/Malik-AK47/portfolio) |
| Learning Management System | Spring Boot LMS with JWT security, RBAC, course workflows, quizzes, and certificates | [GitHub](https://github.com/Malik-AK47/LMS) |
| Concurrency-Safe Reservation Engine | PostgreSQL-backed reservation API with pessimistic locking, idempotency, and concurrency testing | [GitHub](https://github.com/Malik-AK47/reservation_engine) |

## Tech Stack

- React 19
- Vite 7
- JavaScript
- Tailwind CSS
- Framer Motion
- React Icons
- React Parallax Tilt
- Typewriter Effect
- Formspree
- Netlify

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Install

```bash
npm ci
```

### Run locally

```bash
npm run dev
```

Vite will print the local development URL, normally `http://localhost:5173/`.


## Project Structure

```text
src/
├── assets/
│   ├── Resume/
│   └── profile.png
├── components/
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Education.jsx
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── Projects.jsx
│   └── ScrollToTop.jsx
├── App.jsx
├── main.jsx
├── App.css
└── index.css
```

## Deployment

The site is deployed on Netlify. Push the changes to the `main` branch, run `npm run build`, and publish the generated `dist/` directory.

## Contact

- [GitHub](https://github.com/Malik-AK47)
- [LinkedIn](https://www.linkedin.com/in/malik-nadeem47/)
- [Portfolio](https://malik-nadeem.netlify.app/)
