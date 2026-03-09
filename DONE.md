# Rasmus Empire — Showcase Website

## What Was Built

A clean, modern, dark-themed personal brand showcase site for **Rasmus Empire** — a personal AI agent ecosystem. Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and Framer Motion.

## Sections

| Section | Description |
|---|---|
| **Navigation** | Fixed top nav with scroll blur effect, logo, desktop + mobile responsive menu |
| **Hero** | Full-screen landing with "Rasmus Empire" gradient headline, animated badge, floating orbs, CTA buttons, scroll indicator |
| **Agents** | 6-card grid showcasing agents: Architect, Builder, Scribe, Analyst, Oracle, Sentinel — each with unique accent colors, skills, and hover effects |
| **About** | Two-column layout explaining the empire concept + 4 pillars (Always On, Specialized Intelligence, Composable, Compounding Output) |
| **Connect** | Social links (X, GitHub, LinkedIn) + email CTA |
| **Footer** | Minimal footer with logo, copyright, nav links |

## Design

- Dark theme (`#07070f` base)
- Purple/blue gradient accents (clawport.dev inspired aesthetic)
- Noise texture overlay for depth
- Subtle grid pattern in hero
- Scroll-triggered animations via Framer Motion `useInView`
- Hover effects with dynamic border/glow per agent color
- Fully responsive (mobile, tablet, desktop)

## Tech Stack

- **Next.js 16** — App Router, static export
- **TypeScript** — full type safety
- **Tailwind CSS v4** — utility-first styling
- **Framer Motion** — scroll animations and entrance effects

## How to Run

```bash
cd /home/agent/projects/test-app

# Development
npm run dev
# → http://localhost:3000

# Production build
npm run build
npm run start
```

## File Structure

```
app/
├── layout.tsx          — Root layout + metadata
├── page.tsx            — Main page (assembles all sections)
├── globals.css         — Dark theme variables, scrollbar, noise texture
└── components/
    ├── Nav.tsx         — Sticky navigation
    ├── Hero.tsx        — Hero section
    ├── Agents.tsx      — Agents showcase grid
    ├── About.tsx       — About/what is this section
    ├── Connect.tsx     — Contact/social section
    └── Footer.tsx      — Footer
```
