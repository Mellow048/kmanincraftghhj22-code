import { Block, cam, getPose, storyScene } from '../../engine';
import type { Vec3 } from '../../engine';
import {
  add,
  Cup,
  Kid,
  KID_FACE,
  KID_FULL,
  kick,
  mix,
  Parcel,
  PARCEL_BOX,
  pop,
  smooth,
  SoundRings,
  Spoon,
  SPOON_BOX,
  TapPulse,
  Warden,
  WARDEN_FULL,
  WARDEN_UPPER,
} from './kit';
import { at, hit, marketFarewellWalk, marketStreetWalk, timing } from './staging';

// Kid on LEFT facing FRONT-RIGHT (yaw +0.42), Dad on RIGHT facing FRONT-LEFT (yaw -0.42) — BOTH FACES 100% VISIBLE!
const kidStart: Vec3 = [-0.95, 0.04, 0.35];
const dadLungeStart: Vec3 = [1.05, 0.04, -1.15];
const dadBreakfast: Vec3 = [0.85, 0.04, -0.68];
const mumMarket: Vec3 = [0.85, 0.04, -2.55];
const table: Vec3 = [0.15, 0.78, 0.25];
const bowl: Vec3 = [-0.05, 1.24, 0.52];
const held: Vec3 = [0.02, 0.88, 0.68];
const vendorAt: Vec3 = [-1.25, 0.04, -2.78];

function BreakfastHook(t: number, start: number) {
  const age = Math.max(0, t - start);
  const fall = pop(age, 0.02, Math.max(0.45, hit.catch));
  const lunge = pop(age, 0.04, 0.65);
  const returnIt = smooth(age, hit.catch + 0.3, 0.9);
  const dadWave = smooth(t, at('1.dad'), 1.85);
  const mumStep = smooth(t, at('1.dad'), 1.95);

  const pos = mix(mix(bowl, held, fall), add(table, [-0.12, 0.1, 0.2]), returnIt);
  const tip = 0.35 - 1.5 * fall - 0.3 * returnIt;
  const dadPalm = mix([-0.55, 1.32, 0.45], [-0.48, 0.48, 1.15], fall);
  const sculkAlert = kick(age, 0.05, 0.9) + 0.35 * kick(t, at('1.dad') + 0.3, 1.1);
  const catchRingAge = age - hit.catch;

  return (
    <>
      <Block position={add(table, [0, -0.042, 0])} size={[0.78, 0.08, 0.61]} color="#8c6854" />
      <Block position={add(table, [0.22, -0.4, 0])} size={[0.13, 0.75, 0.31]} color="#6a5559" />
      <Cup at={add(table, [0.08, 0, 0.12])} />
      <group key="spoon" position={pos}>
        <Spoon roll={tip} />
      </group>
      {catchRingAge >= 0 && catchRingAge < 0.7 && (
        <SoundRings position={held} t={catchRingAge * 1.4} color="#76f5dc" reach={0.75} />
      )}
      {Kid({
        at: add(kidStart, [-0.22 * kick(age, 0.06, 0.85), 0, 0.14 * kick(age, 0.06, 0.7)]),
        // Positive yaw (+0.45) faces FRONT-RIGHT toward the camera & falling spoon (no twisted back-of-head!)
        yaw: 0.45 - 0.15 * dadWave,
        t,
        face: age > 0.05 && t < at('1.dad') ? 'wow' : 'uneasy',
        pose: {
          ...getPose('idle', t),
          bodyPitch: -0.14 * kick(age, 0.05, 0.85),
          armL: [-0.95 + 0.65 * fall, 0, 0.25],
          armR: [-1.15 + 0.75 * fall, 0, -0.22],
        },
      })}
      <Warden
        key="dad"
        position={mix(mix(dadLungeStart, dadBreakfast, lunge), [0.68, 0.04, -0.78], dadWave)}
        yaw={-0.38 + 0.22 * dadWave}
        reach={mix(mix(dadPalm, [-0.34, 1.02, 1.05], returnIt), [-0.55, 1.35, 0.88], dadWave)}
        yawHead={-0.28 + returnIt * 0.16 + 0.22 * Math.sin(t * 2.1)}
        crouch={0.12 + 0.48 * kick(age, 0.04, 0.88) - 0.12 * dadWave}
        stride={lunge * 4.2 + dadWave * 3.2}
        alert={sculkAlert}
        hear={age - 0.08}
        bib="#c4975c"
      />
      <Warden
        key="mum"
        position={mix([1.55, 0.04, -2.35], [1.45, 0.04, -1.95], mumStep)}
        yaw={-0.42 - 0.15 * mumStep}
        stride={1.8 * t + mumStep * 5.2}
        scale={0.86}
        trade={0.35 + 0.35 * Math.sin(t * 2.5)}
        bib="#bd6d5b"
        coat="#544847"
      />
    </>
  );
}

