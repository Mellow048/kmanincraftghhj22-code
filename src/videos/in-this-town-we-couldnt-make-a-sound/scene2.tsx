import { Block, cam, getPose, storyScene } from '../../engine';
import type { Vec3 } from '../../engine';
import {
  add,
  boyFar,
  Chest,
  CHEST_BOX,
  chestMark,
  Disc,
  DISC_BOX,
  Juke,
  JUKE_BOX,
  Kid,
  KID_FACE,
  KID_FULL,
  kick,
  mix,
  Parcel,
  PARCEL_BOX,
  recordMark,
  smooth,
  Warden,
  WARDEN_FULL,
} from './kit';
import { approach, dropOff, homeSide, danger, Loose, Signal } from './bridge';
import { at, bridgeDeliveryWalk, bridgeWoolCross, hit, timing } from './staging';

function TownSide(t: number) {
  const arriveP = smooth(t, at('2.route'), at('2.bridge') - at('2.route') + 0.35);
  const w = bridgeDeliveryWalk(arriveP);
  const point = smooth(t, at('2.promise'), 0.85);
  const leanOut = smooth(t, at('2.bridge'), 1.35);
  const peek = smooth(t, at('2.glint'), 1.1);
  const down = smooth(t, at('2.down') + 0.1, 0.8);
  const parcel = mix(add(w.position, [0.24, 0.82, 0.02]), dropOff, down);
  const lidFlutter = 0.08 + 0.14 * Math.abs(Math.sin(t * 3.4));
  return (
    <>
      {Kid({
        at: add(w.position, [0, 0, -0.18 * leanOut * (1 - down)]),
        t,
        yaw: arriveP < 0.96 ? w.rotationY : Math.PI - 0.18 + 0.16 * Math.sin(t * 1.8) * peek,
        anim: arriveP > 0 && arriveP < 0.96 ? 'walk' : 'idle',
        distance: arriveP > 0 && arriveP < 0.96 ? w.animDistance : undefined,
        face: peek > 0.35 ? 'wow' : 'calm',
        motion: kick(t, at('2.glint') + 0.6, 0.95),
        pose:
          arriveP >= 0.96
            ? {
                ...getPose('idle', t),
                bodyPitch: 0.22 * leanOut * (1 - down) + 0.18 * down,
                armR: [-0.35 - 0.55 * down, 0, -0.12],
                armL: [-0.3 - 0.45 * down, 0, 0.12],
              }
            : undefined,
      })}
      <group key="parcel" position={add(parcel, [0, 0.16 * down, 0])}>
        <Parcel />
      </group>
      <Chest key="chest" position={chestMark} open={lidFlutter} />
      <Loose key="loose" position={danger} />
      <Signal />
      <Warden
        key="dad"
        position={mix([0.45, 0.04, 3.65], homeSide, smooth(t, 0, 2.8))}
        yaw={2.78 + 0.16 * point}
        stride={smooth(t, 0, 2.8) * 5.2}
        yawHead={-0.32 + 0.24 * peek + 0.12 * Math.sin(t * 2.2)}
        crouch={0.2 + 0.34 * point - 0.15 * peek}
        bib="#c4975c"
        reach={[-0.4 - 0.22 * point, 1.2 - 0.48 * point, 0.48 + 0.36 * point]}
      />
      <Block
        position={add(chestMark, [0.15, 0.456 + 0.04 * Math.sin(t * 4.5), 0.346])}
        size={[0.095, 0.065, 0.028]}
        color="#b8ff7a"
        emissive="#a3f058"
        emissiveIntensity={0.45 + 0.65 * Math.abs(Math.sin(t * 4.2))}
      />
    </>
  );
}

