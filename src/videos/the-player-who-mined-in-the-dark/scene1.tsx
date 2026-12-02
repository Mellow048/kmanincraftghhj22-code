import { cam, storyScene } from '../../engine';
import type { Vec3 } from '../../engine';
import {
  BlazingTorch,
  DizzyStars,
  FlushDoor,
  HandPickaxe,
  kick,
  PLAYER_FULL,
  PLAYER_UPPER,
  ramp,
  ServerPlayer,
  SmashEmbers,
} from './kit';
import { at, caveWalkNoah, timing } from './staging';

function CaveMining(t: number) {
  const inTunnel = t >= at('1.tunnel');
  const walkP = ramp(t, at('1.tunnel'), 1.15, 'linear');
  const w = caveWalkNoah(walkP);
  const swing = kick(t % 0.85, 0.12, 0.42);
  // In 1.tunnel, Noah walks up to a blazing torch on the cave wall [-2.2, 1.2, -1.85] and SMASHES it off the wall!
  const smashHit = t >= at('1.tunnel') + 1.25;
  const noahPos: Vec3 = inTunnel ? w.position : [-0.35, 0.05, -2.1];
  const noahYaw = inTunnel ? (walkP < 0.96 ? w.rotationY : -Math.PI / 2) : Math.PI - 0.3;
  const mining = !inTunnel || walkP >= 0.96;

  return (
    <>
      {inTunnel && !smashHit && <BlazingTorch position={[-2.45, 1.2, -1.85]} />}
      {inTunnel && <SmashEmbers position={[-2.35, 1.35, -1.85]} age={t - (at('1.tunnel') + 1.22)} />}
      <ServerPlayer
        key="noah"
        role="hero"
        nameTag="Noah"
        position={noahPos}
        rotationY={noahYaw}
        animation={mining ? 'reach' : 'walk'}
        animDistance={mining ? undefined : w.animDistance}
        plantFeet={!mining}
        time={t}
        face="calm"
      />
      {/* Pickaxe attached directly to Noah's right hand (ZERO floating!) */}
      <HandPickaxe actorPos={noahPos} yaw={noahYaw} swing={mining ? swing : 0} />
    </>
  );
}

function DarkCabinBump(t: number) {
  // Visual proof of playing in darkness: Noah walks up to his dark cabin and literally BONKS into the wooden doorframe!
  const approach = ramp(t, at('1.house'), 0.85, 'linear');
  const bounceBack = ramp(t, at('1.house') + 0.85, 0.55);
  const pos: Vec3 = [
    0.58 - 0.04 * approach,
    0.05,
    0.35 - 1.75 * approach + 0.45 * bounceBack,
  ];
  const bonked = t >= at('1.house') + 0.82;
  return (
    <>
      <FlushDoor position={[0, 0.04, -2.0]} open={0.45} />
      <ServerPlayer
        key="noah"
        role="hero"
        nameTag="Noah"
        position={pos}
        rotationY={bonked ? Math.PI - 0.35 : Math.PI}
        animation={bonked ? 'crouch' : 'walk'}
        animDistance={bonked ? undefined : approach * 1.8}
        plantFeet={!bonked}
        time={t}
        face={bonked ? 'ouch' : 'calm'}
      />
      {bonked && <DizzyStars position={[pos[0], 1.92, pos[2]]} t={t} />}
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
      ...cam.orbit({ on: [-0.25, 1.05, -2.2], dist: 4.6, distTo: 3.9, yaw: 28, yawTo: -14, pitch: 8, fov: 46 }),
      note: 'Frame 0 shows Noah swinging an in-hand diamond pickaxe at glowing diamond ore in total pitch darkness.',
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
      note: 'Efe accuses Noah of using fullbright cheats at spawn.',
      stage: (t) => SpawnAccuse(at('1.label') + t),
    },
    {
      cue: '1.loop',
      zone: 'spawn',
      look: 'lantern-night',
      grade: 'lantern-story',
      subjects: [PLAYER_UPPER('owner')],
      ...cam.push({ on: [1.55, 1.35, 1.8], dist: 4.0, to: 3.3, yaw: -16, pitch: 6, fov: 44 }),
      note: 'Push-in on the Owner teasing the calm blue base rebuild.',
      stage: (t) => SpawnAccuse(at('1.loop') + t),
    },
    {
      cue: '1.tunnel',
      zone: 'cave',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('noah')],
      ...cam.orbit({ on: [-1.15, 1.05, -1.1], dist: 5.8, distTo: 5.0, yaw: 20, yawTo: 8, pitch: 10, fov: 48 }),
      note: 'Visual proof: Noah walks up to a torch someone left on his cave wall and smashes it off with his in-hand pickaxe.',
      stage: (t) => CaveMining(at('1.tunnel') + t),
    },
    {
      cue: '1.house',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('noah')],
      ...cam.orbit({ on: [0.45, 1.05, -0.65], dist: 6.4, distTo: 5.4, yaw: 22, yawTo: 10, pitch: 10, fov: 48 }),
      note: 'Visual proof: Noah walks up to his dark cabin at night and bonks straight into the wooden doorframe with dizzy stars.',
      stage: (t) => DarkCabinBump(at('1.house') + t),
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
      note: 'Angled push shows global chat exploding with cheat reports.',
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
      note: 'Owner halts the 6/7 ban vote with a pulsing ? badge.',
      stage: (t) => SpawnAccuse(at('1.vote') + t),
    },
  ],
});
