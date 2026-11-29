import React from 'react';
import {Composition} from 'remotion';
import {Video, FPS, W, H, DURASI_DETIK} from './Video';

export const Root: React.FC = () => (
  <Composition id="Video" component={Video} fps={FPS} width={W} height={H} durationInFrames={Math.ceil(DURASI_DETIK * FPS)} />
);
