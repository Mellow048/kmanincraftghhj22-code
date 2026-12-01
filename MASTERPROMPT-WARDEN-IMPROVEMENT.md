# MASTERPROMPT — Improve "In This Town, We Couldn't Make a Sound" (the Warden short)

You are a director and engineer working on the **code-only** repository
`Mellow048/kmanincraftghhj22-code` (branch `main`). The owner has looked at the finished
Warden short and says it is **really bad — shockingly bad**. Treat that as the brief.
Do not defend the current cut. Diagnose it against the three shorts that did get 20k+
views, then rewrite and re-stage this film so it does the same *jobs* those films do.

**Critical boundary:** you may study the hits and copy their craft, never their story,
sentences, characters or twist. The Warden story stays a Warden story.

---

## 1. Where everything is

| What | Path |
|---|---|
| Warden short source | `src/videos/in-this-town-we-couldnt-make-a-sound/` — 16 files: `film.tsx`, `world.tsx`, `kit.tsx`, `bridge.tsx`, `staging.ts`, `scene1.tsx`…`scene6.tsx`, `narration.md`, `timing.json`, `sound.json`, `sound.lock.json`, `README.md` |
| Hit archive index | `20k-hits/README.md` |
| Hit 01 source | `20k-hits/01-monster-village-part-1/source/` (`ANALYSIS.md`, `shot-log.md`, film source) |
| Hit 02 source | `20k-hits/02-creeper-parents/source/` |
| Hit 03 source | `20k-hits/03-enderman-parents/source/` |
| Measured comparison | `docs/FRAMEWORK-AUDIT.md`, `docs/WHY-THE-3-HITS-BLEW-UP.md` |
| Owner's rules | `MASTERPROMPT-01.md`, `Topics/InThisTown/MASTERPROMPT.md`, `Topics/InThisTown/OWNER.md`, `Topics/InThisTown/README.md` |
| Gate you must obey | `docs/PICTURE-GATE.md` |
| Render | GitHub Actions only (`.github/workflows/render-code.yml`). **Never render locally.** |

---

## 2. Read in this order before touching a line of code

1. `20k-hits/README.md` — which films, and what was actually measured.
2. `docs/FRAMEWORK-AUDIT.md` — what the metrics prove and what they cannot.
3. `docs/WHY-THE-3-HITS-BLEW-UP.md` — the cross-video observations and their caveats.
4. All three `20k-hits/*/ANALYSIS.md` — the story-specific beats, clues and choices.
5. `Topics/InThisTown/OWNER.md` and `Topics/InThisTown/MASTERPROMPT.md` — the two rules the owner cares most about: **the premise is on screen in the first second**, and **no two shots in a row look alike**.
6. The Warden short's own `narration.md`, `README.md`, `film.tsx`, `staging.ts` and `shot-log` (or `npm run shot-log -- in-this-town-we-couldnt-make-a-sound`).
7. Open a contact sheet / shot log / source file only for a specific craft question — do not read every archived file as a ritual.

---

## 3. What the three hits actually show (facts, not a formula)

Measured from the delivered MP4s (`scripts/film-metrics.py`):

| Film | Runtime | Detected cuts / median shot / longest still | Open / mid / end luma | Opening detail / motion | Captions | Flat frames |
|---|---:|---|---|---|---:|---:|
| Monster Village Part 1 | 175.0s | 67 / 2.55s / 0.5s | 101.0 / 68.7 / 72.7 | 66.5 / 3.83 | 100% | 0.0% |
| Creeper Parents | 100.4s | 48 / 2.03s / 0.3s | 152.5 / 102.0 / 118.9 | 44.4 / 6.34 | 100% | 0.0% |
| Enderman Parents | 105.6s | 50 / 2.03s / 0.7s | 121.6 / 93.0 / 86.8 | 67.7 / 4.62 | 99.9% | 0.0% |

The Warden short as delivered: **153.7s, 507 words, 73 authored shots** across six scenes,
`ward-night` look. Runtime is within the hits' range — so "too long" is not the automatic
answer. Look at what each second *shows*.

**Non-negotiable caveats.** These are three *selected* hits with no matched control group,
no per-shot retention data and no matched upload-age analytics. The medians (2.03–2.55s)
and luma range (101–152) are **descriptions of those exports, not thresholds or causes**.
Do not claim an algorithm effect, do not promise 20k views, do not write "the data proves".
Write hypotheses and test them on the phone-size frame.

---

## 4. The jobs the hits do — and the Warden equivalent you must build

