import type React from 'react';
import { useMemo } from 'react';
import { Block, Vox, clamp01, easings, getPose, wordTexture } from '../../engine';
import type { EaseName, Pose, ShotSubject, Vec3 } from '../../engine';
import {
  BadgePop,
  ChestGridUI,
  FloatingHeart,
  OpeningChest,
  ServerPlayer,
} from '../../../Topics/ServerLore';

export { BadgePop, ChestGridUI, FloatingHeart, OpeningChest, ServerPlayer, getPose };

export const ramp = (t: number, s: number, d: number, e: EaseName = 'inOutSine') =>
  easings[e](clamp01((t - s) / Math.max(1e-6, d)));

export const kick = (t: number, s: number, d: number) => Math.sin(Math.PI * ramp(t, s, d, 'linear'));

export const PLAYER_FULL = (key: string): ShotSubject => ({
  key,
  center: [0, 0.9, 0],
  size: [0.7, 1.8, 0.55],
  body: [0.3, 1.75],
});

export const PLAYER_UPPER = (key: string): ShotSubject => ({
  key,
  center: [0, 1.32, 0],
  size: [0.62, 0.85, 0.5],
});

export const PROP_BOX = (key: string): ShotSubject => ({
  key,
  center: [0, 0.6, 0],
  size: [1.0, 1.2, 1.0],
});

export const CHEST_BOX: ShotSubject = {
  key: 'chest',
  center: [0, 0.45, 0],
  size: [1.0, 0.9, 0.95],
};

/**
 * 100% HAND-MOUNTED PROPS (parented directly to MinecraftAvatar right-hand bone via `children`!).
 * Zero floating, zero telekinesis, moves rigidly with every arm swing and crouch!
 */
export const PickaxeHeld: React.FC = () => (
  <group position={[0, -0.02, 0.14]} rotation={[1.25, 0, 0]}>
    <Vox kind="planks" position={[0, 0.24, 0]} size={[0.075, 0.68, 0.075]} tint="#7d532a" />
    <Block position={[0, 0.58, 0.04]} size={[0.09, 0.11, 0.54]} color="#48e5e0" emissive="#25b8b8" emissiveIntensity={0.28} />
    <Block position={[0, 0.5, 0.28]} size={[0.09, 0.16, 0.11]} color="#35c9c4" />
    <Block position={[0, 0.5, -0.2]} size={[0.09, 0.16, 0.11]} color="#35c9c4" />
  </group>
);

/** Full-body kinetic mining pose (torso twist + forward lean + knee dip + full overhead pickaxe swing!). */
export function miningPose(t: number, period = 0.72): Pose {
  const phase = (t % period) / period;
  // Wind up smoothly (0 -> 0.55), snap strike down (0.55 -> 0.8), recoil (0.8 -> 1.0)
  const strike = phase < 0.55 ? -phase / 0.55 : phase < 0.8 ? -1 + ((phase - 0.55) / 0.25) * 1.9 : 0.9 - ((phase - 0.8) / 0.2) * 0.9;
  return {
    ...getPose('idle', t),
    bodyPitch: 0.18 + 0.22 * Math.max(0, strike),
    bodyRoll: -0.14 * strike,
    armR: [-1.45 + 1.05 * strike, 0.15 * strike, -0.15],
    armL: [-0.55 - 0.25 * strike, 0, 0.18],
    legL: [0.18 * Math.max(0, strike), 0, 0],
    legR: [-0.14 * Math.max(0, strike), 0, 0],
  };
}

