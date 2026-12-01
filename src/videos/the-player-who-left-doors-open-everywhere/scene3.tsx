import { cam, storyScene } from '../../engine';
import { PLAYER_FULL, PLAYER_UPPER, ramp, ServerPlayer, SwingingDoor } from './kit';
import { at, hospitalWalkMilo, timing } from './staging';

function OwnerWhisper(t: number) {
  const step = ramp(t, 0, 1.5);
  return (
    <>
      <SwingingDoor key="door" position={[0, 0.05, -1.68]} open={0} iron />
      <ServerPlayer
        key="owner"
        role="owner"
        nameTag="Owner"
        crown
        position={[0.2 - 0.35 * step, 0.05, 0.4 - 0.55 * step]}
        rotationY={0.22}
        animation={step < 0.85 ? 'walk' : 'talk'}
        time={t}
        face="worried"
      />
    </>
  );
}

function SisterAtDesk(t: number) {
  const lean = ramp(t, 0, 4.6);
  // DeskSetup is at [-1.25, 0, -0.8] rotated +PI/2 -> chair sits at [-0.43, 0, -0.8] facing -X toward monitor!
  return (
    <ServerPlayer
      key="sister"
      role="mom"
      nameTag="Milo's Sister"
      position={[-0.43, 0.02, -0.8]}
      rotationY={-Math.PI / 2 + 0.08 * Math.sin(lean * Math.PI)}
      animation="sit"
      time={t}
      face="sad"
    />
  );
}

function HospitalScene(t: number) {
  const walkP = ramp(t, 0, at('3.help') - at('3.hosp') + 1.5, 'linear');
  const w = hospitalWalkMilo(walkP);
  return (
    <ServerPlayer
      key="milo"
      role="hero"
      nameTag="Milo (8)"
      tears={t >= at('3.hall') && t < at('3.why') ? 0.7 : 0}
      position={w.position}
      rotationY={0.18 * Math.sin(t * 1.4)}
      animation={walkP < 0.95 ? 'walk' : 'idle'}
      animDistance={walkP < 0.95 ? w.animDistance : undefined}
      plantFeet={walkP < 0.95}
      time={t}
      face={t >= at('3.why') ? 'neutral' : 'sad'}
      scale={0.82}
    />
  );
}

export const scene3 = storyScene(timing, {
  id: 'scene3',
  title: 'The real-world secret',
  shots: [
    {
      cue: '3.owner',
      zone: 'cottage',
      look: 'overworld-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('owner')],
      hud: {
        chat: [{ sender: 'Owner', text: 'hey Milo, why all the doors?', color: '#9bf5ff', whisper: true }],
      },
      ...cam.push({ on: [0.0, 1.05, 0.1], dist: 4.8, to: 4.1, yaw: 24, pitch: 8, fov: 46 }),
      note: 'Front push-in on the Owner stepping up to Milo’s cottage and sending a gentle whisper.',
      stage: (t) => OwnerWhisper(at('3.owner') + t),
    },
    {
      cue: '3.desk',
      zone: 'irl',
      look: 'overworld-night',
      grade: 'lantern-story',
      subjects: [PLAYER_UPPER('sister')],
      ...cam.orbit({ on: [-0.58, 1.15, -0.8], dist: 4.0, distTo: 3.45, yaw: 16, yawTo: 30, pitch: 10, fov: 46 }),
      note: 'Front-side IRL camera sees Milo’s sister seated properly in the desk chair facing the glowing WHISPER monitor.',
      stage: (t) => SisterAtDesk(at('3.desk') + t),
    },
    {
      cue: '3.reply',
      zone: 'irl',
      look: 'overworld-night',
      grade: 'lantern-story',
      subjects: [PLAYER_UPPER('sister')],
      hud: {
        chat: [{ sender: 'Milo', text: 'hi this is his sister... hes not home', color: '#ffd9a8', whisper: true }],
      },
      ...cam.push({ on: [-0.72, 1.18, -0.8], dist: 3.1, to: 2.65, yaw: 12, pitch: 8, fov: 44 }),
      note: 'Tighter side push catches the sister’s worried face illuminated by the monitor as her whisper arrives.',
      stage: (t) => SisterAtDesk(at('3.reply') + t),
    },
    {
      cue: '3.hosp',
      zone: 'hospital',
      look: 'town-day',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('milo')],
      ...cam.truck({ on: [0.0, 0.9, -2.8], by: [0, 0, 1.2], dist: 6.4, yaw: 4, pitch: 8, fov: 48 }),
      note: 'Softly lit hospital corridor tracks eight-year-old Milo walking slowly past the ward bed toward the camera.',
      stage: (t) => HospitalScene(at('3.hosp') + t),
    },
    {
      cue: '3.hall',
      zone: 'hospital',
      look: 'town-day',
      grade: 'moonlight',
      subjects: [PLAYER_UPPER('milo')],
      ...cam.push({ on: [0.0, 1.1, -1.0], dist: 5.4, to: 4.7, yaw: -4, pitch: 6, fov: 48 }),
      note: 'Intimate push into Milo’s sad face inside the quiet hospital ward after surgery.',
      stage: (t) => HospitalScene(at('3.hall') + t),
    },
    {
      cue: '3.why',
      zone: 'hospital',
      look: 'town-day',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('milo')],
      ...cam.orbit({ on: [0.0, 0.95, -0.2], dist: 5.2, distTo: 4.6, yaw: 14, yawTo: -10, pitch: 8, fov: 48 }),
      note: 'Orbit around Milo in the hospital hall as we learn opening Minecraft doors stopped him feeling trapped.',
      stage: (t) => HospitalScene(at('3.why') + t),
    },
    {
      cue: '3.help',
      zone: 'hospital',
      look: 'town-day',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('milo')],
      hud: {
        chat: [{ sender: 'Milo', text: 'he opens doors so nobody gets stuck', color: '#a8ffcf', whisper: true }],
      },
      ...cam.crane({ on: [0.0, 0.95, 0.4], onTo: [0.0, 1.15, 0.6], dist: 4.5, toDist: 3.9, yaw: 10, fromPitch: 12, toPitch: 6, fov: 46 }),
      note: 'Crane softens on Milo as the sister’s final whisper reframes every open door as an act of kindness.',
      stage: (t) => HospitalScene(at('3.help') + t),
    },
  ],
});
