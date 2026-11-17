# Sherpur Red Crescent Youth

A bilingual English and Bangla website for Sherpur Upazila RCY, built with Next.js, TypeScript, and TinaCMS.

## Run locally

Use Node.js 22.x or 24.x. From the repository root:

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. Run `npm run tina:dev` to open the local Tina editor.

## TinaCMS editing

Tina collections manage homepage content, pages, the Youth Leaders' Honour Board, activities, gallery images, people, roles, departments, notices, governance documents, settings, and contact links. Page records support copy, uploaded photos, alt text, captions, photo grids, and links. New media is stored in `public/uploads/`.

For hosted Tina Cloud editing, configure `NEXT_PUBLIC_TINA_CLIENT_ID` and the server-only `TINA_TOKEN` in Vercel, then connect Tina Cloud to this GitHub repository. The CMS admin is generated during the production build when both credentials are available and is served at `/admin/index.html`. Without Tina Cloud credentials, the public site still builds from checked-in content.

The migrated archive includes 162 original image files, source page copy and project records, 21 volunteer profiles, contact links, and four Youth Leaders' Honour Board entries. Existing migrated profiles and gallery records are marked published and appear on the site.

To add a profile, create a record under **People & Roles** with a unique profile route ID, display name, role, biography, and portrait. It appears in the profile directory and gets its own `/team/profiles/<id>` page. To add a board entry, create a **Youth Leaders' Honour Board** record with a unique URL slug and board order. Homepage copy and photos are edited under **Homepage**; archive images are added under **Gallery items**. For new records, set **Approved for public release** and **Published**. Gallery records also need **Photo permission confirmed**. Leadership names need **Name and leadership term verified**; biographies and portraits use their separate consent fields.

## Pages

- `/` and `/bn` - bilingual homepages
- `/about` - organization and history
- `/work` and `/work/eid-projects` - activities and Eid projects
- `/gallery` - photo archive
- `/team`, `/team/committee`, `/team/leadership-history`, `/team/senior-rcys`, `/team/profiles` - team pages and profiles
- `/resources/notices` and `/resources/governance` - notices and rules
- `/contact` - public contact channels

Legacy HTML URLs redirect to their redesigned pages. Next.js generates the sitemap and robots file.

## GitHub and Vercel

Import the repository into Vercel as a Next.js project with this repository root as the project root. Use Node.js 22.x or 24.x. Vercel runs `npm run build`, which builds the Tina admin when credentials are set and then builds the Next.js site. The canonical production origin defaults to `https://rcysherpur.orgs.bd`; preview deployments use their Vercel deployment URL. Set `NEXT_PUBLIC_SITE_URL` to override the canonical origin.

Tina uses Vercel's current deployment branch by default. Set `GITHUB_BRANCH` only when intentionally pinning Tina to a specific branch. Configure Tina Cloud with the same repository and production branch, add the deployed site origin to Tina Cloud's Site URLs, and keep `TINA_TOKEN` private.
