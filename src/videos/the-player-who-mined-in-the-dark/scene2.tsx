import { cam, storyScene } from '../../engine';
import {
  BlazingTorch,
  FlushDoor,
  PLAYER_FULL,
  PLAYER_UPPER,
  ramp,
  ServerPlayer,
} from './kit';
import { at, cabinApproachBullies, timing } from './staging';

function NoahIRL(t: number) {
  return (
    <ServerPlayer
      key="noah"
      role="hero"
      nameTag="Noah"
      position={[-0.43, 0.02, -0.8]}
      rotationY={-Math.PI / 2 + 0.14 * Math.sin(t * 2.5)}
      animation="sit"
      time={t}
      face="frown"
    />
  );
}

function TorchPrank(t: number) {
  const bullyP = ramp(t, at('2.prank'), at('2.torches') - at('2.prank') + 0.4, 'linear');
  const bw = cabinApproachBullies(bullyP);
  const torchCount = Math.round(ramp(t, at('2.torches'), 1.6, 'linear') * 12);
  const loggedOff = t >= at('2.sorry') + 1.1;

  const torchSpots: [number, number, number][] = [
    [-2.2, 1.5, -1.85], [-1.3, 1.5, -1.85], [1.3, 1.5, -1.85], [2.2, 1.5, -1.85],
    [-2.2, 2.5, -1.85], [-0.9, 2.5, -1.85], [0.9, 2.5, -1.85], [2.2, 2.5, -1.85],
    [-1.4, 0.4, -1.2], [1.4, 0.4, -1.2], [-0.8, 0.4, -0.4], [0.8, 0.4, -0.4],
  ];

  return (
    <>
      <group key="door" position={[0, 0.04, -2.0]}><FlushDoor position={[0, 0, 0]} open={t >= at('2.torches') ? 0.85 : 0} /></group>
      {torchSpots.slice(0, torchCount).map((pos, i) => (
        <BlazingTorch key={i} position={pos} />
      ))}
      {t < at('2.flash') ? (
        <>
          <ServerPlayer
            key="bully"
            role="bully"
            nameTag="Efe"
            torch
            position={bw.position}
            rotationY={bullyP < 0.95 ? bw.rotationY : Math.PI - 0.5}
            animation={bullyP < 0.95 ? 'walk' : 'reach'}
            animDistance={bullyP < 0.95 ? bw.animDistance : undefined}
            plantFeet={bullyP < 0.95}
            time={t}
            face="angry"
          />
          <ServerPlayer
            key="kai"
            role="griefer"
            nameTag="Kai"
            torch
            position={[1.45, 0.05, -0.75]}
            rotationY={-0.65 + 0.14 * Math.sin(t * 3.5)}
            animation="wave"
            time={t}
            face="angry"
          />
        </>
      ) : !loggedOff ? (
        <ServerPlayer
          key="noah"
          role="hero"
          nameTag="Noah"
          tears={1}
          badge={t >= at('2.sorry') ? 'broken' : undefined}
          badgePopStart={at('2.sorry')}
          position={[0.0, 0.05, -0.55]}
          rotationY={0.2 + 0.15 * Math.sin(t * 4)}
          animation="crouch"
          time={t}
          face="ouch"
        />
      ) : null}
    </>
  );
}

export const scene2 = storyScene(timing, {
  id: 'scene2',
  title: 'Severe migraines and fifty torches',
  shots: [
    {
      cue: '2.truth',
      zone: 'irl',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_UPPER('noah')],
      ...cam.orbit({ on: [-0.52, 1.12, -0.8], dist: 3.1, distTo: 2.65, yaw: -52, yawTo: -36, pitch: 10, fov: 46 }),
      note: 'Front-3/4 IRL portrait shows Noah’s tired face in his dim bedroom beside his low-brightness monitor.',
      stage: (t) => NoahIRL(at('2.truth') + t),
    },
    {
      cue: '2.screen',
      zone: 'irl',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_UPPER('noah')],
      ...cam.push({ on: [-0.48, 1.15, -0.8], dist: 2.75, to: 2.35, yaw: -62, pitch: 8, fov: 44 }),
      note: 'Push-in on Noah wincing at bright screen flicker.',
      stage: (t) => NoahIRL(at('2.screen') + t),
    },
    {
      cue: '2.dim',
      zone: 'irl',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_UPPER('noah')],
      ...cam.orbit({ on: [-0.55, 1.12, -0.8], dist: 3.2, distTo: 2.75, yaw: -32, yawTo: -48, pitch: 10, fov: 46 }),
      note: 'Orbit shows Noah’s monitor dimmed to 15% in calm cool blue.',
      stage: (t) => NoahIRL(at('2.dim') + t),
    },
    {
      cue: '2.prank',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('bully'), PLAYER_FULL('kai')],
      ...cam.truck({ on: [-0.3, 1.0, 0.2], by: [0.2, 0, -0.5], dist: 13.0, yaw: -12, pitch: 10, fov: 50 }),
      note: 'Bullies Efe and Kai march up to Noah’s dark cabin holding blazing torches.',
      stage: (t) => TorchPrank(at('2.prank') + t),
    },
    {
      cue: '2.torches',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'warm-sunset',
      subjects: [PLAYER_FULL('bully'), PLAYER_FULL('kai')],
      ...cam.orbit({ on: [0.15, 1.15, -1.2], dist: 10.6, distTo: 9.6, yaw: 14, yawTo: -8, pitch: 10, fov: 50 }),
      note: 'Bullies spam dozens of blazing orange torches across Noah’s cabin walls and doorway.',
      stage: (t) => TorchPrank(at('2.torches') + t),
    },
    {
      cue: '2.flash',
      zone: 'cabin',
      look: 'overworld-golden',
      grade: 'vibrant-day',
      subjects: [PLAYER_FULL('noah')],
      ...cam.push({ on: [0.0, 1.05, -0.55], dist: 5.2, to: 4.3, yaw: 16, pitch: 8, fov: 46 }),
      note: 'Harsh blinding glare floods Noah’s cabin as he crouches in pain covering his eyes.',
      stage: (t) => TorchPrank(at('2.flash') + t),
    },
    {
      cue: '2.sorry',
      zone: 'cabin',
      look: 'overworld-golden',
      grade: 'vibrant-day',
      subjects: [{ key: 'door', center: [0, 1.0, 0], size: [1.0, 2.0, 0.35] }, { ...PLAYER_FULL('noah'), active: [0, 1.0] }],
      hud: {
        chat: [
          { sender: 'Noah', text: 'i cant see', color: '#ffd6d6' },
          { sender: 'Server', text: 'Noah left the game', color: '#ffdd66' },
        ],
      },
      ...cam.push({ on: [0.0, 1.05, -0.65], dist: 5.4, to: 4.6, yaw: -16, pitch: 8, fov: 46 }),
      note: 'Noah types I cannot see, a broken heart pops, and he logs off for good.',
      stage: (t) => TorchPrank(at('2.sorry') + t),
    },
  ],
});
