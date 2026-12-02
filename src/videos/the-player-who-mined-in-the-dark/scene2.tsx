import { cam, storyScene } from '../../engine';
import {
  BlazingTorch,
  BrightnessBar,
  CABIN_PRANK_TORCHES,
  FlushDoor,
  getPose,
  MedicalPaperHeld,
  PLAYER_FULL,
  PLAYER_UPPER,
  ramp,
  ServerPlayer,
} from './kit';
import { at, cabinApproachBullies, timing } from './staging';

/**
 * 100% PHYSICAL HAND-TO-HAND PAPER TRANSFER (ZERO TELEKINESIS!):
 * Doctor steps forward holding MedicalPaperHeld IN HIS RIGHT HAND (children), Noah steps forward extending his right hand,
 * and when their hands meet, the paper transfers directly into Noah's right hand!
 */
function DoctorClinic(t: number) {
  const stepIn = ramp(t, 0.08, 0.72);
  const transferred = t >= 0.88;
  const docX = 0.85 - 0.36 * stepIn;
  const noahX = -0.82 + 0.34 * stepIn;

  return (
    <>
      <ServerPlayer
        key="doctor"
        role="friendC"
        shirtColor="#f2f6fa"
        nameTag="Doctor"
        position={[docX, 0.04, -0.95]}
        rotationY={-1.35}
        animation={stepIn > 0.05 && stepIn < 0.95 ? 'walk' : 'idle'}
        animDistance={stepIn > 0.05 && stepIn < 0.95 ? stepIn * 0.45 : undefined}
        plantFeet={stepIn > 0.05 && stepIn < 0.95}
        pose={
          stepIn >= 0.95
            ? {
                ...getPose('idle', t),
                bodyPitch: 0.12 * (1 - Number(transferred)),
                armR: [-1.25 + 0.65 * Number(transferred), 0, -0.12],
              }
            : undefined
        }
        time={t}
        face="worried"
      >
        {!transferred ? <MedicalPaperHeld /> : null}
      </ServerPlayer>
      <ServerPlayer
        key="noah"
        role="hero"
        nameTag="Noah"
        position={[noahX, 0.04, -0.92]}
        rotationY={1.35 - 0.85 * Number(transferred)}
        animation={stepIn > 0.05 && stepIn < 0.95 ? 'walk' : 'idle'}
        animDistance={stepIn > 0.05 && stepIn < 0.95 ? stepIn * 0.45 : undefined}
        plantFeet={stepIn > 0.05 && stepIn < 0.95}
        pose={
          stepIn >= 0.95
            ? {
                ...getPose('idle', t),
                armR: [-1.18, 0, -0.12],
                armL: [-0.65 * Number(transferred), 0, 0.12],
              }
            : undefined
        }
        time={t}
        face={transferred ? 'frown' : 'calm'}
      >
        {transferred ? <MedicalPaperHeld /> : null}
      </ServerPlayer>
    </>
  );
}

function NoahIRL(t: number) {
  const isDimming = t >= at('2.dim');
  const dimP = ramp(t, at('2.dim') + 0.15, 1.25);
  const brightLevel = isDimming ? 1.0 - 0.85 * dimP : 0.85 + 0.15 * Math.sin(t * 22);

  return (
    <>
      <pointLight
        position={[-1.05, 2.25, -0.2]}
        color={brightLevel > 0.5 ? '#ffaa44' : '#4bc4e8'}
        intensity={0.8 + brightLevel * 2.8}
        distance={7}
      />
      <BrightnessBar position={[-0.95, 1.78, -0.42]} level={brightLevel} rotationY={-0.68} />
      <ServerPlayer
        key="noah"
        role="hero"
        nameTag="Noah"
        position={[-0.32, 0.02, -0.8]}
        rotationY={-Math.PI / 2 + 0.1 * Math.sin(t * 2.5)}
        animation="sit"
        time={t}
        face={isDimming && dimP > 0.5 ? 'calm' : 'ouch'}
      />
    </>
  );
}

function TorchPrank(t: number) {
  const bullyP = ramp(t, at('2.prank'), at('2.torches') - at('2.prank') + 0.35, 'linear');
  const bw = cabinApproachBullies(bullyP);
  const torchCount =
    t < at('2.torches')
      ? 0
      : t < at('2.flash')
        ? Math.max(4, Math.round(ramp(t, at('2.torches'), 1.5, 'linear') * CABIN_PRANK_TORCHES.length))
        : CABIN_PRANK_TORCHES.length;
  const loggedOff = t >= at('2.sorry') + 1.1;
  const torchLightIntensity = (torchCount / CABIN_PRANK_TORCHES.length) * 24;

  return (
    <>
      {torchCount > 0 && (
        <pointLight position={[0, 2.1, -0.9]} color="#ffba52" intensity={torchLightIntensity} distance={14} />
      )}
      <group key="door" position={[0, 0.04, -2.0]}>
        <FlushDoor position={[0, 0, 0]} open={t >= at('2.torches') ? 0.85 : 0} />
      </group>
      {CABIN_PRANK_TORCHES.slice(0, torchCount).map((pos, i) => (
        <BlazingTorch key={i} position={pos} />
      ))}
      {t < at('2.flash') ? (
        <>
          <ServerPlayer
            key="bully"
            role="bully"
            nameTag="Efe"
            torch
            position={bw.position}
            rotationY={bullyP < 0.95 ? bw.rotationY : Math.PI - 0.5}
            animation={bullyP < 0.95 ? 'walk' : 'reach'}
            animDistance={bullyP < 0.95 ? bw.animDistance : undefined}
            plantFeet={bullyP < 0.95}
            time={t}
            face="angry"
          />
          <ServerPlayer
            key="kai"
            role="griefer"
            nameTag="Kai"
            torch
            position={[1.45, 0.05, -0.75]}
            rotationY={-0.65 + 0.14 * Math.sin(t * 3.5)}
            animation="wave"
            time={t}
            face="angry"
          />
        </>
      ) : !loggedOff ? (
        <ServerPlayer
          key="noah"
          role="hero"
          nameTag="Noah"
          tears={1}
          badge={t >= at('2.sorry') ? 'broken' : undefined}
          badgePopStart={at('2.sorry')}
          position={[0.0, 0.05, -0.55]}
          rotationY={0.2 + 0.15 * Math.sin(t * 4)}
          animation="crouch"
          time={t}
          face="ouch"
        />
      ) : null}
    </>
  );
}

