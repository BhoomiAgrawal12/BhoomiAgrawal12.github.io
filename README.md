# bhoomi.ai: portfolio

A static site with no build step. It uses plain HTML, CSS and JS, plus GSAP, ScrollTrigger and Lenis from a CDN.

## Run locally

```bash
cd ~/Desktop/portfolio
python3 -m http.server 5173
# open http://localhost:5173
```

## Edit content

Everything you'd want to change lives in **`js/data.js`**: experience, projects, open-source PRs, wins, achievements, blogs and socials.
Add an entry to an array and it shows up on the site.

- **New blog post:** add an object to `blogs`.
- **New project:** add an object to `projects`. `visual` picks the animated artwork:
  `graph | mask | wave | rain | docs | pulse | chat | wipe | bars`. `accent` is `lime | violet | cyan | coral`.
- **New merged PR:** add it to `oss.prs` and bump `merged` on its org.

## Photos

Drop these into `assets/photos/` (square crops look best). Until a file exists, the polaroid shows a placeholder.

| file | used for |
|---|---|
| `profile.jpg` | About card (currently your GitHub avatar) |
| `singapore-india-hackathon.jpg` | Singapore-India Hackathon 2026 |
| `sih-2025.jpg` | Smart India Hackathon 2025 |
| `sih-2024.jpg` | Smart India Hackathon 2024 |
| `acm-summer-school.jpg` | ACM India Summer School |
| `chess.jpg` | Chess |
| `pointblank.jpg` | Point Blank |
| `aventus.jpg` | Aventus 3.0 |
| `cellverse.jpg` | CellVerse |
| `hacktofuture.jpg` | HackToFuture 2.0 |

To add another polaroid, add an entry to `wins` in `data.js`.

`assets/Bhoomi_Agrawal_Resume.pdf` is what the résumé button opens. Replace it to update.

## Deploy

Any static host works. Easiest:

- **Vercel:** `npx vercel` in this folder, or import the repo. No build command needed; the output dir is `.`
- **Netlify:** drag the folder onto app.netlify.com/drop
- **GitHub Pages:** push to a repo and enable Pages on the root

## Easter eggs

- Press <kbd>⌘K</kbd> / <kbd>Ctrl K</kbd> or <kbd>`</kbd> for a terminal (`help`, `neofetch`, `cat chess.txt`, `sudo hire-bhoomi`…)
- Click the hero background to fire a forward pass through the network
- Drag the polaroids around
