import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

// Simplified demo of ONE scene from the template: Ken Burns zoom,
// golden-teal grade, year badge and word-by-word pop-in captions.
// The Pro pack adds the full multi-scene story system, voiceover,
// music ducking and caption timing.
const CAPTION = ['15', 'saal', 'jalawatni', 'ke', 'baad,', 'takht', 'wapas', 'mila.'];
const HIGHLIGHT = new Set(['15', 'jalawatni', 'takht']);

export const DemoScene = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const scale = interpolate(frame, [0, durationInFrames], [1.08, 1.22]);
  const badgeIn = spring({frame, fps, config: {damping: 14}});

  return (
    <AbsoluteFill style={{backgroundColor: '#0b1414', overflow: 'hidden'}}>
      <Img
        src={staticFile('demo.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
          filter: 'sepia(0.35) saturate(1.15) contrast(1.05)',
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 45%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 140,
          left: 60,
          padding: '14px 30px',
          borderRadius: 999,
          backgroundColor: 'rgba(212,175,55,0.95)',
          color: '#1a1206',
          fontFamily: 'Arial, sans-serif',
          fontWeight: 800,
          fontSize: 44,
          transform: `scale(${badgeIn})`,
        }}
      >
        1555
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 340,
          left: 70,
          right: 70,
          textAlign: 'center',
          fontFamily: 'Arial, sans-serif',
          fontWeight: 800,
          fontSize: 72,
          lineHeight: 1.25,
          textShadow: '0 4px 24px rgba(0,0,0,0.8)',
        }}
      >
        {CAPTION.map((word, i) => {
          const pop = spring({
            frame: frame - i * 6,
            fps,
            config: {damping: 12, stiffness: 200},
          });
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                marginRight: 18,
                color: HIGHLIGHT.has(word) ? '#f2c94c' : '#ffffff',
                transform: `scale(${Math.max(pop, 0)})`,
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