function MarketStreet(t: number) {
  const walkP = smooth(t, at('1.street'), at('1.drop') - at('1.street') + 0.55);
  const w = marketStreetWalk(walkP);
  const drop = pop(t, hit.marketDrop - 0.28, 0.34);
  const turn = pop(t, hit.marketSnap, 0.2) - 0.55 * smooth(t, hit.marketSnap + 1.65, 0.9);
  const scoopDown = smooth(t, hit.marketSnap + 0.45, 0.55);
  const liftUp = smooth(t, hit.marketSnap + 1.05, 0.75);
  const passer = smooth(t, at('1.street'), 5.2);

  const parcelAt = mix(
    mix([1.55, 1.24, -2.05], [1.18, 0.16, -1.18], drop),
    [0.88, 1.18, -1.82],
    liftUp,
  );
  const impactAge = t - (hit.marketDrop + 0.06);
  const mumPos = mix(mumMarket, [0.95, 0.04, -1.78], scoopDown * (1 - 0.45 * liftUp));

  return (
    <>
      {impactAge >= 0 && impactAge < 0.85 && (
        <SoundRings position={[1.18, 0.2, -1.18]} t={impactAge * 1.25} color="#76f5dc" reach={1.2} />
      )}
      {Kid({
        at: w.position,
        t,
        // Kid walks TOWARD camera (+Z), facing front! On drop he turns front-right toward the parcel!
        yaw: t >= at('1.drop') ? 0.52 : w.rotationY,
        anim: walkP > 0 && walkP < 0.98 ? 'walk' : 'idle',
        distance: walkP > 0 && walkP < 0.98 ? w.animDistance : undefined,
        face: t > hit.marketDrop ? 'fear' : 'smile',
        pose:
          t >= at('1.drop')
            ? {
                ...getPose('idle', t),
                bodyPitch: -0.12 * kick(t, hit.marketSnap, 0.6),
                armL: [-0.75 * Math.max(0, turn), 0, 0.2],
                armR: [-0.75 * Math.max(0, turn), 0, -0.2],
              }
            : undefined,
      })}
      <Warden
        key="mum"
        position={mumPos}
        yaw={0.28 + 0.72 * turn - 0.42 * scoopDown}
        yawHead={0.14 + 0.25 * turn + 0.1 * Math.sin(t * 3)}
        scale={0.88}
        stride={scoopDown * 3.5}
        crouch={0.22 + 0.54 * scoopDown * (1 - 0.65 * liftUp)}
        bib="#bd6d5b"
        coat="#544847"
        reach={mix([0.38, 1.05, 0.72], [0.22, 0.35 + 0.85 * liftUp, 0.92], scoopDown)}
        alert={Math.max(0, turn)}
        hear={t - hit.marketSnap}
      />
      <group
        key="parcel"
        position={parcelAt}
        rotation={[1.15 * drop * (1 - liftUp), 0.28 * drop, 0.72 * drop * (1 - liftUp)]}
      >
        <Parcel />
      </group>
      <Warden
        key="vendor"
        position={vendorAt}
        yaw={0.78 + 0.68 * turn}
        yawHead={0.25 * turn + 0.1 * Math.sin(t * 2.6)}
        scale={0.82}
        crouch={0.38 - 0.25 * turn}
        trade={0.48 - 0.34 * turn + 0.15 * Math.sin(t * 2.2)}
        bib="#6f9699"
        alert={Math.max(0, turn)}
        hear={t - hit.marketSnap - 0.08}
      />
      <Warden
        key="courier"
        position={mix([2.4, 0.04, -5.5], [-2.1, 0.04, -5.85], passer)}
        yaw={-1.6 + 0.75 * turn}
        stride={passer * 16}
        scale={0.9}
        bib="#739168"
        alert={Math.max(0, turn * 0.85)}
        hear={t - hit.marketSnap - 0.14}
      />
    </>
  );
}

