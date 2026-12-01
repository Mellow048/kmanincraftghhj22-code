import type React from 'react';
import { Block, MinecraftAvatar, Vox, clamp01, easings, gaitPose, getPose, kneelPose, walkSegment } from '../../engine';
import type { AnimName, EaseName, ShotSubject, Vec3 } from '../../engine';
import type { FaceName } from '../../engine/face';
import { SoundRings, ease, jolt, pop as packPop, ramp as packRamp } from '../../../Topics/InThisTown';
import { Euler, Quaternion, Vector3 } from 'three';

export { ease, jolt, packPop, packRamp, SoundRings, kneelPose };

export const mix = (a: Vec3, b: Vec3, p: number): Vec3 => [
  a[0] + (b[0] - a[0]) * p,
  a[1] + (b[1] - a[1]) * p,
  a[2] + (b[2] - a[2]) * p,
];

const teal = '#26505e';

const Limb = ({ from, to, width, tint }: { from: Vec3; to: Vec3; width: number; tint: string }) => {
  const v = new Vector3(...to).sub(new Vector3(...from));
  const rot = new Euler().setFromQuaternion(
    new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), v.clone().normalize()),
  );
  return (
    <Vox
      kind="basalt"
      tint={tint}
      position={mix(from, to, 0.5)}
      size={[width, v.length() + 0.12, width]}
      rotation={[rot.x, rot.y, rot.z]}
      tile={0.88}
    />
  );
};

export function Warden({
  position,
  scale = 1,
  yaw = 0,
  yawHead = 0,
  stride = 0,
  crouch = 0,
  reach,
  trade = 0,
  bib,
  coat = teal,
  alert = 0,
  horn = 1,
  hear = -1,
}: {
  position: Vec3;
  scale?: number;
  yaw?: number;
  yawHead?: number;
  stride?: number;
  crouch?: number;
  reach?: Vec3;
  trade?: number;
  bib?: string;
  coat?: string;
  alert?: number;
  horn?: number;
  hear?: number;
}) {
  const base = 1.57 - 0.48 * crouch;
  const step = Math.sin(stride);
  const left: Vec3 = [-0.69, base + 0.4, 0.035];
  const elbow: Vec3 = reach ? [-0.94, base - 0.18, 0.53] : [-0.76, base - 0.23, 0.16 + step * 0.13];
  const end: Vec3 = reach ?? [-0.78, base - 0.82, 0.12 + step * 0.32 + trade * 0.55];
  return (
    <group position={position} scale={scale} rotation={[0, yaw, 0]}>
      {[-1, 1].map((k) => (
        <group key={k} position={[k * 0.3, 0.71, 0]} rotation={[k * step * 0.35 - crouch * 0.24, 0, 0]}>
          <Vox kind="basalt" position={[0, -0.3, 0]} size={[0.38, 0.78, 0.45]} tint={coat} />
          <Vox kind="basalt" position={[0, -0.61, 0.075]} size={[0.41, 0.2, 0.56]} tint="#223640" />
        </group>
      ))}
      <group position={[0, base, 0.32 * crouch]} rotation={[0.39 * crouch, 0, 0]}>
        <Vox kind="basalt" size={[1.18, 1.26, 0.7]} tint={coat} />
        <Vox kind="basalt" position={[0, 0.43, 0]} size={[1.33, 0.28, 0.83]} tint="#416870" />
        <Block
          position={[0, -0.06, 0.359]}
          size={[0.7, 0.62, 0.03]}
          color="#266468"
          emissive="#43d8c5"
          emissiveIntensity={0.22 + 0.95 * alert}
        />
        {[
          [-1, 0.18],
          [-1, -0.03],
          [-1, -0.24],
          [1, 0.18],
          [1, -0.03],
          [1, -0.24],
        ].map(([side, y]) => (
          <Block key={`${side}-${y}`} position={[side * 0.282, y, 0.398]} size={[0.31, 0.094, 0.085]} color="#889c8a" />
        ))}
        {bib && <Vox kind="wool" position={[0, -0.37, 0.382]} size={[0.93, 0.45, 0.095]} tint={bib} tile={0.64} />}
        <group position={[0, 0.99, 0.025]} rotation={[0.12 * crouch, yawHead, 0]}>
          <Vox kind="basalt" size={[0.83, 0.68, 0.72]} tint="#315c64" />
          <Block position={[0, -0.14, 0.365]} size={[0.46, 0.227, 0.061]} color="#101f28" />
          <Block position={[0, 0.225, 0.352]} size={[0.71, 0.17, 0.067]} color="#a7bca0" />
          <Hearing t={hear} />
          {[-1, 1].map((k) => (
            <group key={k} position={[k * 0.408, 0.13, 0]} scale={horn} rotation={[0, 0, k * (0.08 - 0.28 * alert)]}>
              <Block position={[k * 0.12, 0.02, 0]} size={[0.25, 0.19, 0.25]} color="#3c968a" />
              <Block
                position={[k * 0.23, 0.18, 0]}
                size={[0.16, 0.33, 0.22]}
                color="#479489"
                emissive="#35e8cc"
                emissiveIntensity={0.15 + 0.45 * alert}
              />
              <Block position={[k * 0.35, 0.31, 0]} size={[0.29, 0.16, 0.19]} color="#68a199" />
              <Block position={[k * 0.46, 0.44, -0.01]} size={[0.16, 0.19, 0.17]} color="#91bfb2" />
            </group>
          ))}
        </group>
      </group>
      <Limb from={left} to={elbow} width={0.36} tint="#2c5360" />
      <Limb from={elbow} to={end} width={0.31} tint="#355f66" />
      <Vox kind="basalt" position={end} size={[0.35, 0.22, 0.34]} tint="#4c7578" />
      {reach && (
        <Block position={[end[0] + 0.135, end[1] + 0.075, end[2] + 0.06]} size={[0.1, 0.17, 0.22]} color="#5f8b87" />
      )}
      <group position={[0.69, base + 0.43, 0.06]} rotation={[step * 0.3 - trade * 0.96, 0, -0.08]}>
        <Vox kind="basalt" position={[0, -0.45, 0]} size={[0.36, 1.08, 0.37]} tint="#355a66" />
        <Vox kind="basalt" position={[0, -1, 0]} size={[0.35, 0.25, 0.34]} tint="#587e80" />
      </group>
    </group>
  );
}

