import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { IntroScene } from "../components/IntroScene";
import { ScrollShowcaseScene } from "../components/ScrollShowcaseScene";
import { FeaturesScene } from "../components/FeaturesScene";
import { OutroScene } from "../components/OutroScene";
import { ProjectData, DURATIONS } from "../types";

interface WebShowcaseProps {
  project: ProjectData;
  width: number;
  height: number;
}

export const WebShowcase: React.FC<WebShowcaseProps> = ({
  project,
  width,
  height,
}) => {
  const { intro, scrollShowcase, features, outro } = DURATIONS;

  return (
    <AbsoluteFill style={{ background: project.brandColor }}>
      {/* Scene 1: Intro with project title */}
      <Sequence from={0} durationInFrames={intro}>
        <IntroScene
          title={project.title}
          subtitle={project.subtitle}
          brandColor={project.brandColor}
          accentColor={project.accentColor}
          width={width}
          height={height}
        />
      </Sequence>

      {/* Scene 2: Browser mockup with scroll animation */}
      <Sequence from={intro} durationInFrames={scrollShowcase}>
        <ScrollShowcaseScene
          screenshotSrc={project.screenshotSrc}
          videoSrc={project.videoSrc}
          url={project.url}
          accentColor={project.accentColor}
          brandColor={project.brandColor}
          width={width}
          height={height}
        />
      </Sequence>

      {/* Scene 3: Feature tags */}
      <Sequence from={intro + scrollShowcase} durationInFrames={features}>
        <FeaturesScene
          tags={project.tags}
          accentColor={project.accentColor}
          brandColor={project.brandColor}
          width={width}
          height={height}
        />
      </Sequence>

      {/* Scene 4: Outro / CTA */}
      <Sequence
        from={intro + scrollShowcase + features}
        durationInFrames={outro}
      >
        <OutroScene
          brandName={project.brandName}
          accentColor={project.accentColor}
          brandColor={project.brandColor}
          width={width}
          height={height}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