function FarewellTap(t: number) {
  const kneel = smooth(t, at('1.never'), 1.35);
  const reachIn = smooth(t, at('1.tap'), 0.85);
  const leaveP = smooth(t, at('1.mean') + 0.12, 1.4);
  const w = marketFarewellWalk(leaveP);
  const tap = kick(t, hit.tap1, 0.18) + kick(t, hit.tap2, 0.18) + kick(t, hit.tap3, 0.38);
  const wristPoint: Vec3 = [w.position[0] + 0.24, 0.94, w.position[2] - 0.05];
  return (
    <>
      {Kid({
        at: w.position,
        t,
        // Front-3/4 facing toward camera (+0.45) during tap so we see his smile!
        yaw: leaveP > 0.05 ? w.rotationY : 0.45,
        anim: leaveP > 0.05 && leaveP < 0.98 ? 'walk' : 'idle',
        distance: leaveP > 0.05 && leaveP < 0.98 ? w.animDistance : undefined,
        carry: <Parcel />,
        face: t >= hit.tap1 ? 'smile' : 'calm',
        pose:
          leaveP <= 0.05
            ? {
                ...getPose('idle', t),
                armR: [-0.65 - 0.32 * reachIn + 0.16 * tap, 0, -0.18],
                armL: [-0.45, 0, 0.14],
              }
            : undefined,
      })}
      <Warden
        key="dad"
        position={mix([0.85, 0.04, -4.35], [0.58, 0.04, -4.02], kneel)}
        yaw={-0.38 + 0.42 * leaveP}
        yawHead={-0.32 + 0.58 * leaveP + 0.1 * tap}
        crouch={0.22 + 0.52 * kneel - 0.35 * leaveP}
        bib="#c4975c"
        reach={[-0.45 - 0.14 * reachIn + 0.4 * leaveP, 1.12 - 0.18 * reachIn - 0.16 * tap + 0.22 * leaveP, 0.9 + 0.24 * reachIn]}
        stride={kneel * 2.5 + leaveP * 0.9}
      />
      <TapPulse at={wristPoint} t={t} hits={[hit.tap1, hit.tap2, hit.tap3]} color="#76f5dc" reach={0.55} />
    </>
  );
}

