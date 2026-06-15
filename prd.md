# Product Requirement Document (PRD)

## Project Name: RealVibe AI (Kinetic Real Estate Typography & Motion Generator)

---

## 1. Executive Summary & Goals

### 1.1 Objective

A web-based SaaS platform where real estate professionals can paste a property description script and upload a set of static property photos. The platform completely automates the production of a premium, high-converting 9:16 vertical video reel featuring dynamic grid-based transitions, smooth isolated asset animations, card-shuffling mechanics, and karaoke-style kinetic text syncing.

### 1.2 The New Advantage (Pure Code & Low Cost)

By eliminating third-party AI image-to-video APIs (like Kling), you bypass high costs, long background rendering queues, and generation hallucinations. Your app achieves an ultra-premium look by manipulating static property cutouts and typography using highly performant, programmatic code templates.

### 1.3 Key Structural Layouts (Direct Image Mappings)

Your template engine will natively reproduce the exact premium styling found in your image uploads:

* **The Blueprint Grid (`image_568c1a.jpg`):** A dark or stark-white background with a precise, mathematically clean dot/line technical grid layout acting as the structural canvas.
* **The Floating Asset Matrix (`image_568be0.jpg`, `image_568ba0.jpg`):** Clean, background-removed property photos or thematic icons that drift smoothly with realistic floating physics and drop shadows.
* **The Split Bento Deck Layout (`image_56885f.jpg`):** Multi-card structural grids that pop on screen sequentially to show different property parameters (e.g., floor plans, interior cards, facade shots).

---

## 2. Tech Stack Architecture

| Layer | Selected Tech Stack | Purpose & Integration Edge |
| --- | --- | --- |
| **Frontend Framework** | `Next.js 15+ (App Router)` | Centralized file workspace structure enables Cursor to index logic routing cleanly. |
| **Styling & Motion Layouts** | `Tailwind CSS` + `Framer Motion` | Generates modern premium web aesthetics and fluid layout transitions. |
| **Orchestration Agent** | `Qwen 3.5 / 3.6 Plus API` | Acts as the video director. Analyzes raw scripts to output highly organized structural timeline JSON sheets. |
| **Background Removal API** | `Remove.bg API` or `Replicate (RMBG-1.4)` | Automatically cuts out backgrounds from property photos to turn buildings into isolated floating assets. |
| **Voiceover Synthesis** | `ElevenLabs API` | Generates professional narrative voice tracks with exact word-level timestamp offsets. |
| **Video Processing Engine** | `Remotion` + `Remotion Lambda` | The target compilation landscape where Next.js variables, layout canvases, and audio channels render frame-accurately into a high-res `.mp4` file. |

---

## 3. Core Functional Requirements & Workflow

```
[User Action: Upload Property Photos + Script Input]
                     │
                     ▼
  [Step 1: The Commander AI Core Pipeline]
   Qwen analyzes text structure & plans out the video composition markers
                     │
                     ▼
  [Step 2: Asset Isolation & Vocal Generation]
   ├─ Image Pipeline ──► BG Removal API creates clean transparent cutout assets
   └─ Audio Pipeline ──► ElevenLabs produces speech tracks & word timestamp files
                     │
                     ▼
  [Step 3: Programmatic Canvas Assembly]
   Remotion maps layout templates, shapes, bento-decks, and kinetic typography
                     │
                     ▼
[Final Output Payload: Seamless Video Compiling & Instant Download (.mp4)]

```

### 3.1 Step 1: The Director Script Processing (`/api/director/route.ts`)

The Qwen orchestration script reads incoming descriptions, upgrades them into an optimized marketing hook script, and constructs a structured timeline sequence configuration object.

#### The Code-Ready JSON Transfer Object:

```json
{
  "voiceoverScript": "True luxury isn't decoration. It is built from precision structural engineering. Introducing the sprawling Gachibowli triplex.",
  "scenes": [
    {
      "sceneId": 1,
      "textSegment": "True luxury isn't decoration.",
      "durationSeconds": 3.2,
      "templateLayout": "ISOLATED_FLOATING_MATRIX",
      "styleConfig": {
        "backgroundColor": "#FFFFFF",
        "textColor": "#111111",
        "highlightColor": "#A855F7",
        "hasTechnicalGrid": true,
        "imageAssetSource": "uploaded_facade_cutout.png"
      }
    },
    {
      "sceneId": 2,
      "textSegment": "It is built from precision structural engineering.",
      "durationSeconds": 4.1,
      "templateLayout": "BENTO_DECK_PLAN",
      "styleConfig": {
        "backgroundColor": "#F4F4F5",
        "layoutStructure": "three_card_cascade",
        "imageAssetSources": ["interior_1.jpg", "interior_2.jpg", "blueprint.jpg"]
      }
    }
  ]
}

```

### 3.2 Step 2: The Asset Isolation Engine

To create the "floating premium feel" without custom video renders, static image uploads must fit distinct composition frames:

* When a photo is mapped to `ISOLATED_FLOATING_MATRIX`, the backend proxies the asset to a background removal endpoint to isolate the primary structural asset.
* The raw photo matches remain grouped safely within structural container grids whenever assigned to `BENTO_DECK_PLAN`.

### 3.3 Step 3: Exact UI Layout Code Rules (Remotion Components)

Your Remotion configurations need to translate your design image reference assets into pure React code. Copy-paste these snippets directly to **Cursor** when styling the components:

#### A. Rendering the Blueprint Grid Layer (References: `image_568c1a.jpg`, `image_56887c.jpg`)

