import { Block, cam, getPose, storyScene, Vox } from '../../engine';
import type { Vec3 } from '../../engine';
import {
  add,
  Chest,
  Disc,
  Juke,
  JUKE_BOX,
  Kid,
  KID_FACE,
  KID_FULL,
  kick,
  mix,
  roomBox,
  smooth,
  TapPulse,
  Warden,
  WARDEN_FULL,
  WARDEN_UPPER,
} from './kit';
import { Loose, Signal } from './bridge';
import { at, bridgePlankReturnDad, bridgePlankReturnKid, hit, roomMumEnter, timing } from './staging';

const kidSafe: Vec3 = [-0.65, 0.04, 1.15];
const dadSafe: Vec3 = [-0.08, 0.04, 0.72];

function Back(t: number) {
  const back = at('6.back');
  const carry = at('6.carry');
  const dadKneelIn = smooth(t, 0, 0.95);
  const tap = kick(t, hit.reply1, 0.2) + kick(t, hit.reply1 + 0.26, 0.2) + kick(t, hit.reply1 + 0.72, 0.38);
  const reply = kick(t, hit.answer1, 0.2) + kick(t, hit.answer2, 0.2) + kick(t, hit.answer3, 0.42);
  const riseTogether = smooth(t, at('6.mean'), 1.35);

  const plankP = smooth(t, back, carry - back + 0.4);
  const kidWalk = bridgePlankReturnKid(plankP);
  const dadWalk = bridgePlankReturnDad(plankP);
  const lift = smooth(t, carry + 0.05, 0.85);
  const carryOff = smooth(t, carry + 0.75, 1.45);
  const kidWool: Vec3 = [kidWalk.position[0] + 0.28, 0.55 + lift * 0.42, kidWalk.position[2] + carryOff * 1.4];
  const wristPoint: Vec3 = [-0.38, 0.98, 0.96];

  return (
    <>
      <Chest open={1.5} />
      <Loose age={3} />
      <Signal />
      {t < back ? (
        <>
          {Kid({
            at: mix(kidSafe, [-0.88, 0.04, 1.22], riseTogether),
            t,
            yaw: 0.72 - 1.1 * riseTogether,
            look: mix(wristPoint, [-0.12, 2.05, 0.72], riseTogether),
            anim: riseTogether > 0.2 && riseTogether < 0.95 ? 'walk' : 'idle',
            distance: riseTogether > 0.2 && riseTogether < 0.95 ? riseTogether * 0.6 : undefined,
            face: 'smile',
            pose: {
              ...getPose('idle', t),
              armR: [-1.02 + 0.16 * tap + 0.65 * riseTogether, 0, -0.12],
              armL: [-0.42 - 0.82 * reply + 0.35 * riseTogether, 0, 0.14],
              bodyPitch: 0.08 * reply,
            },
          })}
          <Warden
            key="dad"
            at={mix([0.18, 0.04, 0.52], dadSafe, dadKneelIn)}
            yaw={-0.65 - 0.55 * riseTogether}
            yawHead={-0.28 + 0.24 * reply + 0.2 * riseTogether}
            crouch={0.22 + 0.48 * dadKneelIn - 0.5 * riseTogether}
            stride={dadKneelIn * 2.2 + riseTogether * 2.6}
            bib="#c4975c"
            reach={[-0.36, 0.96 - 0.14 * tap + 0.14 * reply + 0.3 * riseTogether, 0.42]}
          />
          <TapPulse at={wristPoint} t={t} hits={[hit.reply1, hit.reply1 + 0.26, hit.reply1 + 0.72]} color="#76f5dc" reach={0.55} />
          <TapPulse at={wristPoint} t={t} hits={[hit.answer1, hit.answer2, hit.answer3]} color="#ffe38a" reach={0.68} />
        </>
      ) : (
        <>
          <Warden
            key="dad"
            at={add(dadWalk.position, [0, 0, carryOff * 1.65])}
            yaw={carryOff > 0.1 ? 0.12 : dadWalk.rotationY}
            stride={dadWalk.animDistance * 3.8 + carryOff * 8}
            yawHead={0.22 - 0.4 * lift + 0.3 * carryOff}
            crouch={0.1 + 0.35 * kick(t, carry, 1.1)}
            bib="#c4975c"
            reach={lift > 0.08 ? [-0.3, 1.15, 0.65] : undefined}
          />
          {Kid({
            at: add(kidWalk.position, [0, 0, carryOff * 1.4]),
            t,
            yaw: carryOff > 0.1 ? 0.1 : kidWalk.rotationY,
            look: [kidWalk.position[0], 1.1, kidWalk.position[2] - 2],
            anim: 'walk',
            distance: kidWalk.animDistance + carryOff * 2.2,
            face: 'smile',
          })}
          <group key="juke" position={mix([0.52, 0.04, -3.05], add(dadWalk.position, [0.28, 1.08, carryOff * 1.65]), lift)}>
            <Juke />
          </group>
          {Array.from({ length: 3 }, (_, i) => (
            <Vox
              key={i}
              kind="wool"
              position={add(kidWool, [0.025 * i, 0.13 * i, 0])}
              size={[0.4 - i * 0.055, 0.128, 0.32]}
              tint={['#c29278', '#b56e6d', '#bd9a9d'][i]}
              tile={0.44}
            />
          ))}
        </>
      )}
    </>
  );
}

