import React from 'react';
import {Composition} from 'remotion';
import {Video, FPS, W, H, DURASI, T} from './Video';
import {Sampul, SampulV2} from './Sampul';

export const Root: React.FC = () => (
  <>
    <Composition id="Video" component={Video} fps={FPS} width={W} height={H} durationInFrames={Math.ceil(DURASI * FPS)} />
    <Composition id="Sampul" component={Sampul} fps={FPS} width={W} height={H} durationInFrames={1}
      defaultProps={{t: T.dipanggil + 0.33, label: 'PENELITIAN 1999', judul: 'GUGUP', pil1: 'Paling parah justru', pil2: 'SEBELUM kamu bicara'}} />
    <Composition id="SampulV2" component={SampulV2} fps={FPS} width={W} height={H} durationInFrames={1}
      defaultProps={{t: T.dipanggil + 0.33, label: 'KAPAN KAMU PALING GUGUP?', judul: 'BUKAN', pil1: 'saat kamu bicara', tag: 'PENELITIAN 1999'}} />
  </>
);
