import { cam, storyScene } from '../../engine';
import {
  FlushDoor,
  PLAYER_FULL,
  PLAYER_UPPER,
  ServerPlayer,
  SoulLantern,
} from './kit';
import { at, timing } from './staging';

function OwnerCheck(t: number) {
  return (
    <>
      <FlushDoor position={[0, 0.04, -2.0]} open={0.4} />
      <ServerPlayer
        key="owner"
        role="owner"
        nameTag="Owner"
        crown
        position={[0.1, 0.05, -0.35]}
        rotationY={0.24 + 0.12 * Math.sin(t * 2.4)}
        animation="talk"
        time={t}
        face="worried"
      />
    </>
  );
}

function NoahWhisper(t: number) {
  return (
    <ServerPlayer
      key="noah"
      role="hero"
      nameTag="Noah"
      position={[-0.43, 0.02, -0.8]}
      rotationY={-Math.PI / 2 + 0.14 * Math.sin(t * 2.6)}
      animation="sit"
      time={t}
      face="frown"
    />
  );
}

function SpawnIdea(t: number) {
  return (
    <>
      <FlushDoor position={[-5.6, 0.04, -2.6]} />
      <FlushDoor position={[0.0, 0.04, -2.6]} />
      <FlushDoor position={[5.6, 0.04, -2.6]} />
      <SoulLantern position={[-1.0, 2.25, -2.35]} />
      <SoulLantern position={[1.0, 2.25, -2.35]} />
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
  title: 'The owner steps in',
  shots: [
    {
      cue: '3.owner',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('owner')],
      hud: { chat: [{ sender: 'Owner', text: 'hey Noah, are you okay?', color: '#9bf5ff', whisper: true }] },
      ...cam.push({ on: [0.1, 1.05, -0.35], dist: 4.4, to: 3.7, yaw: 20, pitch: 8, fov: 46 }),
      note: 'Owner sends a private whisper outside Noah’s cabin.',
      stage: (t) => OwnerCheck(at('3.owner') + t),
    },
    {
      cue: '3.desk',
      zone: 'irl',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_UPPER('noah')],
      ...cam.orbit({ on: [-0.52, 1.12, -0.8], dist: 3.1, distTo: 2.65, yaw: -52, yawTo: -36, pitch: 10, fov: 46 }),
      note: 'Front-3/4 IRL shot of Noah in his dim room reading the Owner’s whisper.',
      stage: (t) => NoahWhisper(at('3.desk') + t),
    },
    {
      cue: '3.reply',
      zone: 'irl',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_UPPER('noah')],
      hud: { chat: [{ sender: 'Noah', text: 'bright torches trigger bad migraines...', color: '#ffd9a8', whisper: true }] },
      ...cam.push({ on: [-0.48, 1.15, -0.8], dist: 2.75, to: 2.35, yaw: -60, pitch: 8, fov: 44 }),
      note: 'Noah whispers back explaining why he never uses torches.',
      stage: (t) => NoahWhisper(at('3.reply') + t),
    },
    {
      cue: '3.idea',
      zone: 'spawn',
      look: 'lantern-night',
      grade: 'lantern-story',
      subjects: [PLAYER_UPPER('owner')],
      ...cam.push({ on: [0.0, 1.38, 1.8], dist: 4.0, to: 3.3, yaw: 18, pitch: 4, fov: 44 }),
      note: 'Bright ! idea badge pops above the Owner’s crown.',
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
      note: 'Whole server gathers at spawn ready to replace every blazing torch with calm blue light.',
      stage: (t) => SpawnIdea(at('3.rally') + t),
    },
  ],
});
