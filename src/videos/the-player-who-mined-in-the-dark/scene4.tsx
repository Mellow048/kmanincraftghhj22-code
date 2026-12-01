import { cam, storyScene } from '../../engine';
import {
  BlazingTorch,
  CHEST_BOX,
  ChestGridUI,
  FloatingHeart,
  FlushDoor,
  kick,
  OpeningChest,
  PickaxeProp,
  PLAYER_FULL,
  PROP_BOX,
  ramp,
  ServerPlayer,
  SoulLantern,
  StoneSlab,
} from './kit';
import { at, spawnWalkNoah, timing } from './staging';

function SpawnTransform(t: number) {
  const torchesGone = t >= at('4.tear') + 0.9;
  const slabsPlaced = t >= at('4.slab');
  const blueOn = t >= at('4.soul');
  const walkP = ramp(t, at('4.join'), at('4.cabin') - at('4.join') - 0.1, 'linear');
  const nw = spawnWalkNoah(walkP);

  return (
    <>
      <FlushDoor position={[-5.6, 0.04, -2.6]} open={t >= at('4.walk') ? 0.5 : 0} />
      <FlushDoor position={[0.0, 0.04, -2.6]} open={t >= at('4.walk') ? 0.5 : 0} />
      <FlushDoor position={[5.6, 0.04, -2.6]} open={t >= at('4.walk') ? 0.5 : 0} />
      {!torchesGone &&
        [-4.6, -1.0, 1.0, 4.6].map((x, i) => <BlazingTorch key={i} position={[x, 1.65, -2.42]} />)}
      {slabsPlaced && (
        <group key="slab" position={[0.0, 0.04 + 0.14 * (1 - ramp(t, at("4.slab"), 0.8)), -1.2]}>
          <StoneSlab position={[0, 0, 0]} size={[1.6, 1.6]} />
          <StoneSlab position={[-2.2, 0, 0]} size={[1.6, 1.6]} />
          <StoneSlab position={[2.2, 0, 0]} size={[1.6, 1.6]} />
        </group>
      )}
      {blueOn && (
        <group key="lantern" position={[0.0, 2.25 + 0.06 * Math.sin(t * 3.2), -2.35]} rotation={[0, 0, 0.08 * Math.sin(t * 2.8)]}>
          <SoulLantern position={[-6.5, 0, 0]} />
          <SoulLantern position={[-4.7, 0, 0]} />
          <SoulLantern position={[-1.0, 0, 0]} />
          <SoulLantern position={[1.0, 0, 0]} />
          <SoulLantern position={[4.7, 0, 0]} />
          <SoulLantern position={[6.5, 0, 0]} />
        </group>
      )}
      {/* Players stand cleanly along z = +2.65 — completely clear of Noah's walk lane (z = -0.25)! */}
      <ServerPlayer
        key="owner"
        role="owner"
        nameTag="Owner"
        crown
        badge={t >= at('4.join') ? 'heart' : undefined}
        badgePopStart={at('4.join')}
        position={[0.0, 0.05, 2.65]}
        rotationY={-0.18 + 0.14 * Math.sin(t * 2.8)}
        animation={t < at('4.join') ? 'crouch' : 'wave'}
        time={t}
        face="smile"
      />
      <ServerPlayer
        key="bully"
        role="bully"
        nameTag="Efe"
        position={[-2.5, 0.05, 2.65]}
        rotationY={0.32 + 0.14 * Math.sin(t * 3)}
        animation="wave"
        time={t}
        face="smile"
      />
      <ServerPlayer
        key="friend"
        role="friendA"
        nameTag="Sam"
        position={[2.5, 0.05, 2.65]}
        rotationY={-0.32 + 0.14 * Math.sin(t * 3)}
        animation="wave"
        time={t}
        face="smile"
      />
      {t >= at('4.join') && (
        <ServerPlayer
          key="noah"
          role="hero"
          nameTag="Noah"
          badge="heart"
          badgePopStart={at('4.walk')}
          position={nw.position}
          rotationY={walkP < 0.96 ? nw.rotationY : 0.25}
          animation={walkP < 0.96 ? 'walk' : 'wave'}
          animDistance={walkP < 0.96 ? nw.animDistance : undefined}
          plantFeet={walkP < 0.96}
          time={t}
          face="grin"
        />
      )}
    </>
  );
}

