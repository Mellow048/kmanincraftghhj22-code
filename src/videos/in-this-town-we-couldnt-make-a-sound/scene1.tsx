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
import { at, hit, marketStreetWalk, timing } from './staging';

const table: Vec3 = [0.05, 0.78, 0.28];
const kidTableAt: Vec3 = [-0.88, 0.04, 0.42];
const vendorAt: Vec3 = [-1.85, 0.04, -1.25];
const mumMarket: Vec3 = [1.45, 0.04, -2.15];

function BreakfastHook(t: number, returnStart: number) {
  // Kid actively holds the spoon in his right hand, it slips & falls, Dad swoops in to catch it!
  const slip = smooth(t, 0.25, 0.55);
  const catchIt = smooth(t, 0.65, 0.45);
  const returnIt = returnStart > 0 ? smooth(t, returnStart + 0.15, 0.85) : 0;
  const kidHand: Vec3 = [-0.52, 1.02, 0.56];
  const caughtAt: Vec3 = [-0.15, 0.86, 0.42];
  const onTable: Vec3 = [0.02, 0.84, 0.34];
  const spoonPos = mix(mix(kidHand, caughtAt, slip), onTable, returnIt);
  const age = t - 0.55;
  const mumStep = smooth(t, at('1.dad') + 0.55, 1.1);

  return (
    <>
      <Block position={add(table, [0, -0.042, 0])} size={[0.78, 0.08, 0.61]} color="#8c6854" />
      <Block position={add(table, [0.22, -0.4, 0])} size={[0.13, 0.75, 0.31]} color="#6a5559" />
      <Cup at={add(table, [0.16, 0, 0.1])} />
      <group key="spoon" position={spoonPos}>
        <Spoon roll={0.18 + 1.15 * slip * (1 - returnIt)} />
      </group>
      {age >= 0 && age < 0.65 && returnStart === 0 && (
        <SoundRings position={caughtAt} t={age * 1.45} color="#76f5dc" reach={0.68} />
      )}
      {Kid({
        at: kidTableAt,
        t,
        yaw: 0.48,
        face: returnStart > 0 ? 'smile' : slip > 0.35 ? 'fear' : 'calm',
        anim: 'idle',
        motion: kick(t, 0.42, 0.75),
        pose: {
          ...getPose('idle', t),
          bodyPitch: 0.12 * slip * (1 - returnIt),
          // Kid holds spoon forward-right, gasps as it slips, then raises hands warmly on 1.spoon!
          armR: [-1.05 + 0.35 * slip - 0.45 * returnIt, 0, -0.22],
          armL: [-0.45 - 0.35 * slip - 0.35 * returnIt, 0, 0.22],
        },
      })}
      {/* Dad on the right catching the spoon */}
      <Warden
        key="dad"
        position={mix([1.08, 0.04, -0.82], [0.92, 0.04, -0.68], catchIt)}
        yaw={-0.58}
        yawHead={-0.18}
        crouch={0.28 + 0.22 * catchIt - 0.14 * returnIt}
        reach={[-0.78, 0.92 + 0.08 * returnIt, 0.62]}
        stride={catchIt * 3.8}
        alert={kick(t, 0.45, 0.7)}
        hear={age}
        bib="#c4975c"
      />
      {/* Mum clearly visible on the right-side lane so 'So was Mum' frames HER clearly! */}
      <Warden
        key="mum"
        position={mix([2.25, 0.04, -1.65], [1.95, 0.04, -1.1], mumStep)}
        yaw={-0.42}
        stride={1.6 * t + mumStep * 4.5}
        scale={0.88}
        trade={0.35 + 0.35 * Math.sin(t * 2.5)}
        bib="#bd6d5b"
        coat="#544847"
      />
    </>
  );
}

