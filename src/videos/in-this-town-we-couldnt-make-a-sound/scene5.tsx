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

const gripPoint: Vec3 = [-1.35, -1.55, -0.88];
const kneePoint: Vec3 = [-1.35, -0.69, -0.16];
const safe: Vec3 = [-1.15, 0.04, 1.05];
const ledgeTop = add(ledgeMark, [0, 0.05, 0]);

function Rescue(t: number) {
  const fly = smooth(t, hit.leap, Math.max(0.45, hit.grip - hit.leap));
  const sag = kick(t, hit.grip, 0.55);
  const swing = Math.sin(t * 7.5) * kick(t, hit.grip + 0.2, 1.35);
  const knee = smooth(t, at('5.brace') + 0.05, 0.72);
  const fall = kick(t, hit.chip + 0.08, 0.8);
  const choose = smooth(t, at('5.choice') + 0.08, 0.95);
  const windUp = smooth(t, at('5.need') + 0.08, 0.85) * (1 - smooth(t, at('5.knock'), 0.2));
  const turn = pop(t, hit.knock[0] + 0.1, 0.28);
  const turnMore = pop(t, hit.knock[2] + 0.08, 0.42);
  const scoop = smooth(t, at('5.catch') + 0.08, 0.7);
  const hoist = smooth(t, hit.grab, 1.15);

  // Huge, unmistakable fist wind-up & slam down on EACH of the 3 stone knocks!
  const slam = hit.knock.reduce((a, n, i) => a + kick(t, n - 0.14, i === 2 ? 0.38 : 0.24), 0);
  const latest = [...hit.knock].reverse().find((x) => t >= x + 0.06);
  const ear = latest === undefined ? -1 : t - latest - 0.06;
  const slide = 0.28 * smooth(t, at('5.fall') + 0.08, 1.2) + 0.52 * smooth(t, at('5.turn'), 0.8);

  const preClimb = mix(leapStart, gripPoint, fly);
  const climbY = smooth(knee, 0, 0.45);
  const climbZ = smooth(knee, 0.38, 0.62);
  const rise: Vec3 = [
    preClimb[0] + (kneePoint[0] - preClimb[0]) * climbZ - 0.14 * swing,
    preClimb[1] + (kneePoint[1] - preClimb[1]) * climbY + 0.92 * kick(t, hit.leap, 0.78) - 0.12 * sag + 0.06 * fall + 0.08 * windUp,
    preClimb[2] + (kneePoint[2] - preClimb[2]) * climbZ,
  ];
  const hoistY = smooth(hoist, 0, 0.45);
  const hoistXZ = smooth(hoist, 0.4, 0.6);
  const boy: Vec3 = [
    rise[0] + (safe[0] - rise[0]) * hoistXZ,
    rise[1] + (safe[1] - rise[1]) * hoistY + 0.32 * Math.sin(Math.PI * hoist),
    rise[2] + (safe[2] - rise[2]) * hoistXZ,
  ];
  const dad = mix(
    add(thePause, [0, 0, -0.18 * slide - 0.14 * choose]),
    [-0.18, 0.04, 0.78],
    0.52 * turnMore + 0.26 * scoop + 0.22 * hoist,
  );
  const hand: Vec3 = [-0.62 + 0.18 * hoist, 0.35 + 1.15 * hoist, 0.85 - 0.1 * hoist];
  const basePose = knee > 0.5 && hoist < 0.4 ? kneelPose(1 - hoist, windUp > 0.2) : getPose('idle', t);

  return (
    <>
      <Chest open={1.5} />
      <Juke at={recordMark} />
      <Signal />
      <Loose key="loose" position={danger} slip={slide} chip={t - hit.chip} age={t - hit.break} />
      <group key="ledge" position={ledgeMark} />
      <TapPulse at={add(ledgeTop, [0.1, 0.08, 0])} t={t} hits={hit.knock} color="#76f5dc" reach={0.95} />
      {Kid({
        at: boy,
        t,
        yaw: (-0.42 + 0.47 * fly) * (1 - knee) - 1.38 * knee + 0.95 * hoist,
        face: hoist > 0.55 ? 'smile' : slam > 0.15 ? 'ouch' : choose > 0.3 ? 'brave' : 'fear',
        pose: {
          ...basePose,
          bodyPitch: basePose.bodyPitch + 0.42 * kick(t, 0, 0.35) - 0.28 * windUp + 0.48 * slam - 0.2 * hoist,
          // Fist winds HIGH overhead on windUp and slams HARD onto stone on each knock, then reaches UP into Dad's hand on scoop!
          armR: [
            -0.25 - 2.65 * fly + 1.55 * knee - 1.65 * windUp + 1.55 * slam - 1.65 * scoop + 0.85 * hoist,
            0,
            -0.16 - 0.22 * fly,
          ],
          armL: [
            -0.25 - 2.55 * fly + 1.75 * knee - 0.35 * fall - 1.45 * scoop + 0.85 * hoist,
            0,
            0.18 + 0.22 * fly,
          ],
          legL: [basePose.legL[0] - 0.72 * kick(t, hit.leap, 0.75) + 0.55 * swing + 0.45 * hoist, 0, 0.08],
          legR: [basePose.legR[0] + 0.62 * kick(t, hit.leap, 0.6) - 0.45 * swing + 0.2 * fall, 0, -0.12],
        },
      })}
      <Warden
        key="dad"
        position={dad}
        yaw={3.18 + 0.82 * turn + 0.62 * turnMore + 0.26 * scoop - 0.72 * hoist}
        yawHead={-0.2 + 0.52 * turn + 0.38 * turnMore - 0.45 * scoop + 0.18 * Math.sin(t * 2.5) * (1 - turn)}
        stride={slide * 3.8 + choose * 2.8 + hoist * 1.4}
        crouch={0.08 + 0.62 * scoop - 0.42 * hoist}
        reach={scoop > 0.08 ? hand : undefined}
        alert={Math.max(0, 1 - ear * 2.4) * Number(ear >= 0)}
        hear={ear}
        bib="#c4975c"
      />
      {hit.knock.map((n, i) => {
        const u = (t - n) / 0.36;
        if (u < 0 || u >= 1) return null;
        return (
          <Block
            key={n}
            position={add(ledgeTop, [0.14 + 0.42 * u, 0.05 + 0.28 * u, -0.08 - i * 0.05])}
            size={[0.08, 0.085, 0.08]}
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
      ...cam.orbit({ on: [-1.18, 0.05, -0.95], dist: 6.2, distTo: 5.4, yaw: -86, yawTo: -104, pitch: 30, fov: 50 }),
      note: 'High-speed side sweep flies with the kid as he launches himself across the chasm.',
      stage: (t) => Rescue(at('5.leap') + t),
    },
    {
      cue: '5.grip',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, LEDGE_BOX],
      ...cam.crane({ on: [-1.35, -0.72, -0.55], onTo: [-1.35, -0.78, -0.55], dist: 4.8, toDist: 4.2, yaw: -92, fromPitch: 28, toPitch: 22, fov: 48 }),
      note: 'Vertigo crane drops past his gripping hands to his boots swinging wildly over the cyan abyss.',
      stage: (t) => Rescue(at('5.grip') + t),
    },
    {
      cue: '5.brace',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FULL, LEDGE_BOX],
      ...cam.orbit({ on: [-1.35, -0.22, -0.45], dist: 5.0, distTo: 4.3, yaw: -86, yawTo: -104, pitch: 28, fov: 48 }),
      note: 'Urgent orbit catches the kid heaving his knee up onto the narrow stone step.',
      stage: (t) => Rescue(at('5.brace') + t),
    },
    {
      cue: '5.fall',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_FULL('dad'), KID_FULL],
      ...cam.orbit({ on: [-0.55, 0.55, 0.1], dist: 7.2, distTo: 6.2, yaw: -138, yawTo: -116, pitch: 12, fov: 48 }),
      note: 'Diagonal whip pan links Dad’s heavy boot directly to the stone chip plummeting past the kid.',
      stage: (t) => Rescue(at('5.fall') + t),
    },
    {
      cue: '5.choice',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [KID_FACE],
      ...cam.push({ on: [-1.35, 0.08, -0.18], dist: 2.8, to: 2.35, yaw: -96, pitch: 8, fov: 40 }),
      note: 'Intense close-up push on the kid’s brave expression deciding to break the silence rule.',
      stage: (t) => Rescue(at('5.choice') + t),
    },
    {
      cue: '5.need',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_FULL('dad'), KID_FULL],
      ...cam.orbit({ on: [-0.45, 0.65, 0.15], dist: 8.4, distTo: 7.4, yaw: 22, yawTo: 8, pitch: 24, fov: 50 }),
      note: 'Sweep connects Dad teetering on the edge to the kid winding his fist high overhead.',
      stage: (t) => Rescue(at('5.need') + t),
    },
    {
      cue: '5.knock',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FULL, LEDGE_BOX],
      ...cam.push({ on: [-1.35, -0.12, -0.18], dist: 3.8, to: 3.0, yaw: -126, pitch: 14, fov: 44 }),
      note: 'Impact push-in as the kid slams his fist HARD onto the stone step with flying stone chunks.',
      stage: (t) => Rescue(at('5.knock') + t),
    },
    {
      cue: '5.pattern',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FULL, LEDGE_BOX],
      ...cam.orbit({ on: [-1.35, -0.12, -0.18], dist: 4.1, distTo: 3.4, yaw: -140, yawTo: -112, pitch: 16, fov: 46 }),
      note: 'Dynamic orbit captures two quick cyan slams and one booming gold ring exploding outward.',
      stage: (t) => Rescue(at('5.pattern') + t),
    },
    {
      cue: '5.ears',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [WARDEN_UPPER('dad')],
      ...cam.push({ on: [0.05, 1.85, 0.48], dist: 5.4, to: 4.5, yaw: -142, pitch: 6, fov: 48 }),
      note: 'Low hero push catches Dad’s horns snapping cyan as he whips away from the abyss toward the knocks.',
      stage: (t) => Rescue(at('5.ears') + t),
    },
    {
      cue: '5.turn',
      zone: 'bridge',
      grade: 'moonlight',
      subjects: [LOOSE_BOX, WARDEN_FULL('dad')],
      ...cam.crane({ on: [0.1, 0.85, 0.15], onTo: [0.1, 0.55, 0.1], dist: 7.4, toDist: 6.4, yaw: -116, fromPitch: 12, toPitch: 24, fov: 50 }),
      note: 'Crane plunges with the cracked stone block falling into the dark right behind Dad’s heel.',
      stage: (t) => Rescue(at('5.turn') + t),
    },
    {
      cue: '5.catch',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [WARDEN_UPPER('dad'), KID_FULL],
      ...cam.orbit({ on: [-0.82, 0.65, 0.22], dist: 6.2, distTo: 5.2, yaw: -134, yawTo: -114, pitch: 12, fov: 48 }),
      note: 'Dramatic low-edge angle shows Dad kneeling deep and grabbing the kid’s outstretched arm.',
      stage: (t) => Rescue(at('5.catch') + t),
    },
    {
      cue: '5.arm',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_FULL('dad')],
      ...cam.crane({ on: [-0.75, 0.72, 0.38], onTo: [-0.52, 1.25, 0.75], dist: 6.4, toDist: 5.5, yaw: -124, fromPitch: 12, toPitch: 16, fov: 48 }),
      note: 'Triumphant crane lifts smoothly with the kid as Dad hoists him safely back onto the wool.',
      stage: (t) => Rescue(at('5.arm') + t),
    },
  ],
});
