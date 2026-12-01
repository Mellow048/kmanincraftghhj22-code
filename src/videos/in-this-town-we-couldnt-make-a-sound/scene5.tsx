import { Block, cam, getPose, storyScene } from '../../engine';
import type { Vec3 } from '../../engine';
import {
  add,
  Chest,
  Juke,
  Kid,
  KID_FACE,
  KID_FULL,
  kick,
  kneelPose,
  LEDGE_BOX,
  ledgeMark,
  LOOSE_BOX,
  mix,
  pop,
  recordMark,
  smooth,
  TapPulse,
  Warden,
  WARDEN_FULL,
  WARDEN_UPPER,
} from './kit';
import { danger, Loose, Signal } from './bridge';
import { leapStart, thePause } from './scene4';
import { at, hit, timing } from './staging';

const gripPoint: Vec3 = [-1.38, -1.28, -0.45];
const kneePoint: Vec3 = [-1.36, -0.72, -0.18];
const safe: Vec3 = [-0.61, 0.04, 0.92];
const ledgeTop = add(ledgeMark, [0, 0.05, 0]);

function Rescue(t: number) {
  const fly = smooth(t, hit.leap, Math.max(0.45, hit.grip - hit.leap));
  const sag = kick(t, hit.grip, 0.62);
  const swing = kick(t, hit.grip + 0.3, 1.45);
  const knee = smooth(t, at('5.brace') + 0.08, 0.72);
  const fall = kick(t, hit.chip + 0.1, 0.85);
  const choose = smooth(t, at('5.choice') + 0.12, 1.15);
  const windUp = smooth(t, at('5.need') + 0.1, 0.95) * (1 - smooth(t, at('5.knock'), 0.25));
  const turn = pop(t, hit.knock[0] + 0.12, 0.3);
  const turnMore = pop(t, hit.knock[2] + 0.1, 0.48);
  const scoop = smooth(t, at('5.catch') + 0.12, 0.75);
  const hoist = smooth(t, hit.grab, 1.25);

  const contact = hit.knock.reduce((a, n, i) => a + kick(t, n - 0.15, i === 2 ? 0.42 : 0.26), 0);
  const latest = [...hit.knock].reverse().find((x) => t >= x + 0.08);
  const ear = latest === undefined ? -1 : t - latest - 0.08;
  const slide = 0.28 * smooth(t, at('5.fall') + 0.1, 1.3) + 0.52 * smooth(t, at('5.turn'), 0.85);

  const rise = mix(mix(leapStart, gripPoint, fly), kneePoint, knee);
  rise[1] += 0.92 * kick(t, hit.leap, 0.82) - 0.1 * sag + 0.05 * fall + 0.06 * windUp;
  rise[0] -= 0.12 * swing;

  const boy = mix(rise, safe, hoist);
  const dad = mix(
    add(thePause, [0, 0, -0.18 * slide - 0.14 * choose]),
    [-0.43, 0.04, 0.59],
    0.52 * turnMore + 0.26 * scoop + 0.22 * hoist,
  );
  const aim = mix(add(danger, [0, 0.2, 0]), [-0.55, 1.64, 0.88], hoist);
  const hand: Vec3 = [-0.58 + 0.22 * hoist, 0.48 + 1.02 * hoist, 0.78 - 0.08 * hoist];

  const basePose = knee > 0.5 && hoist < 0.4 ? kneelPose(1 - hoist, windUp > 0.2) : getPose('idle', t);

  return (
    <>
      <Chest open={1.5} />
      <Juke at={recordMark} />
      <Signal />
      <Loose slip={slide} chip={t - hit.chip} age={t - hit.break} />
      <group key="ledge" position={ledgeMark} />
      <TapPulse at={add(ledgeTop, [0.1, 0.08, 0])} t={t} hits={hit.knock} color="#76f5dc" reach={0.95} />
      {Kid({
        at: boy,
        t,
        yaw: (-0.42 + 0.47 * fly) * (1 - knee) - 1.42 * knee + 0.85 * hoist,
        look: mix(aim, ledgeTop, 0.65 * choose * (1 - hoist)),
        face: hoist > 0.65 ? 'smile' : choose > 0.35 ? 'brave' : 'fear',
        pose: {
          ...basePose,
          bodyPitch: basePose.bodyPitch + 0.34 * kick(t, 0, 0.35) - 0.16 * windUp - 0.2 * hoist,
          armR: [-0.22 - 2.55 * fly + 1.65 * knee - 1.05 * windUp + 0.85 * contact - 0.62 * scoop + 0.62 * hoist, 0, -0.13 - 0.16 * fly],
          armL: [-0.25 - 2.42 * fly + 1.75 * knee - 0.28 * fall + 0.8 * hoist, 0, 0.18 + 0.16 * fly],
          legL: [basePose.legL[0] - 0.62 * kick(t, hit.leap, 0.78) + 0.4 * swing + 0.45 * hoist, 0, 0.08],
          legR: [basePose.legR[0] + 0.5 * kick(t, hit.leap, 0.6) - 0.28 * swing + 0.2 * fall, 0, -0.12],
        },
      })}
      <Warden
        key="dad"
        at={dad}
        yaw={3.18 + 0.78 * turn + 0.58 * turnMore + 0.26 * scoop - 0.72 * hoist}
        yawHead={-0.2 + 0.48 * turn + 0.36 * turnMore - 0.45 * scoop + 0.15 * Math.sin(t * 2.2) * (1 - turn)}
        stride={slide * 3.2 + choose * 2.4 + hoist * 1.15}
        crouch={0.08 + 0.52 * scoop - 0.38 * hoist}
        reach={scoop > 0.1 ? hand : undefined}
        alert={Math.max(0, 1 - ear * 2.6) * Number(ear >= 0)}
        hear={ear}
        bib="#c4975c"
      />
      {hit.knock.map((n, i) => {
        const u = (t - n) / 0.32;
        if (u < 0 || u >= 1) return null;
        return (
          <Block
            key={n}
            position={add(ledgeTop, [0.14 + 0.32 * u, 0.03 + 0.2 * u, -0.08 - i * 0.045])}
            size={[0.06, 0.065, 0.06]}
            color="#e8d6a5"
            opacity={1 - u}
          />
        );
      })}
    </>
  );
}

