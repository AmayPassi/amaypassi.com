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
- Keep it to one page with as few clicks as possible.
- Show email and LinkedIn only. Do not add a phone number.

## Design rules

- Fonts: Bricolage Grotesque for headings, DM Sans for text.
- Colours: white ground, near-black text, and **one** signature colour, saffron `#F4B41A`. Do not add other accent colours.
- All colours are tokens at the top of `css/site.css`, with dark-mode values. Use the tokens; do not hard-code colours.
- Rounded tiles (20 px radius), generous spacing, no gradients, no emoji.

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
