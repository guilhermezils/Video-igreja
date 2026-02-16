import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from "remotion";
import { BrowserFrame } from "./BrowserFrame";
import { PlaceholderWebsite } from "./PlaceholderWebsite";

interface ScrollShowcaseSceneProps {
  screenshotSrc?: string;
  videoSrc?: string;
  url: string;
  accentColor: string;
  brandColor: string;
  width: number;
  height: number;
}

export const ScrollShowcaseScene: React.FC<ScrollShowcaseSceneProps> = ({
  screenshotSrc,
  videoSrc,
  url,
  accentColor,
  brandColor,
  width,
  height,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isVertical = height > width;
  const isSquare = width === height;

  // Browser frame dimensions based on format
  let browserWidth: number;
  let browserHeight: number;

  if (isVertical) {
    browserWidth = width * 0.88;
    browserHeight = height * 0.65;
  } else if (isSquare) {
    browserWidth = width * 0.85;
    browserHeight = height * 0.72;
  } else {
    browserWidth = width * 0.75;
    browserHeight = height * 0.78;
  }

  // Smooth scroll for screenshot mode (ignored when using video)
  const scrollProgress = interpolate(
    frame,
    [0, 20, 30, 150, 160, 180],
    [0, 0, 0, 55, 55, 55],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    }
  );

  // Entry animation
  const entryOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const entryScale = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 60 },
    durationInFrames: 30,
  });

  // Gentle floating effect
  const floatY = interpolate(
    frame,
    [0, 90, 180],
    [0, -6, 0],
    { extrapolateRight: "clamp" }
  );

  // Exit
  const exitOpacity = interpolate(frame, [165, 180], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // URL label below browser
  const labelOpacity = interpolate(frame, [25, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width,
        height,
        background: brandColor,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        opacity: exitOpacity,
      }}
    >
      {/* Subtle background gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(ellipse at 50% 0%, ${accentColor}12 0%, transparent 50%),
            radial-gradient(ellipse at 50% 100%, ${accentColor}08 0%, transparent 50%)
          `,
        }}
      />

      {/* Browser frame container */}
      <div
        style={{
          opacity: entryOpacity,
          transform: `scale(${entryScale}) translateY(${floatY}px)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        <BrowserFrame
          screenshotSrc={screenshotSrc}
          videoSrc={videoSrc}
          url={url}
          scrollProgress={scrollProgress}
          accentColor={accentColor}
          frameWidth={browserWidth}
          frameHeight={browserHeight}
        >
          <PlaceholderWebsite
            width={browserWidth}
            accentColor={accentColor}
          />
        </BrowserFrame>

        {/* URL label */}
        <div
          style={{
            opacity: labelOpacity,
            fontSize: isVertical ? 18 : 16,
            color: "rgba(255,255,255,0.5)",
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          {url}
        </div>
      </div>
    </div>
  );
};
