# trojan2001.github.io

My site: security research, write-ups and projects. Built with [Astro](https://astro.build) and published by GitHub Actions on every push to `main`.

## Run it

Needs Node 22.23.4 or newer.

```sh
npm ci --ignore-scripts
npm run dev       # http://localhost:4321
npm run build     # builds to dist/ and runs the safety check
```

## Change something

| What | Where |
| --- | --- |
| Research table | `src/data/research.ts` |
| Skills, About, experience | `src/data/skills.ts`, `src/data/about.ts` |
| Links, the status box, the visitor counter | `src/data/site.ts` |
| Project cards | `src/pages/index.astro` |
| Resume | replace `public/Noureddin_Lutfi_Resume.pdf` |
| Google Search Console | `public/googlea1654b889215d111.html` proves that the site is mine. Keep it |
| The way into TrojanAtlas and back | `public/passage.js`, `src/styles/passage.css`. TrojanAtlas has the same two files |
| Colors | top of `src/styles/global.css` |

**New write-up:** copy a file in `src/content/writing/`, change the block at the top, and write below it in Markdown. The file name becomes the address. The home page, RSS feed and sitemap update by themselves. `draft: true` keeps a page off the site, but this repository is public, so the file can still be read here.

## Security

- No ads and no cookies. Fonts and scripts are served from here. The one thing that can leave the site is a page view for [GoatCounter](https://www.goatcounter.com): the page, the site you came from, the screen size, the browser and a rough location. It is off while `counter` in `src/data/site.ts` is empty.
- A strict Content Security Policy: no inline scripts or styles.
- `scripts/check-dist.mjs` runs after every build and stops the deployment if an inline script, an outside file, a plain-text email address or a broken link gets in.
- Actions are pinned to a commit, the build token can only read, and packages install without running their scripts.
- Found a problem? See [`security.txt`](public/.well-known/security.txt). Renew its `Expires` date once a year.

## Credits

Inter, Space Grotesk and JetBrains Mono (SIL Open Font License). `public/count.js` is GoatCounter's own script (ISC). Icons from Simple Icons, Font Awesome Free and Lucide. Logos belong to their owners.
