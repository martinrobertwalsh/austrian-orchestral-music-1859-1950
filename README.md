# Austrian Orchestral Music 1859–1950

Forgotten Composers template for Martin Walsh BA (Mus). Same typography, colours, banner proportions, menu, carousel and YouTube controls as the companion sites.

## Edit in Google AI Studio
Import this repository, branch main. The Home, Archive and Samples sections intentionally contain no imported composer biographies or recordings.

- Banner: public/musikverein-banner.webp (Wiener Musikverein). The banner uses CSS grayscale; the Austrian flag remains red–white–red.
- Main layout and featured placeholder: src/App.tsx and src/components/HomeColumns.tsx.
- Archive cards: src/components/ArchiveTab.tsx.
- Sample cards: src/components/ToFollowTab.tsx.
- Existing reusable player: src/components/FramedYouTubePlayer.tsx and src/utils/youtubePlayer.ts.
- Optional Austrian analytics: VITE_GOATCOUNTER_ENDPOINT. Disabled until configured.

Install with npm install. Preview with npm run dev. Build with npm run build. GitHub Pages deploys from main automatically.

