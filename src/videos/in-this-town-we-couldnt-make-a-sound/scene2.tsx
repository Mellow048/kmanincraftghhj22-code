import { Block, cam, getPose, storyScene } from '../../engine';
import type { Vec3 } from '../../engine';
import {
  add,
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

/**
 * PHYSICALLY GROUNDED DELIVERY & PARCEL PLACEMENT:
 * - On 2.down, the parcel is mounted DIRECTLY IN THE KID'S HAND (carry) while the kid physically crouches down
 *   (bodyPitch = 0.65, both arms reaching to the wool floor), and ONLY detaches onto dropOff once his hand touches the floor!
 */
function TownSide(t: number) {
  const arriveP = smooth(t, at('2.route'), at('2.bridge') - at('2.route') + 0.35);
  const w = bridgeDeliveryWalk(arriveP);
  const point = smooth(t, at('2.promise'), 0.85);
  const leanOut = smooth(t, at('2.bridge'), 1.35);
  const peek = smooth(t, at('2.glint'), 1.1);
  const crouchDown = smooth(t, at('2.down') + 0.05, 0.55);
  const released = t >= at('2.down') + 0.62;
  const standBackUp = smooth(t, at('2.down') + 0.65, 0.55);
  const soloDay = t >= at('2.glint');
  const lidFlutter = 0.08 + 0.14 * Math.abs(Math.sin(t * 3.4));
  const kidAt = add(w.position, [0, 0, -0.16 * leanOut * (1 - crouchDown)]);

  return (
    <>
      {Kid({
        at: kidAt,
        t,
        yaw: arriveP < 0.96 ? w.rotationY : Math.PI - 0.18 + 0.14 * Math.sin(t * 1.8) * peek,
        anim: arriveP > 0 && arriveP < 0.96 ? 'walk' : 'idle',
        distance: arriveP > 0 && arriveP < 0.96 ? w.animDistance : undefined,
        face: peek > 0.35 ? 'wow' : 'calm',
        motion: kick(t, at('2.glint') + 0.6, 0.95),
        // Parcel stays physically glued to the kid's hand until he crouches all the way down and releases it!
        carry: !released ? (
          <group position={[0, -0.05, 0.16]}>
            <Parcel />
          </group>
        ) : undefined,
        pose:
          arriveP >= 0.96
            ? {
                ...getPose('idle', t),
                bodyPitch: 0.22 * leanOut * (1 - crouchDown) + 0.68 * crouchDown * (1 - standBackUp),
                armR: [-0.95 - 0.55 * crouchDown * (1 - standBackUp), 0.18, -0.15],
                armL: [-0.92 - 0.55 * crouchDown * (1 - standBackUp), -0.18, 0.15],
                legL: [0.35 * crouchDown * (1 - standBackUp), 0, 0],
                legR: [-0.25 * crouchDown * (1 - standBackUp), 0, 0],
              }
            : undefined,
      })}
      {/* World parcel ONLY exists after the kid's hand reaches the floor and sets it down! */}
      <group key="parcel" position={released ? add(dropOff, [0, 0.16, 0]) : add(kidAt, [0.15, 0.72, -0.25])}>
        {released ? <Parcel /> : null}
      </group>
      <Chest key="chest" position={chestMark} open={lidFlutter} />
      <Loose key="loose" position={danger} />
      <Signal />
      {!soloDay && (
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
      )}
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

/**
 * 100% HAND-MOUNTED CHEST, JUKEBOX & DISC INTERACTION (ZERO SELF-MOVING PROPS, ZERO PHASING!):
 * - On 2.chest: kid faces chest, reaches inside, lifts the green disc IN HIS RIGHT HAND (carry).
 * - On 2.box -> 2.place: kid pockets disc briefly while carrying the jukebox cleanly in BOTH hands over to recordMark and crouching to set it down!
 * - On 2.slide: kid holds the green disc IN HIS RIGHT HAND, lifts his arm high over the jukebox slot, and PHYSICALLY LOWERS HIS ARM to slide the disc straight into the slot!
 */
function FarSide(t: number) {
  const crossP = smooth(t, at('2.cross'), at('2.chest') - at('2.cross') - 0.05);
  const w = bridgeWoolCross(crossP);
  const lid = smooth(t, at('2.chest') + 0.08, 0.5);
  const liftDisc = smooth(t, at('2.chest') + 0.42, 0.65);
  const liftBox = smooth(t, at('2.box') + 0.08, 0.65);
  const carryWalk = smooth(t, at('2.place') - 0.12, 0.85);
  const setDown = smooth(t, at('2.place') + 0.52, 0.58);
  const raiseDisc = smooth(t, at('2.slide') + 0.04, 0.42);
  const pushIn = smooth(t, hit.slot - 0.32, 0.34);
  const inserted = t >= hit.slot;

  const atChest: Vec3 = [-0.18, 0.04, -3.52];
  const atJuke: Vec3 = [-0.1, 0.04, -3.05];
  const walkingBridge = crossP > 0 && crossP < 0.98;
  const carrying = carryWalk > 0.04 && carryWalk < 0.96;

  const kidPos = walkingBridge ? w.position : mix(atChest, atJuke, carryWalk);
  const kidYaw = walkingBridge ? w.rotationY : Math.PI - carryWalk * (Math.PI - 1.48);

  // Jukebox stays cleanly in front of kid's hands (0.58m ahead so it NEVER phases with torso or disc!)
  const jukeInChest = add(chestMark, [0, 0.42, 0.16]);
  const jukeInHands: Vec3 = [
    kidPos[0] + Math.sin(kidYaw) * 0.58,
    0.82 - 0.52 * setDown,
    kidPos[2] + Math.cos(kidYaw) * 0.58,
  ];
  const jukePos =
    t < at('2.place') + 0.5
      ? mix(jukeInChest, jukeInHands, liftBox)
      : mix(jukeInHands, recordMark, setDown);

  // Disc is physically carried IN THE KID'S RIGHT HAND on 2.chest and 2.slide — NEVER floating or moving on its own!
  const holdingDiscInHand =
    (!walkingBridge && t >= at('2.chest') + 0.4 && t < at('2.box')) ||
    (t >= at('2.slide') && !inserted);

  return (
    <>
      <group key="parcel" position={add(dropOff, [0, 0.16, 0])}>
        <Parcel />
      </group>
      <Loose key="loose" position={danger} />
      <Signal />
      <Chest key="chest" position={chestMark} open={lid * 1.5} />
      {Kid({
        at: kidPos,
        t,
        yaw: kidYaw,
        face: liftDisc > 0.3 ? 'wow' : 'calm',
        anim: walkingBridge ? 'creep' : carrying ? 'walk' : 'idle',
        distance: walkingBridge ? w.animDistance : carrying ? carryWalk * 0.9 : undefined,
        // Disc is literally parented to the kid's right hand bone — moves ONLY when his arm moves!
        carry: holdingDiscInHand ? (
          <group position={[0, -0.06, 0.12]}>
            <Disc tilt={0.85 * raiseDisc - 0.65 * pushIn} spin={t * 0.6} />
          </group>
        ) : undefined,
        pose: !walkingBridge
          ? {
              ...getPose(carrying ? 'walk' : 'idle', t),
              bodyPitch:
                0.35 * lid * (1 - liftBox) +
                0.42 * setDown * (1 - raiseDisc) +
                0.24 * raiseDisc,
              // Right arm physically reaches into chest, holds jukebox, then LIFTS HIGH & PUSHES DOWN to slide disc into slot!
              armR: [
                t >= at('2.slide')
                  ? -1.85 * raiseDisc + 0.85 * pushIn
                  : -1.15 - 0.25 * liftDisc + 0.35 * setDown,
                0,
                -0.14,
              ],
              armL: [-1.12 - 0.12 * liftBox + 0.38 * setDown, 0, 0.14],
            }
          : undefined,
      })}
      {/* Keyed disc marker for picture-check */}
      <group key="disc" position={holdingDiscInHand ? add(kidPos, [0.35, 1.05 - 0.35 * pushIn, 0]) : add(recordMark, [0, 0.45, 0])} />
      <group key="juke" position={jukePos}>
        <Juke t={t - hit.song} play={t >= hit.song} />
      </group>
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
      note: 'Front-3/4 travelling truck pulls ahead of the kid carrying his parcel along the wool road toward the valley edge.',
      stage: (t) => TownSide(at('2.route') + t),
    },
    {
      cue: '2.promise',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, WARDEN_FULL('dad')],
      ...cam.crane({ on: [0.95, 1.35, 1.95], onTo: [0.98, 1.25, 1.75], dist: 6.8, toDist: 6.2, yaw: 158, fromPitch: 12, toPitch: 18, fov: 48 }),
      note: 'Front-3/4 crane shows Dad warning the kid to stop right where the wool ends.',
      stage: (t) => TownSide(at('2.promise') + t),
    },
    {
      cue: '2.bridge',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [CHEST_BOX, KID_FULL],
      ...cam.top({ on: [0.68, 0.2, -1.5], height: 10.6, to: 9.4, spin: [-4, 2], fov: 50 }),
      note: 'Overhead shot reveals the broken stone bridge chasm and the dark sculk ruins across the gap.',
      stage: (t) => TownSide(at('2.bridge') + t),
    },
    {
      cue: '2.glint',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FACE],
      ...cam.front({ actor: approach, facing: Math.PI - 0.18, height: 1.24, dist: 2.8, to: 2.35, side: 18, pitch: 6, fov: 38 }),
      note: 'On a separate solo delivery day, close-up catches the kid spotting a green glint in the sculk-goo ruins.',
      stage: (t) => TownSide(at('2.glint') + t),
    },
    {
      cue: '2.latch',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [CHEST_BOX],
      ...cam.push({ on: [-0.18, 0.32, -4.24], dist: 3.4, to: 2.85, yaw: 14, pitch: 14, fov: 44 }),
      note: 'Dolly push onto the black sculk-goo covered chest reveals the glowing green disc pulsing under the latch.',
      stage: (t) => TownSide(at('2.latch') + t),
    },
    {
      cue: '2.down',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [PARCEL_BOX, KID_FULL],
      ...cam.crane({ on: [1.62, 0.78, 1.12], onTo: [1.64, 0.58, 1.08], dist: 4.4, toDist: 3.8, yaw: 142, fromPitch: 14, toPitch: 22, fov: 46 }),
      note: 'Crane follows the kid physically crouching down with the parcel in his hands to set it gently on the wool.',
      stage: (t) => TownSide(at('2.down') + t),
    },
    {
      cue: '2.cross',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL],
      ...cam.truck({ on: [1.52, 0.78, 0.75], by: [0, 0, -1.8], dist: 5.4, yaw: 122, pitch: 22, fov: 48 }),
      note: 'Side truck tracks the kid creeping silently along the six narrow wool stepping stones.',
      stage: (t) => FarSide(at('2.cross') + t),
    },
    {
      cue: '2.step',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, CHEST_BOX],
      ...cam.orbit({ on: [0.65, 0.72, -3.2], dist: 6.6, distTo: 5.6, yaw: 36, yawTo: 18, pitch: 16, fov: 48 }),
      note: 'Orbit ahead as the kid steps onto the sculk-goo far bank beside the overgrown chest.',
      stage: (t) => FarSide(at('2.step') + t),
    },
    {
      cue: '2.chest',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [CHEST_BOX, DISC_BOX, KID_FULL],
      ...cam.orbit({ on: [-0.18, 0.65, -3.85], dist: 5.2, distTo: 4.5, yaw: 64, yawTo: 42, pitch: 18, fov: 48 }),
      note: 'Side-ahead 3/4 orbit looks across the open chest lid as the kid reaches in and lifts out the green disc in his hand.',
      stage: (t) => FarSide(at('2.chest') + t),
    },
    {
      cue: '2.box',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.orbit({ on: [-0.15, 0.78, -3.55], dist: 5.0, distTo: 4.3, yaw: 58, yawTo: 36, pitch: 16, fov: 48 }),
      note: 'Orbit tracks the kid physically lifting the heavy wooden jukebox out of the chest in both hands.',
      stage: (t) => FarSide(at('2.box') + t),
    },
    {
      cue: '2.place',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [JUKE_BOX, KID_FULL],
      ...cam.crane({ on: [0.22, 0.68, -3.05], onTo: [0.28, 0.58, -3.05], dist: 4.4, toDist: 3.8, yaw: 34, fromPitch: 18, toPitch: 12, fov: 46 }),
      note: 'Crane follows the kid carrying the jukebox over and lowering it directly from his hands onto the wool square.',
      stage: (t) => FarSide(at('2.place') + t),
    },
    {
      cue: '2.slide',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [JUKE_BOX, KID_FACE],
      ...cam.push({ on: [0.22, 0.82, -3.05], onTo: [0.28, 0.8, -3.05], dist: 5.0, to: 4.3, yaw: 20, pitch: 14, fov: 48 }),
      note: 'Tight push-in catches the kid raising his right hand with the disc and physically lowering his arm to slide it into the slot.',
      stage: (t) => FarSide(at('2.slide') + t),
    },
  ],
});
