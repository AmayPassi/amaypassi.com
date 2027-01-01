# Rules for AI agents working on this site

Read this before changing anything.

## Who the site is for

Recruiters and senior AI or analytics managers. They should understand each project in ten seconds: the problem, what Amay built, the result.

## How Amay is positioned

- A **Senior Data Analyst** with strong analytical and visualisation skills.
- An **expert user of AI** who builds software by briefing, steering and testing AI coding agents.
- **Not** a software engineer by training. Never present him as one.
- The approval portal is described as built in **TypeScript and React**.

## Content rules

- Every skill on the site must have a demo that clearly exhibits that skill. Do not add a skill without one.
- No empty boxes or placeholders on the page.
- All demo data is invented. Keep it that way: no real names, emails, employee data or internal system names.
- Use plain language. Avoid internal project names and jargon.
- Keep the portfolio to one page with as few clicks as possible. The navigation also links to **Lab** (`/lab`), where Amay's tools and demos live; Lab entries link to the same destinations as the skills section.
- Contact: email, LinkedIn, and WhatsApp/call on **+34 669 634 420**. Amay explicitly authorised publishing this number on the site for recruiters (2026-12-31) so they can message or call. Floating dock shows WhatsApp, LinkedIn and email only — no Instagram or Facebook (personal).

## Design rules

- Design: **Swiss Signal** (chosen by Amay 2026-12-31). Flat Swiss typography and grid: strong rules, uppercase micro-labels, square corners, generous spacing, no gradients, no emoji.
- Fonts: Inter (Helvetica Neue fallback) for headings and text, tight letter-spacing on headings.
- Colours: strict 2+1 palette — Cashmere `#EDE8DF` + Espresso `#382D28`, with Cornflower Blue `#5674C9` as the single accent (dark mode: Deep Espresso `#1B1614` + Cashmere `#EDE8DF` + Cornflower `#7B96E8` for legibility; chosen by Amay 2027-01-01). No other accent colours.
- All colours are tokens at the top of `css/site.css`, with dark-mode values. Use the tokens; do not hard-code colours.
- Day mode is the default; visitors toggle day/dark in the header and the choice persists. Visitors do not choose colour schemes.
- Buttons: modern but professional — hover-fill sweep, arrow slide, subtle shine, magnetic pull on hover-capable devices, tactile press. The floating contact dock is the one liquid-glass element, with labels expanding on hover. All motion respects `prefers-reduced-motion`.

## Motion rules

- Buttons and tiles shrink to 0.97 on press, over 160 ms.
- Use `cubic-bezier(0.23, 1, 0.32, 1)` for entrances and `cubic-bezier(0.77, 0, 0.175, 1)` for on-screen movement.
- Never use `transition: all` or `ease-in`.
- Respect `prefers-reduced-motion`.

## Quality bar

- The page must work at phone (360 to 430 px), tablet (768 to 1180 px) and desktop widths with no sideways scrolling.
- Light and dark mode must both be legible.
- Touch targets are at least 44 px.
- After any change, open the page at all three sizes and try every demo.
