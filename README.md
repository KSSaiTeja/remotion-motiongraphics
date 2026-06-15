# RealVibe AI — Generative Premium Motion Graphics

Turn any script into a **fresh, premium 9:16 motion graphic** — new visuals every time.

## How it works

```
Script → Creative Director → fal.ai FLUX Pro (transparent PNG) → Remotion Premium Compose → Preview/Export
```

1. **Creative Director** — per scene: layout, typography, palette, blur/grain, animation style, image prompts
2. **Image Generation** — [fal.ai FLUX Pro v1.1](https://fal.ai/models/fal-ai/flux-pro/v1.1/api) creates transparent PNG heroes per scene
3. **Remotion** — editorial typography, grid, vignette, film grain, spring motion, stage layouts

Reference images define the **style language** only. Nothing is copied or hardcoded.

## Setup

```bash
npm install
cp .env.example .env.local
# Add at least one image API key for AI-generated visuals
npm run dev
```

### Required `.env.local`

```env
FAL_KEY=...    # Get from fal.ai dashboard
```

Uses `fal-ai/flux-pro/v1.1` with transparent-background prompts. No separate remove.bg step.

Without `FAL_KEY`, the pipeline falls back to unique procedural visuals per script.

## Usage

1. Open http://localhost:3000
2. Paste script (one line per scene)
3. Click **Generate premium video**
4. Wait ~1–3 min while visuals are created per scene
5. Preview in the player

## Remotion Studio

```bash
npm run remotion
```

## Export MP4 locally

```bash
npm run render -- RealVibeVideo out/video.mp4
```

## Stack

- Next.js 16 + Remotion 4
- fal.ai FLUX Pro v1.1 (`@fal-ai/client`)
- Premium motion templates (grain, vignette, spring physics, editorial type)

See `prd.md` for product roadmap (voiceover, Lambda, Stripe).
