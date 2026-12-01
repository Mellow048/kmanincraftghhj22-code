import { cam, storyScene } from '../../engine';
import type { Vec3 } from '../../engine';
import {
  CHEST_BOX,
  ChestGridUI,
  DOOR_BOX,
  FloatingHeart,
  OpeningChest,
  PLAYER_FULL,
  PLAYER_UPPER,
  ramp,
  ServerPlayer,
  SoundRings,
  SwingingDoor,
} from './kit';
import { at, spawnWalkReturn, timing } from './staging';

const d1: Vec3 = [-5.4, 0.05, -2.55];
const d2: Vec3 = [0.4, 0.05, -2.55];
const d3: Vec3 = [6.2, 0.05, -2.55];
const cottageDoor: Vec3 = [0, 0.05, -1.68];
const chestAt: Vec3 = [1.55, 0.05, -1.35];

function ServerRally(t: number) {
  const craftP = ramp(t, at('4.craft'), 2.2);
  const walkP = ramp(t, at('4.join'), at('4.chest') - at('4.join') - 0.1, 'linear');
  const mw = spawnWalkReturn(walkP);
  const auto1 = ramp(t, at('4.walk'), 0.55);
  const auto2 = ramp(t, at('4.walk') + 0.55, 0.55);
  const auto3 = ramp(t, at('4.walk') + 1.05, 0.55);
  const platesOn = t >= at('4.craft') + 0.4;

  return (
    <>
      <SwingingDoor key="door1" position={d1} open={t >= at('4.walk') ? auto1 : ramp(t, at('4.how'), 0.6)} plate={platesOn} platePressed={auto1} />
      <SwingingDoor key="door2" position={d2} open={t >= at('4.walk') ? auto2 : t >= at('4.how') ? Math.sin(Math.PI * ramp(t, at('4.how'), 1.8, 'linear')) : ramp(t, at('4.line'), 1.8)} plate={platesOn} platePressed={auto2} />
      <SwingingDoor key="door3" position={d3} open={t >= at('4.walk') ? auto3 : 0} plate={platesOn} platePressed={auto3} />
      {t >= at('4.walk') && auto2 > 0.1 && auto2 < 0.95 && (
        <SoundRings position={[0.4, 1.0, -2.2]} t={auto2} color="#ffe38a" reach={1.1} />
      )}
      <ServerPlayer
        key="owner"
        role="owner"
        nameTag="Owner"
        crown
        torch={t < at('4.join')}
        badge={t < at('4.rally') + 1.2 ? '!' : 'heart'}
        badgePopStart={t < at('4.rally') + 1.2 ? 0.1 : at('4.join')}
        position={[0.4 + 0.5 * craftP, 0.05, 2.5]}
        rotationY={-0.25}
        animation={t >= at('4.craft') && t < at('4.join') ? 'reach' : 'wave'}
        time={t}
        face="happy"
      />
      <ServerPlayer
        key="bully"
        role="bully"
        nameTag="Efe"
        torch={t < at('4.join')}
        position={[-2.2 + 0.4 * craftP, 0.05, 2.3]}
        rotationY={0.3}
        animation={t >= at('4.craft') && t < at('4.join') ? 'reach' : 'wave'}
        time={t}
        face="happy"
      />
      <ServerPlayer
        key="friend"
        role="friendA"
        nameTag="Sam"
        torch={t < at('4.join')}
        position={[3.0 - 0.3 * craftP, 0.05, 2.3]}
        rotationY={-0.3}
        animation="wave"
        time={t}
        face="happy"
      />
      {t >= at('4.join') && (
        <ServerPlayer
          key="milo"
          role="hero"
          nameTag="Milo"
          badge="heart"
          badgePopStart={at('4.walk')}
          position={mw.position}
          rotationY={0.35}
          animation={walkP < 0.96 ? 'walk' : 'wave'}
          animDistance={walkP < 0.96 ? mw.animDistance : undefined}
          plantFeet={walkP < 0.96}
          time={t}
          face="happy"
          scale={0.86}
        />
      )}
    </>
  );
}

