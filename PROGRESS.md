# Progress Log — M. Azaz website

Vue 3 + Vite site for Mohammad Azaz (Researcher / Urban policy advocate), built from the Figma frames with the feel of lovelanyadoo.com.
Repo: https://github.com/fardinmaze/M.Azaz-New

## Done (newest first)

| Commit | What |
|---|---|
| `3a8758e` | Red background + italic text on hover for the six topic rows (copied from the previous site) |
| `25abab8` | All pages and links connected: vue-router (`/`, `/about`, `/research`, `/books`, `/media`), inner pages and header ported from the previous site, En/Bn language toggle, `vercel.json` SPA rewrite |
| `963b30b` | Rivers & Ecology centre cell; Yearly Reports uses 3 report covers (Obobahika in front) with pop-up hover |
| `55dc97f` | Updated Figma frame (921px) implemented: 3-column grid, all cells |
| `3d14efb` | Media Presence video disc, hover-play Rivers video, cells 5/6 reverted |
| `24f566f` | Animated illustrated cells, ticker, animated microphone icon |
| `aeb8f7b` | First landing screen (Vue 3 + Vite) |

Also done (this session): tagline image at 80% of its cell, Biodiversity added as the 6th topic, grayscale on the cover photo only (SOCIAL MEDIA bar stays coloured), books text vertically centred.

## Responsive checks
- Tablet (768px): two-column layout verified, no overlaps.
- Phone (390px): stacked layout verified; topic rows have a 52px minimum height.
- Inner pages: `/research` checked on phone (burger menu, hero band, cards). `/about`, `/books`, `/media` not yet checked on phone.

## Open items
- **Deploy to Vercel**: not done. Needs `npx vercel login` + `npx vercel link`, or import the repo at vercel.com (build `npm run build`, output `dist`).
- Real social profile URLs and Instagram reel links (currently empty).
- Privacy / Contact pages (links are `#`, same as the old site).
- Media Presence and Yearly Reports have no Bangla translation.
- Check `/about`, `/books`, `/media` on phone and tablet.
