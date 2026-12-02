import { cam, gaitPose, getPose, storyScene } from '../../engine';
import type { Vec3 } from '../../engine';
import {
  add,
  boyEdge,
  boyFar,
  Chest,
  Chip,
  Disc,
  DISC_BOX,
  Juke,
  JUKE_BOX,
  Kid,
  KID_FACE,
  KID_FULL,
  kick,
  LEDGE_BOX,
  ledgeMark,
  LOOSE_BOX,
  mix,
  recordMark,
  smooth,
  Warden,
  WARDEN_FULL,
  WARDEN_UPPER,
} from './kit';
import { danger, Loose, Signal } from './bridge';
import { dadEnd } from './scene3';
import { at, hit, timing } from './staging';

export const leapStart: Vec3 = [-0.95, 0.038, -1.75];
export const thePause: Vec3 = [0.36, 0.035, 0.48];
export const pocket: Vec3 = [-0.98, 0.96, -1.88];

function Move(t: number) {
  const eject = smooth(t, hit.stop - 0.1, 0.36);
  const getBack = smooth(t, at('4.lost'), 1.8);
  const lookDown = smooth(t, at('4.gap'), 0.55);
  const wavePanic = smooth(t, at('4.try'), 0.25) * (1 - smooth(t, at('4.realize') + 0.1, 0.45));
  const find = smooth(t, at('4.ledge') + 0.1, 0.75);
  // On 4.cost, kid actually RUNS BACK to recordMark to heave the heavy jukebox, then sprints to leapStart on 4.leave!
  const toJuke = smooth(t, at('4.cost'), 0.65);
  const heave = kick(t, at('4.cost') + 0.55, 0.85);
  const toEdge = smooth(t, at('4.leave') + 0.15, 0.85);
  const tuck = smooth(t, at('4.leave') + 0.35, 0.55);

  const travel =
    0.42 * smooth(t, 0, 2.5) +
    0.24 * smooth(t, at('4.lost'), 2.5) +
    0.22 * smooth(t, at('4.gap'), 2.6) +
    0.12 * smooth(t, at('4.try'), 6.2);
  const slip = 0.24 * smooth(t, at('4.crack') + 0.1, 1.2) + 0.12 * kick(t, at('4.crack') + 0.9, 1.0);
  const gritT = Math.max(0, t - at('4.plan'));

  const nearJuke: Vec3 = [-0.1, 0.038, -2.95];
  const feet =
    t < at('4.cost')
      ? mix(boyFar, boyEdge, getBack)
      : mix(mix(boyEdge, nearJuke, toJuke), leapStart, toEdge);

  const running = (getBack > 0.02 && getBack < 0.98) || (toJuke > 0.02 && toJuke < 0.98) || (toEdge > 0.02 && toEdge < 0.98);
  const metres = getBack * 0.85 + toJuke * 1.15 + toEdge * 1.25;
  const gait = gaitPose('run', metres * 1.4);
  const slot = add(recordMark, [0, 0.48, 0]);
  const disc = mix(
    mix(slot, [-0.42, 1.07, -2.56], eject),
    add(feet, [0.18, 0.95, 0.24]),
    getBack,
  );
  const jukeLift = 0.28 * heave * (1 - toEdge);

  // Kid faces jukebox while pulling disc & heaving, faces Dad while waving frantically, faces ledge when crouching to leap!
  const kidYaw =
    t < at('4.lost')
      ? 1.25
      : t < at('4.cost')
        ? 0.22
        : toEdge > 0.35
          ? -0.25
          : 1.35;

  return (
    <group>
      <Chest open={1.5} />
      <Signal />
      <Loose key="loose" position={danger} slip={slip} />
      <group key="ledge" position={ledgeMark}>
        {gritT > 0 && gritT < 1.8 && (
          <group position={[0.22 - gritT * 0.15, 0.6 - gritT * gritT * 1.4, -0.08]} rotation={[gritT * 4, gritT * 2.5, 0]}>
            <Chip at={[0, 0, 0]} />
          </group>
        )}
      </group>
      <group key="juke" position={add(recordMark, [0, jukeLift, 0])}>
        <Juke t={t + 20} play={t < hit.stop} />
      </group>
      {tuck < 0.96 && (
        <group key="disc" position={add(disc, [0.14 * tuck, -0.26 * tuck, 0.1 * tuck])}>
          <Disc tilt={0.75 - eject * 0.81 + tuck * 0.35} spin={eject * 0.3 + tuck} />
        </group>
      )}
      {Kid({
        at: feet,
        t,
        yaw: kidYaw,
        anim: running ? 'run' : 'idle',
        distance: running ? metres * 1.4 : undefined,
        face: heave > 0.25 ? 'ouch' : lookDown > 0.25 || wavePanic > 0.1 ? 'fear' : 'uneasy',
        pose: {
          ...(running ? gait : getPose('idle', t)),
          bodyPitch: 0.22 * (1 - eject) - 0.18 * wavePanic + 0.42 * heave + 0.34 * toEdge,
          // Violent frantic two-arm waving on 4.try, heavy straining heave on 4.cost, athletic crouch on 4.leave!
          armR: [
            wavePanic > 0.1
              ? -2.65 + 0.45 * Math.sin(t * 14)
              : heave > 0.1
                ? -1.35 - 0.3 * heave
                : -0.58 - 0.75 * eject + 0.52 * toEdge,
            0,
            wavePanic > 0.1 ? -0.55 - 0.35 * Math.sin(t * 14) : -0.15,
          ],
          armL: [
            wavePanic > 0.1
              ? -2.65 - 0.45 * Math.sin(t * 14)
              : heave > 0.1
                ? -1.35 - 0.3 * heave
                : -0.25 + 0.48 * toEdge,
            0,
            wavePanic > 0.1 ? 0.55 - 0.35 * Math.sin(t * 14) : 0.15,
          ],
        },
      })}
      <Warden
        key="dad"
        position={mix(dadEnd, thePause, travel)}
        yaw={3.18 + 0.1 * Math.sin(t * 3.2)}
        stride={travel * 14.5}
        yawHead={-0.18 + 0.36 * Math.sin(t * 1.8)}
        crouch={0.08 + 0.18 * kick(t, at('4.crack'), 1.8)}
        bib="#c4975c"
      />
    </group>
  );
}

