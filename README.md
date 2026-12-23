# R2R Global website

React + Vite + React Router + Tailwind CSS + Lucide + Framer Motion.

## Run

```bash
npm install
npm run dev      # development
npm run build    # client bundle + prerendered HTML, sitemap, 404 in dist/
npm run preview  # preview the build
```

## Where to edit

- Contact numbers, address, WhatsApp text, map query: `src/data/site.js`
- Services / solutions / industries / FAQ / process: `src/data/*.js`
- Projects: `src/data/projects.js`. Put photos in `public/projects/` and set `image: '/projects/name.jpg'`.
- Logo: `src/components/Logo.jsx` currently holds a placeholder mark. Swap in the official logo file.
- Service detail pages: every service and solution has a page at `/services/<slug>` (for example `/services/pcb-design`, `/services/smps-charger-circuit`).

## Notes

- The Google Map uses the keyless embed URL built from the address in `site.js`.
- Vercel serves the prerendered HTML files at extensionless URLs using `cleanUrls` and `trailingSlash: false` in `vercel.json`. Unknown paths should return HTTP 404 using `dist/404.html`; do not add a catch-all rewrite to the homepage.
- The build generates the sitemap from navigation, services and solutions and validates route metadata, headings, internal links and assets. New public routes must be registered in navigation or the route list in `src/entry-server.jsx`.
- SEO metadata is collected from each page’s `Seo` component during prerender; the same component updates the head after client navigation.
