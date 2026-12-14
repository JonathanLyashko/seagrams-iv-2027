# Seagram’s IV 2027

The University of Waterloo Debating Society’s tournament site, built with the Next.js App Router and TypeScript.

Use Node.js 22.13 or later in the 22.x series, or Node.js 24 LTS.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

- Update the schedule, organizers, FAQs, contact details, and links in `app/content/tournament.ts`.
- Page sections live in `app/components`. Shared site styles live in `app/components/site.module.css`.
- Place tournament artwork in `public/images`.
- Once the registration and social URLs are available, enter them in the `links` object to replace the pending labels.

Set `SITE_URL` to the public origin for social previews when hosting outside Vercel or using a custom canonical domain. Vercel otherwise supplies the production hostname.

Run `npm run lint` and `npm run build` to check changes. Run `npm start` after building to serve the production app.
