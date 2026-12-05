# Praveen Portfolio (PK.dev)

Portfolio website of Paturi Praveen Kumar. A static site: one `index.html` (HTML, CSS and JavaScript, no framework) plus assets in `public/`.

## Run locally
- Quick: open `index.html` in a browser.
- Or with a local server (needs Node.js): `npm start`

## Build
`npm run build` copies the site into `dist/`.

## Configure (inside `index.html`, the `CONFIG` object in the script)
- `resumeUrl`: e.g. put `resume.pdf` in `public/assets/` and set `"public/assets/resume.pdf"`. Empty = Resume button disabled.
- `formEndpoint`: a form service URL (e.g. Formspree). Empty = the form opens the visitor's email app.
- `repos`: real GitHub repositories to show.
- Project demo/GitHub links: `DATA.projects` (`demo`, `repo`).

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: Add New, Project, import the repo.
3. Settings come from `vercel.json` (build `npm run build`, output `dist`). Click Deploy.

## Structure
index.html, build.js, package.json, vercel.json
public/images/profile.svg, public/icons/favicon.svg, public/fonts/, public/assets/

Fonts load from Google Fonts. Project illustrations are inline SVG.

## Assets and contact
The source archive contained only remote asset metadata, not the original profile photo or resume PDF. The included PK initials SVG is a temporary image. To add your photo, copy it to public/images/profile.jpg and update the hero image src in index.html. To enable the resume button, place the actual PDF in public/assets/resume.pdf and set CONFIG.resumeUrl to "public/assets/resume.pdf". Project and certificate URLs are not supplied; inactive controls are intentional. The example-style contact form validates input and opens an email application unless CONFIG.formEndpoint is configured. This is a standalone static site and does not connect to the original Lovable/Supabase backend.