export const scene1 = storyScene(timing, {
  id: 'scene1',
  title: 'Every head turns',
  shots: [
    {
      cue: '1.rule',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_UPPER('dad'), SPOON_BOX],
      ...cam.orbit({ on: [0.05, 1.12, -0.05], dist: 8.4, distTo: 7.6, yaw: -10, yawTo: 10, pitch: 14, fov: 48 }),
      note: 'Frame 0 opens on the front-facing wide-eyed kid as the bright spoon drops and towering Warden Dad lunges in to catch it mid-air.',
      stage: (t) => BreakfastHook(at('1.rule') + t, 0),
    },
    {
      cue: '1.dad',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [WARDEN_FULL('dad'), WARDEN_FULL('mum')],
      ...cam.orbit({ on: [0.95, 1.32, -1.35], dist: 6.6, distTo: 5.9, yaw: -14, yawTo: 8, pitch: -4, fov: 48 }),
      note: 'Low hero angle looks up at Dad straightening and Mum striding forward in wool aprons so both Warden parents move alive.',
      stage: (t) => BreakfastHook(at('1.dad') + t, 0),
    },
    {
      cue: '1.street',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_FULL('mum'), WARDEN_FULL('vendor')],
      ...cam.truck({ on: [-0.25, 1.32, -2.5], by: [-0.1, 0, 1.1], dist: 8.6, yaw: -12, pitch: 12, fov: 48 }),
      note: 'Front travelling shot pulls back ahead of the kid walking toward camera down the wool street past Warden neighbours.',
      stage: (t) => MarketStreet(at('1.street') + t),
    },
    {
      cue: '1.drop',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [PARCEL_BOX, WARDEN_UPPER('mum')],
      ...cam.orbit({ on: [1.05, 1.18, -1.82], dist: 5.8, distTo: 4.9, yaw: 20, yawTo: -10, pitch: 12, fov: 48 }),
      note: 'Orbit catches the parcel tumbling off the stall onto bare stone with a cyan shockwave as Mum snaps her head down.',
      stage: (t) => MarketStreet(at('1.drop') + t),
    },
    {
      cue: '1.horns',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [WARDEN_UPPER('vendor'), WARDEN_UPPER('mum')],
      ...cam.orbit({ on: [-0.1, 1.72, -2.35], dist: 9.6, distTo: 8.6, yaw: 10, yawTo: -8, pitch: 8, fov: 48 }),
      note: 'Orbit across Vendor and Mum as horns flare cyan and Mum physically crouches to scoop the fallen parcel off the stone.',
      stage: (t) => MarketStreet(at('1.horns') + t),
    },
    {
      cue: '1.spoon',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FACE, SPOON_BOX],
      ...cam.push({ on: [-0.45, 1.05, 0.45], dist: 5.2, to: 4.4, yaw: 12, pitch: 8, fov: 46 }),
      note: 'Front push-in on the kid’s relieved face as Dad gently lifts and sets the caught spoon flat on the table.',
      stage: (t) => BreakfastHook(at('1.spoon') + t, at('1.spoon')),
    },
    {
      cue: '1.never',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_FULL('dad')],
      ...cam.crane({ on: [0.12, 1.32, -3.75], onTo: [0.05, 1.38, -3.75], dist: 6.8, toDist: 6.0, yaw: 12, fromPitch: 18, toPitch: 8, fov: 48 }),
      note: 'Crane up from wool steps as Dad walks in and kneels down to eye level with his courier before departure.',
      stage: (t) => FarewellTap(at('1.never') + t),
    },
    {
      cue: '1.tap',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FACE, WARDEN_UPPER('dad')],
      ...cam.orbit({ on: [0.18, 1.55, -3.72], dist: 6.6, distTo: 5.9, yaw: 12, yawTo: -4, pitch: 8, fov: 48 }),
      note: 'Front 3/4 portrait frames both the kid raising his arm and Dad reaching in for the morning wrist tap.',
      stage: (t) => FarewellTap(at('1.tap') + t),
    },
    {
      cue: '1.pattern',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_UPPER('dad')],
      ...cam.push({ on: [0.18, 1.42, -3.72], dist: 6.8, to: 6.0, yaw: 12, pitch: 10, fov: 48 }),
      note: 'Push into Dad tapping the kid’s wrist twice quick and once slow with visible cyan and gold tap rings.',
      stage: (t) => FarewellTap(at('1.pattern') + t),
    },
    {
      cue: '1.mean',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_FULL('dad')],
      ...cam.truck({ on: [0.15, 1.35, -4.2], by: [0.1, 0, -1.1], dist: 6.8, yaw: 12, pitch: 12, fov: 48 }),
      note: 'Travelling shot follows the kid carrying his parcel down the wool lane while Dad listens from behind.',
      stage: (t) => FarewellTap(at('1.mean') + t),
    },
  ],
});