/** A double cyan sonic outline starts at the Warden's horns when a sound hits. */
function Hearing({ t }: { t: number }) {
  return (
    <>
      {[0, 0.155].flatMap((delay, row) => {
        const u = (t - delay) / 0.34;
        if (u < 0 || u > 1) return [];
        return [-1, 1].flatMap((side) =>
          [
            [0.85, 0.19],
            [0.98, 0.38],
            [0.84, 0.57],
            [1.12, 0.49],
          ].map(([x, y], i) => (
            <Block
              key={`${row}-${side}-${i}`}
              position={[side * (x + 0.28 * u), y + 0.25 * u, 0.29]}
              size={[0.12, 0.12, 0.08]}
              color={row ? '#66f7d2' : '#d8fff4'}
              emissive="#58f0d8"
              emissiveIntensity={0.42}
              opacity={(1 - u) * 0.95}
              castShadow={false}
            />
          )),
        );
      })}
    </>
  );
}

/** Visual ring pulse for the short-short-long motif (wrist tap, jukebox beat, stone knock). */
export function TapPulse({
  at,
  t,
  hits,
  color = '#72f5db',
  reach = 0.65,
}: {
  at: Vec3;
  t: number;
  hits: [number, number, number];
  color?: string;
  reach?: number;
}) {
  return (
    <>
      {hits.map((h, i) => {
        const age = t - h;
        if (age < 0 || age > (i === 2 ? 0.65 : 0.32)) return null;
        return (
          <SoundRings
            key={i}
            position={at}
            t={age * (i === 2 ? 1.15 : 2.1)}
            color={i === 2 ? '#ffe38a' : color}
            reach={i === 2 ? reach * 1.45 : reach}
          />
        );
      })}
    </>
  );
}

