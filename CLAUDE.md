@AGENTS.md

# Project: Wofflans Bakery/Café Demo Website

A frontend-only demo website for a bakery/café called Wofflans. There are 4 pages, added one at a time by pasting in designs exported from Google Stitch.

## Stack

- **Next.js 16.2.4** — App Router (`app/` directory), no Pages Router
- **React 19.2.4**
- **Tailwind CSS 4.x** — utility-first, no config file needed
- **TypeScript 5.x**
- Package manager: **pnpm**

## File structure

```
app/
  layout.tsx        # Root layout (shared across all pages)
  globals.css       # Global styles
  page.tsx          # Page 1 (homepage)
  menu/page.tsx     # Page 2
  about/page.tsx    # Page 3
  contact/page.tsx  # Page 4 (or whatever the 4th page is)
```

> Page routes will be confirmed as each page is added. Use the page title/purpose from the design to determine the correct route.

## How to handle "page N" commands

When the user sends **`page N`** followed by pasted code (from Google Stitch):

1. **Read the AGENTS.md guide** in `node_modules/next/dist/docs/` before writing any code, as this Next.js version may have breaking changes.
2. **Identify what the page is** (home, menu, about, contact, etc.) from the design content.
3. **Convert** the pasted code to a valid Next.js App Router page:
   - Output a default-exported React component as a `.tsx` file
   - Replace raw HTML/CSS with Tailwind utility classes
   - Use `next/image` for `<img>` tags where appropriate
   - Use `next/link` for internal navigation `<a>` tags
   - Add `"use client"` only if the component needs interactivity (state, events)
   - Keep it as a Server Component by default
4. **Write the file** to the correct `app/` route based on the page purpose.
5. **Update `app/layout.tsx`** if the design includes shared elements (nav, footer) that should live there — extract them out rather than duplicating across pages.
6. **Do not invent features** not present in the design. Implement exactly what was pasted.

## Shared components

If a navbar, footer, or other element appears on multiple pages, extract it to `app/components/` (e.g., `app/components/Navbar.tsx`) and import it in `layout.tsx`.

## Fonts and assets

- Google Fonts: load via `next/font/google` in `layout.tsx`
- Local images: place in `public/` and reference as `/filename.ext`
- External images: configure allowed domains in `next.config.ts` if needed

## Status

| Page | Route | Status |
|------|-------|--------|
| 1 | `/` | done |
| 2 | `/story` | done |
| 3 | `/menu` | done |
| 4 | `/visit` | done |
