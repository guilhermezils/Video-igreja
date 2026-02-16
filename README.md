# Web Design Showcase Video Creator

Create stunning videos of your web design projects for Instagram, Facebook, TikTok, LinkedIn, and YouTube -- powered by [Remotion](https://remotion.dev).

## What it does

This project generates professional showcase videos with:

- **Realistic browser frame** with macOS-style chrome (traffic lights, URL bar)
- **Smooth scroll animation** that reveals your full-page website design
- **Animated intro** with project title and subtitle
- **Feature tags** highlighting project skills
- **Outro with CTA** for your brand and social media

## Supported Formats

| Format | Size | Use case |
|--------|------|----------|
| `WebShowcaseReel` | 1080x1920 (9:16) | Instagram Reels, TikTok, YouTube Shorts |
| `WebShowcasePost` | 1080x1080 (1:1) | Instagram Post, Facebook Post |
| `WebShowcaseLandscape` | 1920x1080 (16:9) | YouTube, Facebook, LinkedIn |

## Quick Start

```bash
# Install dependencies
npm install

# Open Remotion Studio (live preview)
npm run dev
```

## How to Use Your Own Website

### 1. Take a full-page screenshot

In Chrome:
1. Open your website
2. Open DevTools (Cmd+Shift+I)
3. Press Cmd+Shift+P and type "Capture full size screenshot"
4. Save the PNG file

### 2. Add it to the project

Place the screenshot in `public/screenshots/`:

```
public/screenshots/my-website.png
```

### 3. Update the project data

Edit `src/data.ts`:

```typescript
export const sampleProject: ProjectData = {
  title: "My Client Project",
  subtitle: "Website Redesign",
  url: "www.myclient.com",
  screenshotSrc: "screenshots/my-website.png",  // <-- your screenshot
  tags: ["Web Design", "UI/UX", "Responsive", "E-commerce"],
  brandName: "Your Studio Name",
  brandColor: "#0f172a",      // dark background color
  accentColor: "#6366f1",     // accent/highlight color
};
```

## Render Videos

```bash
# Render Instagram Reel (9:16)
npm run build:reel

# Render Instagram Post (1:1)
npm run build:post

# Render Landscape for YouTube/Facebook (16:9)
npm run build:landscape

# Render all formats at once
npm run build:all

# Render as GIF (square format)
npm run build:gif
```

Output files are saved to `out/`.

## Customization

### Colors

In `src/data.ts`, change:
- `brandColor` -- the dark background color for all scenes
- `accentColor` -- the highlight color for buttons, tags, and decorations

### Timing

In `src/types.ts`, adjust the `DURATIONS` object (values are in frames at 30fps):

```typescript
export const DURATIONS = {
  intro: 60,           // 2 seconds
  scrollShowcase: 180, // 6 seconds
  features: 60,        // 2 seconds
  outro: 60,           // 2 seconds
};
```

### Scroll Speed

In `src/components/ScrollShowcaseScene.tsx`, adjust the scroll range:

```typescript
// Change 55 to a higher value for taller screenshots
[0, 0, 0, 55, 55, 55]
```

### Multiple Projects

Create additional entries in `src/data.ts` and add more `<Composition>` blocks in `src/Root.tsx`.

## Project Structure

```
src/
  index.ts              # Remotion entry point
  Root.tsx              # Composition registry (all video formats)
  data.ts               # Project data (customize here!)
  types.ts              # Types and configuration
  components/
    BrowserFrame.tsx     # Browser mockup with chrome
    IntroScene.tsx       # Title/subtitle intro animation
    ScrollShowcaseScene.tsx  # Browser frame + scroll animation
    FeaturesScene.tsx    # Animated feature tags
    OutroScene.tsx       # Brand name + CTA outro
    PlaceholderWebsite.tsx   # Demo website (used when no screenshot)
  compositions/
    WebShowcase.tsx      # Main composition (assembles all scenes)
public/
  screenshots/          # Place your website screenshots here
```

## Requirements

- Node.js 16+
- Chrome/Chromium (for rendering)
