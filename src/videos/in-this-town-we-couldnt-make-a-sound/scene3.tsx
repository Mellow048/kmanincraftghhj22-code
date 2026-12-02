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
  const closer = smooth(t, at('3.wait'), 1.15);
  const danceActive = smooth(t, at('3.hope'), 0.45) * (1 - smooth(t, at('3.share'), 0.4));
  const swayStep = Math.sin(t * 5.2) * danceActive;
  const bounce =
    (kick(t, hit.beat1, 0.22) + kick(t, hit.beat2, 0.22) + kick(t, hit.beat3, 0.48)) * 0.95 +
    Math.sin(Math.PI * 2 * (t + songAge) * 2.0) * 0.16 * danceActive;
  const tapSleeve = smooth(t, at('3.want'), 0.35) * (1 - smooth(t, at('3.share'), 0.35));
  const sleeveTapHit =
    kick(t, at('3.want') + 0.18, 0.18) +
    kick(t, at('3.want') + 0.46, 0.18) +
    kick(t, at('3.want') + 0.88, 0.32);
  const wantShare = smooth(t, at('3.share'), 0.65);
  const reach = smooth(t, at('3.reach'), 0.95);
  const heel = smooth(t, hit.heel - 0.24, 0.28);
  const stiff = kick(t, hit.heel, 0.55);
  const retreat = smooth(t, hit.heel + 0.35, 1.65);
  const turn = pop(t, hit.ear, 0.22);
  const dadWalk = smooth(t, hit.ear + 0.35, 1.15);

  const pos = mix(boyFar, [-0.26, 0.036, -2.92], 0.55 * closer + 0.45 * reach);
  pos[0] += 0.22 * heel + 0.14 * swayStep;
  pos[1] += 0.07 * Math.abs(bounce);
  const final = mix(pos, boyEdge, retreat);
  const stepping = (closer > 0 && closer < 1) || (reach > 0 && reach < 1) || (retreat > 0 && retreat < 1);
  const gait = gaitPose('creep', closer * 0.45 + reach * 0.45 + retreat * 1.25);
  final[1] += 0.06 * kick(t, hit.heel + 0.42, 0.52);

  // Expressive facing: turns toward jukebox on reach, toward Dad on share, front-3/4 on dance & tap!
  const kidYaw =
    retreat > 0
      ? 0.28
      : reach > 0.15
        ? 1.15
        : wantShare > 0.2
          ? 0.12
          : 0.42 + 0.14 * swayStep;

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
        at={add(final, [0.18, 0.94, 0.22])}
        t={t}
        hits={[at('3.want') + 0.18, at('3.want') + 0.46, at('3.want') + 0.88]}
        color="#ffe38a"
        reach={0.52}
      />
      {Kid({
        at: final,
        t,
        yaw: kidYaw,
        anim: stepping ? 'creep' : 'idle',
        distance: stepping ? closer * 0.45 + reach * 0.45 + retreat * 1.25 : undefined,
        face:
          stiff > 0.1 || retreat > 0.25
            ? 'fear'
            : first < 0.35
              ? 'wow'
              : t >= at('3.hope') && t < at('3.reach')
                ? 'laugh'
                : 'grin',
        motion: -bounce,
        pose: {
          ...(stepping ? gait : getPose('idle', t)),
          bodyRoll: 0.16 * swayStep,
          bodyPitch: 0.04 + 0.38 * reach - 0.32 * stiff + 0.08 * tapSleeve,
          // Keep joyful dancing arms on 3.hope, clear rhythmic wrist tap on 3.want, desperate lunge on 3.reach!
          armR: [
            tapSleeve > 0.2
              ? -1.18 + 0.32 * sleeveTapHit
              : -0.95 - 0.45 * Math.abs(swayStep) - 0.85 * reach + 0.42 * stiff + bounce * 0.35,
            tapSleeve > 0.2 ? -0.35 : 0,
            -0.32 - 0.28 * Math.abs(swayStep),
          ],
          armL: [
            tapSleeve > 0.2
              ? -1.05
              : -0.88 - 0.4 * Math.abs(swayStep) - 0.35 * reach + 0.38 * stiff - bounce * 0.28,
            tapSleeve > 0.2 ? 0.35 : 0,
            0.32 + 0.28 * Math.abs(swayStep),
          ],
          legL: [(stepping ? gait.legL[0] : 0) - 0.28 * reach + 0.38 * heel, 0, 0],
        },
      })}
      <Warden
        key="dad"
        position={mix(homeSide, dadEnd, dadWalk)}
        yaw={0.55 + 2.51 * turn}
        yawHead={-0.48 - 0.41 * turn + 0.68 * dadWalk + 0.14 * Math.sin(t * 1.6)}
        bib="#c4975c"
        stride={dadWalk * 4.5 + 0.5 * Math.sin(t * 1.8)}
        crouch={0.12 + 0.16 * kick(t, hit.ear, 0.59)}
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
      ...cam.orbit({ on: [0.06, 0.85, -2.74], dist: 5.4, distTo: 4.8, yaw: 18, yawTo: 34, pitch: 10, fov: 48 }),
      note: 'Front-3/4 orbit sweeps across glowing green music notes into the kid’s amazed face.',
      stage: (t) => Listen(at('3.music') + t),
    },
    {
      cue: '3.wait',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.crane({ on: [0.06, 0.78, -2.86], onTo: [0.04, 0.88, -2.86], dist: 4.8, toDist: 4.2, yaw: 24, fromPitch: 18, toPitch: 10, fov: 46 }),
      note: 'Crane up while the kid creeps closer, listening nervously for any Warden reaction.',
      stage: (t) => Listen(at('3.wait') + t),
    },
    {
      cue: '3.hope',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FACE],
      ...cam.front({ actor: [-0.34, 0.04, -2.8], facing: 0.42, height: 1.18, dist: 2.9, to: 2.5, side: 12, pitch: 6, fov: 42 }),
      note: 'Energetic front portrait keeps the kid laughing and dancing freely to the beat.',
      stage: (t) => Listen(at('3.hope') + t),
    },
    {
      cue: '3.beat',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [JUKE_BOX, KID_FULL],
      // Distinct low angle on the pulsing jukebox speaker + dancing kid!
      ...cam.push({ on: [0.15, 0.72, -2.98], dist: 4.9, to: 4.2, yaw: 44, pitch: 10, fov: 48 }),
      note: 'Low macro push onto the pulsing jukebox speaker as bright green notes burst out on the beat.',
      stage: (t) => Listen(at('3.beat') + t),
    },
    {
      cue: '3.same',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [JUKE_BOX, KID_FACE],
      // Reverse side-3/4 angle so it feels completely fresh after 3.beat!
      ...cam.orbit({ on: [0.12, 0.82, -2.96], dist: 4.2, distTo: 3.6, yaw: -42, yawTo: -18, pitch: 10, fov: 46 }),
      note: 'Reverse-angle orbit links the two-quick-one-slow green pulses straight to the kid’s sudden realization.',
      stage: (t) => Listen(at('3.same') + t),
    },
    {
      cue: '3.want',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FACE],
      ...cam.push({ on: [-0.28, 0.98, -2.84], dist: 3.0, to: 2.55, yaw: 24, pitch: 10, fov: 42 }),
      note: 'Tight close-up shows the kid physically tapping two-quick-one-slow on his own sleeve with golden rings.',
      stage: (t) => Listen(at('3.want') + t),
    },
    {
      cue: '3.share',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, WARDEN_FULL('dad')],
      // Wide dramatic high-3/4 shot connecting the kid across the chasm to Dad (not flat overhead!)
      ...cam.orbit({ on: [0.12, 0.9, -0.35], dist: 12.2, distTo: 11.0, yaw: 18, yawTo: 8, pitch: 26, fov: 50 }),
      note: 'Dramatic diagonal angle carries the kid’s eyeline across the broken chasm straight to Dad on the far bank.',
      stage: (t) => Listen(at('3.share') + t),
    },
    {
      cue: '3.reach',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.crane({ on: [0.12, 0.72, -2.98], onTo: [0.12, 0.62, -2.98], dist: 5.2, toDist: 4.5, yaw: 30, fromPitch: 10, toPitch: 20, fov: 48 }),
      note: 'Urgent crane down follows the kid lunging forward to pull the disc as his boot shifts near bare stone.',
      stage: (t) => Listen(at('3.reach') + t),
    },
    {
      cue: '3.heel',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL],
      // Dramatic low floor-level angle right on the slipping boot & igniting sculk!
      ...cam.push({ on: [-0.45, 0.72, -2.55], dist: 4.9, to: 4.2, yaw: 24, pitch: 14, fov: 48 }),
      note: 'Low floor-level push catches the kid’s heel slipping off the wool onto bare stone as cyan sculk ignites.',
      stage: (t) => Listen(at('3.heel') + t),
    },
    {
      cue: '3.answer',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_FULL('dad')],
      // Fast chasing truck racing across the bridge straight to Dad!
      ...cam.truck({ on: [0.36, 1.25, 2.25], by: [0.1, 0, -0.2], dist: 6.4, yaw: 38, pitch: 22, fov: 48 }),
      note: 'Fast chasing truck races along the flashing cyan sculk signal across the chasm straight to Dad.',
      stage: (t) => Listen(at('3.answer') + t),
    },
    {
      cue: '3.other',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_UPPER('dad')],
      // Dramatic low-angle hero push into Dad's spinning eyeless face!
      ...cam.push({ on: [0.48, 1.85, 2.34], dist: 5.4, to: 4.4, yaw: 144, pitch: 2, fov: 48 }),
      note: 'Dramatic low-angle push into Dad’s face as cyan sonic rings fire from his horns and he spins toward the bridge.',
      stage: (t) => Listen(at('3.other') + t),
    },
  ],
});