function MarketStreet(t: number) {
  const walkP = smooth(t, at('1.street'), at('1.drop') - at('1.street') + 0.45);
  const w = marketStreetWalk(walkP);
  // Visible falling arc from Mum's hand down to the stone floor in 1.drop!
  const dropP = smooth(t, at('1.drop') + 0.08, 0.55);
  const bounce = kick(t, at('1.drop') + 0.62, 0.22) * 0.14;
  const turn = pop(t, hit.marketSnap, 0.22);
  const scoopDown = smooth(t, at('1.horns') + 0.05, 0.45);
  const liftUp = smooth(t, at('1.horns') + 0.55, 0.65);

  // Parcel visibly drops from Mum's right side [1.38, 1.38, -1.55] -> floor [1.08, 0.16, -1.22] -> attached right to Mum's hand!
  const floorAt: Vec3 = [1.08, 0.16 + bounce, -1.22];
  const mumHandWorld: Vec3 = [1.08, 0.24 + 0.85 * liftUp, -1.26 - 0.18 * liftUp];
  const parcelAt =
    t < at('1.horns') + 0.48
      ? mix([1.38, 1.42, -1.55], floorAt, dropP)
      : mumHandWorld;
  const impactAge = t - (at('1.drop') + 0.62);

  return (
    <>
      {impactAge >= 0 && impactAge < 0.75 && (
        <SoundRings position={[1.08, 0.2, -1.22]} t={impactAge * 1.3} color="#76f5dc" reach={1.1} />
      )}
      {Kid({
        at: w.position,
        t,
        yaw: t >= at('1.drop') ? 0.55 : w.rotationY,
        anim: walkP > 0 && walkP < 0.98 ? 'walk' : 'idle',
        distance: walkP > 0 && walkP < 0.98 ? w.animDistance : undefined,
        face: t >= at('1.drop') + 0.4 ? 'fear' : 'smile',
        pose:
          t >= at('1.drop')
            ? {
                ...getPose('idle', t),
                bodyPitch: -0.1 * Math.max(0, turn),
                armL: [-0.65 * Math.max(0, turn), 0, 0.22],
                armR: [-0.65 * Math.max(0, turn), 0, -0.22],
              }
            : undefined,
      })}
      {/* Mum bends down and her hand directly grabs the parcel (never into her shoulder!) */}
      <Warden
        key="mum"
        position={mix(mumMarket, [1.22, 0.04, -1.82], scoopDown)}
        yaw={-0.18 + 0.42 * turn * (1 - scoopDown)}
        yawHead={-0.12 + 0.2 * turn}
        scale={0.88}
        stride={scoopDown * 2.8}
        crouch={0.18 + 0.56 * scoopDown * (1 - 0.72 * liftUp)}
        bib="#bd6d5b"
        coat="#544847"
        reach={[-0.22, 0.28 + 0.85 * liftUp, 0.68]}
        alert={Math.max(0, turn)}
        hear={t - hit.marketSnap}
      />
      <group
        key="parcel"
        position={parcelAt}
        rotation={[0.95 * dropP * (1 - liftUp), 0.35 * dropP, 0.55 * dropP * (1 - liftUp)]}
      >
        <Parcel />
      </group>
      {/* 5 additional Warden neighbors filling the Warden village street! */}
      <Warden
        key="vendor"
        position={vendorAt}
        yaw={0.78 + 0.62 * turn}
        yawHead={0.22 * turn}
        scale={0.84}
        crouch={0.28 - 0.18 * turn}
        trade={0.45 - 0.3 * turn + 0.14 * Math.sin(t * 2.2)}
        bib="#6f9699"
        alert={Math.max(0, turn)}
        hear={t - hit.marketSnap - 0.08}
      />
      <Warden
        key="neighbor1"
        position={[-1.85, 0.04, -5.2 + 0.6 * smooth(t, at('1.street'), 4.0)]}
        yaw={0.35 + 0.55 * turn}
        stride={t * 2.4}
        scale={0.86}
        bib="#8b7355"
        coat="#2a4d5c"
        alert={Math.max(0, turn)}
      />
      <Warden
        key="neighbor2"
        position={[2.05, 0.04, -5.4 - 0.4 * smooth(t, at('1.street'), 4.0)]}
        yaw={-0.45 - 0.45 * turn}
        stride={t * 2.1}
        scale={0.88}
        bib="#7a5e6b"
        coat="#244552"
        alert={Math.max(0, turn)}
      />
      <Warden
        key="neighbor3"
        position={[-2.9, 0.04, -0.35]}
        yaw={1.15 - 0.35 * turn}
        scale={0.82}
        bib="#63877a"
        alert={Math.max(0, turn)}
      />
      <Warden
        key="neighbor4"
        position={[2.85, 0.04, -0.25]}
        yaw={-1.15 + 0.35 * turn}
        scale={0.85}
        bib="#a67c52"
        alert={Math.max(0, turn)}
      />
    </>
  );
}

