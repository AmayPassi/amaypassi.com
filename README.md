# amaypassi.com

Personal website for Amay Passi: a senior data analyst in Barcelona who builds working software with AI.

It is a single static page. There is no build step and no framework.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

Then visit http://localhost:8000.

## What is in here

| Path | What it is |
|---|---|
| `index.html` | The whole page: hero, seven skills with demos, experience, contact |
| `css/site.css` | Page styles, with light and dark colour tokens at the top |
| `css/reel.css` | Styles and timing for the 30-second reel |
| `js/site.js` | The skill tabs and all six interactive demos, in plain JavaScript |
| `assets/portrait.jpg` | Portrait used in the hero |
| `assets/approval-portal-reel.mp4` | The reel as a video file with AI voiceover |
| `reel/` | Reel source: the animation fragment, a recording page and the voiceover script |
| `AGENTS.md` | Rules for any AI agent that edits this site |

## How the page is organised

1. **Hero**: portrait, one-sentence positioning, four facts.
2. **Skills**: seven tabs. Each tab is one skill, and its panel holds a demo that exhibits that skill.
3. **Experience**: a short personal paragraph and a timeline of roles and education.
4. **Contact**: email and LinkedIn.

Each skill panel is a `<div class="panel" data-tab="Skill name">` in `index.html`. The tab buttons are generated from those panels, so adding a panel adds a tab.

## Status

This is a working base, not a finished site. Known gaps:

- The demos are small models on invented data, not the real applications.
- The portrait is low resolution (308 pixels wide).
- The reel plays silently on the page; the voiceover is only in the video file.
- No domain or hosting is set up yet.

## Hosting later

Any static host works (GitHub Pages, Netlify, Vercel, Cloudflare Pages). Point the domain at the host once the content is final.