1. **Frame 0 shows the strange relationship, not a spoken rule.**
   Hit frame 0s: a child among friendly hostile mobs; an orange cat with creepers; a small
   child beside a towering Enderman. The Warden film opens on the *idea* ("we couldn't make
   a sound"). Replace that with an image: a Warden parent and child frozen mid-gesture, a
   spoon stopped above the floor, a sculk pulse crossing the street — the silence as a
   visible physical state. The viewer must know what is wrong before the first line ends.

2. **A recognizable vanilla mechanic drives the plot.**
   Creepers flinch and scatter; Endermen avoid eye contact; villagers and doors are read at a
   glance. Warden sound-detection, sculk flashes, wool muffling and jukebox discs are
   equally legible — but only if they *cause a choice and a consequence*, not if they sit in
   the background as decoration. Every mechanic named in the voice must visibly change the
   scene.

3. **Plant a clue, then reframe it at the payoff.**
   Monster Village pays off the loaf, the injury and the skin; Creeper/Enderman Parents
   turn awkward family behavior into love. The Warden film already has the best raw
   material: **short-short-long** — Dad's taps, the record beat, the knocks on stone, and
   finally the tap back. Right now it mostly lives in the narration. Make it physical and
   unmistakable on screen, and make the last use an emotional beat, not a throwaway gag.

4. **The payoff resolves a real physical problem.**
   The hits end on a hug, an eye-level view, a freed well — a concrete problem solved.
   The Warden bridge collapse and rescue must land cleanly (who is where, what gives way,
   what the kid risks), and the wool room must read as *the place where sound is allowed*.
   End on the changed relationship. The current subscribe line is a joke about a volume
   knob; if it is the final image instead of the relationship change, that is a payoff bug.

5. **Cut on readable action, new information, or reaction.**
   The hit medians are what those edits happened to be. Cut when a new thing must be seen,
   a reaction lands, a threshold is crossed, or the audience needs the consequence. Never
   cut to hide a camera move. Keep the topic lint's numbers, but treat them as constraints,
   not as a view formula.

6. **Legibility beats style.**
   Hits open at luma 101–152 with ~100% caption coverage. `ward-night` may be too dark to
   read a face at phone size. Test frame 0 and the payoff in a phone crop; light the face,
   the sculk and the disc with three distinct jobs (key / practical / rim). Do not force
   daylight, and do not lift the whole frame to fix one face.

7. **No two consecutive shots look alike** (owner rule). Every scene needs an environment
   shot, a travelling shot and an odd angle. Re-aim and stagger subjects in depth rather
   than backing every camera away.

---

## 5. Diagnose before you rewrite — hand back a ranked list

Inspect these and give evidence (`file:line`, cue id, frame number, contact-sheet frame):

- Frame 0 and the first 3 seconds: is the premise visible, or only spoken?
- Is a recognizable Minecraft action causing a consequence on every beat?
- Does the short-short-long motif actually appear on screen at least three times?
- Is the bridge rescue spatially readable (gap, lower step, who falls, what is grabbed)?
- Is the final image the relationship change, or just the caption joke?
- Is frame 0 and the payoff legible at 9:16 phone size (faces, sculk, disc, knocks)?
- Are captions aligned to every spoken word and not covering a face or prop?
- Does any required subject leave the 9:16 safe frame, or does a solid block the lens?
- Are there dead beats where a character is parked on one spot for 2+ seconds?

Then say which of the hit jobs each failure breaks. Rank by damage to the film, not by
ease of fixing.

---

## 6. Deliverables (in this order)

1. **Diagnosis** — ranked, evidence-backed, max 8 issues.
2. **Revised `narration.md`** — same Warden story and premise, but the first three seconds
   now show the rule; every line pays off a visible physical action; the tap motif is
   planted early and reframed at the end. Keep it plain, one teller, one tense, no
   wise-old-man lines. Stay under 178s.
3. **Revised scenes / `staging.ts` / `world.tsx`** — keyed `subjects` on the real acting
   actor or prop, `blockedRoute()` for walks, `wordAt()` timing, story-reason shot notes,
   front-facing 9:16-safe cameras, three-light setups. Keep `pictureCheck` on; do not
   switch it off to make warnings disappear.
4. **Revised `sound.json`** — one effect for each thing that happens on screen, no buried
   effects, music under voice, and the record motif timed to the disc slot/pull/replay.
5. **Gates** — `npm run typecheck`, `npm run check`, `npm run test:direction`, and
   `npm run rehearse -- in-this-town-we-couldnt-make-a-sound --pre-render`. Fix every
   `ERROR`; explain any deliberate `DRAFT`.
6. **Cloud preview only** — run the GitHub Actions code-only render workflow for a 10–15s
   clip from frame 0 (then the payoff). Watch it muted first, then with sound. Never
   render on the local machine.
7. **Push** your changes to a branch and return the link.
8. **Report** with three clearly labelled buckets: (1) measured facts about the exports,
   (2) things the owner reported, (3) your hypotheses and what you changed to test them.
   Include a before/after table for the hook, the motif, the rescue and the ending.

---

## 7. Hard rules

- Never copy a hit's story, sentences, twist, or character relationships.
- Never claim the metrics *caused* the views. No "algorithm", no view promises.
- Keep the topic `in-this-town`; no scoreboards; captions every word; CTA only after the
  payoff; runtime ≤ 178s.
- No local rendering and no committed media in this code-only repo.
- Preserve the owner's premise: Warden parents, a town that forbids sound, a jukebox
  discovered across the bridge, the bridge collapse, and the taps that change meaning.
- If a rule in the topic README conflicts with a clever idea, the rule wins. If you think
  a check is wrong, say so and ask — do not rename the film or delete the topic to bypass it.

---

## 8. One-sentence definition of done

A stranger watching muted must be able to say: "A kid in a town of Wardens found a jukebox,
made one sound, and his dad moved — and the tap on the wrist meant something different at
the end." If they cannot, the film is not finished no matter how many shots or effects it has.
