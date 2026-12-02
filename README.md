# Designing Studio

## Live website

[https://syp3interiordesigningdemo2designing.vercel.app](https://syp3interiordesigningdemo2designing.vercel.app)

Animated interior-design demo. It reuses the sample projects, photographs, founder portrait, and contact details from the Mahapragya Architects demo. The look is darker and more kinetic than that site.

Read `somecontextaboutnextjs.md` with this file. This README wins when they disagree about this project.

## Stack

- Next.js, TypeScript, Tailwind CSS, App Router, source in `src/`
- `cacheComponents` and `partialPrefetching` are on in `next.config.ts`
- Frontend only. Do not add a backend unless asked.
- Do not commit or push unless asked.

## Run

```bash
npm run dev
```

Open http://localhost:3000. `/` redirects to `/home`. If that port is taken, Next.js prints the next free port.

## Routes

| URL | File | What it is |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Redirects to `/home` |
| `/home` | `src/app/home/page.tsx` | Default landing page. Hero, moving project names, four featured projects |
| `/projects` | `src/app/projects/page.tsx` | All sample projects |
| `/projects/[slug]` | `src/app/projects/[slug]/page.tsx` | Notes and photos. Phones show each photo in its own shape. From `md` up, photos sit in an even 4:3 grid |
| `/services` | `src/app/services/page.tsx` | Four sample services |
| `/about` | `src/app/about/page.tsx` | Founder, visit details, social icons, map |

`generateStaticParams` lists every project slug. The detail page awaits `params` inside `<Suspense>` because Cache Components is enabled.

## Shared chrome

- `src/components/Navbar.tsx` is the client navbar. Home, Projects, Services, About. Below `md`, they sit in a hamburger menu.
- `src/components/Footer.tsx` holds the address, phone, email, and social marks.
- `src/components/Logo.tsx` is the SVG mark.
- `src/components/WhatsAppButton.tsx` opens `https://wa.me/918511274216` with a pre-filled message for the current page: home, the open project, services, the studio visit, or the project list.
- `src/components/social_media_icon/` has the Instagram, Facebook, and LinkedIn SVGs.
- `src/components/Reveal.tsx` fades sections in as they enter the screen. Motion is removed when the visitor prefers reduced motion.
- `src/components/Photo.tsx` reserves each photo’s box before the file arrives, shows a spinner until it loads, and lazy-loads photos that are not the first ones on screen. Cards and the home features stay 4:3. The home hero fills its section. Detail photos keep their own shape on phones and crop to 4:3 from `md`.

## Data

- `src/data/projects.ts` and the WebP folders in `public/` are copied from the first demo. Do not describe the photographs as this studio’s own completed work.
- `src/data/studio.ts` holds the Pune address, hours, phone +91 85112 74216, email studio@mahapragyaarchitects.in, social URLs, and the map.
- `public/founder-arvind-kulkarni.webp` is a generated portrait of the fictional founder Arvind Kulkarni.

## Folder map

```text
src/app/                 routes, layout, global CSS
src/components/          navbar, footer, logo, photo frame, WhatsApp, reveal
src/components/social_media_icon/  brand SVG marks
src/data/                projects and studio details
public/<project-slug>/   sample photographs
somecontextaboutnextjs.md  general Next.js preferences
```
