import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from "remotion";

interface FeaturesSceneProps {
  tags: string[];
  accentColor: string;
  brandColor: string;
  width: number;
  height: number;
}

export const FeaturesScene: React.FC<FeaturesSceneProps> = ({
  tags,
  accentColor,
  brandColor,
  width,
  height,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isVertical = height > width;

  // Exit
  const exitOpacity = interpolate(frame, [48, 60], [1, 0], {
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
      {/* Background accent */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 50% 50%, ${accentColor}18 0%, transparent 60%)`,
        }}
      />

      {/* "Built with" label */}
      <div
        style={{
          fontSize: isVertical ? 16 : 14,
          color: "rgba(255,255,255,0.4)",
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          letterSpacing: 4,
          textTransform: "uppercase",
          marginBottom: 30,
          opacity: interpolate(frame, [0, 15], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Project Highlights
      </div>

      {/* Tags */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: isVertical ? 14 : 12,
          padding: "0 40px",
          maxWidth: isVertical ? width * 0.85 : width * 0.6,
        }}
      >
        {tags.map((tag, i) => {
          const delay = 8 + i * 8;

          const tagScale = spring({
            frame: frame - delay,
            fps,
            config: { damping: 12, stiffness: 100 },
            durationInFrames: 20,
          });

          const tagOpacity = interpolate(frame, [delay, delay + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={tag}
              style={{
                background: `${accentColor}20`,
                border: `1.5px solid ${accentColor}60`,
                borderRadius: 50,
                padding: isVertical ? "14px 28px" : "12px 24px",
                fontSize: isVertical ? 20 : 18,
                color: "white",
                fontFamily:
                  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                fontWeight: 500,
                opacity: tagOpacity,
                transform: `scale(${tagScale})`,
                letterSpacing: 0.5,
              }}
            >
              {tag}
            </div>
          );
        })}
      </div>
    </div>
  );
};