export const scene4 = storyScene(timing, {
  id: 'scene4',
  title: 'He cannot see the gap',
  shots: [
    {
      cue: '4.stop',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [JUKE_BOX, KID_FACE, DISC_BOX],
      ...cam.push({ on: [0.04, 0.85, -2.75], dist: 5.2, to: 4.5, yaw: 28, pitch: 14, fov: 48 }),
      note: 'Urgent push-in as the kid yanks the green disc straight out of the jukebox.',
      stage: (t) => Move(at('4.stop') + t),
    },
    {
      cue: '4.coming',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_FULL('dad')],
      // Extreme low-angle menacing truck right ahead of Dad's stomping boots!
      ...cam.truck({ on: [0.52, 1.45, 1.65], by: [-0.08, 0, -0.68], dist: 4.6, yaw: 156, pitch: 2, fov: 48 }),
      note: 'Menacing low-angle truck pulls back ahead of Dad marching relentlessly toward the gap.',
      stage: (t) => Move(at('4.coming') + t),
    },
    {
      cue: '4.lost',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.truck({ on: [-0.42, 1.05, -2.35], by: [-0.32, 0, 0.65], dist: 3.4, yaw: -38, pitch: 8, fov: 44 }),
      note: 'Fast side truck tracks the kid scrambling back from the silent jukebox.',
      stage: (t) => Move(at('4.lost') + t),
    },
    {
      cue: '4.blind',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_UPPER('dad')],
      ...cam.orbit({ on: [0.42, 1.85, 0.98], dist: 5.4, distTo: 4.6, yaw: -148, yawTo: -124, pitch: 6, fov: 48 }),
      note: 'Tight whip-orbit across Dad’s eyeless face as he steps blindly toward the missing bridge center.',
      stage: (t) => Move(at('4.blind') + t),
    },
    {
      cue: '4.gap',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_FULL('dad'), KID_FULL],
      ...cam.top({ on: [-0.15, 0.5, -0.45], height: 9.8, to: 8.4, spin: [-8, 2], fov: 50 }),
      note: 'Vertigo overhead zoom drops toward the open chasm separating Dad and the kid.',
      stage: (t) => Move(at('4.gap') + t),
    },
    {
      cue: '4.crack',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [LOOSE_BOX],
      ...cam.push({ on: [0.41, -0.05, -0.29], dist: 3.8, to: 3.1, yaw: 154, pitch: 26, fov: 44 }),
      note: 'Sharp macro push onto the cracked bridge block tilting right under Dad’s next footstep.',
      stage: (t) => Move(at('4.crack') + t),
    },
    {
      cue: '4.try',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL],
      ...cam.push({ on: [-0.69, 0.88, -1.76], dist: 4.0, to: 3.4, yaw: -42, pitch: 8, fov: 46 }),
      note: 'Urgent close-up catches the kid waving both arms wildly across the chasm to stop Dad.',
      stage: (t) => Move(at('4.try') + t),
    },
    {
      cue: '4.realize',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FACE, WARDEN_UPPER('dad')],
      ...cam.orbit({ on: [-0.1, 1.45, -0.65], dist: 7.4, distTo: 6.4, yaw: 24, yawTo: 38, pitch: 20, fov: 50 }),
      note: 'Over-the-shoulder shot drops the kid’s hands as blind Dad keeps marching without reacting.',
      stage: (t) => Move(at('4.realize') + t),
    },
    {
      cue: '4.ledge',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, LEDGE_BOX],
      ...cam.crane({ on: [-1.15, 0.05, -0.95], onTo: [-1.18, -0.1, -0.85], dist: 6.0, toDist: 5.2, yaw: -90, fromPitch: 32, toPitch: 42, fov: 50 }),
      note: 'Vertigo crane plunges down to the narrow cyan-lit stone step protruding below Dad’s side.',
      stage: (t) => Move(at('4.ledge') + t),
    },
    {
      cue: '4.plan',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [LEDGE_BOX],
      ...cam.push({ on: [-1.35, -0.72, -0.16], dist: 3.4, to: 2.75, yaw: -98, pitch: 22, fov: 44 }),
      note: 'Abyss macro push shows falling stone grit tumbling past the tiny landing ledge.',
      stage: (t) => Move(at('4.plan') + t),
    },
    {
      cue: '4.cost',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.orbit({ on: [-0.05, 0.68, -2.45], dist: 6.8, distTo: 6.0, yaw: 26, yawTo: 48, pitch: 14, fov: 48 }),
      note: 'Orbit shows the kid physically wrapping both arms around the jukebox and straining to heave it up.',
      stage: (t) => Move(at('4.cost') + t),
    },
    {
      cue: '4.leave',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.orbit({ on: [-0.15, 0.68, -2.35], dist: 7.0, distTo: 6.2, yaw: 28, yawTo: 48, pitch: 16, fov: 48 }),
      note: 'Fast orbit as he drops the jukebox, pockets the green disc, and sprints to crouch at the jump edge.',
      stage: (t) => Move(at('4.leave') + t),
    },
  ],
});
