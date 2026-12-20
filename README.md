# Portfolio: Alok Kumar Choubey

Live site: https://portfolio-rcb-7ffe.vercel.app

A static portfolio site. There is no backend, no database and no API key.

Built with React, TypeScript, Vite, Tailwind CSS, Motion (Framer Motion) and Lucide icons.

## Run it

You need Node.js 20.19 or newer.

```bash
npm install       # once
npm run dev       # development, http://127.0.0.1:5200
npm run build     # type-check, then build into dist/
npm run preview   # serve the production build, http://localhost:4173
```

On Windows, the **Portfolio** shortcut on the desktop does the same as `npm run dev` and opens the site in the browser. Close the minimised "Portfolio server" window or run `stop-portfolio.bat` to stop it.

## Pages

| Address | Content |
| --- | --- |
| `/` | Home: about, skills, projects, GitHub, journey, education, achievements, contact |
| `/projects/<name>` | Case study for each project |
| `/resume` | The full resume as a web page |

## Change the content

All text is in `src/data`. You do not need to edit the components.

| File | Content |
| --- | --- |
| `profile.ts` | Name, title, intro, contact details, about text, education, achievements, journey |
| `resume.ts` | Skills list on the resume page |
| `skills.ts` | Skills on the home page, and the projects that use each one |
| `projects/*.ts` | One file per project: text, diagram, data flow, results, screenshots, links, resume bullets |
| `projects/index.ts` | Order of the projects |
| `github.ts` | Repository list and the date it was checked |

Your phone number appears only on `/resume`. To hide it, set `phone: ''` in `profile.ts`.

### Screenshots

1. Put the PNG or JPG in `screenshots/<project>/<name>.png`.
2. Run `npm run images`. This writes small WebP files to `public/images`.
3. Add it to the project's `shots` list with the id `<project>/<name>`.

### Colours

Dark is the default, and the sun/moon button in the header switches to light. The site remembers the choice. Both sets of colours are at the top of `src/index.css`.

### Social preview

`public/og.png` (1200 x 630) is the picture shown when the link is shared.

## Deploy

The site needs its public address for link previews. Vercel and Netlify provide it automatically. Once you have your own domain, set the environment variable `SITE_URL`, for example `https://example.com`, and deploy again.

### Put the code on GitHub first

Create an empty repository on GitHub, then:

```bash
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/<user>/<repository>.git
git push -u origin main
```

### Vercel

1. Sign in at vercel.com with GitHub, choose **Add New > Project** and import the repository.
2. Keep the detected settings (framework Vite, build `npm run build`, output `dist`) and choose **Deploy**.

`vercel.json` makes addresses such as `/resume` work when opened directly.

### Netlify

1. Choose **Add new site > Import an existing project** and pick the repository.
2. The settings come from `netlify.toml`. Choose **Deploy**.

### GitHub Pages

A project site lives under `/<repository>/`, so the build needs that path:

```bash
# PowerShell
$env:BASE_PATH="<repository>"; $env:SITE_URL="https://<user>.github.io"; npm run build

# bash
BASE_PATH=<repository> SITE_URL=https://<user>.github.io npm run build
```

Publish the `dist` folder, for example with `npx gh-pages -d dist`, then choose the `gh-pages` branch under **Settings > Pages**. Leave `BASE_PATH` out if the repository is named `<user>.github.io` or uses a custom domain.

## Custom domain

1. Buy a domain from any registrar.
2. Add it in the host's settings: **Settings > Domains** on Vercel, **Domain management** on Netlify.
3. The host shows the DNS records to create: usually an `A` record for the main domain and a `CNAME` for `www`. Copy those exact values into your registrar's DNS page.
4. Wait for DNS to update, from a few minutes to a day. The host adds HTTPS itself.
5. Set `SITE_URL` to the new address and deploy again.
