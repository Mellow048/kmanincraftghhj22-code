import { cam, gaitPose, getPose, storyScene } from '../../engine';
import type { Vec3 } from '../../engine';
import {
  add,
  boyEdge,
  boyFar,
  Chest,
  Juke,
  JUKE_BOX,
  Kid,
  KID_FACE,
  KID_FULL,
  kick,
  mix,
  pop,
  recordMark,
  smooth,
  TapPulse,
  Warden,
  WARDEN_FULL,
  WARDEN_UPPER,
} from './kit';
import { bare, homeSide, Loose, Signal } from './bridge';
import { at, cue, hit, timing } from './staging';

const songAge = cue('3.music') - cue('2.slide') + at('2.slide') - hit.song;
export const dadEnd: Vec3 = [0.59, 0.04, 2.2];
const stare: Vec3 = [0.43, 0.86, -3.02];

function Listen(t: number) {
  const first = smooth(t, 0, 0.85);
  const closer = smooth(t, at('3.wait'), 1.25);
  const swayStep = Math.sin(t * 3.4) * smooth(t, at('3.hope'), 0.6) * (1 - smooth(t, at('3.reach'), 0.5));
  const bounce =
    (kick(t, hit.beat1, 0.22) + kick(t, hit.beat2, 0.22) + kick(t, hit.beat3, 0.52)) * 0.95 +
    Math.sin(Math.PI * 2 * (t + songAge) * 1.8) * 0.14;
  const remember = smooth(t, at('3.beat'), 0.9) * (1 - smooth(t, at('3.share'), 0.85));
  const want = smooth(t, at('3.share'), 0.9);
  const reach = smooth(t, at('3.reach'), 1.1);
  const heel = smooth(t, hit.heel - 0.28, 0.3);
  const stiff = kick(t, hit.heel, 0.45);
  const retreat = smooth(t, hit.heel + 0.45, 1.85);
  const turn = pop(t, hit.ear, 0.24);
  const dadWalk = smooth(t, hit.ear + 0.45, 1.25);

  const pos = mix(boyFar, [-0.34, 0.036, -2.9], 0.58 * closer + 0.55 * reach);
  pos[0] += 0.18 * heel + 0.1 * swayStep;
  pos[1] += 0.05 * Math.abs(bounce);
  const final = mix(pos, boyEdge, retreat);
  const stepping = (closer > 0 && closer < 1) || (reach > 0 && reach < 1) || (retreat > 0 && retreat < 1);
  const gait = gaitPose('creep', closer * 0.42 + reach * 0.42 + retreat * 1.18);
  const look = mix(add(stare, [0, closer * 0.34, 0]), [0.38, 2.05, 2.55], want * (1 - reach) + retreat);
  final[1] += 0.05 * kick(t, hit.heel + 0.48, 0.58);

  // Front-facing 3/4 yaw so the kid's expressions read clearly toward camera (+X/+Z) while listening!
  const kidYaw = retreat > 0 ? -0.35 : 0.95 - 0.25 * first + 0.25 * want;

  return (
    <>
      <Chest open={1.5} />
      <Loose />
      <Signal age={t - hit.heel} />
      <group key="juke" position={recordMark}>
        <Juke t={t + songAge} play />
      </group>
      <TapPulse
        at={add(recordMark, [0, 0.72, 0])}
        t={t}
        hits={[hit.beat1, hit.beat2, hit.beat3]}
        color="#9ef27e"
        reach={0.85}
      />
      <TapPulse
        at={add(final, [0.16, 0.92, 0.14])}
        t={t}
        hits={[at('3.want') + 0.2, at('3.want') + 0.48, at('3.want') + 0.92]}
        color="#ffe38a"
        reach={0.48}
      />
      {Kid({
        at: final,
        t,
        look: mix(look, bare, stiff),
        yaw: kidYaw,
        anim: stepping ? 'creep' : 'idle',
        distance: stepping ? closer * 0.42 + reach * 0.42 + retreat * 1.18 : undefined,
        face: stiff > 0.1 || retreat > 0.4 ? 'fear' : first < 0.75 ? 'wow' : 'smile',
        motion: -bounce,
        pose: {
          ...(stepping ? gait : getPose('idle', t)),
          bodyRoll: 0.12 * swayStep,
          bodyPitch: 0.04 + 0.22 * closer + 0.16 * reach - 0.34 * stiff,
          armR: [-0.22 - 0.45 * first + 0.4 * closer - 0.6 * remember - 0.96 * reach + 0.34 * stiff + bounce * 0.26, 0, -0.14 - 0.28 * stiff],
          armL: [-0.18 - 0.4 * first + 0.5 * closer - 0.85 * remember - 0.36 * stiff, 0, 0.16 + 0.16 * stiff],
          legL: [(stepping ? gait.legL[0] : 0) - 0.21 * reach + 0.28 * heel, 0, 0],
        },
      })}
      <Warden
        key="dad"
        at={mix(homeSide, dadEnd, dadWalk)}
        yaw={0.55 + 2.51 * turn}
        yawHead={-0.48 - 0.41 * turn + 0.68 * dadWalk + 0.14 * Math.sin(t * 1.6)}
        bib="#c4975c"
        stride={dadWalk * 3.8 + 0.4 * Math.sin(t * 1.5)}
        crouch={0.12 + 0.13 * kick(t, hit.ear, 0.59)}
        alert={kick(t, hit.ear - 0.04, 0.75)}
        hear={t - hit.ear}
      />
    </>
  );
}

