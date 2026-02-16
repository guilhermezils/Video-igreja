import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";

interface OutroSceneProps {
  brandName: string;
  accentColor: string;
  brandColor: string;
  width: number;
  height: number;
}

export const OutroScene: React.FC<OutroSceneProps> = ({
  brandName,
  accentColor,
  brandColor,
  width,
  height,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isVertical = height > width;

  // Entrance animation
  const nameScale = spring({
    frame: frame - 5,
    fps,
    config: { damping: 15, stiffness: 80 },
    durationInFrames: 25,
  });

  const nameOpacity = interpolate(frame, [5, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // CTA animation
  const ctaOpacity = interpolate(frame, [20, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaY = spring({
    frame: frame - 20,
    fps,
    config: { damping: 15, stiffness: 80 },
    durationInFrames: 25,
  });

  // Accent line
  const lineWidth = spring({
    frame: frame - 10,
    fps,
    config: { damping: 15, stiffness: 60 },
    durationInFrames: 30,
  });

  // Pulse effect on CTA
  const pulse = interpolate(
    frame % 30,
    [0, 15, 30],
    [1, 1.03, 1],
  );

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
      }}
    >
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(ellipse at 50% 40%, ${accentColor}20 0%, transparent 50%),
            radial-gradient(ellipse at 30% 70%, ${accentColor}10 0%, transparent 40%),
            radial-gradient(ellipse at 70% 30%, ${accentColor}10 0%, transparent 40%)
          `,
        }}
      />

      {/* Dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.04,
          backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          zIndex: 1,
        }}
      >
        {/* Accent line */}
        <div
          style={{
            width: interpolate(lineWidth, [0, 1], [0, 60]),
            height: 3,
            background: accentColor,
            borderRadius: 2,
          }}
        />

        {/* Brand name */}
        <div
          style={{
            fontSize: isVertical ? 48 : 42,
            fontWeight: 800,
            color: "white",
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            textAlign: "center",
            opacity: nameOpacity,
            transform: `scale(${nameScale})`,
            letterSpacing: -0.5,
          }}
        >
          {brandName}
        </div>

        {/* CTA */}
        <div
          style={{
            opacity: ctaOpacity,
            transform: `translateY(${interpolate(ctaY, [0, 1], [20, 0])}px) scale(${frame > 35 ? pulse : 1})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              background: accentColor,
              color: "white",
              fontSize: isVertical ? 20 : 18,
              fontWeight: 600,
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              padding: isVertical ? "16px 40px" : "14px 36px",
              borderRadius: 50,
              letterSpacing: 1,
            }}
          >
            Get in Touch
          </div>

          <div
            style={{
              fontSize: isVertical ? 15 : 13,
              color: "rgba(255,255,255,0.4)",
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              letterSpacing: 2,
              textTransform: "uppercase",
              marginTop: 8,
            }}
          >
            Like & Follow for more
          </div>
        </div>
      </div>
    </div>
  );
};
