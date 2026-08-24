# Portfolio — Full-Stack / TypeScript Developer

Personal portfolio website of a Full-Stack / TypeScript Developer with 4 years of experience building modern web applications — frontend and backend.

Built with Next.js, React and Tailwind CSS. Dark, minimal, motion-driven design featuring a 3D hero scene, smooth scrolling, custom cursor, scroll-linked animations and marquee tech stack.

## Tech Stack

| Category | Technologies |
| --- | --- |
| Framework | [Next.js](https://nextjs.org) 16 (App Router, Turbopack) |
| UI | React 19, Tailwind CSS 4, shadcn/ui components |
| Animations | Framer Motion, Lenis smooth scroll |
| 3D | Three.js, @react-three/fiber |
| Language | TypeScript |

## Getting Started

Requires Node.js 18.18+ and [pnpm](https://pnpm.io).

```bash
# install dependencies
pnpm install

# start dev server (http://localhost:3000)
pnpm dev

# production build + start
pnpm build
pnpm start

# lint
pnpm lint
```

## Project Structure

```
app/
  layout.tsx        # root layout, fonts, metadata
  page.tsx          # page composition
  globals.css       # theme tokens, noise overlay, marquee animations
  icon.svg/png      # favicon set (also favicon.ico, apple-icon.png)
components/
  navbar.tsx        # fixed header + mobile menu
  hero.tsx          # full-screen intro with 3D sphere
  sentient-sphere.tsx
  section-blend.tsx # gradient blend between sections
  about.tsx         # statements marquee + education grid
  works.tsx         # selected projects list with hover preview
  tech-marquee.tsx  # infinite tech-stack marquee
  footer.tsx        # contact CTA + links
  custom-cursor.tsx
  smooth-scroll.tsx
  ui/               # shadcn/ui primitives
public/             # static assets
```

## Sections

1. **Hero** — Full-Stack Developer / four years of craft, 3D sentient sphere background.
2. **About** — developer statements plus education: WIUT (Information Technology), Monday IT Academy (JavaScript & Web Development), IT Force Academy (Python & Programming Fundamentals).
3. **Selected Works** — TWOKAX, Velocity Drive, Educational Platform.
4. **Tech Marquee** — TypeScript, JavaScript, React, Next.js, Node.js, Supabase, Firebase, Git, GitHub, Vercel, GitHub Pages, Python.

## Customization

Placeholder links are intentionally left for manual replacement:

- Project URLs — `href` in `components/works.tsx`
- GitHub / project links — `components/footer.tsx`
- Contact email — `mailto:` in `components/footer.tsx`

Site metadata lives in `app/layout.tsx`; theme tokens in `app/globals.css`.