```tsx
// Place inside your template layout engine to create the technical backdrop
export const TechnicalGridCanvas = () => {
  return (
    <div className="absolute inset-0 bg-neutral-50" style={{
      backgroundImage: `
        linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)
      `,
      backgroundSize: '32px 32px'
    }}>
      {/* Subtle coordinate markers mapping premium designs */}
      <div className="absolute top-10 left-6 text-[10px] text-neutral-400 font-mono opacity-60">Now</div>
      <div className="absolute top-10 right-6 text-[10px] text-neutral-400 font-mono opacity-60">Stop</div>
    </div>
  );
};

```

#### B. Building Floating Asset Motion Physics (References: `image_568be0.jpg`, `image_568800.jpg`)

```tsx
// Applies smooth floating matrix physics onto cut-out property images
import { interpolate, useCurrentFrame } from 'remotion';

export const FloatingAssetWrapper = ({ children }: { children: React.ReactNode }) => {
  const frame = useCurrentFrame();
  
  // Calculate a fluid vertical floating arc wave transformation
  const translateY = Math.sin(frame / 15) * 12;
  const rotateAngle = Math.cos(frame / 30) * 1.5;

  return (
    <div 
      className="drop-shadow-[0_25px_25px_rgba(0,0,0,0.15)] filter"
      style={{ transform: `translateY(${translateY}px) rotate(${rotateAngle}deg)` }}
    >
      {children}
    </div>
  );
};

```

#### C. Assembling Multi-Card Bento Split Blocks (Reference: `image_56885f.jpg`)

```tsx
// Displays multi-image real estate structures systematically over grid tracks
export const BentoDeckSplitter = ({ images }: { images: string[] }) => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center gap-6 p-8 relative">
      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        {images.map((src, idx) => (
          <div 
            key={idx}
            className="bg-white border border-neutral-200/80 rounded-2xl p-3 shadow-xl overflow-hidden transform"
            style={{ transform: `translateY(${idx * 10}px)` }}
          >
            <img src={src} className="w-full h-48 object-cover rounded-xl" alt="Listing segment" />
          </div>
        ))}
      </div>
    </div>
  );
};

```

---

## 4. Implementation Roadmap (15-Day Hyper-Sprint)

```
 Days 1-3        Days 4-7        Days 8-11       Days 12-13      Days 14-15
┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────┐
│ System     │  │ Pipeline   │  │ Remotion   │  │ Web Deck UI│  │ Production │
│ Scaffolding│  │ Assembly   │  │ Templates  │  │ Timelines  │  │ Hooks & Go │
└────────────┘  └────────────┘  └────────────┘  └────────────┘  └────────────┘

```

* **Days 1–3: Core Workspace Booting** -> Initialize Next.js project container configurations. Connect your database structures and Supabase storage files to pipeline raw property imagery uploads cleanly.
* **Days 4–7: Orchestration Routing** -> Wire the core Next.js pipeline routes. Write background workers calling Qwen to output layout maps, alongside background removal script hooks and ElevenLabs vocal tracks.
* **Days 8–11: Remotion Styling Loops** -> Transfer the exact component structures provided above inside your workspace project path. Sync precise character metrics mapping word tracking properties directly to kinetic styling arrays.
* **Days 12–13: Web Dashboard Setup** -> Wire up a clean upload web dashboard tracking processing tasks asynchronously, integrated with the real-time `@remotion/player` rendering feed.
* **Days 14–15: Scaled Cloud Processing & Launch** -> Hook up system payments handling via Stripe. Connect production deployment instances onto Vercel paired with a scalable Remotion AWS Lambda serverless orchestration environment.

---

## 5. Cost Analysis & High-Margin Profit Architecture

### 5.1 Redefined System COGS (Per Video Processing Cost)

Without high video API weights, your rendering expenses sink dramatically:

* **Text Processing & Layout Direction (Qwen):** ~$0.01 per run.
* **Property Asset Cutout Processing (Remove.bg):** ~$0.07 per image.
* **Voice Tracking Generation Layer (ElevenLabs):** ~$0.15 per run.
* **Cloud Processing Lambda Computes (Remotion):** ~$0.04 per render cycle.
* **Total True Run Execution Cost:** **~$0.27 (₹22) per premium video reel.**

### 5.2 Monetization Blueprint

Because your operating overhead is so low, your profit margins scale massively:

* **Subscription Plan Pricing Point:** Charge users **$39/month (₹3,200)** for access to 30 automated video creation loops.
* **Real Resource Production Costs:** 30 video renders x $0.27 = **$8.10**.
* **Net Profit Yield:** **$30.90 profit per client** every month.
* **The Path to $1,000 MRR:** You only need **32 active subscribers** globally to clear your milestone.

---

## 6. How to Direct Cursor Right Now

Launch your terminal workspace, trigger a new runtime project structure by running `npx create-next-app@latest realvibe-ai`, and load the path directory inside your Cursor IDE editor.

Open up your global composer window (`Ctrl+I` / `Cmd+I`) and feed it this structural prompt to generate the foundation components instantly:

```markdown
Review the RealVibe AI design guidelines matching our core canvas files. Build a Next.js API route folder at /app/api/director/route.ts. The pipeline endpoint must receive property details, use Qwen to build an orchestration timeline script map, and structure formatting properties configuring 'ISOLATED_FLOATING_MATRIX' and 'BENTO_DECK_PLAN' scene rules. Ensure layout parameters map out technical grid specifications, floating asset canvas properties, and multi-card bento cascaded frame arrays.

```

Your system parameters are perfectly defined. Run that prompt in Cursor, watch it spin up the core server routes, and let's get this platform shipped!