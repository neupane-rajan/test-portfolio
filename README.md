# Rohit Neupane — Portfolio

Personal portfolio built with React JS, Vite, React Router, and CSS custom properties following the editorial case-study journal brief in `desgin.md` and content from `info.md`.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Highlights

- **Skills icon section:** Large, borderless, original-color official brand icons (Python, JavaScript, Rust, HTML5, CSS3, Linux, Git, React) bundled locally from `devicon` with no visible text labels and accessible `alt`/`title` attributes.
- **Refined typography:** `Manrope` (400, 500, 600, 700, 800) as the primary type system with tuned geometric tracking (`-0.04em` display, `-0.03em` H2, `-0.02em` H3), `text-wrap: balance` on headings, kerning/ligatures, lining tabular numerals, and a balanced `62ch` reading measure.
- **Relatable visuals:** Editorial daylight workspace photo (`public/images/about-workspace.jpg`) and crisp 16:9 project screenshots (`public/projects/`).
- **Light & dark themes:** Follows system preference with a persisted header toggle.

## Customize demo showcase data

All profile copy, contact links, experience/education dates, and demo projects live in one file:

- `src/data/portfolio.js`

Core identity, education, internship, and skill facts come from `info.md`. Replace the showcase demo values whenever you are ready:

- `siteData.cv.href`: path to your real CV PDF (place in `public/`)
- `siteData.contact.email`, `githubUrl`, `linkedinUrl`
- `siteData.experienceAndEducation` date ranges
- `projects`: replace `SysPulse CLI`, `StudyFlow Notes`, and `PyTidy Scripts` with your own shipped projects and screenshots