function ListenRoom(t: number) {
  const room = at('6.room');
  const wool = at('6.wool');
  const listen = at('6.listen');
  const mum = at('6.mum');
  const end = at('6.end');
  const sub = at('6.sub');

  const build = smooth(t, room + 0.1, 1.1);
  const pad = smooth(t, wool + 0.15, 1.15);
  const play = (t >= listen + 0.45 && t < end + 0.25) || t >= hit.replay;
  const dance = smooth(t, listen + 0.25, 0.45);
  const enterP = smooth(t, mum + 0.15, 1.55);
  const mumWalk = roomMumEnter(enterP);
  const inspect = smooth(t, mum + 1.4, 0.9);
  const replay = smooth(t, hit.replay - 0.42, 0.45);
  const giveIn = smooth(t, hit.replay + 0.22, 0.85);
  const finalTap = kick(t, hit.subTap, 0.2) + kick(t, hit.subTap + 0.25, 0.2) + kick(t, hit.subTap + 0.65, 0.36);

  const sway = Math.sin((t - listen) * 5.6);
  const tuck = 1 - smooth(t, mum - 0.12, 0.4) + giveIn;
  const kidAt: Vec3 = [-0.62, 0.07, 0.42];
  const dadAt: Vec3 = mix([0.55, 0.04, 0.95], [-1.05, 0.06, -0.35], pad);
  const jukeAt = mix([0.34, 0.82, 1.05], roomBox, build);

  return (
    <>
      <group key="juke" position={jukeAt}>
        <Juke t={t >= hit.replay ? t - hit.replay : t - listen - 0.45} play={play} />
      </group>
      {t < listen + 0.45 && (
        <group key="disc" position={mix([-0.6, 1.04, 0.18], add(roomBox, [0, 0.49, 0]), smooth(t, listen + 0.05, 0.4))}>
          <Disc tilt={smooth(t, listen + 0.05, 0.4) * 1.2} />
        </group>
      )}
      {t >= end + 0.12 && t < hit.replay && (
        <group key="disc" position={add(roomBox, [0, 0.62 + 0.12 * kick(t, end + 0.12, hit.replay - end - 0.12), 0])}>
          <Disc tilt={1.16} spin={0.3 * replay} />
        </group>
      )}
      <Vox kind="wool" position={mix([-0.75, 1.06, 0.52], [-1.18, 0.068, 0.96], pad)} size={[0.65, 0.11, 0.65]} tint="#e6b691" tile={0.46} />
      {Kid({
        at: add(kidAt, [0.07 * Number(play) * sway, Math.max(0, sway) * 0.09 * dance * tuck, 0]),
        t,
        yaw: t >= sub ? -0.45 : 1.15 - 0.95 * dance + 0.88 * enterP - 0.55 * giveIn,
        look: t >= sub ? add(dadAt, [0, 1.75, 0]) : mix(add(roomBox, [0, 0.7, 0]), add(mumWalk.position, [0, 1.85, 0]), enterP * (1 - 0.4 * giveIn)),
        face: enterP > 0.2 && giveIn < 0.35 ? 'uneasy' : 'grin',
        pose: {
          ...getPose('idle', t),
          bodyRoll: 0.14 * sway * dance * tuck,
          armR: [-0.29 - 0.82 * (1 - pad) - 0.14 * sway * dance - 0.35 * finalTap, 0, -0.13 - 0.55 * dance * tuck],
          armL: [-0.22 - 0.45 * (1 - build) + 0.15 * sway * dance, 0, 0.18 + 0.52 * dance * tuck],
          legR: [-0.18 * sway * dance * tuck, 0, 0],
        },
      })}
      <Warden
        key="dad"
        at={dadAt}
        yaw={t >= sub ? 0.52 : -0.25 + 0.95 * pad + 0.22 * sway * dance}
        yawHead={t >= sub ? 0.22 : 0.22 * enterP - 0.18 * giveIn}
        crouch={0.42 + 0.16 * pad - 0.08 * giveIn + 0.1 * finalTap}
        reach={[-0.48, 1.04 + 0.3 * (1 - build) + 0.1 * sway * dance - 0.12 * finalTap, 0.58]}
        bib="#c4975c"
        stride={pad * 6.5}
      />
      <Warden
        key="mum"
        at={mumWalk.position}
        yaw={enterP < 0.96 ? mumWalk.rotationY : -0.52 + 0.26 * giveIn}
        stride={mumWalk.animDistance * 3.8}
        crouch={0.1 + 0.36 * inspect + 0.34 * replay - 0.26 * giveIn}
        yawHead={-0.25 + 0.42 * inspect + 0.24 * sway * giveIn}
        reach={inspect > 0.1 ? [-0.36 - 0.12 * replay, 1.22 - 0.26 * replay + 0.2 * giveIn, 0.48 + 0.24 * replay] : undefined}
        bib="#bd6d5b"
        coat="#544847"
        horn={0.9}
      />
      <TapPulse at={[-0.78, 0.98, 0.18]} t={t} hits={[hit.subTap, hit.subTap + 0.25, hit.subTap + 0.65]} color="#ffe38a" reach={0.62} />
      {t < room + 1.5 && (
        <Block position={mix([-0.9, 1.65, -2.12], [-0.76, 1.92, -2.68], build)} size={[0.7, 0.69, 0.25]} color="#b0848c" />
      )}
    </>
  );
}

