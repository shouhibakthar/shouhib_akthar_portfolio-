# Shouhib Akthar — Graphic Designer Portfolio

React + Vite portfolio built from the portfolio PDF. All artwork is the original designs from the PDF (no stock images).

## Run locally
    npm install
    npm run dev        # development server
    npm run build      # production build into dist/
    npm run preview    # preview the production build

## Deploy
Upload the contents of `dist/` to any static host (Netlify, Vercel, GitHub Pages, cPanel). Paths are relative, so it also works in a sub-folder.

## Editing content
- `src/data.js` — name, contact details, About text, experience, skills, clients and all projects (titles, descriptions, categories).
- `public/works/` — full-resolution project pages (`<id>-<n>.webp`) and thumbnails (`<id>-<n>-t.webp`).
- `public/clients/`, `public/about/`, `public/hero.webp` — logo crops, About photo and hero image.

## Notes
- The WhatsApp button uses the phone number from the PDF (+91 9159218021). Change `profile.whatsapp` in `src/data.js` if that number is not on WhatsApp.
- The contact form opens the visitor's email app with the message pre-filled (no backend needed).
