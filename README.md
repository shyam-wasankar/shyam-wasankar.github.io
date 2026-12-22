# Shyam Rajendra Wasankar — Premium Editorial Portfolio

Personal portfolio of **Shyam Rajendra Wasankar**, Application Support & Maintenance Engineer (TCS) and aspiring SRE & DevOps Engineer.

An elegant, editorial-style SRE & DevOps portfolio (ivory, sage and forest green; DM Serif Display + Inter) built with **React + Vite + Tailwind CSS + Framer Motion**, plus a **Node.js / Express** contact API.

---

## ✨ Highlights

- Asymmetric editorial hero ("Build. Monitor. Scale.") with a curved arch portrait frame (falls back to an SW monogram if `portrait` is null).
- Professional highlights, About + focus panel, Experience timeline, Technical Expertise cards, the "Monitor → Detect → Diagnose → Recover → Improve" reliability loop, project cards with status labels, learning roadmap, education, contact
- Restrained Framer Motion reveals; respects `prefers-reduced-motion`
- Contact form with client + server validation, honeypot spam protection, rate limiting (Express) and loading/success/error states
- Accessible: semantic landmarks, skip link, keyboard-friendly menu, visible focus states

## 📁 Structure

```
Porfolio/
├── client/                    React + Vite + Tailwind frontend
│   ├── public/                resume PDF, assets/ (portrait), favicon, og-image
│   └── src/
│       ├── components/        Navbar, Footer, SectionHeader, StatusLabel, Icon, BackToTop
│       ├── sections/          HeroSection, StatsSection, AboutSection, ExperienceSection, SkillsSection,
│       │                      ReliabilityProcess, ProjectsSection, LearningRoadmap, EducationSection, ContactSection
│       ├── data/              profile, experience, skills, process, projects, roadmap, education
│       ├── hooks/             useActiveSection, useCountUp
│       └── styles/            Tailwind + editorial design tokens
├── server/                    Express API (POST /api/contact): validation, sanitizing, rate limit, Nodemailer
├── .github/workflows/         GitHub Pages deployment
└── .env.example
```

## 🚀 Run locally

Requires Node.js 18+ (tested on Node 22).

```bash
npm run install:all          # installs root, client and server dependencies
cp server/.env.example server/.env   # already done once; edit as needed
npm run dev                  # client → http://localhost:5173 · API → http://localhost:5050
```

If SMTP is **not** configured, contact messages in development are printed in the server terminal, so the form works out of the box.

### Enable real email (Gmail example)

1. Turn on 2-Step Verification for the Google account.
2. Create an **App Password**: https://myaccount.google.com/apppasswords
3. In `server/.env`:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=your.gmail@gmail.com
   SMTP_PASS=<16-char app password>
   CONTACT_TO=shyam.wasankar2602@gmail.com
   ```
4. Restart `npm run dev`. The server logs `[mail] SMTP ready`.

Credentials stay on the server only. Never put them in `client/`.

## ✏️ Editing content

All content lives in **`client/src/data/`**:

| File | Contains |
|------|----------|
| `profile.js` | name, intro, links, highlights (self-reported figures), about text, `portrait` |
| `experience.js` | roles and responsibilities |
| `skills.js` | technical expertise categories (no percentages) |
| `process.js` | the five-stage reliability loop (today vs. growing toward) |
| `projects.js` | learning projects, `status`, optional `github` / `demo` URLs (leave `null` until real) |
| `roadmap.js` | learning roadmap with `Practicing` / `Learning` / `Exploring` labels |
| `education.js` | degree details |

- **Years of experience** are computed from `CAREER_START` (June 2024), so they stay consistent with the employment dates.
- **Resume:** replace `client/public/Shyam_Wasankar_Resume.pdf` with your own resume PDF, keeping the same file name.
- **Portrait:** replace `client/public/assets/portrait.jpg` and `portrait.webp` (4:5, e.g. 960×1200).

## 🏗️ Production build

```bash
npm run build     # builds client/dist
npm start         # Express serves the API and the built site on $PORT (default 5050)
```

## ☁️ Hosting on GitHub Pages (automatic)

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds `client/` and publishes it to GitHub Pages.

- A repo named `<username>.github.io` is served at `https://<username>.github.io/`; any other repo name is served at `https://<username>.github.io/<repo>/`. The workflow detects this automatically.
- **Contact form on Pages:** GitHub Pages is static, so the form sends through [FormSubmit](https://formsubmit.co) to `shyam.wasankar2602@gmail.com`. The **first** message triggers a one-time activation email from FormSubmit; click *Activate* and all later messages arrive normally.
- Prefer your own backend? Deploy `server/` (Render/Railway), then set the repository variable `CONTACT_ENDPOINT` to `https://your-api/api/contact` and set `CORS_ORIGIN` on the server to your Pages URL.
- Optional repository **variables** (Settings → Secrets and variables → Actions → Variables): `SITE_URL` (custom domain), `GOOGLE_SITE_VERIFICATION` (Search Console HTML-tag code).

## 🔎 SEO

Built in: name-first `<title>` and `<h1>`, meta description, canonical URL, Open Graph + Twitter card with `og-image.png`, `Person` / `ProfilePage` / `WebSite` JSON-LD (with LinkedIn + GitHub `sameAs`), pre-rendered crawlable text inside `#root`, `sitemap.xml`, `robots.txt`, web manifest and icons.

To rank for your name:
1. **Google Search Console** → add the site URL → verify with the *HTML tag* method → put the code in the `GOOGLE_SITE_VERIFICATION` repo variable → re-run the workflow → click *Verify*.
2. Submit `sitemap.xml` in Search Console and use *URL Inspection → Request indexing*.
3. Add the site URL to your **LinkedIn** (Contact info → Website) and your **GitHub profile** website field. These links are the strongest early signal.
4. Do the same in **Bing Webmaster Tools** (it can import from Search Console).

## 🔌 API

| Method | Route          | Description |
|-------:|----------------|-------------|
| GET    | `/api/health`  | Liveness + whether mail is configured |
| POST   | `/api/contact` | `{ name, email, subject, message }` → `200 {success, message}` · `400 {errors}` · `429` rate limited · `502/503` mail unavailable |

Validation: name 2–80, valid email ≤120, subject 3–150, message 10–5000 chars. Default rate limit: 5 requests per 15 min per IP.

---

Designed & Engineered by **Shyam Rajendra Wasankar**. *Building Reliability, One System at a Time.*

