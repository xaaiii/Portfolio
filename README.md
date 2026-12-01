# Zirel Jed M. Manguiat · Engineering Portfolio

A static portfolio built with [Astro](https://astro.build) and Tailwind CSS. Each project is one Markdown file, so you can add projects without touching layout code.

## Run it locally

You need Node.js 22.23 or newer.

```bash
npm install      # first time only
npm run dev      # http://localhost:4321
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Add a project

1. **Create the write-up.** Copy any file in `src/content/projects/` and rename it. The file name becomes the URL, so `line-follower.md` is served at `/projects/line-follower/`.
2. **Fill in the frontmatter.** The build fails with a clear message if a field is missing or misspelled.

   | Field | What it is |
   | --- | --- |
   | `title` | Project name |
   | `summary` | One or two sentences, shown on the card |
   | `category` | `robotics`, `embedded`, `design` or `fabrication` |
   | `featured` | `true` puts it large at the top of Projects (use it on one project only) |
   | `order` | Position within its group (lower comes first) |
   | `context` | e.g. "Senior design project", "Personal build" |
   | `team` | `Team` or `Personal` |
   | `status` | e.g. "Complete", "In progress" |
   | `role` | What you did |
   | `tech` | List of parts, tools and software |
   | `cover` | `src` and `alt` (required) for the card and gallery image |
   | `gallery` | More images, each with `src`, `alt` and an optional `caption` |

3. **Write the body in Markdown.** Use `## What I built`, `## My role` and `## Challenges I solved` as section headings.
4. **Add photos** to `public/projects/<file-name>/`, then point `cover.src` and `gallery[].src` at them, e.g. `/projects/line-follower/cover.jpg`. Use 4:3 photos at least 1600×1200 px, saved as JPG or WebP under about 400 KB each. Delete the placeholder `.svg` files once you've replaced them.

### Placeholders

Any text written as `[ADD: ...]` shows up highlighted in amber on the site, so nothing unfinished slips through. To list every placeholder left:

```bash
grep -rn "\[ADD:" src/
```

## Edit your details

- **Name, pitch, contact links, about text and skills:** `src/data/profile.ts`
- **Experience and achievements:** `src/data/experience.ts`
- **Resume:** replace `public/resume.pdf` (keep the same file name)

## Deploy

### Vercel (easiest)

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repo. Vercel detects Astro automatically, so no settings need changing.
3. Every push to `main` redeploys the site.

### GitHub Pages

1. Push this folder to a GitHub repository with a `main` branch.
2. In the repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push. It sets the base path automatically, so the site works at both `https://<user>.github.io/<repo>/` and a `<user>.github.io` repo.

## How it's built

- `src/content.config.ts`: the project schema
- `src/content/projects/`: one Markdown file per project
- `src/pages/index.astro`: home page (hero, projects, experience, about, contact)
- `src/pages/projects/[slug].astro`: project detail pages
- `src/components/`: page sections and cards
- `src/styles/global.css`: color, font and motion tokens, plus the reduced-motion rules

Motion is CSS only. There's a one-time hero entrance and a staggered reveal as cards scroll in. Hover effects run only on devices with a mouse, and with `prefers-reduced-motion` all movement is replaced by short fades.
