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
  const eject = smooth(t, hit.stop - 0.1, 0.42);
  const getBack = smooth(t, at('4.lost'), 2.1);
  const lookDown = smooth(t, at('4.gap'), 0.65);
  const signal = smooth(t, at('4.try') + 0.08, 0.45) * (1 - smooth(t, at('4.realize') + 0.15, 0.55));
  const find = smooth(t, at('4.ledge') + 0.15, 0.85);
  const holdBox = smooth(t, at('4.cost') + 0.08, 0.68) * (1 - smooth(t, at('4.leave') + 0.05, 0.55));
  const toEdge = smooth(t, at('4.leave') + 0.45, 0.95);
  const tuck = smooth(t, at('4.leave') + 0.55, 0.65);

  const travel =
    0.42 * smooth(t, 0, 2.6) +
    0.24 * smooth(t, at('4.lost'), 2.6) +
    0.22 * smooth(t, at('4.gap'), 2.8) +
    0.12 * smooth(t, at('4.try'), 6.5);
  const slip = 0.24 * smooth(t, at('4.crack') + 0.12, 1.35) + 0.1 * kick(t, at('4.crack') + 1.0, 1.1);
  // Live falling pebble past the lower step during 4.plan so every frame has real physical motion.
  const gritT = Math.max(0, t - at('4.plan'));

  const feet = mix(mix(boyFar, boyEdge, getBack), leapStart, toEdge);
  const backing = getBack > 0 && getBack < 1;
  const stepping = toEdge > 0 && toEdge < 1;
  const metres = getBack * 0.72 + toEdge * 0.35;
  const gait = gaitPose('creep', metres);
  const slot = add(recordMark, [0, 0.48, 0]);
  const disc = mix(
    mix(slot, [-0.42, 1.07, -2.56], eject),
    add(pocket, [0.2 * (1 - toEdge), -0.24 * signal + 0.14 * Math.sin(t * 5) * signal, 0]),
    getBack,
  );
  const look = mix(mix(add(thePause, [0, 1.96, 0]), danger, lookDown * (1 - signal)), add(ledgeMark, [0, 0.15, 0.08]), find);

  return (
    <group>
      <Chest open={1.5} />
      <Signal />
      <Loose slip={slip} />
      <group key="ledge" position={ledgeMark}>
        {gritT > 0 && gritT < 1.8 && (
          <group position={[0.22 - gritT * 0.15, 0.6 - gritT * gritT * 1.4, -0.08]} rotation={[gritT * 4, gritT * 2.5, 0]}>
            <Chip at={[0, 0, 0]} />
          </group>
        )}
      </group>
      <group key="juke" position={mix(recordMark, add(recordMark, [-0.28, 0.42, 0.36]), holdBox)}>
        <Juke t={t + 20} play={t < hit.stop} />
      </group>
      {tuck < 0.98 && (
        <group key="disc" position={add(disc, [0.16 * tuck, -0.28 * tuck, 0.1 * tuck])}>
          <Disc tilt={0.75 - eject * 0.81 + tuck * 0.35} spin={eject * 0.3 + tuck} />
        </group>
      )}
      {Kid({
        at: feet,
        t,
        yaw: backing ? -0.37 : 2.67 - 2.67 * getBack - 0.38 * toEdge,
        anim: backing ? 'stagger' : stepping ? 'creep' : 'idle',
        distance: backing || stepping ? metres : undefined,
        look,
        face: lookDown > 0.35 ? 'fear' : 'uneasy',
        pose: {
          ...(backing || stepping ? gait : getPose('idle', t)),
          bodyPitch: 0.16 * (1 - eject) - 0.2 * signal + 0.26 * toEdge,
          armR: [-0.58 - 0.75 * eject + 0.68 * getBack - 1.85 * signal - 0.52 * holdBox + 0.44 * tuck + 0.22 * Math.sin(t * 9) * signal, 0, -0.11 - 0.58 * signal],
          armL: [-0.22 - 2.05 * signal - 0.8 * holdBox - 0.22 * Math.sin(t * 9) * signal, 0, 0.12 + 0.52 * signal],
          legR: [backing || stepping ? gait.legR[0] : 0, 0, 0],
          legL: [backing || stepping ? gait.legL[0] : 0, 0, 0],
        },
      })}
      <Warden
        key="dad"
        at={mix(dadEnd, thePause, travel)}
        yaw={3.18 + 0.08 * Math.sin(t * 2.4)}
        stride={travel * 12.2}
        yawHead={-0.15 + 0.3 * Math.sin(t * 1.1)}
        crouch={0.08 + 0.16 * kick(t, at('4.crack'), 2.1)}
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
      ...cam.crane({ on: [0.46, 0.72, -3.0], onTo: [-0.22, 1.15, -2.58], dist: 2.35, toDist: 2.95, yaw: 34, fromPitch: 16, toPitch: 8, fov: 42 }),
      note: 'Crane up from the silenced jukebox as the kid yanks the green disc out while Dad’s heavy footsteps shake the stone.',
      stage: (_, { sceneTime }) => Move(sceneTime),
    },
    {
      cue: '4.coming',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_FULL('dad')],
      ...cam.truck({ on: [0.52, 1.45, 1.65], by: [-0.08, 0, -0.68], dist: 4.3, yaw: 156, pitch: 2, fov: 46 }),
      note: 'Low travelling truck pulls back ahead of Dad marching relentlessly along the broken center line.',
      stage: (_, { sceneTime }) => Move(sceneTime),
    },
    {
      cue: '4.lost',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.truck({ on: [-0.42, 1.05, -2.35], by: [-0.26, 0, 0.58], dist: 3.15, yaw: -32, pitch: 8, fov: 44 }),
      note: 'Track the kid backing away from the silent jukebox so the viewer sees Dad is homing in on the wrong spot.',
      stage: (_, { sceneTime }) => Move(sceneTime),
    },
    {
      cue: '4.blind',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_UPPER('dad')],
      ...cam.orbit({ on: [0.42, 1.82, 0.95], dist: 3.8, distTo: 3.3, yaw: -142, yawTo: -116, pitch: 6, fov: 44 }),
      note: 'Orbit across Dad’s eyeless face and twitching horns as he steps blindly toward the missing bridge center.',
      stage: (_, { sceneTime }) => Move(sceneTime),
    },
    {
      cue: '4.gap',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_FULL('dad'), KID_FULL],
      ...cam.top({ on: [0.1, 0.05, -0.75], height: 7.2, to: 6.1, spin: [-8, 0], fov: 50 }),
      note: 'Overhead environment shot separates Dad, the open central hole, the kid, and the lower stone step in one clear map.',
      stage: (_, { sceneTime }) => Move(sceneTime),
    },
    {
      cue: '4.crack',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [LOOSE_BOX],
      ...cam.push({ on: [0.38, 0.14, -0.24], dist: 2.35, to: 1.85, yaw: -52, pitch: 18, fov: 42 }),
      note: 'Push in on the cracked edge stone tilting downward right under Dad’s next approaching step.',
      stage: (_, { sceneTime }) => Move(sceneTime),
    },
    {
      cue: '4.try',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL],
      ...cam.front({ actor: boyEdge, facing: 0.0, height: 1.18, dist: 3.35, to: 2.95, side: 12, pitch: 6, fov: 42 }),
      note: 'Front shot isolates the kid waving both arms wildly across the chasm to stop his dad.',
      stage: (_, { sceneTime }) => Move(sceneTime),
    },
    {
      cue: '4.realize',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FACE, WARDEN_UPPER('dad')],
      ...cam.ots({ speaker: boyEdge, listener: add(thePause, [0, 1.8, 0]), side: 1, back: 2.4, push: 0.55, height: 1.25, fov: 46 }),
      note: 'Over-the-shoulder shot drops the kid’s hands as Dad’s blind face keeps marching without reacting.',
      stage: (_, { sceneTime }) => Move(sceneTime),
    },
    {
      cue: '4.ledge',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, LEDGE_BOX],
      ...cam.crane({ on: [-0.72, 1.12, -1.78], onTo: [-1.35, -0.52, -0.2], dist: 4.3, toDist: 3.45, yaw: -74, fromPitch: 8, toPitch: 28, fov: 46 }),
      note: 'Crane down along the kid’s eyeline to reveal the narrow cyan-lit stone step protruding below Dad’s side.',
      stage: (_, { sceneTime }) => Move(sceneTime),
    },
    {
      cue: '4.plan',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [LEDGE_BOX],
      ...cam.push({ on: [-1.35, -0.64, -0.18], dist: 2.4, to: 1.92, yaw: -106, pitch: 26, fov: 38 }),
      note: 'Odd low-abyss push shows tumbling grit dropping past the tiny stone landing face right below Dad’s side.',
      stage: (_, { sceneTime }) => Move(sceneTime),
    },
    {
      cue: '4.cost',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.pan({ from: [1.15, 1.85, -0.25], on: [-0.48, 1.05, -1.85], onTo: [0.18, 0.65, -2.85], fov: 45 }),
      note: 'Pan back as the kid tries lifting the heavy wooden jukebox and realizes he needs empty hands to jump.',
      stage: (_, { sceneTime }) => Move(sceneTime),
    },
    {
      cue: '4.leave',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.orbit({ on: [-0.65, 0.88, -2.05], dist: 3.1, distTo: 3.45, yaw: 48, yawTo: 78, pitch: 12, fov: 46 }),
      note: 'Orbit as he sets the jukebox back on wool, tucks the green disc into his hoodie, and crouches at the jump edge.',
      stage: (_, { sceneTime }) => Move(sceneTime),
    },
  ],
});