function CottagePayoff(t: number) {
  const breakIron = t >= at('4.break') && t < at('4.craft');
  const openChest = ramp(t, at('4.chest') + 0.25, 0.85);
  const gridFilled = Math.round(ramp(t, at('4.chest') + 0.35, 1.2) * 27);
  const hearts = t >= at('4.smile');
  const swing = ramp(t, at('4.home'), 0.7);

  return (
    <>
      <SwingingDoor
        key="door"
        position={cottageDoor}
        open={breakIron ? 0 : swing}
        iron={breakIron && t < at('4.break') + 0.8}
        plate={!breakIron}
        platePressed={swing}
      />
      {breakIron ? (
        <ServerPlayer
          key="bully"
          role="bully"
          nameTag="Efe"
          position={[-0.75 + 0.25 * ramp(t, at('4.break'), 1.2), 0.05, -0.8]}
          rotationY={0.35}
          animation="reach"
          time={t}
          face="happy"
        />
      ) : (
        <>
          <OpeningChest key="chest" position={chestAt} open={openChest} contents="books" />
          {openChest > 0.35 && (
            <ChestGridUI title="Plates for Milo" filled={gridFilled} itemColor="#d9a157" position={[1.55, 2.1, -1.35]} scale={0.78} />
          )}
          <ServerPlayer
            key="milo"
            role="hero"
            nameTag="Milo"
            badge="heart"
            badgePopStart={at('4.smile')}
            position={[-0.45 + 0.25 * ramp(t, at('4.chest'), 2.2), 0.05, -0.35]}
            rotationY={0.28}
            animation={hearts ? 'wave' : 'idle'}
            time={t}
            face="happy"
            scale={0.86}
          />
          <ServerPlayer
            key="owner"
            role="owner"
            nameTag="Owner"
            crown
            position={[-2.05 + 0.25 * ramp(t, at('4.home'), 2.0), 0.05, 0.15]}
            rotationY={0.45}
            animation="wave"
            time={t}
            face="happy"
          />
          {hearts && (
            <>
              <FloatingHeart position={[-0.4, 2.1, -0.3]} t={t - at('4.smile')} />
              <FloatingHeart position={[0.8, 2.3, -0.8]} t={t - at('4.smile') + 0.3} />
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
  title: 'Pressure plates for Milo',
  shots: [
    {
      cue: '4.idea',
      zone: 'spawn',
      look: 'overworld-night',
      grade: 'lantern-story',
      subjects: [PLAYER_UPPER('owner')],
      ...cam.push({ on: [0.4, 1.38, 2.5], dist: 4.3, to: 3.6, yaw: 24, pitch: 4, fov: 44 }),
      note: 'Low hero push-in on the Owner as a bright ! idea badge pops above his golden crown.',
      stage: (t) => ServerRally(at('4.idea') + t),
    },
    {
      cue: '4.rally',
      zone: 'spawn',
      look: 'overworld-night',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('owner'), PLAYER_FULL('bully'), PLAYER_FULL('friend')],
      hud: { chat: [{ sender: 'Owner', text: 'Everyone to spawn! Grab wood planks!', color: '#55ff88' }] },
      ...cam.crane({ on: [0.4, 1.1, 2.4], onTo: [0.4, 1.2, 2.4], dist: 14.4, toDist: 13.4, yaw: -22, fromPitch: 20, toPitch: 12, fov: 50 }),
      note: 'Wide torch-lit rally crane shows the whole server gathering in spawn square ready to help.',
      stage: (t) => ServerRally(at('4.rally') + t),
    },
    {
      cue: '4.break',
      zone: 'cottage',
      look: 'overworld-sunset',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('bully'), DOOR_BOX('door')],
      ...cam.orbit({ on: [-0.3, 1.05, -1.2], dist: 5.4, distTo: 4.7, yaw: 36, yawTo: 10, pitch: 8, fov: 46 }),
      note: 'Efe runs back to Milo’s cottage and smashes the solid iron door down.',
      stage: (t) => CottagePayoff(at('4.break') + t),
    },
    {
      cue: '4.craft',
      zone: 'spawn',
      look: 'town-day',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('owner'), DOOR_BOX('door2')],
      ...cam.truck({ on: [0.4, 1.05, 0.2], by: [0.6, 0, -0.4], dist: 11.4, yaw: 16, pitch: 14, fov: 50 }),
      note: 'Angled side-truck tracks the Owner placing warm wooden pressure plates outside the spawn doorways.',
      stage: (t) => ServerRally(at('4.craft') + t),
    },
    {
      cue: '4.line',
      zone: 'spawn',
      look: 'town-day',
      grade: 'lantern-story',
      subjects: [DOOR_BOX('door2')],
      ...cam.orbit({ on: [0.4, 1.0, -2.55], dist: 5.4, distTo: 4.6, yaw: -32, yawTo: -10, pitch: 18, fov: 46 }),
      note: 'Orbit along the spawn houses showing wooden pressure plates lined up outside and inside every door.',
      stage: (t) => ServerRally(at('4.line') + t),
    },
    {
      cue: '4.how',
      zone: 'spawn',
      look: 'town-day',
      grade: 'lantern-story',
      subjects: [DOOR_BOX('door2')],
      ...cam.push({ on: [0.4, 0.85, -2.5], dist: 4.6, to: 3.9, yaw: 34, pitch: 10, fov: 44 }),
      note: 'Low angled push-in demonstrates the pressure plate depressing as the wooden door swings open smoothly.',
      stage: (t) => ServerRally(at('4.how') + t),
    },
    {
      cue: '4.join',
      zone: 'spawn',
      look: 'town-day',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('milo')],
      hud: { chat: [{ sender: 'Server', text: 'Milo joined the game', color: '#ffee66' }] },
      ...cam.truck({ on: [-4.2, 1.0, 1.5], by: [3.2, 0, 0], dist: 7.2, yaw: -28, pitch: 8, fov: 48 }),
      note: 'Front-3/4 portrait catches Milo logging back in as the golden join notification pops in chat.',
      stage: (t) => ServerRally(at('4.join') + t),
    },
    {
      cue: '4.walk',
      zone: 'spawn',
      look: 'town-day',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('milo'), DOOR_BOX('door2')],
      ...cam.truck({ on: [0.8, 1.05, -0.4], by: [1.5, 0, 0], dist: 15.2, yaw: -12, pitch: 12, fov: 50 }),
      note: 'Joyful side-street tracking shot follows Milo down spawn street as every wooden door pops open ahead of him.',
      stage: (t) => ServerRally(at('4.walk') + t),
    },
    {
      cue: '4.chest',
      zone: 'cottage',
      look: 'town-day',
      grade: 'lantern-story',
      subjects: [CHEST_BOX, PLAYER_FULL('milo')],
      ...cam.orbit({ on: [0.55, 1.05, -0.85], dist: 8.8, distTo: 8.0, yaw: 20, yawTo: 6, pitch: 12, fov: 48 }),
      note: 'Orbit frames Milo beside the opening gift chest as all 27 slots fill with wooden pressure plates.',
      stage: (t) => CottagePayoff(at('4.chest') + t),
    },
    {
      cue: '4.home',
      zone: 'cottage',
      look: 'town-day',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('milo'), DOOR_BOX('door')],
      hud: { banner: { text: 'WELCOME HOME MILO', color: '#55ff88' } },
      ...cam.crane({ on: [-0.2, 1.0, -1.0], onTo: [-0.2, 1.15, -1.0], dist: 5.6, toDist: 4.9, yaw: -28, fromPitch: 16, toPitch: 8, fov: 46 }),
      note: 'Crane up on Milo’s open cottage door and the glowing Welcome Home Milo banner.',
      stage: (t) => CottagePayoff(at('4.home') + t),
    },
    {
      cue: '4.smile',
      zone: 'cottage',
      look: 'town-day',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('milo'), PLAYER_FULL('owner')],
      hud: { chat: [{ sender: 'Milo', text: 'best server ever <3', color: '#88ffaa' }] },
      ...cam.orbit({ on: [-1.0, 1.1, -0.1], dist: 6.4, distTo: 5.6, yaw: 26, yawTo: -8, pitch: 8, fov: 48 }),
      note: 'Warm two-shot shows Milo and the Owner waving as floating pixel hearts rise above the cottage.',
      stage: (t) => CottagePayoff(at('4.smile') + t),
    },
    {
      cue: '4.sub',
      zone: 'cottage',
      look: 'town-day',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('milo'), PLAYER_FULL('owner'), CHEST_BOX],
      hud: { subscribe: true },
      ...cam.push({ on: [-0.15, 1.05, -0.55], dist: 10.6, to: 9.8, yaw: -16, pitch: 8, fov: 50 }),
      note: 'Story-tied closing push frames Milo, the Owner, the open pressure-plate door, and the gift chest together.',
      stage: (t) => CottagePayoff(at('4.sub') + t),
    },
  ],
});
