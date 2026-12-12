# Om Nagpure: Portfolio

Personal portfolio built with React, Vite, Tailwind CSS v4, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
cp .env.example .env    # add your Web3Forms key
npm run dev             # http://localhost:5173
npm run build           # production build → dist/
```

## Update content (no component changes needed)

| What | Where |
|---|---|
| Name, links (LinkedIn, email), education, certifications, experience, achievements, currently learning | `src/data/profile.js` |
| Skills | `src/data/skills.js` |
| Projects and case studies | `src/data/projects.js` |
| Resume | drop **one** PDF into `src/assets/resume/` |
| Profile photo | drop one image into `src/assets/photo/` |
| Project screenshots | `src/assets/projects/<project-slug>/` (first file alphabetically becomes the thumbnail) |
| Certificate images | `src/assets/certificates/<certificate-id>.png` (id from `profile.js`) |

Empty links are hidden automatically, and buttons only appear when their file exists.

## Contact form

Uses [Web3Forms](https://web3forms.com) (free). Create an access key with your email and set
`VITE_WEB3FORMS_KEY` in `.env` and in Cloudflare Pages. Without a key, the form is replaced by a notice. It never shows a fake success message.

## Deploy to Cloudflare Pages

1. Push this folder to a GitHub repository.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → choose the repo.
3. Framework preset **React (Vite)**, build command `npm run build`, output directory `dist`.
4. Settings → Environment variables: add `VITE_WEB3FORMS_KEY`.
5. Deploy. Every push to `main` redeploys automatically; HTTPS is on by default.
6. If the project name gives a URL other than `omnagpure.omnagpure111.workers.dev`, update `siteUrl` in `profile.js`
   and the URLs in `index.html`, `public/robots.txt` and `public/sitemap.xml`.

Client-side routes (`/projects/...`) and the 404 page work through Cloudflare Pages' built-in SPA fallback.
