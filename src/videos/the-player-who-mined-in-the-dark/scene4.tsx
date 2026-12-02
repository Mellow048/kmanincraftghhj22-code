import { cam, storyScene } from '../../engine';
import {
  BlazingTorch,
  CABIN_PRANK_TORCHES,
  CHEST_BOX,
  ChestGridUI,
  FloatingHeart,
  FlushDoor,
  HandPickaxe,
  kick,
  OpeningChest,
  PLAYER_FULL,
  PROP_BOX,
  ramp,
  ServerPlayer,
  SmashEmbers,
  SoulLantern,
  StoneSlab,
} from './kit';
import { at, cabinWalkNoah, timing } from './staging';

/** VISUAL PROOF #4: Bullies visibly smash ALL 24 burning prank torches off Noah's cabin walls, then Owner/Sam install smooth slabs & calm blue soul lanterns! */
function CabinRebuild(t: number) {
  const cleaning = t < at('4.slab');
  const cleanP = ramp(t, at('4.clean'), at('4.slab') - at('4.clean'), 'linear');
  const remainingTorches = cleaning
    ? Math.max(0, Math.round((1 - cleanP) * CABIN_PRANK_TORCHES.length))
    : 0;
  const swing = kick(t % 0.65, 0.1, 0.35);
  const slabsOn = t >= at('4.slab');
  const soulOn = t >= at('4.soul');
  const walkP = ramp(t, at('4.join'), at('4.cabin') - at('4.join') - 0.1, 'linear');
  const nw = cabinWalkNoah(walkP);
  const openChest = ramp(t, at('4.chest') + 0.2, 0.85);
  const filled = Math.round(ramp(t, at('4.chest') + 0.3, 1.1) * 27);
  const hearts = t >= at('4.smile');

  return (
    <>
      {remainingTorches > 0 && (
        <pointLight
          position={[0, 2.1, -0.9]}
          color="#ffba52"
          intensity={(remainingTorches / CABIN_PRANK_TORCHES.length) * 20}
          distance={14}
        />
      )}
      {soulOn && <pointLight position={[0, 2.5, -0.6]} color="#5ce6ff" intensity={6.5} distance={13} />}
      <FlushDoor position={[0, 0.04, -2.0]} open={t >= at('4.walk') ? 0.8 : 0.25} />
      {CABIN_PRANK_TORCHES.slice(0, remainingTorches).map((pos, i) => (
        <BlazingTorch key={i} position={pos} />
      ))}
      {cleaning && (
        <>
          <SmashEmbers position={[-1.2, 1.5, -1.7]} age={(t - at('4.clean')) % 0.65} />
          <SmashEmbers position={[1.2, 1.5, -1.7]} age={((t - at('4.clean')) + 0.3) % 0.65} />
          <ServerPlayer
            key="bully"
            role="bully"
            nameTag="Efe"
            position={[-1.05, 0.05, -0.85]}
            rotationY={Math.PI - 0.4}
            animation="reach"
            time={t}
            face="smile"
          />
          <HandPickaxe actorPos={[-1.05, 0.05, -0.85]} yaw={Math.PI - 0.4} swing={swing} />
          <ServerPlayer
            key="kai"
            role="griefer"
            nameTag="Kai"
            position={[1.05, 0.05, -0.85]}
            rotationY={Math.PI + 0.4}
            animation="reach"
            time={t}
            face="smile"
          />
          <HandPickaxe actorPos={[1.05, 0.05, -0.85]} yaw={Math.PI + 0.4} swing={1 - swing} />
        </>
      )}
      {slabsOn && (
        <group key="slab" position={[0, 0.04 + 0.14 * (1 - ramp(t, at('4.slab'), 0.75)), -0.9]}>
          <StoneSlab position={[0, 0, 0]} size={[3.6, 2.2]} />
          <StoneSlab position={[0, 0, 2.0]} size={[2.2, 1.8]} />
        </group>
      )}
      {soulOn && (
        <group key="lantern" position={[0, 2.35 + 0.05 * Math.sin(t * 3.0), -1.82]} rotation={[0, 0, 0.06 * Math.sin(t * 2.5)]}>
          <SoulLantern position={[-1.15, 0, 0]} />
          <SoulLantern position={[1.15, 0, 0]} />
          <SoulLantern position={[-2.5, -0.1, 0]} />
          <SoulLantern position={[2.5, -0.1, 0]} />
        </group>
      )}
      {!cleaning && t < at('4.join') && (
        <>
          <ServerPlayer
            key="owner"
            role="owner"
            nameTag="Owner"
            crown
            position={[-1.15, 0.05, -0.25]}
            rotationY={0.45 + 0.12 * Math.sin(t * 2.8)}
            animation="crouch"
            time={t}
            face="smile"
          />
          <ServerPlayer
            key="friend"
            role="friendA"
            nameTag="Sam"
            position={[1.35, 0.05, -0.45]}
            rotationY={-0.55 + 0.12 * Math.sin(t * 2.8)}
            animation="reach"
            time={t}
            face="smile"
          />
        </>
      )}
      {t >= at('4.join') - 0.05 && (
        <>
          <OpeningChest key="chest" position={[1.85, 0.05, -1.1]} open={openChest} contents="books" />
          {openChest > 0.35 && (
            <ChestGridUI title="Soul Lanterns" filled={filled} itemColor="#6ceeff" position={[1.85, 2.0, -1.1]} scale={0.78} />
          )}
          <ServerPlayer
            key="noah"
            role="hero"
            nameTag="Noah"
            badge={t >= at('4.walk') ? 'heart' : undefined}
            badgePopStart={at('4.walk')}
            position={t < at('4.cabin') ? nw.position : [-0.4, 0.05, -0.35]}
            rotationY={t < at('4.cabin') && walkP < 0.96 ? nw.rotationY : 0.28 + 0.12 * Math.sin(t * 2.5)}
            animation={t < at('4.cabin') && walkP < 0.96 ? 'walk' : hearts ? 'wave' : 'idle'}
            animDistance={t < at('4.cabin') && walkP < 0.96 ? nw.animDistance : undefined}
            plantFeet={t < at('4.cabin') && walkP < 0.96}
            time={t}
            face={t < at('4.walk') ? 'wow' : hearts ? 'laugh' : 'grin'}
          />
          <ServerPlayer
            key="owner"
            role="owner"
            nameTag="Owner"
            crown
            position={[-1.95, 0.05, 0.15]}
            rotationY={0.42 + 0.1 * Math.sin(t * 2.5)}
            animation="wave"
            time={t}
            face="smile"
          />
          {hearts && (
            <>
              <FloatingHeart position={[-0.4, 2.1, -0.3]} t={t - at('4.smile')} />
              <FloatingHeart position={[0.9, 2.3, -0.8]} t={t - at('4.smile') + 0.3} />
              <FloatingHeart position={[-1.6, 2.2, 0.0]} t={t - at('4.smile') + 0.6} />
            </>
          )}
        </>
      )}
    </>
  );
}