function FarSide(t: number) {
  const crossP = smooth(t, at('2.cross'), at('2.chest') - at('2.cross') - 0.05);
  const w = bridgeWoolCross(crossP);
  const lid = smooth(t, at('2.chest') + 0.1, 0.65);
  const show = smooth(t, at('2.chest') + 0.5, 0.65);
  const box = smooth(t, at('2.box') + 0.15, 0.8);
  const place = smooth(t, at('2.place') + 0.15, 0.72);
  const ready = smooth(t, at('2.slide') + 0.08, 0.52);
  const insert = smooth(t, hit.slot - 0.28, 0.32);

  const back = smooth(t, at('2.place') + 0.05, 0.95);
  const base = mix(w.position, boyFar, back);
  const slot = add(recordMark, [0, 0.49, 0]);
  const discLift = mix(
    mix(add(chestMark, [0, 0.44, 0.12]), add(chestMark, [-0.14, 1.09, 0.48]), show),
    [0.31, 1.09, -2.77],
    box,
  );
  const centre = mix(mix(discLift, add(slot, [0, 0.32, 0.02]), ready), add(slot, [0, -0.18, 0]), insert);
  const juke = mix(mix(add(chestMark, [0, -0.07, 0.08]), [0.14, 0.72, -3.55], box), recordMark, place);
  const walking = crossP > 0 && crossP < 0.98;
  // Front-3/4 yaw facing +Z/+X camera so the kid's amazed face is clearly visible on every far-side beat!
  const inspectYaw = 0.48 - 0.18 * box - 0.12 * back;
  return (
    <>
      <group key="parcel" position={add(dropOff, [0, 0.16, 0])}>
        <Parcel />
      </group>
      <Loose key="loose" position={danger} />
      <Signal />
      <Chest key="chest" position={chestMark} open={lid * 1.5} />
      {Kid({
        at: base,
        t,
        yaw: walking ? w.rotationY : inspectYaw,
        face: show > 0.35 ? 'wow' : 'calm',
        anim: walking ? 'creep' : 'crouch',
        distance: walking ? w.animDistance : undefined,
        pose: !walking
          ? {
              ...getPose(back > 0.05 && back < 0.9 ? 'hold' : 'crouch', t),
              armR: [-0.52 - 0.75 * show + 0.55 * box - 0.62 * ready, 0, -0.13],
              armL: [-0.32 - 0.9 * box + 0.52 * place - 0.42 * kick(t, hit.song, 0.9), 0, 0.14],
            }
          : undefined,
      })}
      {insert < 0.99 && (
        <group key="disc" position={centre}>
          <Disc tilt={-1.05 * (1 - show) + 0.25 * box + 0.88 * ready - 0.82 * insert} spin={0.4 * show + 0.7 * ready + t * 0.4} />
        </group>
      )}
      {
        <group key="juke" position={juke}>
          <Juke t={t - hit.song} play={t >= hit.song} />
        </group>
      }
    </>
  );
}

