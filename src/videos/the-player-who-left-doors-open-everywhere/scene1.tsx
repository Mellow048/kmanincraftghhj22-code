import { cam, storyScene } from '../../engine';
import type { Vec3 } from '../../engine';
import {
  DOOR_BOX,
  PLAYER_FULL,
  PLAYER_UPPER,
  ramp,
  ServerPlayer,
  SoundRings,
  SwingingDoor,
  Zombie,
} from './kit';
import { at, spawnRunMilo, timing } from './staging';

const door1: Vec3 = [-5.4, 0.05, -2.55];
const door2: Vec3 = [0.4, 0.05, -2.55];
const door3: Vec3 = [6.2, 0.05, -2.55];

function SpawnMystery(t: number) {
  const runP = ramp(t, 0, at('1.zombies') - 0.1, 'linear');
  const w = spawnRunMilo(runP);
  const d1 = ramp(t, 0.25, 0.55);
  const d2 = ramp(t, at('1.swing') + 0.15, 0.55);
  const d3 = ramp(t, at('1.shops') + 0.2, 0.55);
  const zomWalk = ramp(t, at('1.zombies'), 1.8, 'linear');
  const angry = ramp(t, at('1.chat'), 1.4);

  return (
    <>
      <SwingingDoor key="door1" position={door1} open={d1} />
      <SwingingDoor key="door2" position={door2} open={d2} />
      <SwingingDoor key="door3" position={door3} open={d3} />
      {d2 > 0.1 && d2 < 0.95 && <SoundRings position={[0.4, 1.1, -2.3]} t={d2} color="#ffe08a" reach={0.9} />}
      <ServerPlayer
        key="milo"
        role="hero"
        nameTag="Milo"
        position={w.position}
        rotationY={t < at('1.zombies') ? w.rotationY : -0.35}
        animation={runP < 0.98 ? 'run' : 'idle'}
        animDistance={runP < 0.98 ? w.animDistance : undefined}
        plantFeet={runP < 0.98}
        time={t}
        face="neutral"
        scale={0.86}
      />
      <ServerPlayer
        key="owner"
        role="owner"
        nameTag="Owner"
        crown
        badge={t >= at('1.loop') ? '?' : undefined}
        badgePopStart={at('1.loop')}
        position={[3.6 - 0.8 * angry, 0.05, 2.2]}
        rotationY={-0.65}
        animation={angry > 0.1 && angry < 0.9 ? 'walk' : 'talk'}
        time={t}
        face={t >= at('1.chat') ? 'worried' : 'surprised'}
      />
      <ServerPlayer
        key="bully"
        role="bully"
        nameTag="Efe"
        badge={t >= at('1.chat') ? '!' : undefined}
        badgePopStart={at('1.chat')}
        position={[-1.4 + 0.6 * angry, 0.05, 2.5]}
        rotationY={0.45}
        animation={t >= at('1.chat') ? 'wave' : 'idle'}
        time={t}
        face="angry"
      />
      <group key="zombie" position={[0.4, 0.05, -0.6 - 1.45 * zomWalk]}>
        <Zombie position={[0, 0, 0]} rotationY={Math.PI} />
      </group>
    </>
  );
}

export const scene1 = storyScene(timing, {
  id: 'scene1',
  title: 'Every door left open',
  shots: [
    {
      cue: '1.hook',
      zone: 'spawn',
      look: 'town-day',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('milo'), DOOR_BOX('door1')],
      hud: { banner: { text: 'EVERY DOOR LEFT OPEN', color: '#ffd95e' } },
      ...cam.orbit({ on: [-3.6, 1.05, -0.6], dist: 12.2, distTo: 11.2, yaw: 24, yawTo: 10, pitch: 8, fov: 50 }),
      note: 'Dynamic side-street angle shows Milo sprinting past the first spawn house as its wooden door swings wide open.',
      stage: (t) => SpawnMystery(at('1.hook') + t),
    },
    {
      cue: '1.night',
      zone: 'spawn',
      look: 'overworld-night',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('milo')],
      ...cam.truck({ on: [-2.8, 1.0, 1.2], by: [2.2, 0, 0], dist: 5.2, yaw: -32, pitch: 8, fov: 46 }),
      note: 'Reverse-3/4 travelling truck pulls ahead of Milo sprinting down the lantern-lit spawn street at night.',
      stage: (t) => SpawnMystery(at('1.night') + t),
    },
    {
      cue: '1.swing',
      zone: 'spawn',
      look: 'overworld-night',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('milo'), DOOR_BOX('door2')],
      ...cam.push({ on: [1.3, 1.05, -0.6], dist: 12.2, to: 11.2, yaw: 14, pitch: 8, fov: 50 }),
      note: 'Low angled push-in catches the center wooden door swinging wide open with a bright gold ring as Milo dashes past.',
      stage: (t) => SpawnMystery(at('1.swing') + t),
    },
    {
      cue: '1.shops',
      zone: 'spawn',
      look: 'overworld-night',
      grade: 'lantern-story',
      subjects: [DOOR_BOX('door3')],
      ...cam.crane({ on: [6.2, 1.05, -2.55], onTo: [6.2, 1.15, -2.55], dist: 5.6, toDist: 4.8, yaw: -38, fromPitch: 22, toPitch: 12, fov: 46 }),
      note: 'High diagonal crane sweeps down the spawn street revealing row after row of doors left gaping wide open.',
      stage: (t) => SpawnMystery(at('1.shops') + t),
    },
    {
      cue: '1.zombies',
      zone: 'spawn',
      look: 'overworld-night',
      grade: 'lantern-story',
      subjects: [DOOR_BOX('door2'), PLAYER_FULL('zombie')],
      ...cam.orbit({ on: [0.4, 1.0, -1.6], dist: 6.2, distTo: 5.4, yaw: 38, yawTo: 12, pitch: 10, fov: 48 }),
      note: 'Tight side orbit shows a green Zombie marching straight through the open door into the cobble house.',
      stage: (t) => SpawnMystery(at('1.zombies') + t),
    },
    {
      cue: '1.chat',
      zone: 'spawn',
      look: 'overworld-night',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('bully'), PLAYER_FULL('owner')],
      hud: {
        chat: [
          { sender: 'Efe', text: 'WHO LEFT MY DOOR OPEN?!', color: '#ff6b6b' },
          { sender: 'Kai', text: 'Milo is trolling ban him!!', color: '#ffaa5e' },
        ],
      },
      ...cam.orbit({ on: [1.1, 1.1, 2.35], dist: 12.6, distTo: 11.6, yaw: -16, yawTo: 6, pitch: 8, fov: 50 }),
      note: 'Two-shot frames angry Efe waving his arms as global chat explodes calling Milo a troll.',
      stage: (t) => SpawnMystery(at('1.chat') + t),
    },
    {
      cue: '1.loop',
      zone: 'spawn',
      look: 'overworld-night',
      grade: 'lantern-story',
      subjects: [PLAYER_UPPER('owner')],
      hud: {
        chat: [{ sender: 'Server', text: 'Vote to ban Milo: 6 / 7', color: '#ff5555' }],
      },
      ...cam.push({ on: [2.8, 1.35, 2.2], dist: 4.3, to: 3.6, yaw: -24, pitch: 4, fov: 44 }),
      note: 'Low front push-in on the Owner with a pulsing ? badge as the open-loop hook promises the real reason.',
      stage: (t) => SpawnMystery(at('1.loop') + t),
    },
  ],
});