/** VISUAL PROOF #5: Players actually lining Noah's CAVE TUNNEL with smooth stone slabs & blue soul lanterns! */
function CaveUpgrade(t: number) {
  const placeP = ramp(t, at('4.build'), 1.2);
  return (
    <>
      <pointLight position={[0, 2.6, -1.0]} color="#68e6ff" intensity={6.5} distance={12} />
      <group key="slab" position={[0, 0.04 + 0.12 * (1 - placeP), -1.2]}>
        <StoneSlab position={[0, 0, -1.6]} size={[3.8, 1.8]} />
        <StoneSlab position={[0, 0, 0.4]} size={[3.8, 1.8]} />
      </group>
      <SoulLantern position={[-2.2, 2.6, -1.2]} />
      <SoulLantern position={[2.2, 2.6, -1.2]} />
      <ServerPlayer
        key="owner"
        role="owner"
        nameTag="Owner"
        crown
        position={[-0.85, 0.05, -0.45]}
        rotationY={0.45 + 0.15 * Math.sin(t * 3)}
        animation="crouch"
        time={t}
        face="smile"
      />
      <ServerPlayer
        key="friend"
        role="friendA"
        nameTag="Sam"
        position={[1.05, 0.05, -1.15]}
        rotationY={-0.55 + 0.15 * Math.sin(t * 3)}
        animation="reach"
        time={t}
        face="smile"
      />
    </>
  );
}