function Farewell(t: number) {
  const kneel = smooth(t, at('1.never'), 0.95);
  const reachOut = smooth(t, at('1.tap'), 0.65);
  const taps = kick(t, hit.tap1, 0.2) + kick(t, hit.tap2, 0.2) + kick(t, hit.tap3, 0.36);
  const reaction = smooth(t, at('1.mean'), 0.95);

  // Kid on left, Dad right beside him — Dad's hand touches the OUTSIDE of kid's extended wrist cleanly!
  const kidAt: Vec3 = [-0.74, 0.04, -3.55];
  const dadAt: Vec3 = [0.62, 0.04, -3.76];
  const wristTouch: Vec3 = [-0.28, 0.94, -3.45];

  return (
    <>
      {Kid({
        at: kidAt,
        t,
        yaw: 0.38 - 0.22 * reaction,
        anim: 'idle',
        face: reaction > 0.2 ? 'frown' : 'calm',
        pose: {
          ...getPose('idle', t),
          bodyPitch: 0.06 * reaction,
          // Right arm extends cleanly to meet Dad's hand on 1.tap; BOTH arms wrap around parcel on 1.mean!
          armR: [-0.95 + 0.14 * taps - 0.18 * reaction, 0.22, -0.32 + 0.22 * reaction],
          armL: [-0.95, -0.18 * reaction, 0.12],
        },
      })}
      <group key="parcel" position={[-0.78, 0.86, -3.22]}>
        <Parcel />
      </group>
      <Warden
        key="dad"
        position={dadAt}
        yaw={-0.65}
        yawHead={-0.15}
        crouch={0.18 + 0.42 * kneel - 0.18 * reaction}
        bib="#c4975c"
        reach={
          reachOut > 0.04
            ? [-0.82 - 0.06 * taps, 0.96 - 0.06 * taps, 0.72]
            : undefined
        }
      />
      <TapPulse at={wristTouch} t={t} hits={[hit.tap1, hit.tap2, hit.tap3]} color="#ffe38a" reach={0.48} />
    </>
  );
}