function CabinSanctuary(t: number) {
  const cleaning = t < at('4.slab');
  const swing = kick(t % 0.85, 0.15, 0.45);
  const openChest = ramp(t, at('4.chest') + 0.2, 0.85);
  const filled = Math.round(ramp(t, at('4.chest') + 0.3, 1.1) * 27);
  const hearts = t >= at('4.smile');

  return (
    <>
      <FlushDoor position={[0, 0.04, -2.0]} open={cleaning ? 0.2 : 0.75} />
      {cleaning ? (
        <>
          <BlazingTorch position={[-1.3, 1.5, -1.85]} />
          <BlazingTorch position={[1.3, 1.5, -1.85]} />
          <ServerPlayer
            key="bully"
            role="bully"
            nameTag="Efe"
            position={[-0.95, 0.05, -0.8]}
            rotationY={Math.PI - 0.5}
            animation="reach"
            time={t}
            face="smile"
          />
          <PickaxeProp position={[-0.5, 1.05, -1.25]} swing={swing} />
        </>
      ) : (
        <>
          <StoneSlab position={[0, 0.04, -1.1]} size={[3.6, 2.2]} />
          <SoulLantern position={[-1.1, 2.35, -1.82]} />
          <SoulLantern position={[1.1, 2.35, -1.82]} />
          <OpeningChest key="chest" position={[1.75, 0.05, -1.1]} open={openChest} contents="books" />
          {openChest > 0.35 && (
            <ChestGridUI title="Soul Lanterns" filled={filled} itemColor="#6ceeff" position={[1.75, 2.0, -1.1]} scale={0.78} />
          )}
          <ServerPlayer
            key="noah"
            role="hero"
            nameTag="Noah"
            badge="heart"
            badgePopStart={at('4.smile')}
            position={[-0.4, 0.05, -0.35]}
            rotationY={0.28 + 0.12 * Math.sin(t * 2.5)}
            animation={hearts ? 'wave' : 'idle'}
            time={t}
            face="laugh"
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

export const scene4 = storyScene(timing, {
  id: 'scene4',
  title: 'Smooth slabs and calm blue soul lanterns',
  shots: [
    {
      cue: '4.tear',
      zone: 'spawn',
      look: 'lantern-night',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('owner'), PLAYER_FULL('bully')],
      ...cam.orbit({ on: [-1.1, 1.1, 2.65], dist: 10.6, distTo: 9.6, yaw: 16, yawTo: -8, pitch: 10, fov: 48 }),
      note: 'Players tear down the blazing torches across spawn square.',
      stage: (t) => SpawnTransform(at('4.tear') + t),
    },
    {
      cue: '4.clean',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('bully')],
      ...cam.orbit({ on: [-0.4, 1.05, -1.2], dist: 6.2, distTo: 5.4, yaw: 28, yawTo: 8, pitch: 10, fov: 48 }),
      note: 'Efe runs back to Noah’s cabin with a diamond pickaxe to smash every prank torch.',
      stage: (t) => CabinSanctuary(at('4.clean') + t),
    },
    {
      cue: '4.slab',
      zone: 'spawn',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PROP_BOX('slab')],
      ...cam.push({ on: [0.0, 0.35, -1.2], dist: 4.8, to: 4.0, yaw: 24, pitch: 22, fov: 46 }),
      note: 'Close push highlights smooth stone bottom slabs preventing mob spawns with zero bright glare.',
      stage: (t) => SpawnTransform(at('4.slab') + t),
    },
    {
      cue: '4.soul',
      zone: 'spawn',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PROP_BOX('lantern')],
      ...cam.orbit({ on: [0.0, 2.25, -2.35], dist: 4.6, distTo: 3.9, yaw: -22, yawTo: 12, pitch: 6, fov: 44 }),
      note: 'Orbit showcases the soft cyan-blue glow of Minecraft soul lanterns.',
      stage: (t) => SpawnTransform(at('4.soul') + t),
    },
    {
      cue: '4.build',
      zone: 'spawn',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('owner'), PROP_BOX('slab')],
      ...cam.truck({ on: [0.0, 0.9, 0.6], by: [0.6, 0, -0.2], dist: 11.4, yaw: 14, pitch: 14, fov: 50 }),
      note: 'Tracking shot shows the server lining every walkway floor with smooth stone slabs.',
      stage: (t) => SpawnTransform(at('4.build') + t),
    },
    {
      cue: '4.blue',
      zone: 'spawn',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PROP_BOX('lantern')],
      ...cam.crane({ on: [0.0, 2.0, -2.35], onTo: [0.0, 1.8, -2.35], dist: 6.4, toDist: 5.6, yaw: 18, fromPitch: 16, toPitch: 8, fov: 48 }),
      note: 'Crane reveals calm blue soul lanterns glowing outside every doorway on spawn street.',
      stage: (t) => SpawnTransform(at('4.blue') + t),
    },
    {
      cue: '4.join',
      zone: 'spawn',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('noah')],
      hud: { chat: [{ sender: 'Server', text: 'Noah joined the game', color: '#ffee66' }] },
      ...cam.truck({ on: [-4.2, 1.0, -0.25], by: [2.8, 0, 0], dist: 7.4, yaw: 16, pitch: 8, fov: 48 }),
      note: 'Noah logs back in and walks forward down the peaceful blue-lit lane.',
      stage: (t) => SpawnTransform(at('4.join') + t),
    },
    {
      cue: '4.walk',
      zone: 'spawn',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('noah'), PLAYER_FULL('owner')],
      ...cam.truck({ on: [0.6, 1.05, 0.8], by: [2.0, 0, 0], dist: 15.6, yaw: 8, pitch: 12, fov: 50 }),
      note: 'Wide tracking shot shows Noah strolling past cheering players under calm blue soul lanterns.',
      stage: (t) => SpawnTransform(at('4.walk') + t),
    },
    {
      cue: '4.cabin',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('noah'), PLAYER_FULL('owner')],
      hud: { banner: { text: 'WELCOME BACK NOAH', color: '#6ceeff' } },
      ...cam.crane({ on: [-0.8, 1.05, -0.5], onTo: [-0.8, 1.15, -0.5], dist: 8.6, toDist: 7.8, yaw: -16, fromPitch: 16, toPitch: 8, fov: 48 }),
      note: 'Crane reveals Noah’s mob-free smooth-slab cabin softly lit by twin blue soul lanterns.',
      stage: (t) => CabinSanctuary(at('4.cabin') + t),
    },
    {
      cue: '4.chest',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [CHEST_BOX, PLAYER_FULL('noah')],
      ...cam.orbit({ on: [0.65, 1.05, -0.7], dist: 8.4, distTo: 7.6, yaw: 18, yawTo: 4, pitch: 12, fov: 48 }),
      note: 'Gift chest opens beside Noah filling all 27 slots with calm blue soul lanterns.',
      stage: (t) => CabinSanctuary(at('4.chest') + t),
    },
    {
      cue: '4.smile',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('noah'), PLAYER_FULL('owner')],
      hud: { chat: [{ sender: 'Noah', text: 'my eyes dont hurt <3', color: '#7ceeff' }] },
      ...cam.orbit({ on: [-1.1, 1.1, -0.1], dist: 8.6, distTo: 7.8, yaw: 14, yawTo: -6, pitch: 8, fov: 48 }),
      note: 'Noah and the Owner wave happily as pixel hearts rise in the gentle blue glow.',
      stage: (t) => CabinSanctuary(at('4.smile') + t),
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
      stage: (t) => CabinSanctuary(at('4.sub') + t),
    },
  ],
});