export const scene4 = storyScene(timing, {
  id: 'scene4',
  title: 'Smooth slabs and calm blue soul lanterns',
  shots: [
    {
      cue: '4.clean',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'warm-sunset',
      subjects: [PLAYER_FULL('bully'), PLAYER_FULL('kai')],
      ...cam.orbit({ on: [0.0, 1.15, -1.1], dist: 9.4, distTo: 8.2, yaw: 20, yawTo: -10, pitch: 10, fov: 48 }),
      note: 'Efe and Kai visibly smash all 24 burning prank torches off Noah’s cabin walls with in-hand pickaxes and flying embers.',
      stage: (t) => CabinRebuild(at('4.clean') + t),
    },
    {
      cue: '4.slab',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PROP_BOX('slab'), PLAYER_FULL('owner')],
      ...cam.push({ on: [-0.45, 0.72, -0.6], dist: 7.8, to: 6.8, yaw: 16, pitch: 18, fov: 50 }),
      note: 'Owner crouches to place smooth stone bottom slabs onto Noah’s porch floor.',
      stage: (t) => CabinRebuild(at('4.slab') + t),
    },
    {
      cue: '4.soul',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PROP_BOX('lantern'), PLAYER_FULL('friend')],
      ...cam.orbit({ on: [0.65, 1.55, -1.2], dist: 6.8, distTo: 5.8, yaw: -20, yawTo: 8, pitch: 8, fov: 48 }),
      note: 'Sam hangs glowing calm blue soul lanterns right outside Noah’s doorway.',
      stage: (t) => CabinRebuild(at('4.soul') + t),
    },
    {
      cue: '4.build',
      zone: 'cave',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('owner'), PROP_BOX('slab')],
      ...cam.truck({ on: [-0.2, 0.95, -0.7], by: [0.2, 0, -0.4], dist: 6.4, yaw: 8, pitch: 12, fov: 48 }),
      note: 'Players line Noah’s dark cave tunnel floor with smooth stone slabs and hang blue soul lanterns.',
      stage: (t) => CaveUpgrade(at('4.build') + t),
    },
    {
      cue: '4.blue',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PROP_BOX('lantern')],
      ...cam.crane({ on: [0.0, 2.0, -1.82], onTo: [0.0, 1.75, -1.82], dist: 6.4, toDist: 5.4, yaw: 18, fromPitch: 16, toPitch: 8, fov: 48 }),
      note: 'Crane reveals calm blue soul lanterns softly lighting Noah’s cabin doorway.',
      stage: (t) => CabinRebuild(at('4.blue') + t),
    },
    {
      cue: '4.join',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('noah')],
      hud: { chat: [{ sender: 'Server', text: 'Noah joined the game', color: '#ffee66' }] },
      ...cam.push({ on: [-1.6, 1.05, 1.5], dist: 7.4, to: 6.4, yaw: 14, pitch: 8, fov: 48 }),
      note: 'Noah logs back in outside his cabin bracing for glare, then looks up in wonder.',
      stage: (t) => CabinRebuild(at('4.join') + t),
    },
    {
      cue: '4.walk',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('noah'), PLAYER_FULL('owner')],
      ...cam.orbit({ on: [-0.85, 1.05, 0.2], dist: 8.6, distTo: 7.4, yaw: 18, yawTo: -6, pitch: 10, fov: 48 }),
      note: 'Noah walks smoothly down the peaceful blue-lit stone-slab path right up to his open cabin.',
      stage: (t) => CabinRebuild(at('4.walk') + t),
    },
    {
      cue: '4.cabin',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('noah'), PLAYER_FULL('owner')],
      hud: { banner: { text: 'WELCOME BACK NOAH', color: '#6ceeff' } },
      ...cam.crane({ on: [-0.8, 1.05, -0.5], onTo: [-0.8, 1.15, -0.5], dist: 8.6, toDist: 7.8, yaw: -16, fromPitch: 16, toPitch: 8, fov: 48 }),
      note: 'Crane reveals Noah’s mob-free smooth-slab cabin softly lit by calm blue soul lanterns.',
      stage: (t) => CabinRebuild(at('4.cabin') + t),
    },
    {
      cue: '4.chest',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [CHEST_BOX, PLAYER_FULL('noah')],
      ...cam.orbit({ on: [0.65, 1.05, -0.7], dist: 8.4, distTo: 7.6, yaw: 18, yawTo: 4, pitch: 12, fov: 48 }),
      note: 'Gift chest opens beside Noah filling all 27 slots with calm blue soul lanterns.',
      stage: (t) => CabinRebuild(at('4.chest') + t),
    },
    {
      cue: '4.smile',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('noah'), PLAYER_FULL('owner')],
      hud: { chat: [{ sender: 'Noah', text: 'my eyes dont hurt <3', color: '#7ceeff' }] },
      ...cam.orbit({ on: [-1.1, 1.1, -0.1], dist: 8.6, distTo: 7.8, yaw: 14, yawTo: -6, pitch: 8, fov: 48 }),
      note: 'Noah beams with joy as floating pixel hearts rise in the gentle blue glow.',
      stage: (t) => CabinRebuild(at('4.smile') + t),
    },
    {
      cue: '4.sub',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('noah'), PLAYER_FULL('owner'), CHEST_BOX],
      hud: { subscribe: true },
      ...cam.push({ on: [-0.15, 1.05, -0.55], dist: 12.6, to: 11.6, yaw: -10, pitch: 8, fov: 50 }),
      note: 'Story-tied closing push frames Noah, the Owner, the blue soul-lantern cabin, and the gift chest.',
      stage: (t) => CabinRebuild(at('4.sub') + t),
    },
  ],
});