export const scene3 = storyScene(timing, {
  id: 'scene3',
  title: 'A song loud enough to hear',
  shots: [
    {
      cue: '3.music',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [JUKE_BOX, KID_FACE],
      ...cam.orbit({ on: [0.02, 1.02, -2.75], dist: 3.1, distTo: 2.65, yaw: 42, yawTo: 68, pitch: 8, fov: 40 }),
      note: 'Front-3/4 orbit across glowing green music notes into the kid’s amazed face as fear gives way to wonder.',
      stage: (_, { sceneTime }) => Listen(sceneTime),
    },
    {
      cue: '3.wait',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.crane({ on: [0.22, 0.72, -2.95], onTo: [0.02, 1.15, -2.75], dist: 3.4, toDist: 3.8, yaw: 28, fromPitch: 20, toPitch: 8, fov: 44 }),
      note: 'Crane up while the kid creeps closer and scans the silent bridge, bracing for someone to hear.',
      stage: (_, { sceneTime }) => Listen(sceneTime),
    },
    {
      cue: '3.hope',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FACE],
      ...cam.front({ actor: boyFar, facing: 0.9, height: 1.22, dist: 2.65, to: 2.25, side: -16, pitch: 4, fov: 38 }),
      note: 'Front portrait catches the kid swaying happily into a bright smile on the beat.',
      stage: (_, { sceneTime }) => Listen(sceneTime),
    },
    {
      cue: '3.beat',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [JUKE_BOX, KID_FULL],
      ...cam.push({ on: [0.12, 0.88, -2.88], dist: 3.4, to: 2.85, yaw: 64, pitch: 14, fov: 42 }),
      note: 'Push in on the jukebox pulsing green notes as the kid recognizes the familiar rhythm inside the melody.',
      stage: (_, { sceneTime }) => Listen(sceneTime),
    },
    {
      cue: '3.same',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [JUKE_BOX, KID_FACE],
      ...cam.orbit({ on: [0.14, 0.92, -2.92], dist: 2.95, distTo: 2.55, yaw: 78, yawTo: 42, pitch: 10, fov: 40 }),
      note: 'Front orbit around the jukebox as two quick green pulses and one slow gold ring mirror Dad’s wrist tap.',
      stage: (_, { sceneTime }) => Listen(sceneTime),
    },
    {
      cue: '3.want',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FACE],
      ...cam.push({ on: [-0.34, 0.98, -2.72], dist: 2.45, to: 2.08, yaw: 56, pitch: 16, fov: 36 }),
      note: 'Tight front push-in shows the kid’s own fingers tapping two-quick-one-slow against his yellow sleeve.',
      stage: (_, { sceneTime }) => Listen(sceneTime),
    },
    {
      cue: '3.share',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, WARDEN_FULL('dad')],
      ...cam.pan({ from: [-1.25, 1.85, -3.85], on: [0.42, 0.78, -3.12], onTo: [0.38, 1.78, 2.15], fov: 50 }),
      note: 'Over-the-shoulder environment pan carries the kid’s eyeline across the broken gap to Dad standing on the far bank.',
      stage: (_, { sceneTime }) => Listen(sceneTime),
    },
    {
      cue: '3.reach',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.crane({ on: [0.18, 0.96, -2.95], onTo: [-0.18, 0.35, -2.84], dist: 2.95, toDist: 2.45, yaw: 48, fromPitch: 8, toPitch: 26, fov: 42 }),
      note: 'Crane down from the reaching hand to the kid’s boots shifting right beside the edge of the wool square.',
      stage: (_, { sceneTime }) => Listen(sceneTime),
    },
    {
      cue: '3.heel',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL],
      ...cam.push({ on: [-0.22, 0.24, -2.82], dist: 2.1, to: 1.72, yaw: 14, pitch: 14, fov: 38 }),
      note: 'Low odd floor-level angle catches the heel slipping off the wool onto bare stone as the first sculk vein ignites.',
      stage: (_, { sceneTime }) => Listen(sceneTime),
    },
    {
      cue: '3.answer',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_FULL('dad')],
      ...cam.truck({ on: [0.06, 0.24, -2.5], by: [0.58, 0.2, 4.6], dist: 4.6, yaw: 58, pitch: 38, fov: 48 }),
      note: 'Travelling high truck chases the flashing cyan sculk signal around the missing bridge stones straight to Dad.',
      stage: (_, { sceneTime }) => Listen(sceneTime),
    },
    {
      cue: '3.other',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_UPPER('dad')],
      ...cam.orbit({ on: [0.38, 2.08, 2.45], onTo: [0.58, 1.98, 2.2], dist: 3.3, distTo: 2.85, yaw: 124, yawTo: 156, pitch: 6, fov: 42 }),
      note: 'Orbit into Dad’s eyeless face as cyan sonic rings fire from his horns and he spins straight toward the bridge.',
      stage: (_, { sceneTime }) => Listen(sceneTime),
    },
  ],
});
