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
import { homeSide, danger, Loose, Signal } from './bridge';
import { at, cue, hit, timing } from './staging';

const songAge = cue('3.music') - cue('2.slide') + at('2.slide') - hit.song;
export const dadEnd: Vec3 = [0.59, 0.04, 2.2];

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
  final[1] += 0.05 * kick(t, hit.heel + 0.48, 0.58);

  // Clean front-3/4 orientation facing +Z/+X camera with zero backward head twist!
  const kidYaw = retreat > 0 ? 0.22 : 0.42 - 0.12 * first + 0.14 * want;

  return (
    <>
      <Chest open={1.5} />
      <Loose key="loose" position={danger} />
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
        yaw: kidYaw,
        anim: stepping ? 'creep' : 'idle',
        distance: stepping ? closer * 0.42 + reach * 0.42 + retreat * 1.18 : undefined,
        face: stiff > 0.1 || retreat > 0.4 ? 'fear' : first < 0.35 ? 'wow' : t >= at('3.hope') && t < at('3.reach') ? 'laugh' : 'grin',
        motion: -bounce,
        pose: {
          ...(stepping ? gait : getPose('idle', t)),
          bodyRoll: 0.12 * swayStep,
          bodyPitch: 0.02 + 0.06 * closer + 0.1 * reach - 0.22 * stiff,
          armR: [-0.95 - 0.42 * Math.abs(swayStep) - 0.35 * remember - 0.55 * reach + 0.3 * stiff + bounce * 0.35, 0, -0.35 - 0.25 * Math.abs(swayStep)],
          armL: [-0.88 - 0.38 * Math.abs(swayStep) - 0.32 * remember - 0.28 * stiff - bounce * 0.28, 0, 0.35 + 0.25 * Math.abs(swayStep)],
          legL: [(stepping ? gait.legL[0] : 0) - 0.21 * reach + 0.28 * heel, 0, 0],
        },
      })}
      <Warden
        key="dad"
        position={mix(homeSide, dadEnd, dadWalk)}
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
      ...cam.orbit({ on: [0.06, 0.85, -2.74], dist: 5.2, distTo: 4.6, yaw: 18, yawTo: 34, pitch: 10, fov: 48 }),
      note: 'Front-3/4 orbit across glowing green music notes into the kid’s amazed face as fear gives way to wonder.',
      stage: (t) => Listen(at('3.music') + t),
    },
    {
      cue: '3.wait',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.crane({ on: [0.06, 0.78, -2.86], onTo: [0.04, 0.88, -2.86], dist: 4.8, toDist: 4.4, yaw: 20, fromPitch: 18, toPitch: 10, fov: 46 }),
      note: 'Crane up while the kid creeps closer and scans the silent bridge, bracing for someone to hear.',
      stage: (t) => Listen(at('3.wait') + t),
    },
    {
      cue: '3.hope',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FACE],
      ...cam.front({ actor: [-0.38, 0.04, -2.8], facing: 0.35, height: 1.22, dist: 3.0, to: 2.6, side: 10, pitch: 6, fov: 42 }),
      note: 'Front portrait catches the kid swaying happily into a bright smile on the beat.',
      stage: (t) => Listen(at('3.hope') + t),
    },
    {
      cue: '3.beat',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [JUKE_BOX, KID_FULL],
      ...cam.push({ on: [0.08, 0.75, -2.95], dist: 4.9, to: 4.3, yaw: 30, pitch: 14, fov: 46 }),
      note: 'Push in on the jukebox pulsing green notes as the kid recognizes the familiar rhythm inside the melody.',
      stage: (t) => Listen(at('3.beat') + t),
    },
    {
      cue: '3.same',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [JUKE_BOX, KID_FACE],
      ...cam.orbit({ on: [0.08, 0.82, -2.96], dist: 4.6, distTo: 4.1, yaw: 38, yawTo: 18, pitch: 12, fov: 46 }),
      note: 'Front orbit around the jukebox as two quick green pulses and one slow gold ring mirror Dad’s wrist tap.',
      stage: (t) => Listen(at('3.same') + t),
    },
    {
      cue: '3.want',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FACE],
      ...cam.push({ on: [-0.34, 0.98, -2.72], dist: 2.55, to: 2.15, yaw: 34, pitch: 14, fov: 38 }),
      note: 'Tight front push-in shows the kid’s own fingers tapping two-quick-one-slow against his yellow sleeve.',
      stage: (t) => Listen(at('3.want') + t),
    },
    {
      cue: '3.share',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, WARDEN_FULL('dad')],
      ...cam.top({ on: [0.05, 0.8, -0.35], height: 12.6, to: 11.4, spin: [4, -4], fov: 52 }),
      note: 'Wide environment pan carries the kid’s eyeline across the broken gap to Dad standing on the far bank.',
      stage: (t) => Listen(at('3.share') + t),
    },
    {
      cue: '3.reach',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.crane({ on: [0.08, 0.78, -2.96], onTo: [0.06, 0.65, -2.96], dist: 4.9, toDist: 4.3, yaw: 28, fromPitch: 10, toPitch: 22, fov: 46 }),
      note: 'Crane down from the reaching hand to the kid’s boots shifting right beside the edge of the wool square.',
      stage: (t) => Listen(at('3.reach') + t),
    },
    {
      cue: '3.heel',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL],
      ...cam.push({ on: [-0.36, 0.76, -2.75], dist: 4.1, to: 3.5, yaw: 18, pitch: 14, fov: 46 }),
      note: 'Low floor-level angle catches the heel slipping off the wool onto bare stone as the first sculk vein ignites.',
      stage: (t) => Listen(at('3.heel') + t),
    },
    {
      cue: '3.answer',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_FULL('dad')],
      ...cam.truck({ on: [0.36, 1.25, 2.45], by: [0.1, 0, -0.2], dist: 6.4, yaw: 42, pitch: 24, fov: 48 }),
      note: 'Travelling high truck chases the flashing cyan sculk signal around the missing bridge stones straight to Dad.',
      stage: (t) => Listen(at('3.answer') + t),
    },
    {
      cue: '3.other',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_UPPER('dad')],
      ...cam.orbit({ on: [0.48, 1.92, 2.34], dist: 4.8, distTo: 4.2, yaw: 132, yawTo: 154, pitch: 6, fov: 46 }),
      note: 'Orbit into Dad’s eyeless face as cyan sonic rings fire from his horns and he spins straight toward the bridge.',
      stage: (t) => Listen(at('3.other') + t),
    },
  ],
});
