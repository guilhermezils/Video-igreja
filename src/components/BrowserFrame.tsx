import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Img,
  OffthreadVideo,
  staticFile,
} from "remotion";

interface BrowserFrameProps {
  /** Static screenshot path (scrolled via translateY) */
  screenshotSrc?: string;
  /** Video recording path (plays inside the frame) */
  videoSrc?: string;
  children?: React.ReactNode;
  url: string;
  /** Only used for screenshot mode -- ignored when videoSrc is set */
  scrollProgress: number;
  accentColor: string;
  frameWidth: number;
  frameHeight: number;
}

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  screenshotSrc,
  videoSrc,
  children,
  url,
  scrollProgress,
  accentColor,
  frameWidth,
  frameHeight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scaleIn = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
    durationInFrames: 30,
  });

  const barHeight = 44;
  const borderRadius = 16;
  const shadowOpacity = interpolate(scaleIn, [0, 1], [0, 0.3]);

  const contentHeight = frameHeight - barHeight;

  const renderContent = () => {
    if (videoSrc) {
      return (
        <OffthreadVideo
          src={staticFile(videoSrc)}
          style={{
            width: "100%",
            height: contentHeight,
            objectFit: "cover",
            objectPosition: "top",
          }}
        />
      );
    }

    if (screenshotSrc) {
      return (
        <div
          style={{
            width: "100%",
            transform: `translateY(-${scrollProgress}%)`,
          }}
        >
          <Img
            src={staticFile(screenshotSrc)}
            style={{ width: "100%" }}
          />
        </div>
      );
    }

    return (
      <div
        style={{
          width: "100%",
          transform: `translateY(-${scrollProgress}%)`,
        }}
      >
        {children}
      </div>
    );
  };

  return (
    <div
      style={{
        width: frameWidth,
        height: frameHeight,
        borderRadius,
        overflow: "hidden",
        transform: `scale(${scaleIn})`,
        boxShadow: `0 25px 80px rgba(0,0,0,${shadowOpacity}), 0 10px 30px rgba(0,0,0,${shadowOpacity * 0.5})`,
        display: "flex",
        flexDirection: "column",
        background: "#fff",
      }}
    >
      {/* Browser Chrome Bar */}
      <div
        style={{
          height: barHeight,
          background: "linear-gradient(180deg, #f8f8f8 0%, #e8e8e8 100%)",
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: 8,
          borderBottom: "1px solid #d1d1d1",
          flexShrink: 0,
        }}
      >
        {/* Traffic lights */}
        <div style={{ display: "flex", gap: 7, marginRight: 8 }}>
          <div
            style={{
              width: 13,
              height: 13,
              borderRadius: "50%",
              background: "#ff5f57",
              border: "1px solid #e0443e",
            }}
          />
          <div
            style={{
              width: 13,
              height: 13,
              borderRadius: "50%",
              background: "#febc2e",
              border: "1px solid #dea123",
            }}
          />
          <div
            style={{
              width: 13,
              height: 13,
              borderRadius: "50%",
              background: "#28c840",
              border: "1px solid #1aab29",
            }}
          />
        </div>

        {/* URL Bar */}
        <div
          style={{
            flex: 1,
            height: 28,
            background: "#fff",
            borderRadius: 6,
            border: "1px solid #c8c8c8",
            display: "flex",
            alignItems: "center",
            padding: "0 12px",
            gap: 6,
          }}
        >
          {/* Lock icon */}
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#28c840"
            strokeWidth="2.5"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span
            style={{
              fontSize: 12,
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              color: "#444",
              letterSpacing: 0.2,
            }}
          >
            {url}
          </span>
        </div>
      </div>

      {/* Website Content */}
      <div
        style={{
          flex: 1,
          overflow: "hidden",
          position: "relative",
        }}
      >
        {renderContent()}
      </div>
    </div>
  );
};
