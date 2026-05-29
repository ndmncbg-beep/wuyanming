# Ningbo Target Website

English B2B foreign trade website for Ningbo Target Machinery Co., Ltd.

## What is included

- Next.js App Router source code
- Responsive Home, Products, Product Detail, Applications, About, Factory, Blog, Downloads, Contact, and ad landing pages
- Local product/content data in `lib/site.ts`
- SEO metadata, `robots.ts`, `sitemap.ts`, and product structured data
- Static preview server for environments without npm

## Run as a Next.js site

Install dependencies in an environment with npm:

```bash
npm install
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Run the static preview without npm

Use the bundled Node executable available on this machine:

```powershell
& 'C:\Users\ASUS\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' static-preview/server.mjs
```

Then open:

```text
http://localhost:4173
```

## Before production launch

- Replace placeholder email, phone, WhatsApp, and address in `lib/site.ts`.
- Add the final English catalog PDF to `public/assets` and link it from `app/downloads/page.tsx`.
- Connect the inquiry form to a form backend and conversion tracking.
- Add verified certificates, factory photos, and project cases only after confirmation.
- Review multilingual translations in `i18n/messages.ts` before launch.
- Configure optional translation provider keys in `.env.example` if you plan to automate future translation updates.
