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
  recordMark,
  roomBox,
  smooth,
  TapPulse,
  Warden,
  WARDEN_FULL,
  WARDEN_UPPER,
} from './kit';
import { danger, Loose, Signal } from './bridge';
import { at, bridgePlankReturnDad, bridgePlankReturnKid, hit, roomMumEnter, timing } from './staging';

const kidSafe: Vec3 = [-0.72, 0.04, 1.08];
const dadSafe: Vec3 = [0.28, 0.04, 0.72];

function Back(t: number) {
  const back = at('6.back');
  const carry = at('6.carry');
  const dadKneelIn = smooth(t, 0, 0.85);
  const tap = kick(t, hit.reply1, 0.2) + kick(t, hit.reply1 + 0.26, 0.2) + kick(t, hit.reply1 + 0.72, 0.38);
  const reply = kick(t, hit.answer1, 0.2) + kick(t, hit.answer2, 0.2) + kick(t, hit.answer3, 0.42);
  const riseTogether = smooth(t, at('6.mean'), 1.15);

  const plankP = smooth(t, back, carry - back - 0.05);
  const kidWalk = bridgePlankReturnKid(plankP);
  const dadWalk = bridgePlankReturnDad(plankP);
  // On 6.carry, Dad is ALREADY right next to the jukebox and physically lifts it in BOTH hands (NO Thor's hammer flying!)
  const lift = smooth(t, carry + 0.1, 0.75);
  const carryWalk = smooth(t, carry + 0.75, 1.35);
  const dadCarryPos: Vec3 = mix([0.15, 0.04, -2.95], [0.15, 0.04, -1.65], carryWalk);
  const kidCarryPos: Vec3 = mix([-1.05, 0.04, -2.75], [-1.05, 0.04, -1.55], carryWalk);
  const jukeCarried: Vec3 = [dadCarryPos[0] + 0.35 * (1 - lift), 0.04 + 1.05 * lift, dadCarryPos[2] + 0.45 * lift];
  const kidWool: Vec3 = [kidCarryPos[0] + 0.08, 0.88, kidCarryPos[2] + 0.35];
  const wristPoint: Vec3 = [-0.28, 0.96, 0.95];

  return (
    <>
      <Chest open={1.5} />
      <Loose key="loose" position={danger} age={3} />
      <Signal />
      {t < back ? (
        <>
          {Kid({
            at: mix(kidSafe, [-0.58, 0.04, 1.02], smooth(t, at('6.tap'), 0.6)),
            t,
            yaw: 0.55 - 0.18 * riseTogether,
            anim: riseTogether > 0.15 && riseTogether < 0.9 ? 'walk' : 'idle',
            distance: riseTogether > 0.15 && riseTogether < 0.9 ? riseTogether * 0.55 : undefined,
            face: t >= at('6.tap') ? 'grin' : 'smile',
            pose: {
              ...getPose('idle', t),
              bodyPitch: 0.12 * reply,
              // Kid actively reaches forward to tap Dad's giant hand back on 6.tap!
              armR: [-1.05 + 0.25 * tap - 0.42 * reply + 0.45 * riseTogether, 0.25, -0.22],
              armL: [-0.65 - 0.55 * reply + 0.35 * riseTogether, 0, 0.18],
            },
          })}
          <Warden
            key="dad"
            position={mix([0.52, 0.04, 0.52], dadSafe, dadKneelIn)}
            yaw={-0.58 - 0.12 * riseTogether}
            yawHead={-0.18 + 0.24 * reply + 0.16 * riseTogether}
            crouch={0.28 + 0.48 * dadKneelIn - 0.52 * riseTogether}
            stride={dadKneelIn * 2.4 + riseTogether * 2.8}
            bib="#c4975c"
            reach={[-0.45, 0.94 - 0.12 * tap + 0.12 * reply + 0.35 * riseTogether, 0.58]}
          />
          <TapPulse at={wristPoint} t={t} hits={[hit.reply1, hit.reply1 + 0.26, hit.reply1 + 0.72]} color="#76f5dc" reach={0.5} />
          <TapPulse at={wristPoint} t={t} hits={[hit.answer1, hit.answer2, hit.answer3]} color="#ffe38a" reach={0.58} />
        </>
      ) : t < carry ? (
        <>
          <Warden
            key="dad"
            position={dadWalk.position}
            yaw={dadWalk.rotationY}
            stride={dadWalk.animDistance * 4.2}
            yawHead={0.18}
            crouch={0.1}
            bib="#c4975c"
          />
          {Kid({
            at: kidWalk.position,
            t,
            yaw: kidWalk.rotationY,
            anim: 'walk',
            distance: kidWalk.animDistance,
            face: 'smile',
          })}
          <group key="juke" position={recordMark}>
            <Juke />
          </group>
        </>
      ) : (
        <>
          <Warden
            key="dad"
            position={dadCarryPos}
            yaw={0.08}
            stride={carryWalk * 6.5}
            yawHead={0.12}
            crouch={0.48 * (1 - lift) + 0.12}
            bib="#c4975c"
            reach={[-0.12, 0.42 + 0.72 * lift, 0.55]}
          />
          {Kid({
            at: kidCarryPos,
            t,
            yaw: 0.15,
            anim: carryWalk > 0.05 ? 'walk' : 'idle',
            distance: carryWalk > 0.05 ? carryWalk * 2.0 : undefined,
            face: 'grin',
            pose: {
              ...getPose(carryWalk > 0.05 ? 'walk' : 'idle', t),
              armR: [-1.15, 0.18, -0.12],
              armL: [-1.15, -0.18, 0.12],
            },
          })}
          <group key="juke" position={jukeCarried}>
            <Juke />
          </group>
          {Array.from({ length: 3 }, (_, i) => (
            <Vox
              key={i}
              kind="wool"
              position={add(kidWool, [0.02 * i, 0.13 * i, 0])}
              size={[0.42 - i * 0.05, 0.128, 0.34]}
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

  const build = smooth(t, room + 0.08, 1.05);
  const pad = smooth(t, wool + 0.1, 1.05);
  const play = (t >= listen + 0.35 && t < end + 0.2) || t >= hit.replay;
  const dance = smooth(t, listen + 0.15, 0.4);
  const enterP = smooth(t, mum + 0.1, 1.45);
  const mumWalk = roomMumEnter(enterP);
  const inspect = smooth(t, mum + 1.25, 0.85);
  const replay = smooth(t, hit.replay - 0.38, 0.42);
  const giveIn = smooth(t, hit.replay + 0.18, 0.78);
  const finalTap = kick(t, hit.subTap, 0.2) + kick(t, hit.subTap + 0.25, 0.2) + kick(t, hit.subTap + 0.65, 0.36);

  const sway = Math.sin((t - listen) * 6.2);
  const tuck = 1 - smooth(t, mum - 0.1, 0.35) + giveIn;
  const kidAt: Vec3 = [0.08, 0.07, 0.75];
  const dadAt: Vec3 = mix([-0.75, 0.06, 0.18], [-0.82, 0.06, 0.04], pad);
  const mumAt: Vec3 = mumWalk.position;
  const jukeAt = mix([0.38, 1.15, -0.55], roomBox, build);

  return (
    <>
      <group key="juke" position={jukeAt}>
        <Juke t={t >= hit.replay ? t - hit.replay : t - listen - 0.35} play={play} />
      </group>
      {t < listen + 0.38 && (
        <group key="disc" position={mix([-0.45, 1.06, 0.18], add(roomBox, [0, 0.49, 0]), smooth(t, listen + 0.04, 0.34))}>
          <Disc tilt={smooth(t, listen + 0.04, 0.34) * 1.2} />
        </group>
      )}
      {t >= end + 0.1 && t < hit.replay && (
        <group key="disc" position={add(roomBox, [0, 0.68 - 0.22 * replay, 0])}>
          <Disc tilt={1.16} spin={0.4 * replay} />
        </group>
      )}
      <Vox kind="wool" position={mix([-0.75, 1.06, 0.52], [-1.18, 0.068, 0.96], pad)} size={[0.65, 0.11, 0.65]} tint="#e6b691" tile={0.46} />
      {Kid({
        at: add(kidAt, [0.12 * Number(play) * sway, Math.max(0, sway) * 0.14 * dance * tuck, 0]),
        t,
        yaw: t >= sub ? 0.12 : 0.35 - 0.25 * dance + 0.35 * enterP - 0.25 * giveIn,
        face: enterP > 0.2 && giveIn < 0.3 ? 'wow' : 'laugh',
        pose: {
          ...getPose('idle', t),
          bodyRoll: 0.18 * sway * dance * tuck,
          // Joyful raised dancing arms in the listening room!
          armR: [-1.15 - 0.45 * Math.abs(sway) * dance * tuck - 0.35 * finalTap, 0, -0.35 - 0.45 * dance * tuck],
          armL: [-1.15 - 0.42 * Math.abs(sway) * dance * tuck, 0, 0.35 + 0.45 * dance * tuck],
          legR: [-0.25 * sway * dance * tuck, 0, 0],
        },
      })}
      <Warden
        key="dad"
        position={dadAt}
        yaw={t >= sub ? 0.38 : 0.22 + 0.32 * pad + 0.22 * sway * dance}
        yawHead={t >= sub ? 0.18 : 0.22 * enterP - 0.14 * giveIn + 0.18 * sway * dance}
        crouch={0.36 + 0.14 * pad - 0.12 * giveIn + 0.12 * finalTap}
        reach={[-0.45, 1.04 + 0.32 * (1 - build) + 0.14 * sway * dance - 0.12 * finalTap, 0.58]}
        bib="#c4975c"
        stride={pad * 6.5}
      />
      <Warden
        key="mum"
        position={mumAt}
        yaw={enterP < 0.96 ? mumWalk.rotationY : -0.38 + 0.18 * giveIn}
        stride={mumWalk.animDistance * 4.2}
        crouch={0.1 + 0.36 * inspect + 0.36 * replay - 0.28 * giveIn}
        yawHead={-0.18 + 0.34 * inspect + 0.28 * sway * giveIn}
        reach={inspect > 0.08 ? [-0.36 - 0.14 * replay, 1.22 - 0.28 * replay + 0.22 * giveIn, 0.52 + 0.24 * replay] : undefined}
        bib="#bd6d5b"
        coat="#544847"
        horn={0.9}
      />
      <TapPulse at={[-0.52, 0.98, 0.45]} t={t} hits={[hit.subTap, hit.subTap + 0.25, hit.subTap + 0.65]} color="#ffe38a" reach={0.55} />
      {t < room + 1.4 && (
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
      grade: 'moonlight',
      subjects: [KID_FULL, WARDEN_UPPER('dad')],
      // Intimate close-up two-shot with Dad kneeling at eye level!
      ...cam.orbit({ on: [-0.08, 1.25, 0.92], dist: 7.4, distTo: 6.6, yaw: 20, yawTo: 6, pitch: 12, fov: 48 }),
      note: 'Intimate eye-level orbit frames Dad kneeling deep on safe wool to gently tap the kid’s wrist.',
      stage: (t) => Back(at('6.reply') + t),
    },
    {
      cue: '6.tap',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FACE, WARDEN_UPPER('dad')],
      ...cam.push({ on: [-0.05, 1.38, 0.92], dist: 6.8, to: 6.0, yaw: -10, pitch: 10, fov: 48 }),
      note: 'Reverse-angle emotional push as the kid reaches up and taps Dad’s giant hand back in warm gold.',
      stage: (t) => Back(at('6.tap') + t),
    },
    {
      cue: '6.mean',
      zone: 'bridge',
      grade: 'warm-sunset',
      subjects: [KID_FACE, WARDEN_UPPER('dad')],
      ...cam.crane({ on: [-0.05, 1.42, 0.95], onTo: [-0.08, 1.52, 0.98], dist: 7.2, toDist: 6.4, yaw: 16, fromPitch: 12, toPitch: 8, fov: 48 }),
      note: 'Warm rising hero crane lifts with Dad and the kid as the true meaning of the tap lands.',
      stage: (t) => Back(at('6.mean') + t),
    },
    {
      cue: '6.back',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [KID_FULL, WARDEN_FULL('dad')],
      // Creative cinematic diagonal-high tracking shot over the wooden planks (no tiny ants, no stairs block!)
      ...cam.orbit({ on: [-2.4, 1.0, -0.8], dist: 14.2, distTo: 12.6, yaw: 14, yawTo: 4, pitch: 34, fov: 52 }),
      note: 'Sweeping bridge orbit tracks Dad and the kid walking together along the safe intact wooden planks.',
      stage: (t) => Back(at('6.back') + t),
    },
    {
      cue: '6.carry',
      zone: 'bridge',
      grade: 'lantern-story',
      subjects: [WARDEN_FULL('dad'), KID_FULL, JUKE_BOX],
      // Creative low-angle hero orbit showing Dad physically lifting the jukebox in both arms while kid holds wool!
      ...cam.orbit({ on: [-0.35, 1.15, -2.35], dist: 8.6, distTo: 7.6, yaw: 18, yawTo: -8, pitch: 10, fov: 50 }),
      note: 'Dynamic low-angle hero orbit watches Dad physically lift the jukebox in his arms while the kid carries a wool stack.',
      stage: (t) => Back(at('6.carry') + t),
    },
    {
      cue: '6.room',
      zone: 'room',
      grade: 'warm-sunset',
      subjects: [KID_FULL, WARDEN_FULL('dad'), JUKE_BOX],
      ...cam.orbit({ on: [-0.2, 1.2, 0.1], dist: 8.0, distTo: 7.2, yaw: -16, yawTo: 8, pitch: 12, fov: 48 }),
      note: 'Sweeping orbit inside the warm patchwork wool room as Dad lowers the jukebox onto its wooden stand.',
      stage: (t) => ListenRoom(at('6.room') + t),
    },
    {
      cue: '6.wool',
      zone: 'room',
      grade: 'warm-sunset',
      subjects: [KID_FULL, JUKE_BOX],
      ...cam.crane({ on: [0.05, 0.78, -0.05], onTo: [0.05, 0.65, 0.15], dist: 5.8, toDist: 5.0, yaw: 14, fromPitch: 16, toPitch: 10, fov: 48 }),
      note: 'Tactile crane sweeps from the bright wool walls down to the thick wool cushion tucked under the chair.',
      stage: (t) => ListenRoom(at('6.wool') + t),
    },
    {
      cue: '6.listen',
      zone: 'room',
      grade: 'warm-sunset',
      subjects: [KID_FULL, WARDEN_FULL('dad'), JUKE_BOX],
      ...cam.orbit({ on: [-0.2, 1.18, 0.15], dist: 8.0, distTo: 7.2, yaw: 12, yawTo: -10, pitch: 10, fov: 48 }),
      note: 'Energetic low orbit shows Dad swaying and the kid jumping and laughing beside glowing green music notes.',
      stage: (t) => ListenRoom(at('6.listen') + t),
    },
    {
      cue: '6.mum',
      zone: 'room',
      grade: 'warm-sunset',
      subjects: [WARDEN_FULL('mum'), KID_FULL],
      ...cam.orbit({ on: [1.25, 1.22, 0.6], dist: 10.6, distTo: 9.6, yaw: -4, yawTo: 6, pitch: 10, fov: 50 }),
      note: 'Dramatic doorway pan follows Mum striding into the room while the kid freezes wide-eyed.',
      stage: (t) => ListenRoom(at('6.mum') + t),
    },
    {
      cue: '6.end',
      zone: 'room',
      grade: 'warm-sunset',
      subjects: [WARDEN_UPPER('mum'), JUKE_BOX],
      ...cam.push({ on: [1.05, 1.45, -0.35], dist: 6.8, to: 6.0, yaw: 10, pitch: 10, fov: 48 }),
      note: 'Warm close push catches Mum reaching down in the silence to drop the green disc back into the jukebox.',
      stage: (t) => ListenRoom(at('6.end') + t),
    },
    {
      cue: '6.sub',
      zone: 'room',
      grade: 'warm-sunset',
      subjects: [KID_FULL, WARDEN_FULL('dad'), WARDEN_FULL('mum')],
      ...cam.orbit({ on: [0.28, 1.28, 0.15], dist: 10.2, distTo: 9.2, yaw: -4, yawTo: 6, pitch: 9, fov: 50 }),
      note: 'Golden-hour family hero shot: Dad taps the laughing kid’s wrist while Mum sways beside the glowing jukebox.',
      stage: (t) => ListenRoom(at('6.sub') + t),
    },
  ],
});
