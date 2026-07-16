# Rudra — Developer Portfolio

A professional, minimal, Apple-inspired developer portfolio built for the MCC Website Team selection interview.

---

## Project Overview

This is a single-page React application showcasing my skills, projects, and background as a second-year B.Sc. Computer Science student.

The portfolio is intentionally built with clean, readable code — prioritising engineering quality over visual complexity — because every line may be discussed in an interview.

---

## Features

- **Multilingual greeting animation** — cycles through Hello, नमस्ते, Hola, Bonjour, こんにちは, Ciao
- **Dark / Light mode toggle** — managed via React state and Tailwind's `dark` class strategy
- **Hero section** — name, subtitle, bio, and action buttons
- **About** — professional bio and values list
- **Timeline** — vertical milestone timeline driven by a data file
- **Skills** — three grouped categories: Comfortable / Familiar / Learning
- **Projects** — AppGuardia and SIH AI Prototype with tech badges and private indicators
- **Achievements** — state and national competition recognition
- **What I Bring** — team-relevant professional qualities
- **Contact** — social links and a working frontend form
- **Responsive** — works on mobile, tablet, laptop, and desktop
- **Accessible** — semantic HTML, alt text, keyboard navigation, ARIA labels

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | Component-based UI |
| Vite 5 | Development server and build tool |
| JavaScript (ES6+) | Application logic |
| Tailwind CSS 3 | Utility-first styling |
| React Icons | Icon library |

---

## Folder Structure

```
Portfolio/
├── public/
│   └── rudra.jpg              ← Profile photo (add yours here)
├── src/
│   ├── assets/                ← Static assets (resume PDF, etc.)
│   ├── components/
│   │   ├── Navbar.jsx         ← Fixed top nav with dark mode toggle
│   │   ├── GreetingAnimation.jsx ← Intro animation
│   │   ├── Hero.jsx           ← Landing hero section
│   │   ├── About.jsx          ← Bio and values
│   │   ├── Timeline.jsx       ← Career milestones
│   │   ├── Skills.jsx         ← Skill groups
│   │   ├── Projects.jsx       ← Project cards
│   │   ├── Achievements.jsx   ← Competition achievements
│   │   ├── WhatIBring.jsx     ← Team qualities
│   │   ├── Contact.jsx        ← Contact form and links
│   │   ├── Footer.jsx         ← Page footer
│   │   └── SectionHeading.jsx ← Reusable heading component
│   ├── data/
│   │   ├── greetings.js       ← Multilingual greeting words
│   │   ├── skills.js          ← Skills grouped by proficiency
│   │   ├── timeline.js        ← Career milestone data
│   │   └── projects.js        ← Project metadata
│   ├── styles/
│   │   └── index.css          ← Tailwind directives + custom utilities
│   ├── App.jsx                ← Root component (dark mode state)
│   └── main.jsx               ← React entry point
├── index.html                 ← Vite HTML entry with Google Fonts
├── vite.config.js             ← Vite configuration
├── tailwind.config.js         ← Tailwind configuration
├── postcss.config.js          ← PostCSS configuration
└── package.json               ← Dependencies and scripts
```

---

## Installation

Make sure you have [Node.js](https://nodejs.org/) (v18 or higher) installed.

Clone the repository and install dependencies:

```bash
git clone https://github.com/your-username/portfolio.git
cd portfolio
npm install
```

---

## Running Locally

Start the Vite development server:

```bash
npm run dev
```

The site will be available at `http://localhost:5173`.

---

## Adding Your Profile Photo

1. Place your photo file in the `public/` folder
2. Rename it to `rudra.jpg`
3. The `Hero` component will automatically display it

If no photo is found, the site shows a graceful fallback with the letter "R".

---

## Deployment

### Build for production

```bash
npm run build
```

This generates an optimised static site in the `dist/` folder.

### Deploy to Vercel (recommended)

1. Push the project to GitHub
2. Import the repository at [vercel.com](https://vercel.com)
3. Vercel auto-detects Vite — no configuration needed
4. Click Deploy

### Deploy to Netlify

1. Push to GitHub
2. Connect at [netlify.com](https://netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Deploy to GitHub Pages

```bash
npm install -D gh-pages
```

Add to `package.json` scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

```bash
npm run deploy
```

---

## Customisation Checklist

Before deploying, update the following placeholders:

- [ ] `public/rudra.jpg` — add your profile photo
- [ ] `src/components/Hero.jsx` — update GitHub profile URL
- [ ] `src/components/Contact.jsx` — update email, LinkedIn, GitHub URLs
- [ ] `src/data/projects.js` — update `detailsLink` when project pages are ready
- [ ] `src/data/timeline.js` — adjust dates and descriptions as needed

---

## Future Improvements

- [ ] Connect contact form to a real API (Formspree / EmailJS)
- [ ] Add project detail pages with React Router
- [ ] Persist dark mode preference in `localStorage`
- [ ] Add meta tags for better social sharing (Open Graph)
- [ ] Write unit tests with Vitest
- [ ] Add CI/CD with GitHub Actions

---

## License

This project is open source and available under the [MIT License](LICENSE).
