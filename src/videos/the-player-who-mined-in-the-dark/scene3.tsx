import { cam, storyScene } from '../../engine';
import type { Vec3 } from '../../engine';
import {
  BlazingTorch,
  CABIN_PRANK_TORCHES,
  DizzyStars,
  FlushDoor,
  MedicalPaper,
  PLAYER_FULL,
  PLAYER_UPPER,
  ramp,
  ServerPlayer,
  SoulLantern,
  StoneSlab,
} from './kit';
import { at, timing } from './staging';

/** Owner arrives at Noah's STILL 24-torch-packed night cabin (continuity!) */
function OwnerCheck(t: number) {
  return (
    <>
      <pointLight position={[0, 2.1, -0.9]} color="#ffba52" intensity={20} distance={14} />
      <FlushDoor position={[0, 0.04, -2.0]} open={0.5} />
      {CABIN_PRANK_TORCHES.map((pos, i) => (
        <BlazingTorch key={i} position={pos} />
      ))}
      <ServerPlayer
        key="owner"
        role="owner"
        nameTag="Owner"
        crown
        position={[0.1, 0.05, -0.25]}
        rotationY={0.28 + 0.12 * Math.sin(t * 2.4)}
        animation="talk"
        time={t}
        face="surprised"
      />
    </>
  );
}

/** Front-facing portrait of Noah holding his doctor's clinic paper (NO staring at back of monitor!) */
function NoahWithPaper(t: number) {
  return (
    <>
      <ServerPlayer
        key="noah"
        role="hero"
        nameTag="Noah"
        position={[-0.43, 0.02, -0.8]}
        rotationY={-Math.PI / 2 + 0.14 * Math.sin(t * 2.4)}
        animation="sit"
        time={t}
        face="frown"
      />
      <MedicalPaper position={[-0.82, 1.04, -0.62]} rotationY={-0.65} />
    </>
  );
}

/** Visual flashback of Noah bumping into his dark doorframe instead of boring chat logs! */
function FlashbackBump(t: number) {
  const approach = ramp(t, at('3.reply'), 0.75, 'linear');
  const bounce = ramp(t, at('3.reply') + 0.75, 0.5);
  const pos: Vec3 = [0.58, 0.05, 0.15 - 1.55 * approach + 0.42 * bounce];
  const bonked = t >= at('3.reply') + 0.72;
  return (
    <>
      <FlushDoor position={[0, 0.04, -2.0]} open={0.4} />
      <ServerPlayer
        key="noah"
        role="hero"
        nameTag="Noah"
        position={pos}
        rotationY={bonked ? Math.PI - 0.35 : Math.PI}
        animation={bonked ? 'crouch' : 'walk'}
        animDistance={bonked ? undefined : approach * 1.6}
        plantFeet={!bonked}
        time={t}
        face={bonked ? 'ouch' : 'frown'}
      />
      {bonked && <DizzyStars position={[pos[0], 1.92, pos[2]]} t={t} />}
    </>
  );
}

/** Owner holds up a smooth stone slab + calm blue Soul Lantern and rallies the server! */
function SpawnIdea(t: number) {
  return (
    <>
      <FlushDoor position={[-5.6, 0.04, -2.6]} />
      <FlushDoor position={[0.0, 0.04, -2.6]} />
      <FlushDoor position={[5.6, 0.04, -2.6]} />
      <SoulLantern position={[0.55, 1.25 + 0.08 * Math.sin(t * 3), 1.85]} />
      <StoneSlab position={[-0.55, 1.05, 1.85]} size={[0.55, 0.55]} />
      <ServerPlayer
        key="owner"
        role="owner"
        nameTag="Owner"
        crown
        badge="!"
        badgePopStart={at('3.idea')}
        position={[0.0, 0.05, 1.8]}
        rotationY={0.18 * Math.sin(t * 2.5)}
        animation="wave"
        time={t}
        face="smile"
      />
      <ServerPlayer
        key="bully"
        role="bully"
        nameTag="Efe"
        position={[-2.2, 0.05, 1.8]}
        rotationY={0.35 + 0.12 * Math.sin(t * 3)}
        animation="wave"
        time={t}
        face="smile"
      />
      <ServerPlayer
        key="friend"
        role="friendA"
        nameTag="Sam"
        position={[2.2, 0.05, 1.8]}
        rotationY={-0.35 + 0.12 * Math.sin(t * 3)}
        animation="wave"
        time={t}
        face="smile"
      />
    </>
  );
}

export const scene3 = storyScene(timing, {
  id: 'scene3',
  title: 'The owner sees the truth',
  shots: [
    {
      cue: '3.owner',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'warm-sunset',
      subjects: [PLAYER_FULL('owner')],
      hud: { chat: [{ sender: 'Owner', text: 'hey Noah, are you okay?', color: '#9bf5ff', whisper: true }] },
      ...cam.push({ on: [0.1, 1.15, -0.45], dist: 5.4, to: 4.4, yaw: 18, pitch: 8, fov: 46 }),
      note: 'Owner arrives outside Noah’s still 24-torch-packed night cabin and sends a worried whisper.',
      stage: (t) => OwnerCheck(at('3.owner') + t),
    },
    {
      cue: '3.desk',
      zone: 'irl',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_UPPER('noah')],
      ...cam.orbit({ on: [-0.52, 1.12, -0.78], dist: 3.0, distTo: 2.55, yaw: -54, yawTo: -36, pitch: 10, fov: 46 }),
      note: 'Front-3/4 portrait shows Noah holding his doctor’s clinic paper while rubbing his eyes (no back-of-monitor view).',
      stage: (t) => NoahWithPaper(at('3.desk') + t),
    },
    {
      cue: '3.reply',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('noah')],
      ...cam.orbit({ on: [0.45, 1.05, -0.65], dist: 6.4, distTo: 5.4, yaw: -20, yawTo: -8, pitch: 10, fov: 48 }),
      note: 'Visual flashback shows Noah bumping into his own doorframe in the dark while explaining his condition.',
      stage: (t) => FlashbackBump(at('3.reply') + t),
    },
    {
      cue: '3.idea',
      zone: 'spawn',
      look: 'lantern-night',
      grade: 'lantern-story',
      subjects: [PLAYER_UPPER('owner')],
      ...cam.push({ on: [0.0, 1.38, 1.8], dist: 4.0, to: 3.3, yaw: 18, pitch: 4, fov: 44 }),
      note: 'Owner’s ! badge pops beside a glowing blue soul lantern and smooth stone slab.',
      stage: (t) => SpawnIdea(at('3.idea') + t),
    },
    {
      cue: '3.rally',
      zone: 'spawn',
      look: 'lantern-night',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('owner'), PLAYER_FULL('bully'), PLAYER_FULL('friend')],
      hud: { chat: [{ sender: 'Owner', text: 'Everyone bring stone slabs + soul lanterns!', color: '#7ceeff' }] },
      ...cam.crane({ on: [0.0, 1.1, 1.8], onTo: [0.0, 1.2, 1.8], dist: 12.6, toDist: 11.4, yaw: -12, fromPitch: 18, toPitch: 10, fov: 50 }),
      note: 'Whole server rallies with smooth stone slabs and calm blue soul lanterns.',
      stage: (t) => SpawnIdea(at('3.rally') + t),
    },
  ],
});
