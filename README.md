# Because You Are Asma'ai

An interactive, hand-drawn "doodle" birthday letter — a sequence of paper-card pages you turn one at a time.

Built with **Next.js (App Router)**, **React**, **Tailwind CSS**, and **Framer Motion**. Mobile-first.

## The experience

1. **Blow out the candles** — a cake intro you can blow out with the microphone (tap fallback), then "make a wish."
2. **Opening letter** — a heartfelt birthday note.
3. **Music** — 5 songs with inline YouTube playback.
4. **Beauty & Art** — 8 public-domain paintings in a tap-to-view gallery.
5. **A short story** — Mark Twain's *"My Long Crawl in the Dark."*
6. **Final song & lyrics** — Oasis, *"Slide Away."*
7. **Closing** — a final birthday message.

## Editing the content

All text, songs, art, and the story live in one file: [`lib/content.ts`](lib/content.ts).
Each item is clearly marked; swap in your own images by adding an `image`/`cover` URL.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```
