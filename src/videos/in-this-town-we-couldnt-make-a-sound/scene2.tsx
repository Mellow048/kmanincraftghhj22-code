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
import { approach, dropOff, homeSide, Loose, Signal } from './bridge';
import { at, bridgeDeliveryWalk, bridgeWoolCross, hit, timing } from './staging';

function TownSide(t: number) {
  const arriveP = smooth(t, at('2.route'), at('2.bridge') - at('2.route') + 0.35);
  const w = bridgeDeliveryWalk(arriveP);
  const point = smooth(t, at('2.promise'), 0.85);
  const leanOut = smooth(t, at('2.bridge'), 1.35);
  const peek = smooth(t, at('2.glint'), 1.1);
  const down = smooth(t, at('2.down') + 0.1, 0.8);
  const parcel = mix(add(w.position, [0.24, 0.82, 0.02]), dropOff, down);
  // Wind nudges the crooked chest lid so 2.latch has real physical prop motion (no stillReason!)
  const lidFlutter = 0.08 + 0.14 * Math.abs(Math.sin(t * 3.4));
  return (
    <>
      {Kid({
        at: add(w.position, [0, 0, -0.18 * leanOut * (1 - down)]),
        t,
        yaw: arriveP < 0.96 ? w.rotationY : Math.PI - 0.15 + 0.18 * Math.sin(t * 1.8) * peek,
        look: mix([0.36, 2.2, 1.92], chestMark, Math.max(leanOut * 0.5, peek)),
        anim: arriveP > 0 && arriveP < 0.96 ? 'walk' : 'idle',
        distance: arriveP > 0 && arriveP < 0.96 ? w.animDistance : undefined,
        face: peek > 0.35 ? 'wow' : 'calm',
        motion: kick(t, at('2.glint') + 0.6, 0.95),
        pose:
          arriveP >= 0.96
            ? {
                ...getPose('idle', t),
                bodyPitch: 0.24 * leanOut * (1 - down) + 0.18 * down,
                armR: [-0.35 - 0.55 * down, 0, -0.12],
                armL: [-0.3 - 0.45 * down, 0, 0.12],
              }
            : undefined,
      })}
      <group key="parcel" position={add(parcel, [0, 0.16 * down, 0])}>
        <Parcel />
      </group>
      <group key="chest">
        <Chest open={lidFlutter} />
      </group>
      <Loose />
      <Signal />
      <Warden
        key="dad"
        at={mix([0.45, 0.04, 3.65], homeSide, smooth(t, 0, 2.8))}
        yaw={2.78 + 0.16 * point}
        stride={smooth(t, 0, 2.8) * 5.2}
        yawHead={-0.46 + 0.28 * peek + 0.12 * Math.sin(t * 2.2)}
        crouch={0.2 + 0.34 * point - 0.15 * peek}
        bib="#c4975c"
        reach={[-0.4 - 0.22 * point, 1.2 - 0.48 * point, 0.48 + 0.36 * point]}
      />
      <Block
        position={add(chestMark, [0.15, 0.456 + 0.04 * Math.sin(t * 4.5), 0.346])}
        size={[0.095, 0.065, 0.028]}
        color="#b8ff7a"
        emissive="#a3f058"
        emissiveIntensity={0.65 + 1.2 * Math.abs(Math.sin(t * 4.2))}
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
  // Angle kid 3/4 front toward the camera (+X/+Z) once at the chest so his face is always readable!
  const inspectYaw = 2.15 - 0.85 * box - 0.35 * back;
  return (
    <>
      <group key="parcel" position={add(dropOff, [0, 0.16, 0])}>
        <Parcel />
      </group>
      <Loose />
      <Signal />
      <group key="chest">
        <Chest open={lid * 1.5} />
      </group>
      {Kid({
        at: base,
        t,
        yaw: walking ? w.rotationY : inspectYaw,
        look: lid < 0.4 ? chestMark : back > 0.5 ? slot : centre,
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
      {lid > 0.25 && insert < 0.99 && (
        <group key="disc" position={centre}>
          <Disc tilt={-1.05 * (1 - show) + 0.25 * box + 0.88 * ready - 0.82 * insert} spin={0.4 * show + 0.7 * ready + t * 0.4} />
        </group>
      )}
      {box > 0.05 && (
        <group key="juke" position={juke}>
          <Juke t={t - hit.song} play={t >= hit.song} />
        </group>
      )}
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
      ...cam.truck({ on: [1.3, 0.95, 2.9], by: [0.22, 0.04, -1.5], dist: 4.1, yaw: 58, pitch: 14, fov: 44 }),
      note: 'Travelling side-truck follows the kid delivering his parcel along the wool carpet toward the bridge edge.',
      stage: (_, { sceneTime }) => TownSide(sceneTime),
    },
    {
      cue: '2.promise',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, WARDEN_FULL('dad')],
      ...cam.crane({ on: [0.85, 1.55, 2.1], onTo: [1.25, 0.55, 0.95], dist: 4.5, toDist: 4.0, yaw: -24, fromPitch: 12, toPitch: 32, fov: 48 }),
      note: 'Crane down from Dad pointing at the boundary to the kid stopping right at the last strip of wool.',
      stage: (_, { sceneTime }) => TownSide(sceneTime),
    },
    {
      cue: '2.bridge',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [CHEST_BOX, KID_FULL],
      ...cam.top({ on: [0.35, 0.0, -1.2], height: 7.4, to: 6.4, spin: [-6, 2], fov: 50 }),
      note: 'Overhead environment shot reveals the broken chasm as the kid leans forward over the wool edge.',
      stage: (_, { sceneTime }) => TownSide(sceneTime),
    },
    {
      cue: '2.glint',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FACE],
      ...cam.front({ actor: approach, facing: Math.PI - 0.15, height: 1.24, dist: 2.8, to: 2.35, side: 18, pitch: 6, fov: 38 }),
      note: 'Front close-up catches the kid’s eyes widening as he leans toward the bright green glint across the gap.',
      stage: (_, { sceneTime }) => TownSide(sceneTime),
    },
    {
      cue: '2.latch',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [CHEST_BOX],
      ...cam.push({ on: [-0.14, 0.45, -4.14], dist: 2.55, to: 1.75, yaw: 18, pitch: 14, fov: 36 }),
      note: 'Dolly push onto the wind-rattled chest lid reveals the glowing green disc edge pulsing under the latch.',
      stage: (_, { sceneTime }) => TownSide(sceneTime),
    },
    {
      cue: '2.down',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [PARCEL_BOX, KID_FULL],
      ...cam.crane({ on: [1.62, 0.72, 1.08], onTo: [1.74, 0.28, 0.94], dist: 2.6, toDist: 2.25, yaw: 24, fromPitch: 14, toPitch: 28, fov: 42 }),
      note: 'Crane down with the parcel as the kid leaves his delivery safely on the near wool bank.',
      stage: (_, { sceneTime }) => TownSide(sceneTime),
    },
    {
      cue: '2.cross',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL],
      ...cam.truck({ on: [1.52, 0.58, 0.55], by: [0, 0, -2.1], dist: 4.1, yaw: 70, pitch: 34, fov: 48 }),
      note: 'High side-truck tracks the kid creeping along the six narrow wool stepping stones with the drop visible beside him.',
      stage: (_, { sceneTime }) => FarSide(sceneTime),
    },
    {
      cue: '2.step',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, CHEST_BOX],
      ...cam.orbit({ on: [0.95, 0.75, -2.55], dist: 3.8, distTo: 3.2, yaw: 42, yawTo: 18, pitch: 16, fov: 44 }),
      note: 'Orbit ahead of the kid as his feet step silently off the last wool stone onto the far bank by the chest.',
      stage: (_, { sceneTime }) => FarSide(sceneTime),
    },
    {
      cue: '2.chest',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [CHEST_BOX, DISC_BOX],
      ...cam.crane({ on: [-0.14, 0.48, -4.02], onTo: [-0.24, 0.96, -3.82], dist: 2.55, toDist: 2.1, yaw: 68, fromPitch: 26, toPitch: 10, fov: 40 }),
      note: 'Front-3/4 crane rises with the chest lid as the kid lifts the spinning black disc with its glowing green center.',
      stage: (_, { sceneTime }) => FarSide(sceneTime),
    },
    {
      cue: '2.box',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.orbit({ on: [0.16, 0.72, -3.62], dist: 2.9, distTo: 2.45, yaw: 52, yawTo: 18, pitch: 20, fov: 44 }),
      note: 'Front-3/4 orbit around the kid’s face as he lifts the wooden jukebox block and turns its top slot into the light.',
      stage: (_, { sceneTime }) => FarSide(sceneTime),
    },
    {
      cue: '2.place',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [JUKE_BOX, KID_FULL],
      ...cam.crane({ on: [0.35, 0.74, -3.32], onTo: [0.52, 0.34, -3.05], dist: 2.85, toDist: 2.35, yaw: 46, fromPitch: 16, toPitch: 28, fov: 42 }),
      note: 'Crane down as the kid sets the jukebox firmly onto the warm wool square beside the bare stone.',
      stage: (_, { sceneTime }) => FarSide(sceneTime),
    },
    {
      cue: '2.slide',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [JUKE_BOX, KID_FACE],
      ...cam.push({ on: [0.44, 0.65, -3.02], onTo: [0.22, 0.92, -2.88], dist: 2.25, to: 2.65, yaw: 34, pitch: 18, fov: 40 }),
      note: 'Match-cut into the disc sinking into the jukebox slot, then pull back as the first bright green notes rise.',
      stage: (_, { sceneTime }) => FarSide(sceneTime),
    },
  ],
});