export const ramp = (t: number, s: number, d: number, easeName: EaseName = 'linear') => easings[easeName](clamp01((t - s) / Math.max(1e-6, d)));
export const smooth = (t: number, s: number, d: number) => ramp(t, s, d, 'inOutSine');
export const pop = (t: number, s: number, d: number) => ramp(t, s, d, 'outCubic');
export const kick = (t: number, s: number, d: number) => Math.sin(Math.PI * ramp(t, s, d));
export const add = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export const chestMark: Vec3 = [-0.18, 0, -4.24];
export const recordMark: Vec3 = [0.52, 0, -3.05];
export const boyFar: Vec3 = [-0.44, 0.037, -2.42];
export const boyEdge: Vec3 = [-0.69, 0.037, -1.76];
export const ledgeMark: Vec3 = [-1.35, -0.72, -0.16];
export const roomBox: Vec3 = [0.38, 0.53, -0.72];

// Reusable ShotSubject boxes for strict pictureCheck: true across all 68 shots.
export const KID_FULL: ShotSubject = { key: 'kid', center: [0, 0.74, 0], size: [0.62, 1.48, 0.5], body: [0.28, 1.46] };
export const KID_FACE: ShotSubject = { key: 'kid', center: [0, 1.24, 0], size: [0.5, 0.52, 0.46], body: [0.28, 1.46] };
export const WARDEN_FULL = (key: string): ShotSubject => ({
  key,
  center: [0, 1.35, 0],
  size: [1.35, 2.7, 0.9],
  body: [0.58, 2.55],
});
export const WARDEN_UPPER = (key: string): ShotSubject => ({
  key,
  center: [0, 1.85, 0],
  size: [1.4, 1.45, 0.9],
});
export const SPOON_BOX: ShotSubject = { key: 'spoon', center: [0, 0.07, 0], size: [0.2, 0.38, 0.06] };
export const PARCEL_BOX: ShotSubject = { key: 'parcel', center: [0, 0, 0], size: [0.36, 0.32, 0.34] };
export const CHEST_BOX: ShotSubject = { key: 'chest', center: [0, 0.28, 0], size: [0.82, 0.56, 0.66] };
export const DISC_BOX: ShotSubject = { key: 'disc', center: [0, 0, 0], size: [0.4, 0.4, 0.08] };
export const JUKE_BOX: ShotSubject = { key: 'juke', center: [0, 0.26, 0], size: [0.56, 0.52, 0.56] };
export const LEDGE_BOX: ShotSubject = { key: 'ledge', center: [0, 0, 0], size: [0.86, 0.42, 0.78] };
export const LOOSE_BOX: ShotSubject = { key: 'loose', center: [0, 0, 0], size: [0.84, 0.3, 0.68] };

export function Kid({
  at,
  t,
  look,
  yaw = 0,
  anim = 'idle',
  distance,
  carry,
  face = 'calm',
  motion = 0,
  pose,
}: {
  at: Vec3;
  t: number;
  look?: Vec3;
  yaw?: number;
  anim?: AnimName;
  distance?: number;
  carry?: React.ReactNode;
  pose?: ReturnType<typeof getPose>;
  face?: 'calm' | 'wow' | 'uneasy' | 'fear' | 'smile' | 'brave' | 'grin';
  motion?: number;
}) {
  const p = carry && distance != null ? gaitPose(anim === 'run' ? 'run' : 'walk', distance) : undefined;
  return (
    <MinecraftAvatar
      key="kid"
      position={at}
      rotationY={yaw}
      scale={0.81}
      time={t}
      lookAt={look}
      animation={anim}
      plantFeet={distance != null}
      animDistance={distance}
      face={
        (
          {
            calm: 'neutral',
            wow: 'surprised',
            uneasy: 'worried',
            fear: 'scared',
            smile: 'happy',
            brave: 'neutral',
            grin: 'happy',
          } as const
        )[face] as FaceName
      }
      blink
      headRoll={motion * 0.12}
      pose={pose ?? (p ? { ...p, armR: [-1.16, 0, -0.11] } : undefined)}
      arms={carry && !p ? 'hold' : undefined}
      outfit="hoodie"
      colors={{ torso: '#f2b64d', arms: '#c98038', legs: '#3f5a8c' }}
    >
      {carry}
    </MinecraftAvatar>
  );
}

