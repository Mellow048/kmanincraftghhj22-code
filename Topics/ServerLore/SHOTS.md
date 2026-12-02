# Directing & Camera Playbook (`SHOTS.md`)

> Combines **50k SMP storytelling density (`1.2–2.2s` cuts, 3D nametags & chat, IRL cutaways)** with our framework's **shaders + smooth `inOutSine` moving cameras** ([`docs/VIRAL-DIRECTION-MANUAL.md`](../../docs/VIRAL-DIRECTION-MANUAL.md)).

**NEVER fall into static slideshows or 1-inch stiff nudges.** Every cut must earn attention like our best approved shorts while maintaining clear phone-size framing. Reference views are not a production guarantee.

---

## 1. Visual Rules That Keep Viewers Locked

1. **Frame-0 Proof Inside 8m (NEVER > 11m Empty Wide):** Open tightly (`dist: 3.4–6.5`) on the hook object + character + timestamp/counter (`Clock3AM` flashing `3:00 AM`, or an open chest in night torchlight).
2. **Every Actor Has Real Physical Motion (`>= 1.0m` or dynamic gesture):**
   - Walking players translate continuously (`lerpVec3` + `animDistance={walk * step}` + subtle head glances with `lookAt`).
   - Reactions happen ON the exact spoken word (`const popWord = wordAt("2.mock", "laughed");`, popping `<Badge kind="!" />`, opening chest lid, flipping lamps cyan/gold).
   - Never freeze actors in idle when the script describes action (pouring lava, sneaking, dropping chests, crafting redstone).
3. **Zero Empty Stone-Wall Backgrounds:**
   - Behind every character sits either **live Minecraft depth** (cottages, lanterns, trees, town plaza, Deep Dark pillars, other players reacting behind them) OR a dressed **IRL set** (`DeskSetup` with dual monitors & glowing keyboard, `HospitalCorridor` with lockers/beds, `ClassroomRoom` with desks & chalkboard).
   - Never stand actors flat against bare gray stone walls (`Mansion/Rich` must look rich; `Deep Dark` must pulse with cyan Sculk tendrils; `IRL Bedroom` needs glowing monitor, bed, lamp, poster).

---

## 2. Smooth `inOutSine` Camera Choreography

All `cam.*` builders in `src/engine/cam.ts` default to smooth **`inOutSine`** easing. Vary camera types continuously across cuts — **never put two identical angles back-to-back**:

- **Opening Hook (`cam.push` or `cam.orbit`):** Start medium-tight (`dist: 4.4 -> 3.0`, `yaw: -16 -> 12`) onto the weird event + player + floating counter/timestamp.
- **Public Shaming (`cam.crane`):** Start behind a shoulder if it helps reveal the crowd, then show the hurt player’s face. Use the actual action or a chat message as proof, never a scoreboard.
- **IRL Cutaway Transition (`cam.push` -> desk/hallway):** Hard cut across zones (`zone: "irl"`) pushing softly (`dist: 3.6 -> 2.4`) onto the real-world screen or crying character (`TearDrops`) under warm desk lamp light vs cool hospital fluorescents.
- **Cruel Sabotage (`cam.whip` / low tight `cam.push`):** Quick lateral swing or tight insert on the chest catching fire / lava pit / creeper sneaking up right behind the player!
- **Community Rally Montage (`cam.truck` + `cut:`):** Track laterally along 6–12 players sprinting down the torchlit path (`dist: 5.5`, lateral travel `>= 2.2m`) cutting every `1.1–1.6s` to mining Deep Dark Sculk, laying Redstone Dust lines, and filling chests!
- **Payoff Reveal (`cam.orbit`):** Sweeping 30–40° hero orbit (`dist: 4.6 -> 3.2`) as dark cottage walls burst into golden `RedstoneLamp` glow + cyan Sculk rings + swirling `FloatingHeart` particles.

---

## 3. Clean 3D UI Layering (Zero HTML Overlays)

Use `shot.hud` for crisp viewer-facing chat or timers. For diegetic signs and props, keep the following legible inside the scene:
- **Above Heads:** `<ServerPlayer nameTag="Anna" badge={hit ? "!" : undefined} />` — stays crisp at ~`2.25m` above feet with `nameTagYaw` angled toward the camera!
- **Bottom/Side Chat:** `<ServerChatBox lines={...} position={...} />` placed in world space or offset cleanly in the upper 55% so it **NEVER collides with bottom captions (`y: 0.67`)**.
- **In-World Readables:** `<Clock3AM time="3:00 AM" />` or a sign, if physically present in the world.

---

## 4. HARD OWNER RULE: ZERO "BELIEVE ME BRO" STORYTELLING (SHOW EVERYTHING ON SCREEN)

This is a **visual medium**, not a podcast. If the narrator claims something happened and the viewer cannot literally see it happening on screen in that exact shot, the shot is a **REJECT**.

1. **Every narrated object MUST exist in the shot and actually work.**
   - If the narrator says *"fifty blazing torches"* or *"smashed every prank torch"* → those torches MUST visibly cover the walls, **dynamically light up the night scene** (never stay dark at night and randomly snap to daylight), and **visibly shatter with particles** when smashed.
   - If the narrator says *"never placed a torch"* or *"broke torches"* → literally show the player **holding the pickaxe IN their hand** (never floating beside them!) smashing a torch off a cave wall or mining in darkness.
2. **Never force sadness with empty narration — PROVE the human truth visually.**
   - If a character has a medical condition, **show the doctor handing them readable diagnosis papers** (`clinic` zone), **show them physically dimming their monitor brightness slider** (`100% -> 15%`), and **show the real consequence** (e.g., bumping into their own doorframe in the dark!).
3. **Never make the viewer stare at the back of a monitor reading chat logs.**
   - During explanation beats ("he told the owner everything"), cut to **expressive front-3/4 portraits and visual flashbacks** of what is being explained — never a static back-of-monitor shot with text.
4. **Props MUST be attached to hands & actors MUST face what they interact with.**
   - Pickaxes, torches, papers, discs, and blocks must move rigidly with the actor's hand — never float in mid-air or fly across the room.
   - Never turn an actor away from a chest, door, or desk just to face the camera; keep them facing the prop and put the camera at a 3/4 side angle.
