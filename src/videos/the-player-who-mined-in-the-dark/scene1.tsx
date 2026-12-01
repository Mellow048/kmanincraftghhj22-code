import { cam, storyScene } from '../../engine';
import {
  BlazingTorch,
  FlushDoor,
  kick,
  PickaxeProp,
  PLAYER_FULL,
  PLAYER_UPPER,
  ramp,
  ServerPlayer,
} from './kit';
import { at, caveWalkNoah, timing } from './staging';

function CaveMining(t: number) {
  const walkP = ramp(t, at('1.tunnel'), 2.6, 'linear');
  const w = caveWalkNoah(walkP);
  const swing = kick(t % 0.9, 0.15, 0.45);
  const mining = t < at('1.tunnel') || walkP >= 0.95;

  return (
    <>
      <ServerPlayer
        key="noah"
        role="hero"
        nameTag="Noah"
        position={t < at('1.tunnel') ? [-0.35, 0.05, -2.1] : w.position}
        rotationY={mining ? Math.PI - 0.35 : w.rotationY}
        animation={mining ? 'reach' : 'walk'}
        animDistance={mining ? undefined : w.animDistance}
        plantFeet={!mining}
        time={t}
        face="calm"
      />
      <PickaxeProp
        position={t < at('1.tunnel') ? [-0.1, 1.05, -2.55] : [w.position[0] + 0.2, 1.05, w.position[2] - 0.45]}
        swing={mining ? swing : 0}
      />
    </>
  );
}

function SpawnAccuse(t: number) {
  return (
    <>
      <FlushDoor position={[-5.6, 0.04, -2.6]} />
      <FlushDoor position={[0.0, 0.04, -2.6]} />
      <FlushDoor position={[5.6, 0.04, -2.6]} />
      {[-6.5, -4.7, -1.0, 1.0, 4.7, 6.5].map((x, i) => (
        <BlazingTorch key={i} position={[x, 1.65, -2.42]} />
      ))}
      <ServerPlayer
        key="bully"
        role="bully"
        nameTag="Efe"
        badge="!"
        badgePopStart={at('1.chat')}
        position={[-1.45, 0.05, 1.8]}
        rotationY={0.35 + 0.14 * Math.sin(t * 4)}
        animation="wave"
        time={t}
        face="angry"
      />
      <ServerPlayer
        key="owner"
        role="owner"
        nameTag="Owner"
        crown
        badge={t >= at('1.vote') ? '?' : undefined}
        badgePopStart={at('1.vote')}
        position={[1.55, 0.05, 1.8]}
        rotationY={-0.35 + 0.1 * Math.sin(t * 2.5)}
        animation="talk"
        time={t}
        face="worried"
      />
    </>
  );
}

function DarkCabin(t: number) {
  return (
    <>
      <FlushDoor position={[0, 0.04, -2.0]} open={0.25} />
      <ServerPlayer
        key="noah"
        role="hero"
        nameTag="Noah"
        position={[-0.35, 0.05, -0.55]}
        rotationY={0.3 + 0.12 * Math.sin(t * 2.5)}
        animation="idle"
        time={t}
        face="calm"
      />
    </>
  );
}

export const scene1 = storyScene(timing, {
  id: 'scene1',
  title: 'Forty days without one torch',
  shots: [
    {
      cue: '1.hook',
      zone: 'cave',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('noah')],
      hud: { banner: { text: 'ZERO TORCHES · 40 DAYS', color: '#58e8e8' } },
      ...cam.orbit({ on: [-0.25, 1.05, -2.2], dist: 4.8, distTo: 4.0, yaw: 24, yawTo: -16, pitch: 8, fov: 46 }),
      note: 'Frame 0 opens deep underground as Noah mines glowing cyan diamond ore in total darkness with zero torches.',
      stage: (t) => CaveMining(at('1.hook') + t),
    },
    {
      cue: '1.label',
      zone: 'spawn',
      look: 'lantern-night',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('bully'), PLAYER_FULL('owner')],
      hud: { chat: [{ sender: 'Efe', text: 'NOAH IS USING FULLBRIGHT HACKS!!', color: '#ff6b6b' }] },
      ...cam.orbit({ on: [0.05, 1.1, 1.8], dist: 10.6, distTo: 9.6, yaw: -10, yawTo: 6, pitch: 8, fov: 50 }),
      note: 'Spawn street lit by blazing torches as Efe angrily accuses Noah of fullbright cheating.',
      stage: (t) => SpawnAccuse(at('1.label') + t),
    },
    {
      cue: '1.loop',
      zone: 'spawn',
      look: 'lantern-night',
      grade: 'lantern-story',
      subjects: [PLAYER_UPPER('owner')],
      ...cam.push({ on: [1.55, 1.35, 1.8], dist: 4.0, to: 3.3, yaw: -16, pitch: 6, fov: 44 }),
      note: 'Push-in on the Owner beneath blazing spawn torches as the open loop promises why everyone tore them down.',
      stage: (t) => SpawnAccuse(at('1.loop') + t),
    },
    {
      cue: '1.tunnel',
      zone: 'cave',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('noah')],
      ...cam.truck({ on: [-0.4, 1.0, 0.2], by: [0, 0, -1.8], dist: 5.4, yaw: 14, pitch: 10, fov: 48 }),
      note: 'Track Noah walking deep down his dark unlit stone tunnel toward glowing diamond ore.',
      stage: (t) => CaveMining(at('1.tunnel') + t),
    },
    {
      cue: '1.house',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('noah')],
      ...cam.crane({ on: [-0.2, 1.05, -0.8], onTo: [-0.2, 1.15, -0.8], dist: 6.2, toDist: 5.4, yaw: 20, fromPitch: 16, toPitch: 8, fov: 48 }),
      note: 'Crane shows Noah standing quietly outside his cozy dark cabin with zero torches anywhere.',
      stage: (t) => DarkCabin(at('1.house') + t),
    },
    {
      cue: '1.chat',
      zone: 'spawn',
      look: 'lantern-night',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('bully'), PLAYER_FULL('owner')],
      hud: {
        chat: [
          { sender: 'Efe', text: 'Zero torches in his base?!', color: '#ff6b6b' },
          { sender: 'Kai', text: 'REPORT HIM FOR XRAY', color: '#ffaa5e' },
        ],
      },
      ...cam.push({ on: [0.05, 1.15, 1.8], dist: 11.4, to: 10.2, yaw: 18, pitch: 12, fov: 50 }),
      note: 'Global chat explodes with cheat reports as Efe waves furiously at spawn.',
      stage: (t) => SpawnAccuse(at('1.chat') + t),
    },
    {
      cue: '1.vote',
      zone: 'spawn',
      look: 'lantern-night',
      grade: 'lantern-story',
      subjects: [PLAYER_UPPER('owner')],
      hud: { chat: [{ sender: 'Server', text: 'Vote to ban Noah: 6 / 7', color: '#ff5555' }] },
      ...cam.push({ on: [1.55, 1.35, 1.8], dist: 3.9, to: 3.2, yaw: 16, pitch: 4, fov: 44 }),
      note: 'Close push on the Owner with a pulsing ? badge halting the 6/7 ban vote.',
      stage: (t) => SpawnAccuse(at('1.vote') + t),
    },
  ],
});