export function Walker({
  a,
  b,
  t,
  start = 0,
  seconds,
  look,
  fast = false,
  carry,
  face,
  motion,
}: {
  a: Vec3;
  b: Vec3;
  t: number;
  start?: number;
  seconds: number;
  look?: Vec3;
  fast?: boolean;
  carry?: React.ReactNode;
  motion?: number;
  face?: 'calm' | 'wow' | 'uneasy' | 'fear' | 'smile' | 'brave' | 'grin';
}) {
  const w = walkSegment(a, b, t, start, start + seconds, { gait: fast ? 'run' : 'walk', ease: 'linear' });
  return Kid({
    at: w.position,
    t,
    yaw: w.rotationY,
    look,
    anim: w.animation,
    distance: w.animation === 'idle' ? undefined : w.animDistance,
    carry,
    face,
    motion,
  });
}

export function Spoon({ at = [0, 0, 0], roll = 0 }: { at?: Vec3; roll?: number } = {}) {
  const rim = Array.from({ length: 14 }, (_, i) => {
    const a = (i * 2 * Math.PI) / 14;
    return [Math.cos(a) * 0.087, Math.sin(a) * 0.119] as const;
  });
  return (
    <group position={at} scale={1.15} rotation={[0, -0.13, roll]}>
      <Block position={[0, 0.158, 0]} size={[0.034, 0.221, 0.025]} color="#d4cebc" />
      <Block position={[0.006, 0.18, 0.013]} size={[0.014, 0.17, 0.009]} color="#fff0c6" />
      <mesh position={[0, 0, -0.008]} scale={[0.088, 0.12, 0.016]}>
        <sphereGeometry args={[1, 12, 6]} />
        <meshStandardMaterial color="#675b50" roughness={1} />
      </mesh>
      <mesh position={[0, 0.002, 0.006]} scale={[0.073, 0.103, 0.011]}>
        <sphereGeometry args={[1, 12, 6]} />
        <meshStandardMaterial color="#b49e7e" roughness={1} />
      </mesh>
      {rim.map(([x, y], i) => (
        <Block
          key={i}
          position={[x, y, 0.018]}
          size={[0.038, 0.033, 0.015]}
          rotation={[0, 0, (-i * Math.PI) / 7]}
          color={i < 7 ? '#fff4cb' : '#d5b98f'}
        />
      ))}
    </group>
  );
}

export function Cup({ at = [0, 0, 0] }: { at?: Vec3 }) {
  return (
    <group position={at}>
      <Vox kind="bricks" position={[0, 0.08, 0]} size={[0.28, 0.16, 0.29]} tint="#a65d4a" tile={0.29} />
      {[
        [-0.13, 0],
        [0.13, 0],
        [0, -0.13],
        [0, 0.13],
      ].map(([x, z], i) => (
        <Block key={i} position={[x, 0.18, z]} size={[i < 2 ? 0.04 : 0.26, 0.22, i < 2 ? 0.26 : 0.04]} color="#bd775d" />
      ))}
      <Block position={[0, 0.113, 0]} size={[0.22, 0.04, 0.22]} color="#694135" />
      <Block position={[0.18, 0.2, 0]} size={[0.095, 0.04, 0.08]} color="#a0604c" />
      <Block position={[0.18, 0.1, 0]} size={[0.095, 0.04, 0.08]} color="#a0604c" />
      <Block position={[0.224, 0.15, 0]} size={[0.04, 0.13, 0.08]} color="#a0604c" />
    </group>
  );
}

export function Parcel({ at = [0, 0, 0] }: { at?: Vec3 }) {
  return (
    <group position={at}>
      <Vox kind="planks" tint="#cc9b5c" size={[0.33, 0.29, 0.31]} tile={0.4} />
      <Vox kind="wool" tint="#e6d0a3" size={[0.063, 0.297, 0.318]} tile={0.42} />
    </group>
  );
}