export const scene2 = storyScene(timing, {
  id: 'scene2',
  title: 'The edge of the wool',
  shots: [
    {
      cue: '2.route',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, PARCEL_BOX],
      ...cam.truck({ on: [1.35, 0.95, 2.75], by: [0.05, 0.02, -1.2], dist: 5.8, yaw: 142, pitch: 12, fov: 48 }),
      note: 'Front-3/4 travelling truck pulls ahead of the kid carrying his parcel along the wool carpet toward the bridge edge.',
      stage: (t) => TownSide(at('2.route') + t),
    },
    {
      cue: '2.promise',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, WARDEN_FULL('dad')],
      ...cam.crane({ on: [0.95, 1.35, 1.95], onTo: [0.98, 1.25, 1.75], dist: 6.8, toDist: 6.2, yaw: 158, fromPitch: 12, toPitch: 18, fov: 48 }),
      note: 'Front-3/4 crane shows Dad pointing at the boundary as the kid stops right at the last strip of wool.',
      stage: (t) => TownSide(at('2.promise') + t),
    },
    {
      cue: '2.bridge',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [CHEST_BOX, KID_FULL],
      ...cam.top({ on: [0.68, 0.2, -1.5], height: 10.6, to: 9.4, spin: [-4, 2], fov: 50 }),
      note: 'Overhead environment shot reveals the broken chasm as the kid leans forward over the wool edge.',
      stage: (t) => TownSide(at('2.bridge') + t),
    },
    {
      cue: '2.glint',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FACE],
      ...cam.front({ actor: approach, facing: Math.PI - 0.18, height: 1.24, dist: 2.8, to: 2.35, side: 18, pitch: 6, fov: 38 }),
      note: 'Front close-up catches the kid’s eyes widening as he leans toward the bright green glint across the gap.',
      stage: (t) => TownSide(at('2.glint') + t),
    },
    {
      cue: '2.latch',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [CHEST_BOX],
      ...cam.push({ on: [-0.18, 0.32, -4.24], dist: 3.4, to: 2.85, yaw: 14, pitch: 14, fov: 44 }),
      note: 'Dolly push onto the wind-rattled chest lid reveals the glowing green disc edge pulsing under the latch.',
      stage: (t) => TownSide(at('2.latch') + t),
    },
    {
      cue: '2.down',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [PARCEL_BOX, KID_FULL],
      ...cam.crane({ on: [1.62, 0.78, 1.12], onTo: [1.64, 0.68, 1.08], dist: 4.2, toDist: 3.7, yaw: 148, fromPitch: 14, toPitch: 20, fov: 46 }),
      note: 'Front-3/4 crane follows the parcel as the kid leaves his delivery safely on the near wool bank.',
      stage: (t) => TownSide(at('2.down') + t),
    },
    {
      cue: '2.cross',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL],
      ...cam.truck({ on: [1.52, 0.78, 0.75], by: [0, 0, -1.8], dist: 5.4, yaw: 122, pitch: 22, fov: 48 }),
      note: 'Front-side truck tracks the kid creeping along the six narrow wool stepping stones with the drop visible beside him.',
      stage: (t) => FarSide(at('2.cross') + t),
    },
    {
      cue: '2.step',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, CHEST_BOX],
      ...cam.orbit({ on: [0.65, 0.72, -3.2], dist: 6.6, distTo: 5.6, yaw: 36, yawTo: 18, pitch: 16, fov: 48 }),
      note: 'Orbit ahead of the kid as his feet step silently off the last wool stone onto the far bank by the chest.',
      stage: (t) => FarSide(at('2.step') + t),
    },
    {
      cue: '2.chest',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [CHEST_BOX, DISC_BOX],
      ...cam.crane({ on: [-0.18, 0.55, -4.12], onTo: [-0.18, 0.65, -4.08], dist: 4.4, toDist: 3.9, yaw: 28, fromPitch: 18, toPitch: 10, fov: 46 }),
      note: 'Front-3/4 crane rises with the chest lid as the kid lifts the spinning black disc with its glowing green center.',
      stage: (t) => FarSide(at('2.chest') + t),
    },
    {
      cue: '2.box',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.orbit({ on: [0.16, 0.72, -3.62], dist: 3.2, distTo: 2.75, yaw: 38, yawTo: 14, pitch: 16, fov: 44 }),
      note: 'Front-3/4 orbit around the kid’s face as he lifts the wooden jukebox block and turns its top slot into the light.',
      stage: (t) => FarSide(at('2.box') + t),
    },
    {
      cue: '2.place',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [JUKE_BOX, KID_FULL],
      ...cam.crane({ on: [0.08, 0.68, -2.95], onTo: [0.06, 0.65, -2.85], dist: 5.4, toDist: 4.8, yaw: 26, fromPitch: 16, toPitch: 22, fov: 48 }),
      note: 'Front-3/4 crane down as the kid sets the jukebox firmly onto the warm wool square beside the bare stone.',
      stage: (t) => FarSide(at('2.place') + t),
    },
    {
      cue: '2.slide',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [JUKE_BOX, KID_FACE],
      ...cam.push({ on: [0.06, 0.78, -2.75], onTo: [0.05, 0.82, -2.75], dist: 5.2, to: 4.6, yaw: 20, pitch: 14, fov: 48 }),
      note: 'Match-cut into the disc sinking into the jukebox slot, then pull back as the first bright green notes rise.',
      stage: (t) => FarSide(at('2.slide') + t),
    },
  ],
});