export const scene6 = storyScene(timing, {
  id: 'scene6',
  title: 'The place where sound can stay',
  shots: [
    {
      cue: '6.reply',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_UPPER('dad')],
      ...cam.front({ actor: kidSafe, facing: 0.72, height: 1.05, dist: 3.1, to: 2.65, side: 16, pitch: 10, fov: 40 }),
      note: 'Front two-shot frames Dad stepping in and kneeling on safe wool to tap the kid’s real wrist with cyan rings.',
      stage: (_, { sceneTime }) => Back(sceneTime),
    },
    {
      cue: '6.tap',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FACE, WARDEN_UPPER('dad')],
      ...cam.push({ on: [-0.38, 1.05, 0.92], dist: 2.65, to: 2.2, yaw: 28, pitch: 12, fov: 38 }),
      note: 'Push into the reframed tap: Dad’s hand freezes as the kid taps back twice quick and once slow in warm gold.',
      stage: (_, { sceneTime }) => Back(sceneTime),
    },
    {
      cue: '6.mean',
      zone: 'bridge',
      grade: 'warm-sunset',
      subjects: [KID_FACE, WARDEN_UPPER('dad')],
      ...cam.crane({ on: [-0.38, 1.08, 0.9], onTo: [-0.48, 1.55, 0.92], dist: 3.1, toDist: 3.6, yaw: 44, fromPitch: 10, toPitch: 4, fov: 44 }),
      note: 'Crane up as Dad and the kid rise together and turn toward the bridge, landing the true meaning of the tap.',
      stage: (_, { sceneTime }) => Back(sceneTime),
    },
    {
      cue: '6.back',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_FULL('dad')],
      ...cam.truck({ on: [-1.45, 1.15, 1.15], by: [-3.1, 0, -0.15], dist: 5.1, yaw: 24, pitch: 14, fov: 48 }),
      note: 'Wide travelling environment shot follows Dad and the kid walking together along the safe intact side planks.',
      stage: (_, { sceneTime }) => Back(sceneTime),
    },
    {
      cue: '6.carry',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [WARDEN_FULL('dad'), KID_FULL, JUKE_BOX],
      ...cam.truck({ on: [-4.6, 1.05, -2.5], by: [0.1, 0.15, 1.85], dist: 4.6, yaw: 68, pitch: 12, fov: 46 }),
      note: 'Track back along the planks as Dad carries the heavy jukebox while the kid balances a towering wool stack.',
      stage: (_, { sceneTime }) => Back(sceneTime),
    },
    {
      cue: '6.room',
      zone: 'room',
      grade: 'warm-sunset',
      subjects: [KID_FULL, WARDEN_FULL('dad'), JUKE_BOX],
      ...cam.crane({ on: [-0.45, 0.85, 0.45], onTo: [0.1, 1.38, -0.95], dist: 3.6, toDist: 4.4, yaw: 10, fromPitch: 14, toPitch: 16, fov: 48 }),
      note: 'Match-cut inside the enclosed patchwork wool room as the jukebox settles onto its wooden stand.',
      stage: (_, { sceneTime }) => ListenRoom(sceneTime),
    },
    {
      cue: '6.wool',
      zone: 'room',
      grade: 'warm-sunset',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.pan({ from: [1.05, 2.08, 2.4], on: [-0.5, 1.62, -2.5], onTo: [-1.1, 0.35, 0.78], fov: 48 }),
      note: 'Diagonal pan sweeps down the bright wool walls to the thick wool cushion tucked beneath the chair.',
      stage: (_, { sceneTime }) => ListenRoom(sceneTime),
    },
    {
      cue: '6.listen',
      zone: 'room',
      grade: 'warm-sunset',
      subjects: [KID_FULL, WARDEN_FULL('dad'), JUKE_BOX],
      ...cam.orbit({ on: [-0.15, 1.12, -0.15], dist: 3.8, distTo: 3.4, yaw: 20, yawTo: -6, pitch: 9, fov: 44 }),
      note: 'Warm orbit shows Dad swaying and the kid dancing freely beside the glowing green music notes.',
      stage: (_, { sceneTime }) => ListenRoom(sceneTime),
    },
    {
      cue: '6.mum',
      zone: 'room',
      grade: 'warm-sunset',
      subjects: [WARDEN_FULL('mum'), KID_FULL],
      ...cam.truck({ on: [1.6, 1.5, 0.85], by: [-0.95, 0, -0.95], dist: 3.4, yaw: -16, pitch: 8, fov: 46 }),
      note: 'Track Mum entering in her apron pretending to inspect the room while the kid briefly freezes.',
      stage: (_, { sceneTime }) => ListenRoom(sceneTime),
    },
    {
      cue: '6.end',
      zone: 'room',
      grade: 'warm-sunset',
      subjects: [WARDEN_UPPER('mum'), JUKE_BOX],
      ...cam.push({ on: [0.62, 1.12, -0.58], dist: 2.75, to: 2.25, yaw: 18, pitch: 14, fov: 40 }),
      note: 'Push into the jukebox as Mum reaches down in the silence, drops the green disc back in, and starts swaying.',
      stage: (_, { sceneTime }) => ListenRoom(sceneTime),
    },
    {
      cue: '6.sub',
      zone: 'room',
      grade: 'warm-sunset',
      subjects: [KID_FULL, WARDEN_FULL('dad'), WARDEN_FULL('mum')],
      ...cam.frameDuo({ a: [-1.05, 0.06, -0.35], b: [1.4, 0.06, -0.18], fromYaw: -10, toYaw: 10, pitch: 10, fov: 48 }),
      note: 'Final relationship image: Dad taps the kid’s wrist in golden light inside the wool room while Mum sways beside the jukebox.',
      stage: (_, { sceneTime }) => ListenRoom(sceneTime),
    },
  ],
});
