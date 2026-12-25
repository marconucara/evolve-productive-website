# AGENTS.md

This file provides guidance to coding agents working in this repository.

## What this repository is

The public website of Evolve Productive OÜ, live at
[evolve-productive.com](https://www.evolve-productive.com/). Three static
pages: home, about, contact. It tells people who might work with the company
what it does and who runs it, and lets anyone who has to check the company
find its details.

It started as a fork of the chronark.com template, so some code and
dependencies are leftovers the site does not use (see "Leftovers").

## Repository structure

- `app/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`: the pages. The
  texts are written directly in them.
- `app/layout.tsx`: fonts, page title, description and social preview.
- `app/components/footer.tsx`: company details, shown on every page.
- `app/components/`: navigation, cards, particle background.
- `global.css`, `tailwind.config.js`: styles and animations.
- `public/`: favicon, social preview image (`og.png`), heading font.

## Stack and commands

Next.js 13 (App Router), React 18, Tailwind CSS 3. Node version in
`.tool-versions`.

The lockfile is in the pnpm 8 format. Use pnpm 8: a newer version would
rewrite the lockfile.

```sh
npx -y pnpm@8.15.9 install --frozen-lockfile
npx -y pnpm@8.15.9 dev      # local development
npx -y pnpm@8.15.9 build    # production build, also checks types
npx -y pnpm@8.15.9 start    # serve the production build
```

There are no tests. Before calling a change done, run the build and look at the
three pages at desktop, phone and landscape phone sizes. The home page fades in
over 3 seconds: wait for it before taking a screenshot.

## Deployment

Vercel deploys every push to `main` to production. Do not push without the
owner's approval.

## Rules

- **Company details are a legal requirement.** The Estonian Commercial Code,
  § 15(2), requires the business name, registered office and registry code on
  the company's website. Keep the footer on every page, new ones included. The
  reference for name, code and address is the
  [e-Business Register](https://ariregister.rik.ee/eng/company/16906731).
- **Say only what is true today.** No inflated experience, no services that are
  not offered, no products announced before the owner decides to.
- **Never name clients** without the owner's explicit approval.
- **This repository is public.** No private information in code, comments, docs
  or commit messages.
- **Language.** The site, the docs and the commit messages are in English. Chat
  with the owner may happen in other languages.
- **Commits** follow the existing style: `feat: ...`, `fix: ...`.

## Leftovers

Contentlayer, the MDX components and the Upstash client come from the template.
No page uses them, but Contentlayer is still wired into `next.config.mjs`.
Do not build on them.
