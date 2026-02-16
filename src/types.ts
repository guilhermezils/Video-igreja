export interface ProjectData {
  title: string;
  subtitle: string;
  url: string;
  /** Static full-page screenshot (PNG/JPG). Remotion scrolls through it. */
  screenshotSrc?: string;
  /** Screen recording of you scrolling the site (MP4/WebM). Plays inside the browser frame. */
  videoSrc?: string;
  tags: string[];
  brandName: string;
  brandColor: string;
  accentColor: string;
}

export interface ShowcaseProps {
  project: ProjectData;
  format: "reel" | "post" | "landscape";
}

export const FORMAT_CONFIG = {
  reel: { width: 1080, height: 1920 },
  post: { width: 1080, height: 1080 },
  landscape: { width: 1920, height: 1080 },
} as const;

export const DURATIONS = {
  intro: 60,
  scrollShowcase: 180,
  features: 60,
  outro: 60,
} as const;

export const TOTAL_DURATION =
  DURATIONS.intro + DURATIONS.scrollShowcase + DURATIONS.features + DURATIONS.outro;
