# AURA Media website

The website for Aura, a social media management and content creation agency in Egypt.
Built with React and Vite. Every page is prerendered to plain HTML at build time, so search engines see the full content.

## Run it locally

```bash
npm install
npm run dev
```

## Edit the content

- **Words, services, projects, contact details:** `src/content.js`
- **Page titles and descriptions (SEO):** `pages` in `src/content.js`
- **Reels on the home page:** the `reels` list in `src/components/Sections.jsx`; put video files in `public/reels/`
- **Project video:** the `video` field of a project in `src/content.js`; put files in `public/videos/`
- **Colours and styles:** `src/styles.css`

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).

### Custom domain

The site is served at https://auramedias.com (`siteUrl` in `site.config.js`, and `public/CNAME`).
DNS is managed in Squarespace: four A records on `@` pointing to GitHub Pages
(185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and a CNAME on `www` pointing to `yasmin-elmanzalawy.github.io`.
The domain is also set in the repository's Settings → Pages.
