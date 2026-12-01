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
  Spoon,
  SPOON_BOX,
  TapPulse,
  Warden,
  WARDEN_FULL,
  WARDEN_UPPER,
} from './kit';
import { at, hit, marketFarewellWalk, marketStreetWalk, timing } from './staging';

const kidStart: Vec3 = [-0.62, 0.04, 0.78];
const dadBreakfast: Vec3 = [0.68, 0.04, -0.45];
const mumMarket: Vec3 = [0.78, 0.04, -2.55];
const table: Vec3 = [0.32, 0.78, 0.29];
const bowl: Vec3 = [0.22, 0.99, 0.56];
const held: Vec3 = [0.06, 0.62, 0.56];
const vendorAt: Vec3 = [-1.85, 0.04, -2.78];

function BreakfastHook(t: number, start: number) {
  const age = Math.max(0, t - start);
  const fall = pop(age, 0.06, hit.catch);
  const returnIt = smooth(age, hit.catch + 0.18, 0.95);
  // Continuous motion during 1.dad so Dad & Mum never freeze like statues!
  const dadWave = smooth(t, at('1.dad'), 1.85);
  const mumStep = smooth(t, at('1.dad'), 1.95);
  const pos = mix(mix(bowl, held, fall), add(table, [-0.1, 0.04, 0.18]), returnIt);
  const tip = 0.28 - 1.25 * fall - 0.45 * returnIt;
  const dadPalm = mix([-0.62, 1.12, 0.72], [-0.42, 0.64, 1.08], fall);
  const sculkAlert = kick(age, 0.08, 0.75) + 0.35 * kick(t, at('1.dad') + 0.35, 1.1);
  return (
    <>
      <Block position={add(table, [0, -0.042, 0])} size={[0.78, 0.08, 0.61]} color="#8c6854" />
      <Block position={add(table, [0.22, -0.4, 0])} size={[0.13, 0.75, 0.31]} color="#6a5559" />
      <Cup at={add(table, [0.04, 0, 0.12])} />
      <group key="spoon" position={pos}>
        <Spoon roll={tip} />
      </group>
      {Kid({
        at: add(kidStart, [-0.14 * kick(age, 0.1, 0.65), 0, 0.06 * kick(age, 0.1, 0.55)]),
        yaw: 0.48 + 0.2 * dadWave,
        t,
        look: t >= at('1.dad') ? [1.1, 2.0, -1.4] : pos,
        face: age > 0.12 && t < at('1.dad') ? 'wow' : 'uneasy',
        pose: {
          ...getPose('idle', t),
          armL: [-0.92 + 0.65 * fall - 0.25 * dadWave, 0, 0.18],
          armR: [-1.05 + 0.72 * fall, 0, -0.15],
        },
      })}
      <Warden
        key="dad"
        at={mix(dadBreakfast, [0.55, 0.04, -0.62], dadWave)}
        yaw={-0.36 + 0.28 * dadWave}
        reach={mix(mix(dadPalm, [-0.32, 0.96, 1.06], returnIt), [-0.55, 1.38, 0.92], dadWave)}
        yawHead={-0.32 + returnIt * 0.18 + 0.25 * Math.sin(t * 2.1)}
        crouch={0.34 + kick(age, 0.04, 0.72) * 0.24 - 0.28 * dadWave}
        stride={dadWave * 3.2}
        alert={sculkAlert}
        hear={age - 0.12}
        bib="#c4975c"
      />
      <Warden
        key="mum"
        at={mix([1.85, 0.04, -2.55], [1.28, 0.04, -1.65], mumStep)}
        yaw={-0.42 - 0.18 * mumStep}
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
  const walkP = smooth(t, at('1.street'), at('1.drop') - at('1.street') + 0.6);
  const w = marketStreetWalk(walkP);
  const drop = smooth(t, hit.marketDrop - 0.22, 0.26);
  const turn = pop(t, hit.marketSnap, 0.22) - 0.65 * smooth(t, hit.marketSnap + 1.55, 0.95);
  const recover = smooth(t, hit.marketSnap + 0.95, 0.85);
  const passer = smooth(t, at('1.street'), 5.2);
  const parcelAt = mix(mix([1.15, 1.05, -1.65], [1.46, 0.17, -1.2], drop), [1.1, 1.07, -1.58], recover);
  return (
    <>
      {Kid({
        at: w.position,
        t,
        yaw: w.rotationY,
        look: t > hit.marketDrop ? parcelAt : mumMarket,
        anim: walkP > 0 && walkP < 0.98 ? 'walk' : 'idle',
        distance: walkP > 0 && walkP < 0.98 ? w.animDistance : undefined,
        face: t > hit.marketDrop ? 'fear' : 'calm',
      })}
      <Warden
        key="mum"
        at={mumMarket}
        yaw={0.28 + 0.78 * turn}
        yawHead={0.14 + 0.26 * turn + 0.12 * Math.sin(t * 3)}
        scale={0.88}
        crouch={0.28 + 0.16 * kick(t, hit.marketDrop, 0.75)}
        bib="#bd6d5b"
        coat="#544847"
        reach={[0.38, 1.04 + 0.4 * recover, 0.82]}
        alert={Math.max(0, turn)}
        hear={t - hit.marketSnap}
      />
      <group
        key="parcel"
        position={parcelAt}
        rotation={[0.68 * drop * (1 - recover), 0.18, 0.44 * drop * (1 - recover)]}
      >
        <Parcel />
      </group>
      <Warden
        key="vendor"
        at={vendorAt}
        yaw={0.78 + 0.68 * turn}
        yawHead={0.25 * turn + 0.1 * Math.sin(t * 2.6)}
        scale={0.82}
        crouch={0.38 - 0.26 * turn}
        trade={0.48 - 0.34 * turn + 0.15 * Math.sin(t * 2.2)}
        bib="#6f9699"
        alert={Math.max(0, turn)}
        hear={t - hit.marketSnap - 0.08}
      />
      <Warden
        key="courier"
        at={mix([2.4, 0.04, -5.5], [-2.1, 0.04, -5.85], passer)}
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
        yaw: leaveP > 0.05 ? w.rotationY : 0.62,
        look: leaveP > 0.2 ? [0.25, 1.1, -6.5] : [0.55, 1.55, -4.15],
        anim: leaveP > 0.05 && leaveP < 0.98 ? 'walk' : 'idle',
        distance: leaveP > 0.05 && leaveP < 0.98 ? w.animDistance : undefined,
        carry: <Parcel />,
        face: t >= hit.tap1 ? 'smile' : 'calm',
        pose:
          leaveP <= 0.05
            ? {
                ...getPose('idle', t),
                armR: [-0.65 - 0.35 * reachIn + 0.16 * tap, 0, -0.18],
                armL: [-0.45, 0, 0.14],
              }
            : undefined,
      })}
      <Warden
        key="dad"
        at={mix([0.85, 0.04, -4.35], [0.55, 0.04, -4.05], kneel)}
        yaw={-0.32 + 0.45 * leaveP}
        yawHead={-0.38 + 0.62 * leaveP + 0.12 * tap}
        crouch={0.22 + 0.52 * kneel - 0.35 * leaveP}
        bib="#c4975c"
        reach={[-0.45 - 0.14 * reachIn + 0.4 * leaveP, 1.12 - 0.18 * reachIn - 0.16 * tap + 0.22 * leaveP, 0.9 + 0.24 * reachIn]}
        stride={kneel * 2.5 + leaveP * 0.9}
      />
      <TapPulse at={wristPoint} t={t} hits={[hit.tap1, hit.tap2, hit.tap3]} color="#76f5dc" reach={0.62} />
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
      ...cam.frameDuo({ a: kidStart, b: dadBreakfast, fromYaw: -16, toYaw: 12, pitch: 8, fov: 44 }),
      note: 'Frame 0 puts the bright yellow-hoodie kid frozen beside towering Warden Dad catching the falling spoon mid-air.',
      stage: (_, { sceneTime }) => BreakfastHook(sceneTime, 0),
    },
    {
      cue: '1.dad',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [WARDEN_FULL('dad'), WARDEN_FULL('mum')],
      ...cam.heroLow({ on: [0.92, 0.15, -1.15], dist: 5.1, yaw: -20, fov: 46 }),
      note: 'Low hero angle looks up at Dad straightening and Mum striding forward in wool aprons so both Warden parents move alive.',
      stage: (_, { sceneTime }) => BreakfastHook(sceneTime, 0),
    },
    {
      cue: '1.street',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_FULL('mum'), WARDEN_FULL('vendor')],
      ...cam.truck({ on: [-0.35, 1.35, -1.8], by: [-0.22, 0, -1.05], dist: 6.4, yaw: -32, pitch: 18, fov: 48 }),
      note: 'Wide travelling environment shot follows the kid down the wool carpet street past Warden neighbours and village houses.',
      stage: (_, { sceneTime }) => MarketStreet(sceneTime),
    },
    {
      cue: '1.drop',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [PARCEL_BOX, WARDEN_UPPER('mum')],
      ...cam.whip({ from: [2.1, 1.9, 1.3], on: [1.4, 0.45, -1.25], onTo: [0.85, 1.95, -2.5], fov: 42, ease: 'inOutSine' }),
      note: 'Whip from the parcel hitting bare stone straight up to Mum snapping her head toward the impact.',
      stage: (_, { sceneTime }) => MarketStreet(sceneTime),
    },
    {
      cue: '1.horns',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [WARDEN_UPPER('vendor'), WARDEN_UPPER('mum')],
      ...cam.orbit({ on: [-0.55, 1.75, -2.65], dist: 5.1, distTo: 4.4, yaw: 14, yawTo: -16, pitch: 6, fov: 46 }),
      note: 'Orbit across Vendor and Mum as their horns flare cyan and double sonic rings pulse from their ears.',
      stage: (_, { sceneTime }) => MarketStreet(sceneTime),
    },
    {
      cue: '1.spoon',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FACE, SPOON_BOX],
      ...cam.push({ on: [-0.18, 0.92, 0.65], dist: 2.85, to: 2.35, yaw: 18, pitch: 10, fov: 38 }),
      note: 'Tight push-in on the kid holding his breath as Dad gently sets the caught spoon flat on the table.',
      stage: (_, { sceneTime }) => BreakfastHook(sceneTime, at('1.spoon')),
    },
    {
      cue: '1.never',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_FULL('dad')],
      ...cam.crane({ on: [-0.12, 0.55, -3.55], onTo: [0.05, 1.25, -3.72], dist: 4.4, toDist: 3.9, yaw: 14, fromPitch: 24, toPitch: 8, fov: 44 }),
      note: 'Crane up from wool steps as Dad walks in and kneels down to eye level with his courier before departure.',
      stage: (_, { sceneTime }) => FarewellTap(sceneTime),
    },
    {
      cue: '1.tap',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FACE, WARDEN_UPPER('dad')],
      ...cam.front({ actor: [-0.48, 0.04, -3.36], facing: 0.62, height: 1.12, dist: 3.3, to: 2.85, side: -14, pitch: 8, fov: 40 }),
      note: 'Front 3/4 portrait frames both the kid raising his arm and Dad reaching in for the morning wrist tap.',
      stage: (_, { sceneTime }) => FarewellTap(sceneTime),
    },
    {
      cue: '1.pattern',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_UPPER('dad')],
      ...cam.push({ on: [-0.1, 1.05, -3.55], dist: 3.1, to: 2.65, yaw: 24, pitch: 14, fov: 38 }),
      note: 'Push into Dad tapping the kid’s wrist twice quick and once slow with visible cyan and gold tap rings.',
      stage: (_, { sceneTime }) => FarewellTap(sceneTime),
    },
    {
      cue: '1.mean',
      zone: 'market',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_FULL('dad')],
      ...cam.truck({ on: [-0.15, 1.15, -4.1], by: [0.55, 0.05, -1.65], dist: 4.8, yaw: 48, pitch: 16, fov: 46 }),
      note: 'Travelling shot follows the kid carrying his parcel down the wool lane while Dad listens from behind.',
      stage: (_, { sceneTime }) => FarewellTap(sceneTime),
    },
  ],
});
