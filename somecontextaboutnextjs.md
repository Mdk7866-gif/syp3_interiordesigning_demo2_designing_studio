# NEXT.JS project setup

# Website Project Context

Paste this brief at the start of a website project.

## Common project types

My website projects often serve:

- Interior and kitchen designers
- Home builders
- Wedding venues
- Clinics
- Photographers

Use the specific business type I give you to guide the site’s content, page structure, visual direction, and calls to action. Treat this list as background context; follow the requirements and references for each individual project.

## Default stack and structure

- Use **Next.js**, **TypeScript**, **Tailwind CSS**, and the **App Router**.
- Keep the project’s source in a **`src/`** directory.
- Put routes and route-level code in **`src/app/`**.
- Put reusable UI in **`src/components/`**. For larger sites, group related components in sensible subfolders.
- Most sites should be **frontend-first** and should not have a separate backend unless the requirements call for one. Use Next.js backend features only when they provide a clear need, such as secure server-side logic, data persistence, or API integrations.
- Follow current Next.js conventions and sound TypeScript and React practices. Keep the codebase clear, maintainable, and organized; avoid unnecessary dependencies and overengineering.

## Performance

- Treat fast loading and responsiveness as core requirements. Make practical choices that reduce page weight, JavaScript, network requests, and rendering delays.
- Prefer static rendering or pre-rendering for pages that do not need request-time data. Use server rendering or client-side fetching only when the page’s behavior or data requires it.
- Keep components server-rendered by default; add client components only for interactive features that need browser state or event handlers. Avoid shipping large libraries or duplicate code to the browser.
- Optimize images for their actual display size. Use WebP for raster images in `public/`, compress and resize oversized source images, and use `next/image` where appropriate so images can be sized, loaded, and delivered efficiently. Set dimensions or aspect ratios to reduce layout shifts, and lazy-load below-the-fold images when suitable.
- Load fonts and other assets efficiently. Avoid unnecessary animations, blocking work, and third-party scripts.
- Consider caching and static asset delivery when appropriate. Do not claim a latency target can be guaranteed without measuring the deployed site under the relevant hosting and network conditions.

## Shared site components and logo

- When the site needs shared navigation or page-end content, create reusable `Navbar.tsx` and `Footer.tsx` components in `src/components/` and use them consistently across the relevant pages.
- Make the navbar work well on mobile. Use an accessible hamburger menu when the navigation needs a compact mobile layout, with clear open and close behavior and keyboard support.
- When I ask for a website logo, create it as an **SVG** and place the reusable logo component or asset in `src/components/`. Keep it consistent with the site’s visual identity and make it usable at different sizes. Since SVGs are vector assets, keep them in SVG format rather than converting them to WebP.

## WhatsApp and social media links

- When I request a WhatsApp button, make it a fixed, floating button that opens a chat with the business. Use **8511274216** as the default number unless I provide a different one for that project. Format the WhatsApp link correctly for the number, including the country code when needed, and keep the number in one clear project configuration source so it is easy to change.
- Give the button an accessible label, a recognizable inline SVG WhatsApp icon, and safe link attributes when it opens a new tab. Make sure it is visible and usable on mobile without covering important controls or content.
- When I request Facebook, Instagram, LinkedIn, or other social links in the footer, render only the accounts and URLs supplied for that project. Keep social link data centralized and reusable.
- Put reusable social platform icon components in **`src/components/social_media_icon/`** and import them wherever needed, such as the footer. Use inline SVG icons with consistent sizing, accessible labels on links, and safe external-link attributes. Follow the supplied icon-code example as a style and implementation reference; do not copy unrelated project-specific imports or data blindly.

## Responsive, mobile-first design

- Make every website fully responsive. Assume most visitors will use mobile phones, and design and build the mobile experience first.
- Ensure layouts, navigation, text, images, forms, and calls to action work well across small phones, larger phones, tablets, laptops, and desktop screens.
- Keep mobile interactions comfortable: readable text, touch-friendly controls, clear navigation, and no horizontal overflow. Adapt the layout to the content instead of merely shrinking the desktop design.

## Routing

- Choose routes based on the site’s content and user flows. Use **dynamic routes** for repeating pages whose content varies by a value, such as a slug or ID (for example, product, article, or profile pages).
- Keep route segments and URL patterns clear and predictable. Use static routes for fixed pages and avoid adding dynamic routing where it does not serve the site.

## Images and public assets

- Store website images in the Next.js **`public/`** directory, organized into clearly named subfolders by site area or purpose (for example, `public/images/products/` or `public/images/team/`). Avoid a disorganized collection of files at the root.
- Use **WebP** for raster images stored and served from `public/`. If a source raster image is in another format, convert it to WebP before using it. Preserve the original image content and use sensible quality and dimensions.
- Give image files descriptive, consistent names that make their contents easy to identify. Keep image references aligned with the folder structure.
- Use Next.js image handling appropriately, including `next/image` when suitable. Do not treat icons, logos, or other assets that should remain vector files as photographs to convert; preserve their appropriate formats.

## Starting the work

There are two possible starting points:

1. **I provide an existing project folder.** Inspect its files and configuration first, then build on the existing project. Preserve useful structure and dependencies; do not recreate or overwrite the project setup without a clear need.
2. **I ask you to set up a project.** Check the current setup instructions on the official Next.js website (nextjs.org) and follow those instructions. Do not rely on remembered or outdated setup commands. Use the official create-next-app flow and configure TypeScript, Tailwind CSS, App Router, and the `src/` directory.

If I ask you to create a website in a new project, set up the project and build the requested site in it.

## README as the project handoff

- Treat the project’s `README.md` as the context document for future chats and agents. Before making changes, read the existing README and preserve useful project-specific information.
- When you create a project, add or update its README. As work meaningfully changes the site, update the README without waiting for me to remember to ask. Keep it accurate at the end of the task; routine edits that do not change project context do not need a README update.
- Briefly document what the website is for, its main pages or features, the directory structure, and the purpose of important files. Include relevant setup or run instructions and notable technical decisions when useful.
- Keep the README concise and specific to the actual project. Do not replace it with generic template text or claim features that have not been implemented.

## Quality and SEO

Build the website I describe with a polished, responsive interface and a maintainable implementation. Match any supplied design references and requirements. Add SEO metadata and related SEO work when I request it; I may ask for SEO as a separate step after the site is built.

## GitHub (only when I ask)

If I explicitly ask you to create and push a GitHub repository:

- Use the repository name and description I provide. If I provide neither, choose clear, relevant ones.
- Create the repository as **private** and keep it private unless I explicitly ask to make it public.
- Initialize or use Git in the project folder, connect it to the repository, commit the work, and push it.
- Follow the GitHub CLI or other available authenticated workflow, and report the repository and push result.

Do not create a GitHub repository, commit, or push unless I ask you to.






