import type React from 'react';
import { Block, Vox, clamp01, easings } from '../../engine';
import type { EaseName, ShotSubject, Vec3 } from '../../engine';
import {
  BadgePop,
  ChestGridUI,
  FloatingHeart,
  OpeningChest,
  ServerPlayer,
} from '../../../Topics/ServerLore';

export { BadgePop, ChestGridUI, FloatingHeart, OpeningChest, ServerPlayer };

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

/** 3D Minecraft Diamond Pickaxe. */
export const PickaxeProp: React.FC<{ position: Vec3; swing?: number }> = ({ position, swing = 0 }) => (
  <group position={position} rotation={[0.45 - swing * 1.45, 0.2, -0.22]}>
    <Vox kind="planks" position={[0, 0.28, 0]} size={[0.08, 0.72, 0.08]} tint="#7d532a" />
    <Block position={[0, 0.64, 0]} size={[0.58, 0.11, 0.09]} color="#48e5e0" emissive="#25b8b8" emissiveIntensity={0.28} />
    <Block position={[-0.27, 0.55, 0]} size={[0.11, 0.16, 0.09]} color="#35c9c4" />
    <Block position={[0.27, 0.55, 0]} size={[0.11, 0.16, 0.09]} color="#35c9c4" />
  </group>
);

/** Blazing orange Minecraft torch (used for the cruel 50-torch prank & spawn teardown). */
export const BlazingTorch: React.FC<{ position: Vec3 }> = ({ position }) => (
  <group position={position}>
    <Vox kind="planks" position={[0, 0.22, 0]} size={[0.12, 0.48, 0.12]} tint="#704c27" />
    <Block position={[0, 0.5, 0]} size={[0.16, 0.16, 0.16]} color="#fff0a6" emissive="#ff9922" emissiveIntensity={1.2} />
  </group>
);

/** Calm, gentle cyan-blue Minecraft Soul Lantern (zero glare, soothing glow). */
export const SoulLantern: React.FC<{ position: Vec3 }> = ({ position }) => (
  <group position={position}>
    <Block position={[0, 0.34, 0]} size={[0.08, 0.18, 0.08]} color="#2b3640" />
    <Block position={[0, 0.18, 0]} size={[0.28, 0.32, 0.28]} color="#24303a" />
    <Block position={[0, 0.18, 0]} size={[0.22, 0.22, 0.3]} color="#7ceeff" emissive="#3fd4eb" emissiveIntensity={0.75} />
    <Block position={[0, 0.18, 0]} size={[0.3, 0.22, 0.22]} color="#7ceeff" emissive="#3fd4eb" emissiveIntensity={0.75} />
  </group>
);

/** Smooth stone bottom slab (stops mob spawns without bright light!). */
export const StoneSlab: React.FC<{ position: Vec3; size?: [number, number] }> = ({ position, size = [0.95, 0.95] }) => (
  <group position={position}>
    <Vox kind="stoneBrick" position={[0, 0.12, 0]} size={[size[0], 0.24, size[1]]} tint="#b2bac4" />
    <Block position={[0, 0.245, 0]} size={[size[0] - 0.04, 0.015, size[1] - 0.04]} color="#cfd7e0" />
  </group>
);

/** Flush wooden door inside a DoorHouse doorway. */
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
