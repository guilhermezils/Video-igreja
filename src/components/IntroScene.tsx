import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from "remotion";

interface IntroSceneProps {
  title: string;
  subtitle: string;
  brandColor: string;
  accentColor: string;
  width: number;
  height: number;
}

export const IntroScene: React.FC<IntroSceneProps> = ({
  title,
  subtitle,
  brandColor,
  accentColor,
  width,
  height,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isVertical = height > width;
  const titleSize = isVertical ? 64 : 56;
  const subtitleSize = isVertical ? 28 : 24;

  // Animated accent line
  const lineWidth = spring({
    frame: frame - 10,
    fps,
    config: { damping: 15, stiffness: 60 },
    durationInFrames: 30,
  });

  // Title animation
  const titleY = spring({
    frame: frame - 5,
    fps,
    config: { damping: 15, stiffness: 80 },
    durationInFrames: 25,
  });

  const titleOpacity = interpolate(frame, [5, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtitle animation
  const subtitleOpacity = interpolate(frame, [20, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleY = spring({
    frame: frame - 20,
    fps,
    config: { damping: 15, stiffness: 80 },
    durationInFrames: 25,
  });

  // Background pattern animation
  const patternRotate = interpolate(frame, [0, 120], [0, 5], {
    extrapolateRight: "clamp",
  });

  // Exit animation
  const exitOpacity = interpolate(frame, [48, 60], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitScale = interpolate(frame, [48, 60], [1, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.ease),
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
        transform: `scale(${exitScale})`,
      }}
    >
      {/* Subtle gradient background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 30% 20%, ${accentColor}22 0%, transparent 60%),
                       radial-gradient(ellipse at 70% 80%, ${accentColor}15 0%, transparent 60%)`,
          transform: `rotate(${patternRotate}deg)`,
        }}
      />

      {/* Decorative grid dots */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.05,
          backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
          backgroundSize: "30px 30px",
        }}
      />

      {/* Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          zIndex: 1,
          padding: "0 40px",
        }}
      >
        {/* Accent line */}
        <div
          style={{
            width: interpolate(lineWidth, [0, 1], [0, 80]),
            height: 4,
            background: accentColor,
            borderRadius: 2,
            marginBottom: 10,
          }}
        />

        {/* Title */}
        <div
          style={{
            fontSize: titleSize,
            fontWeight: 800,
            color: "white",
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            textAlign: "center",
            lineHeight: 1.1,
            letterSpacing: -1,
            opacity: titleOpacity,
            transform: `translateY(${interpolate(titleY, [0, 1], [30, 0])}px)`,
          }}
        >
          {title}
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: subtitleSize,
            fontWeight: 400,
            color: `${accentColor}`,
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            textAlign: "center",
            letterSpacing: 4,
            textTransform: "uppercase",
            opacity: subtitleOpacity,
            transform: `translateY(${interpolate(subtitleY, [0, 1], [20, 0])}px)`,
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );
};
