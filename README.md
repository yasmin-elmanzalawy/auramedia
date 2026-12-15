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

### Connecting the custom domain

1. Set `siteUrl` in `site.config.js` to the domain, e.g. `https://auramedias.com`.
2. Create `public/CNAME` containing just the domain, e.g. `auramedias.com`.
3. In the repository's Settings → Pages, enter the domain, and add the DNS records GitHub shows at your domain provider.
