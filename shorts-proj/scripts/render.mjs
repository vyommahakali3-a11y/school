// usage: node scripts/render.mjs [scale=1.3333] [out=out/bridge_silent.mp4] [startFrame] [endFrame]
// Uses your GPU via Chrome's default GL. Remotion downloads its own Chrome on first run.
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
const [scale = "1.3333", out = "out/bridge_silent.mp4", a, b] = process.argv.slice(2);
fs.mkdirSync(path.dirname(out), { recursive: true });
const gl = process.env.GL || "angle"; // use GL=swangle if you have no GPU
const chromiumOptions = { gl };
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const composition = await selectComposition({ serveUrl, id: "BridgeShort", chromiumOptions });
const t0 = Date.now();
await renderMedia({
  composition, serveUrl, codec: "h264", crf: 16, outputLocation: out, scale: Number(scale), chromiumOptions,
  ...(a !== undefined ? { frameRange: [Number(a), Number(b ?? composition.durationInFrames - 1)] } : {}),
  concurrency: Number(process.env.CONC || 4), timeoutInMilliseconds: 240000, muted: true,
  onProgress: (p) => { if (p.renderedFrames % 50 === 0) console.log(`${p.renderedFrames}/${composition.durationInFrames} frames, ${((Date.now() - t0) / 1000).toFixed(0)}s`); },
});
console.log("done:", out);