/** Readable 3D Medical Diagnosis Paper held directly in hand (`children`). */
export const MedicalPaperHeld: React.FC<{ rotationY?: number }> = ({ rotationY = 0 }) => {
  const titleTex = useMemo(() => wordTexture('DIAGNOSIS'), []);
  const condTex = useMemo(() => wordTexture('MIGRAINES'), []);
  return (
    <group position={[0.02, -0.02, 0.22]} rotation={[0.95, rotationY, 0]}>
      <Block position={[0, 0, 0]} size={[0.42, 0.52, 0.02]} color="#f5f3ea" />
      <Block position={[0, 0.2, 0.012]} size={[0.34, 0.045, 0.008]} color="#d94848" />
      <mesh position={[0, 0.1, 0.014]}>
        <planeGeometry args={[0.32, 0.068]} />
        <meshBasicMaterial map={titleTex} color="#1f2937" transparent alphaTest={0.5} />
      </mesh>
      <mesh position={[0, -0.02, 0.014]}>
        <planeGeometry args={[0.32, 0.072]} />
        <meshBasicMaterial map={condTex} color="#b91c1c" transparent alphaTest={0.5} />
      </mesh>
      <Block position={[0, -0.13, 0.012]} size={[0.28, 0.022, 0.006]} color="#64748b" />
    </group>
  );
};

/** Smooth stone slab held directly in the builder's hand (`children`). */
export const StoneSlabHeld: React.FC = () => (
  <group position={[0, -0.04, 0.24]}>
    <Vox kind="stoneBrick" position={[0, 0, 0]} size={[0.48, 0.18, 0.48]} tint="#b2bac4" />
    <Block position={[0, 0.095, 0]} size={[0.44, 0.015, 0.44]} color="#cfd7e0" />
  </group>
);

/** Calm blue Soul Lantern held directly in the builder's hand (`children`). */
export const SoulLanternHeld: React.FC = () => (
  <group position={[0, -0.12, 0.16]}>
    <Block position={[0, 0.12, 0]} size={[0.06, 0.14, 0.06]} color="#2b3640" />
    <Block position={[0, 0, 0]} size={[0.24, 0.28, 0.24]} color="#24303a" />
    <Block position={[0, 0, 0]} size={[0.18, 0.18, 0.26]} color="#7ceeff" emissive="#3fd4eb" emissiveIntensity={0.85} />
    <Block position={[0, 0, 0]} size={[0.26, 0.18, 0.18]} color="#7ceeff" emissive="#3fd4eb" emissiveIntensity={0.85} />
  </group>
);

/** 3D Visible Monitor Brightness Slider Bar (100% orange -> 15% calm dim blue!). */
export const BrightnessBar: React.FC<{ position: Vec3; level: number; rotationY?: number }> = ({
  position,
  level,
  rotationY = -0.68,
}) => {
  const pct = Math.max(0.12, Math.min(1, level));
  const barW = 0.88 * pct;
  const col = pct > 0.5 ? '#ffaa33' : '#4bc4e8';
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <Block position={[0, 0, 0]} size={[0.98, 0.18, 0.03]} color="#161b24" />
      <Block
        position={[-0.44 + barW / 2, 0, 0.02]}
        size={[barW, 0.1, 0.02]}
        color={col}
        emissive={col}
        emissiveIntensity={0.45 + 0.65 * pct}
      />
      <Block position={[-0.44 + barW, 0, 0.035]} size={[0.08, 0.16, 0.03]} color="#ffffff" />
    </group>
  );
};

export const DizzyStars: React.FC<{ position: Vec3; t: number }> = ({ position, t }) => (
  <group position={position} rotation={[0, t * 5.5, 0]}>
    {[0, 1, 2].map((i) => {
      const a = (i * Math.PI * 2) / 3;
      return (
        <Block
          key={i}
          position={[Math.cos(a) * 0.38, 0.06 * Math.sin(t * 8 + i), Math.sin(a) * 0.38]}
          size={[0.1, 0.1, 0.1]}
          color="#ffe047"
          emissive="#ffca28"
          emissiveIntensity={0.85}
        />
      );
    })}
  </group>
);

export const CABIN_PRANK_TORCHES: Vec3[] = [
  [-2.5, 1.4, -1.86], [-1.7, 1.4, -1.86], [-0.9, 1.4, -1.86], [0.9, 1.4, -1.86], [1.7, 1.4, -1.86], [2.5, 1.4, -1.86],
  [-2.5, 2.3, -1.86], [-1.7, 2.3, -1.86], [-0.9, 2.3, -1.86], [0.9, 2.3, -1.86], [1.7, 2.3, -1.86], [2.5, 2.3, -1.86],
  [-2.5, 3.1, -1.86], [-1.2, 3.1, -1.86], [0.0, 3.1, -1.86], [1.2, 3.1, -1.86], [2.5, 3.1, -1.86],
  [-1.6, 0.1, -1.2], [1.6, 0.1, -1.2], [-1.1, 0.1, -0.5], [1.1, 0.1, -0.5], [-2.2, 0.1, -0.8], [2.2, 0.1, -0.8], [0.0, 2.55, -1.86],
];

