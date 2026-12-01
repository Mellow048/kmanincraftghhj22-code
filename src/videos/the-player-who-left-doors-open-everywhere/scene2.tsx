import { cam, storyScene } from '../../engine';
import type { Vec3 } from '../../engine';
import {
  DOOR_BOX,
  PLAYER_FULL,
  RainStreaks,
  ramp,
  ServerPlayer,
  SwingingDoor,
} from './kit';
import { at, cottageApproachBully, cottageWalkMilo, timing } from './staging';

const cottageDoor: Vec3 = [0, 0.05, -1.68];

function IronTrap(t: number) {
  const bullyP = ramp(t, 0, at('2.iron') + 0.5, 'linear');
  const bw = cottageApproachBully(bullyP);
  const ironPlaced = t >= at('2.iron') + 0.45;
  const miloP = ramp(t, at('2.nobutton'), at('2.sorry') - at('2.nobutton') + 0.4, 'linear');
  const mw = cottageWalkMilo(miloP);
  const loggedOff = t >= at('2.sorry') + 1.35;

  return (
    <>
      <SwingingDoor key="door" position={cottageDoor} open={0} iron={ironPlaced} />
      {t >= at('2.rain') && <RainStreaks t={t} />}
      {t < at('2.rain') && (
        <>
          <ServerPlayer
            key="bully"
            role="bully"
            nameTag="Efe"
            position={bw.position}
            rotationY={bullyP < 0.95 ? bw.rotationY : 0.35}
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
            position={[1.35 - 0.35 * bullyP, 0.05, -0.75 - 0.65 * bullyP]}
            rotationY={-0.45}
            animation={bullyP < 0.95 ? 'walk' : 'wave'}
            time={t}
            face="angry"
          />
        </>
      )}
      {t >= at('2.nobutton') && !loggedOff && (
        <ServerPlayer
          key="milo"
          role="hero"
          nameTag="Milo"
          tears={t >= at('2.rain') ? 1 : 0}
          badge={t >= at('2.sorry') ? 'broken' : undefined}
          badgePopStart={at('2.sorry')}
          position={mw.position}
          rotationY={miloP < 0.95 ? 0.35 : 0.15}
          animation={miloP < 0.95 ? 'walk' : 'crouch'}
          animDistance={miloP < 0.95 ? mw.animDistance : undefined}
          plantFeet={miloP < 0.95}
          time={t}
          face="sad"
          scale={0.86}
        />
      )}
    </>
  );
}

export const scene2 = storyScene(timing, {
  id: 'scene2',
  title: 'Locked out in the rain',
  shots: [
    {
      cue: '2.bully',
      zone: 'cottage',
      look: 'overworld-sunset',
      grade: 'lantern-story',
      subjects: [PLAYER_FULL('bully'), PLAYER_FULL('kai')],
      ...cam.truck({ on: [-1.1, 1.0, 0.0], by: [0.4, 0, -0.6], dist: 12.8, yaw: -34, pitch: 6, fov: 48 }),
      note: 'Low angled track follows Efe and Kai marching up to Milo’s cozy starter cottage to trap him.',
      stage: (t) => IronTrap(at('2.bully') + t),
    },
    {
      cue: '2.iron',
      zone: 'cottage',
      look: 'overworld-sunset',
      grade: 'lantern-story',
      subjects: [DOOR_BOX('door'), PLAYER_FULL('bully')],
      ...cam.orbit({ on: [-0.5, 1.05, -2.0], dist: 7.2, distTo: 6.4, yaw: 42, yawTo: 20, pitch: 10, fov: 48 }),
      note: 'Side orbit shows Efe smashing the wooden door and slamming a solid grey iron door into Milo’s doorway.',
      stage: (t) => IronTrap(at('2.iron') + t),
    },
    {
      cue: '2.nobutton',
      zone: 'cottage',
      look: 'overworld-night',
      grade: 'moonlight',
      subjects: [DOOR_BOX('door'), PLAYER_FULL('milo')],
      ...cam.push({ on: [-0.8, 1.0, -0.5], dist: 8.8, to: 7.8, yaw: -28, pitch: 12, fov: 50 }),
      note: 'Push in on the blank iron door with zero buttons or levers as Milo walks up and stops.',
      stage: (t) => IronTrap(at('2.nobutton') + t),
    },
    {
      cue: '2.sign',
      zone: 'cottage',
      look: 'overworld-night',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('bully'), PLAYER_FULL('kai')],
      hud: {
        chat: [{ sender: 'Efe', text: 'STAY LOCKED OUT MILO lol', color: '#ff5555' }],
      },
      ...cam.orbit({ on: [0.1, 1.0, -1.8], dist: 8.2, distTo: 7.4, yaw: -22, yawTo: 12, pitch: 8, fov: 48 }),
      note: 'Orbit frames the two bullies mocking Milo as their cruel message lands in global chat.',
      stage: (t) => IronTrap(at('2.sign') + t),
    },
    {
      cue: '2.rain',
      zone: 'cottage',
      look: 'overworld-rain',
      grade: 'moonlight',
      subjects: [PLAYER_FULL('milo'), DOOR_BOX('door')],
      ...cam.crane({ on: [-0.3, 1.0, -1.0], onTo: [-0.1, 1.05, -1.4], dist: 7.6, toDist: 6.8, yaw: 34, fromPitch: 24, toPitch: 14, fov: 48 }),
      note: 'High moody crane looks down through pouring rain at Milo standing alone in front of his locked iron door.',
      stage: (t) => IronTrap(at('2.rain') + t),
    },
    {
      cue: '2.sorry',
      zone: 'cottage',
      look: 'overworld-rain',
      grade: 'moonlight',
      subjects: [DOOR_BOX('door'), { ...PLAYER_FULL('milo'), active: [0, 1.2] }],
      hud: {
        chat: [
          { sender: 'Milo', text: 'im sorry', color: '#d8e4ff' },
          { sender: 'Server', text: 'Milo left the game', color: '#ffdd66' },
        ],
      },
      ...cam.push({ on: [0.0, 1.05, -1.68], dist: 5.0, to: 4.2, yaw: -20, pitch: 6, fov: 46 }),
      note: 'Push in as Milo whispers sorry, a broken heart pops, and he vanishes from the rainy doorway.',
      stage: (t) => IronTrap(at('2.sorry') + t),
    },
  ],
});