export const scene2 = storyScene(timing, {
  id: 'scene2',
  title: 'Doctor diagnosis, brightness slider, and 24 blazing torches',
  shots: [
    {
      cue: '2.truth',
      zone: 'clinic',
      look: 'town-day',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('noah'), PLAYER_FULL('doctor')],
      ...cam.orbit({ on: [0.02, 1.12, -0.95], dist: 6.4, distTo: 5.4, yaw: 14, yawTo: -6, pitch: 8, fov: 48 }),
      note: 'Doctor in white coat walks forward and physically hands the diagnosis paper hand-to-hand into Noah’s outstretched hand.',
      stage: (t) => DoctorClinic(at('2.truth') + t),
    },
    {
      cue: '2.screen',
      zone: 'irl',
      look: 'lantern-night',
      grade: 'warm-sunset',
      subjects: [PLAYER_UPPER('noah')],
      ...cam.push({ on: [-0.52, 1.15, -0.8], dist: 3.0, to: 2.45, yaw: -52, pitch: 8, fov: 44 }),
      note: 'Harsh maxed orange brightness bar blasts Noah’s wincing ouch face in his bedroom.',
      stage: (t) => NoahIRL(at('2.screen') + t),
    },
    {
      cue: '2.dim',
      zone: 'irl',
      look: 'lantern-night',
      grade: 'moonlight',
      subjects: [PLAYER_UPPER('noah')],
      ...cam.orbit({ on: [-0.62, 1.22, -0.8], dist: 3.8, distTo: 3.2, yaw: -46, yawTo: -32, pitch: 8, fov: 46 }),
      note: 'Visible 3D brightness bar slides from 100% orange down to calm blue 15% as the room dims.',
      stage: (t) => NoahIRL(at('2.dim') + t),
    },
    {
      cue: '2.prank',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('bully'), PLAYER_FULL('kai')],
      ...cam.truck({ on: [-0.3, 1.0, 0.2], by: [0.2, 0, -0.5], dist: 13.0, yaw: -12, pitch: 10, fov: 50 }),
      note: 'At night, Efe and Kai sneak up to Noah’s dark cabin holding blazing torches.',
      stage: (t) => TorchPrank(at('2.prank') + t),
    },
    {
      cue: '2.torches',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'warm-sunset',
      subjects: [PLAYER_FULL('bully'), PLAYER_FULL('kai')],
      ...cam.orbit({ on: [0.15, 1.25, -1.2], dist: 10.6, distTo: 9.6, yaw: 14, yawTo: -8, pitch: 10, fov: 50 }),
      note: 'All 24 blazing torches visibly pack the cabin walls at night, dynamically lighting up the wood.',
      stage: (t) => TorchPrank(at('2.torches') + t),
    },
    {
      cue: '2.flash',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'warm-sunset',
      subjects: [PLAYER_FULL('noah')],
      ...cam.push({ on: [0.0, 1.15, -0.75], dist: 5.8, to: 4.7, yaw: 14, pitch: 8, fov: 46 }),
      note: 'All 24 blazing torches flood Noah’s night cabin in intense amber glare as he crouches crying.',
      stage: (t) => TorchPrank(at('2.flash') + t),
    },
    {
      cue: '2.sorry',
      zone: 'cabin',
      look: 'lantern-night',
      grade: 'warm-sunset',
      subjects: [{ key: 'door', center: [0, 1.0, 0], size: [1.0, 2.0, 0.35] }, { ...PLAYER_FULL('noah'), active: [0, 1.0] }],
      hud: {
        chat: [
          { sender: 'Noah', text: 'i cant see', color: '#ffd6d6' },
          { sender: 'Server', text: 'Noah left the game', color: '#ffdd66' },
        ],
      },
      ...cam.push({ on: [0.0, 1.1, -0.85], dist: 5.8, to: 4.8, yaw: -16, pitch: 8, fov: 46 }),
      note: 'Surrounded by 24 blazing torches at night, Noah types I cannot see and logs off forever.',
      stage: (t) => TorchPrank(at('2.sorry') + t),
    },
  ],
});