export const BlazingTorch: React.FC<{ position: Vec3 }> = ({ position }) => (
  <group position={position}>
    <Vox kind="planks" position={[0, 0.22, 0]} size={[0.12, 0.48, 0.12]} tint="#704c27" />
    <Block position={[0, 0.5, 0]} size={[0.16, 0.16, 0.16]} color="#fff2a8" emissive="#ff9922" emissiveIntensity={1.2} />
  </group>
);

export const SmashEmbers: React.FC<{ position: Vec3; age: number }> = ({ position, age }) => {
  if (age <= 0 || age > 0.75) return null;
  const u = age / 0.75;
  return (
    <group position={position}>
      {[
        [-0.4, 0.7, 0.3], [0.4, 0.85, 0.35], [-0.2, 1.0, 0.45], [0.25, 0.55, 0.4],
      ].map(([vx, vy, vz], i) => (
        <Block
          key={i}
          position={[vx * u, vy * u - 1.4 * u * u, vz * u]}
          rotation={[u * 6 + i, u * 5, 0]}
          size={[0.11, 0.11, 0.11]}
          color={i % 2 ? '#ffaa33' : '#704c27'}
          emissive={i % 2 ? '#ff8800' : '#000000'}
          emissiveIntensity={i % 2 ? 0.9 : 0}
          opacity={1 - u}
        />
      ))}
    </group>
  );
};

export const SoulLantern: React.FC<{ position: Vec3 }> = ({ position }) => (
  <group position={position}>
    <Block position={[0, 0.34, 0]} size={[0.08, 0.18, 0.08]} color="#2b3640" />
    <Block position={[0, 0.18, 0]} size={[0.28, 0.32, 0.28]} color="#24303a" />
    <Block position={[0, 0.18, 0]} size={[0.22, 0.22, 0.3]} color="#7ceeff" emissive="#3fd4eb" emissiveIntensity={0.75} />
    <Block position={[0, 0.18, 0]} size={[0.3, 0.22, 0.22]} color="#7ceeff" emissive="#3fd4eb" emissiveIntensity={0.75} />
  </group>
);

export const StoneSlab: React.FC<{ position: Vec3; size?: [number, number] }> = ({ position, size = [0.95, 0.95] }) => (
  <group position={position}>
    <Vox kind="stoneBrick" position={[0, 0.12, 0]} size={[size[0], 0.24, size[1]]} tint="#b2bac4" />
    <Block position={[0, 0.245, 0]} size={[size[0] - 0.04, 0.015, size[1] - 0.04]} color="#cfd7e0" />
  </group>
);

export const FlushDoor: React.FC<{ position: Vec3; open?: number }> = ({ position, open = 0 }) => (
  <group position={position}>
    <Vox kind="log" position={[-0.58, 1.08, 0]} size={[0.16, 2.16, 0.28]} tint="#523722" />
    <Vox kind="log" position={[0.58, 1.08, 0]} size={[0.16, 2.16, 0.28]} tint="#523722" />
    <Vox kind="log" position={[0, 2.18, 0]} size={[1.32, 0.18, 0.3]} tint="#523722" />
    <group position={[-0.48, 0, 0]} rotation={[0, open * 1.4, 0]}>
      <Vox kind="planks" position={[0.48, 1.02, 0]} size={[0.96, 2.04, 0.12]} tint="#a66c3a" />
      <Block position={[0.48, 1.52, 0.068]} size={[0.56, 0.48, 0.02]} color="#3d2716" />
      <Block position={[0.82, 0.98, 0.075]} size={[0.1, 0.14, 0.04]} color="#2d1c0f" />
    </group>
  </group>
);
