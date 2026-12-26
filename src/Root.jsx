import React from 'react';
import {Composition} from 'remotion';
import {DemoScene} from './DemoScene';

export const RemotionRoot = () => (
  <Composition
    id="DemoScene"
    component={DemoScene}
    durationInFrames={150}
    fps={30}
    width={1080}
    height={1920}
  />
);
