import {Config} from '@remotion/cli/config';
// Di Windows: render 3D pakai gl=angle (sudah diset di skrip npm). Di Linux tanpa GPU, angle jatuh ke swiftshader.
Config.setChromiumOpenGlRenderer('angle');
Config.setConcurrency(4);
if (process.env.REMOTION_BROWSER) Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
