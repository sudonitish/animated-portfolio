# Animated Portfolio

A personal portfolio template built with Next.js, featuring animated backgrounds and multiple theme options. Fork it and make it yours.

## Features

- Animated backgrounds with multiple theme variants
- Responsive across desktop, tablet, and mobile
- Project showcase with live/GitHub links
- Terminal-style interactive section
- Performance optimized (Core Web Vitals focused)
- SEO ready with structured data and metadata

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (React)
- **Language:** TypeScript
- **Styling:** Tailwind CSS

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view.

## Customize

All personal content lives in one folder — `src/data/`. Update these files:

| File | What to change |
|------|----------------|
| `src/data/profile/personal-info.ts` | Name, bio, skills, experience, projects, contact links |
| `src/data/legal/privacy-policy.ts` | Replace name references |
| `src/data/legal/terms-of-service.ts` | Replace name references |
| `public/download/resume.pdf` | Your resume |
| `public/` icons/favicon | Your branding |

`src/data/config/meta-data.ts` auto-pulls from `personal-info.ts` — no edit needed.

Copy `.env.example` → `.env.local` and set `NEXT_PUBLIC_RESUME_URL` to your resume link (falls back to `#` if unset) and `NEXT_PUBLIC_SITE_URL` to your site URL.

## License

Licensed under the [MIT License](LICENSE).
