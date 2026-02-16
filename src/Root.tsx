import React from "react";
import { Composition } from "remotion";
import { WebShowcase } from "./compositions/WebShowcase";
import { sampleProject } from "./data";
import { FORMAT_CONFIG, TOTAL_DURATION } from "./types";

export const RemotionRoot: React.FC = () => {
  const FPS = 30;

  return (
    <>
      {/* Instagram Reels / TikTok - 9:16 vertical */}
      <Composition
        id="WebShowcaseReel"
        component={WebShowcase}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={FORMAT_CONFIG.reel.width}
        height={FORMAT_CONFIG.reel.height}
        defaultProps={{
          project: sampleProject,
          width: FORMAT_CONFIG.reel.width,
          height: FORMAT_CONFIG.reel.height,
        }}
      />

      {/* Instagram Post / Facebook Post - 1:1 square */}
      <Composition
        id="WebShowcasePost"
        component={WebShowcase}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={FORMAT_CONFIG.post.width}
        height={FORMAT_CONFIG.post.height}
        defaultProps={{
          project: sampleProject,
          width: FORMAT_CONFIG.post.width,
          height: FORMAT_CONFIG.post.height,
        }}
      />

      {/* Facebook / YouTube / LinkedIn - 16:9 landscape */}
      <Composition
        id="WebShowcaseLandscape"
        component={WebShowcase}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={FORMAT_CONFIG.landscape.width}
        height={FORMAT_CONFIG.landscape.height}
        defaultProps={{
          project: sampleProject,
          width: FORMAT_CONFIG.landscape.width,
          height: FORMAT_CONFIG.landscape.height,
        }}
      />
    </>
  );
};
