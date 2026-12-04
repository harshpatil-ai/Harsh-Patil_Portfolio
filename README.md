# Corporate Professional Portfolio — DYPCOEI Incubation Centre Mentorship Program

A client-approval-ready, 8-page **Corporate Professional Developer Portfolio** engineered with React, TypeScript, Tailwind CSS, React Router, and Framer Motion (`motion/react`), designed for individual client subdomain deployment under `https://my-profile.in`.

---

## Multi-Page Architecture

Every navigation item opens its own dedicated React Router route (`/` through `/contact`) while sharing a persistent corporate header and footer:

| Route | Page Title | Purpose |
| --- | --- | --- |
| `/` | Home | Executive hero, portrait, quick actions, 4-column KPI strip, featured projects, skills overview, education preview, certificate preview, contact CTA |
| `/about` | About | Personal background, SPPU academic profile, engineering journey milestones, career interests |
| `/skills` | Skills | Categorized technical matrix (Programming Languages, Frontend, Backend, Developer Tools, Core CS) |
| `/projects` | Projects | Interactive status filter, project case studies, live demo & GitHub links, public repositories strip |
| `/gallery` | Gallery | Category-filtered media showcase (Project Screenshots, Certificates, Portfolio Visuals) with interactive Lightbox modal and Achievements |
| `/certificates` | Certificates | All 10 verified credentials with specialization filter tabs, inline PDF/image modal preview, and direct file downloads |
| `/experience` | Experience | 4 verified internships & hands-on engineering training programs, linked certificate previews, and full Curriculum Vitae viewer/download |
| `/contact` | Contact | Direct email/phone/WhatsApp/social links, email inquiry composer, and optional Google Contacts OAuth save |

---

## Client & Subdomain Customization

1. **DYPCOEI Incubation Centre Footer Link (`src/config/siteConfig.ts`)**:
   - Update `INCUBATION_CENTRE_CONFIG.officialWebsiteUrl` or set `VITE_DYPCOEI_IC_URL` in `.env` so the mandatory footer credit (`Designed by DYPCOEI Incubation Centre`) opens the verified official website in a new tab (`target="_blank" rel="noopener noreferrer"`).
2. **Client Profile, Projects & Credentials (`src/data/portfolioData.ts`)**:
   - Update `HARSH_PROFILE`, `EDUCATION_DATA`, `SKILL_CATEGORIES`, `PROJECTS_DATA`, `CERTIFICATES_DATA`, `ACHIEVEMENTS_DATA`, and `INTERNSHIPS_EXPERIENCE_DATA`.
3. **Media & PDF Assets (`public/`)**:
   - Place the client resume PDF at `public/Harsh_Patil_Resume.pdf` (or update `HARSH_PROFILE.resumeUrl`), portrait in `public/assets/`, and certificate files in `public/certificates/`.

---

## Local Development & Subdomain Deployment (`*.my-profile.in`)

```bash
# Install dependencies
npm install

# Run full-stack Express + Vite dev server on port 3000
npm run dev

# Type-check & build production bundle into dist/
npm run lint
npm run build

# Start production Express server (serves dist/ with SPA route fallback)
NODE_ENV=production npm start
```

### Static Subdomain Hosting (`https://<client>.my-profile.in`)
- Run `npm run build` and deploy the `dist/` directory.
- `public/_redirects` is included (`/* /index.html 200`) so direct visits or page refreshes on `/about`, `/projects`, `/certificates`, etc. resolve cleanly on static edge hosts.