export const scene5 = storyScene(timing, {
  id: 'scene5',
  title: 'His first sound',
  shots: [
    {
      cue: '5.leap',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, LEDGE_BOX],
      ...cam.truck({ on: [-1.05, 0.65, -1.6], by: [-0.32, -0.95, 1.25], dist: 4.1, yaw: -88, pitch: 12, fov: 48 }),
      note: 'Travelling side-truck flies across the chasm right beside the kid as he leaps toward the lower stone step.',
      stage: (_, { sceneTime }) => Rescue(sceneTime),
    },
    {
      cue: '5.grip',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, LEDGE_BOX],
      ...cam.crane({ on: [-1.38, -0.65, -0.28], onTo: [-1.38, -1.15, -0.45], dist: 2.95, toDist: 3.25, yaw: -108, fromPitch: 8, toPitch: -6, fov: 44 }),
      note: 'Crane down from the kid’s gripping hands on the ledge lip to his boots swinging over empty dark air.',
      stage: (_, { sceneTime }) => Rescue(sceneTime),
    },
    {
      cue: '5.brace',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, LEDGE_BOX],
      ...cam.orbit({ on: [-1.38, -0.58, -0.25], dist: 2.85, distTo: 2.45, yaw: -66, yawTo: -88, pitch: 14, fov: 42 }),
      note: 'Orbit around the step as the kid heaves one knee onto the stone surface and steadies himself.',
      stage: (_, { sceneTime }) => Rescue(sceneTime),
    },
    {
      cue: '5.fall',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_FULL('dad'), KID_FULL],
      ...cam.pan({ from: [-2.45, 1.35, -1.25], on: [0.38, 0.35, -0.05], onTo: [-1.15, -0.78, -0.35], fov: 48 }),
      note: 'Wide diagonal pan connects Dad’s heavy foot above directly to the stone chip plummeting past the kid’s shoe.',
      stage: (_, { sceneTime }) => Rescue(sceneTime),
    },
    {
      cue: '5.choice',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FACE],
      ...cam.orbit({ on: [-1.36, 0.05, -0.18], dist: 2.45, distTo: 2.05, yaw: -106, yawTo: -76, pitch: 8, fov: 38 }),
      note: 'Tight orbit onto the kid’s determined face as he shifts weight and chooses to break the town’s silence rule.',
      stage: (_, { sceneTime }) => Rescue(sceneTime),
    },
    {
      cue: '5.need',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_FULL('dad'), KID_FULL],
      ...cam.pan({ from: [-3.15, 1.05, -0.15], on: [0.25, 1.75, 0.3], onTo: [-1.35, -0.45, -0.22], fov: 48 }),
      note: 'Environment pan sweeps from Dad stepping onto the brink down to the kid winding up his fist over the stone.',
      stage: (_, { sceneTime }) => Rescue(sceneTime),
    },
    {
      cue: '5.knock',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FULL, LEDGE_BOX],
      ...cam.push({ on: [-1.35, -0.42, -0.2], dist: 2.45, to: 1.98, yaw: -68, pitch: 22, fov: 38 }),
      note: 'Sharp push-in on the kid slamming his knuckles onto the stone step as dust pops on impact.',
      stage: (_, { sceneTime }) => Rescue(sceneTime),
    },
    {
      cue: '5.pattern',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FULL, LEDGE_BOX],
      ...cam.orbit({ on: [-1.35, -0.4, -0.2], dist: 2.6, distTo: 2.25, yaw: -46, yawTo: -82, pitch: 18, fov: 40 }),
      note: 'Orbit catches all three knocks—two quick cyan rings and one wide gold ring—expanding outward from the stone.',
      stage: (_, { sceneTime }) => Rescue(sceneTime),
    },
    {
      cue: '5.ears',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_UPPER('dad')],
      ...cam.truck({ on: [0.38, 2.25, 0.42], by: [-0.45, -0.1, 0.14], dist: 3.3, yaw: -136, pitch: 8, fov: 42 }),
      note: 'Front tracking shot catches Dad’s horns flaring bright cyan as he spins sharply away from the hole toward the knocks.',
      stage: (_, { sceneTime }) => Rescue(sceneTime),
    },
    {
      cue: '5.turn',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [LOOSE_BOX, WARDEN_FULL('dad')],
      ...cam.crane({ on: [0.36, 1.65, 0.35], onTo: [0.36, -0.65, -0.26], dist: 4.5, toDist: 4.1, yaw: -64, fromPitch: 6, toPitch: 24, fov: 48 }),
      note: 'Crane down from Dad stepping off the edge to the cracked block plummeting into the dark abyss below.',
      stage: (_, { sceneTime }) => Rescue(sceneTime),
    },
    {
      cue: '5.catch',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [WARDEN_UPPER('dad'), KID_FULL],
      ...cam.pan({ from: [-3.25, 0.55, -2.6], on: [-0.25, 1.15, 0.42], onTo: [-1.1, -0.15, -0.22], fov: 44 }),
      note: 'Odd low-edge angle shows Dad’s giant hand reaching down over the stone lip toward the kid.',
      stage: (_, { sceneTime }) => Rescue(sceneTime),
    },
    {
      cue: '5.arm',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_FULL('dad')],
      ...cam.crane({ on: [-1.12, -0.08, -0.2], onTo: [-0.52, 1.25, 0.72], dist: 3.6, toDist: 4.4, yaw: -42, fromPitch: 2, toPitch: 10, fov: 44 }),
      note: 'Crane rises smoothly with the kid as Dad hoists him by the whole arm back onto safe wool.',
      stage: (_, { sceneTime }) => Rescue(sceneTime),
    },
  ],
});
