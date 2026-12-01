# In This Town, We Couldn't Make a Sound

Middle-cut vertical film (68 shots, 515 words, ~127.2s at 244 WPM, 30 fps) with `pictureCheck: true`.
Render composition `in-this-town-we-couldnt-make-a-sound` in **Render short** (`.github/workflows/render-code.yml`) on GitHub Actions. **Never render locally.**

- `narration.md` & `timing.json`: revised middle-cut script (currently `--estimate` timing until voice is recorded/aligned on CI or with `edge-tts`). Frame 0 shows the kid and Warden Dad catching the slipping spoon mid-air; the short-short-long motif is planted 4 times and reframed at the payoff.
- `staging.ts`: `wordAt()` word-locked timings, shared `SetSolid[]` obstacles, and `blockedRoute()` paths for every walk.
- `world.tsx` & `kit.tsx`: `<SolidBox>` collision proxies in all 3 zones (`market`, `bridge`, `room`), 3-job lighting setups, per-act grades (`lantern-story`, `moonlight`, `warm-sunset`), `Topics/InThisTown` pack helpers (`wordClock`, `SoundRings`), and `TapPulse` visual rings for the short-short-long motif.
- `scene1.tsx`–`scene6.tsx`: 68 shots, all keyed with `subjects` for strict `pictureCheck: true`, zero `cam.hold`, front-facing 9:16-safe cameras, and no two consecutive shots alike.
- `sound.json`: `InThisTownMusic.aac` at `-12` dB with 10 story sections, 3 beds, and 82 valid `scripts/sound.py` SFX entries synced to every physical beat.

## Next steps on a machine / CI with `node_modules` & internet
1. Record/align voice: `python3 scripts/tts.py in-this-town-we-couldnt-make-a-sound` then `python3 scripts/narration.py build in-this-town-we-couldnt-make-a-sound --wpm 244 --gap 0.35 --tail 0.8 --require-alignment`
2. Build mix: `python3 scripts/sound.py build in-this-town-we-couldnt-make-a-sound`
3. Run all gates: `npm run typecheck && npm run check && npm run test:direction && npm run rehearse -- in-this-town-we-couldnt-make-a-sound --pre-render`
4. Run a 10–15s cloud preview from frame 0 (then the payoff) via `.github/workflows/render-code.yml` and review muted first, then with sound.
