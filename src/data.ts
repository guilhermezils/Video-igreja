import { ProjectData } from "./types";

/**
 * Configure your project showcase here.
 *
 * You have TWO options for showing your website:
 *
 * OPTION A: Screen Recording (RECOMMENDED for animated sites)
 *   Record yourself scrolling through your website to capture all
 *   scroll animations, parallax effects, and transitions.
 *   - macOS: QuickTime Player > File > New Screen Recording
 *   - Or use OBS, Loom, or Chrome DevTools Recorder
 *   - Crop to just the browser viewport (no browser chrome)
 *   - Save as MP4 in public/recordings/
 *   - Set videoSrc below
 *
 * OPTION B: Full-page Screenshot (for static sites)
 *   Chrome DevTools > Cmd+Shift+P > "Capture full size screenshot"
 *   Save to public/screenshots/ and set screenshotSrc below
 */
export const sampleProject: ProjectData = {
  title: "Igreja Viva Esperança",
  subtitle: "New Website Design",
  url: "www.igrejavivaesperanca.com.br/",

  // Use ONE of these two options:
  // videoSrc: "recordings/igreja-scroll.mp4",       // Option A: screen recording
  screenshotSrc: "screenshots/igreja.png",            // Option B: static screenshot

  tags: ["Web Design", "UI/UX", "Responsive"],
  brandName: "Crescendo Studios",
  brandColor: "#0f172a",
  accentColor: "#6366f1",
};