export const scene1 = storyScene(timing, {
  id: 'scene1',
  title: 'In this town, nobody could make a sound',
  shots: [
    {
      cue: '1.rule',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_FULL('dad'), SPOON_BOX],
      ...cam.orbit({ on: [0.05, 1.12, -0.05], dist: 8.6, distTo: 7.8, yaw: -8, yawTo: 8, pitch: 12, fov: 48 }),
      note: 'Frame 0 opens on the kid holding his spoon as it slips from his hand and towering Warden Dad lunges in to catch it.',
      stage: (t) => BreakfastHook(at('1.rule') + t, 0),
    },
    {
      cue: '1.dad',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [WARDEN_FULL('dad'), WARDEN_FULL('mum')],
      // Sweeps clearly from Dad on the left across to Mum on the right so 'So was Mum' showcases MUM!
      ...cam.orbit({ on: [1.45, 1.35, -0.95], dist: 7.4, distTo: 6.4, yaw: -18, yawTo: 8, pitch: 8, fov: 50 }),
      note: 'Truck sweeps from Dad in his tan apron directly onto Mum in her terracotta apron as the narration introduces both parents.',
      stage: (t) => BreakfastHook(at('1.dad') + t, 0),
    },
    {
      cue: '1.street',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_FULL('vendor'), WARDEN_FULL('mum')],
      // High wide establishing shot of the whole Warden village street filled with 6 Wardens!
      ...cam.crane({ on: [0.0, 1.25, -2.4], onTo: [0.0, 1.15, -1.8], dist: 13.6, toDist: 12.0, yaw: 4, fromPitch: 24, toPitch: 14, fov: 50 }),
      note: 'Sweeping wide shot reveals the full Warden village street lined with six towering Warden neighbors.',
      stage: (t) => MarketStreet(at('1.street') + t),
    },
    {
      cue: '1.drop',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [PARCEL_BOX, WARDEN_FULL('mum')],
      ...cam.orbit({ on: [1.12, 0.95, -1.35], dist: 5.2, distTo: 4.4, yaw: 18, yawTo: -8, pitch: 14, fov: 46 }),
      note: 'Close orbit tracks the parcel visibly tumbling from Mum’s hand onto stone as cyan sound rings burst outward.',
      stage: (t) => MarketStreet(at('1.drop') + t),
    },
    {
      cue: '1.horns',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [WARDEN_UPPER('mum'), PARCEL_BOX, KID_FULL],
      ...cam.orbit({ on: [0.4, 1.25, -1.45], dist: 7.4, distTo: 6.6, yaw: 10, yawTo: -8, pitch: 10, fov: 48 }),
      note: 'Orbit catches the Wardens’ horns flaring cyan as Mum bends and picks the parcel cleanly up in her hand.',
      stage: (t) => MarketStreet(at('1.horns') + t),
    },
    {
      cue: '1.spoon',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FACE, SPOON_BOX],
      ...cam.push({ on: [-0.35, 1.02, 0.42], dist: 4.4, to: 3.7, yaw: 14, pitch: 10, fov: 44 }),
      note: 'Expressive push-in shows the kid’s relieved reaction as Dad sets the caught spoon gently flat on the table.',
      stage: (t) => BreakfastHook(at('1.spoon') + t, at('1.spoon')),
    },
    {
      cue: '1.never',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_FULL('dad')],
      ...cam.crane({ on: [-0.05, 1.28, -3.7], onTo: [-0.05, 1.32, -3.7], dist: 7.8, toDist: 7.0, yaw: 8, fromPitch: 16, toPitch: 8, fov: 50 }),
      note: 'Crane down on Dad kneeling cleanly beside the kid on the wool lane before his delivery.',
      stage: (t) => Farewell(at('1.never') + t),
    },
    {
      cue: '1.tap',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_UPPER('dad')],
      ...cam.orbit({ on: [-0.05, 1.28, -3.65], dist: 7.4, distTo: 6.8, yaw: 10, yawTo: -2, pitch: 10, fov: 50 }),
      note: 'Clean two-shot frames Dad’s hand tapping the outside of the kid’s extended wrist with zero torso overlap.',
      stage: (t) => Farewell(at('1.tap') + t),
    },
    {
      cue: '1.pattern',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_UPPER('dad')],
      ...cam.push({ on: [-0.05, 1.25, -3.6], dist: 7.4, to: 6.8, yaw: 8, pitch: 10, fov: 50 }),
      note: 'Push-in highlights the gold tap rings pulsing on the kid’s wrist: two quick taps, then one slow one.',
      stage: (t) => Farewell(at('1.pattern') + t),
    },
    {
      cue: '1.mean',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FACE],
      // Dedicated close-up reaction on the kid's face looking down at his wrist!
      ...cam.push({ on: [-0.74, 1.2, -3.55], dist: 2.8, to: 2.35, yaw: 14, pitch: 6, fov: 38 }),
      note: 'Intimate close-up reaction on the kid’s solemn face as he believes the tap only meant stay quiet.',
      stage: (t) => Farewell(at('1.mean') + t),
    },
  ],
});
