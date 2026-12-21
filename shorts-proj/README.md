# Bridge short: render on your own computer

Needs Node 20+ (and ffmpeg only if you add audio). A computer with a GPU is much faster than the cloud box (which had none).

```bash
npm install
node scripts/render.mjs 0.5 out/test.mp4 0 60   # quick test: 61 frames at half size
node scripts/render.mjs                         # full 67 s video, 1440x2560, silent
```

Full video is 2025 frames at 30 fps. No GPU? run with `GL=swangle` (slow).
Lower `CONC=2` if memory runs out.

Notes
- The Kenney `.glb` props are not in the repo, so the town renders without those extras (the code falls back gracefully).
- The output is silent. Narration and sound effects (templates/audio in the downloaded repo) are not done yet.
- `node scripts/bridge-stills.mjs out/s_ 100,400 0.5` renders single frames (edit the Chrome path inside, or delete that line to use Remotion's own Chrome).