export function Disc({ at = [0, 0, 0], tilt = 0, spin = 0 }: { at?: Vec3; tilt?: number; spin?: number }) {
  return (
    <group position={at} rotation={[tilt, 0, spin]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.195, 0.195, 0.028, 16]} />
        <meshStandardMaterial color="#1d2529" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0, 0.017]}>
        <ringGeometry args={[0.105, 0.125, 16]} />
        <meshStandardMaterial color="#586663" roughness={0.85} />
      </mesh>
      <Block position={[0, 0, 0.018]} size={[0.12, 0.12, 0.014]} color="#8ad158" emissive="#5ea834" emissiveIntensity={0.35} />
      <Block position={[0.018, 0.022, 0.026]} size={[0.038, 0.038, 0.01]} color="#f4f0a4" />
    </group>
  );
}

export function Juke({ at = [0, 0, 0], t = 0, play = false }: { at?: Vec3; t?: number; play?: boolean }) {
  return (
    <group position={at}>
      <Vox kind="darkPlanks" size={[0.53, 0.46, 0.53]} position={[0, 0.23, 0]} tint="#94553c" tile={0.52} />
      <Block position={[0, 0.465, 0]} size={[0.51, 0.019, 0.49]} color="#b87a58" />
      <Block position={[0, 0.478, 0]} size={[0.37, 0.013, 0.056]} color="#241d20" />
      <Block position={[0, 0.24, 0.269]} size={[0.37, 0.24, 0.014]} color="#5c3c34" />
      {[-0.125, 0, 0.125].map((x) => (
        <Block key={x} position={[x, 0.24, 0.28]} size={[0.047, 0.18, 0.015]} color="#27252b" />
      ))}
      {play &&
        [0, 1, 2].map((i) => {
          const u = (t * 1.48 + i * 0.33) % 1;
          const x = Math.sin(t * 3.1 + i * 2.1) * 0.26;
          return (
            <group key={i} position={[x, 0.56 + 0.88 * u, 0.03]} rotation={[0, 0, x]}>
              <Block
                position={[0, 0, 0]}
                size={[0.105, 0.08, 0.028]}
                color={i === 2 ? '#ffe38a' : '#a3eb84'}
                emissive={i === 2 ? '#e6b84c' : '#6ec758'}
                emissiveIntensity={0.65}
                opacity={1 - u}
              />
              <Block position={[0.044, 0.09, 0]} size={[0.03, 0.17, 0.028]} color="#c4f29e" opacity={1 - u} />
              <Block position={[0.09, 0.155, 0]} size={[0.11, 0.036, 0.028]} color="#c4f29e" opacity={1 - u} />
            </group>
          );
        })}
    </group>
  );
}

export function Chest({ position = chestMark, open = 0 }: { position?: Vec3; open?: number }) {
  return (
    <group position={position}>
      <Vox kind="planks" size={[0.78, 0.37, 0.63]} position={[0, 0.185, 0]} tint="#b57a50" tile={0.68} />
      <Block position={[0, 0.374, 0]} size={[0.67, 0.018, 0.5]} color="#211e25" />
      <group position={[0, 0.376, -0.3]} rotation={[-open, 0, 0]}>
        <Vox kind="darkPlanks" size={[0.81, 0.15, 0.64]} position={[0, 0.075, 0.307]} tint="#996144" tile={0.61} />
        <Block position={[0, 0.046, 0.636]} size={[0.136, 0.149, 0.048]} color="#f0c47e" />
        <Block
          position={[0.103, 0.06, 0.653]}
          size={[0.095, 0.058, 0.03]}
          color="#8ee058"
          emissive="#64b83b"
          emissiveIntensity={0.55}
        />
      </group>
    </group>
  );
}

export function Chip({ at, wide = false }: { at: Vec3; wide?: boolean }) {
  return <Vox kind="stoneBrick" tint="#666b6e" position={at} size={wide ? [0.7, 0.24, 0.62] : [0.11, 0.09, 0.13]} tile={0.72} />;
}
