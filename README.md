# Veedu | വീട്

An Indian grandmother's kitchen ambient soundscape mixed with a curated regional recipe explorer.

## Run it

No build step needed.

```
python3 -m http.server 8000
```

Then open http://localhost:8000

## Add real sound files

Drop looped .mp3 files into `/sounds/` named exactly:
`cooker.mp3`, `chopping.mp3`, `rain.mp3`, `bells.mp3`, `tadka.mp3`, `vessels.mp3`, `fan.mp3`

Until you add files, sliders will work but audio won't play (console warning instead).

## Architecture

- **audio.js**: Single AudioContext with per-layer GainNode, lazy-loaded via fetch + decodeAudioData, smooth crossfade with linearRampToValueAtTime
- **recipes.js**: Hand-curated JSON dataset with deterministic "recipe of the day" (djb2 hash of date)
- **app.js**: Recipe selection triggers matching ambience preset, tying both halves together
