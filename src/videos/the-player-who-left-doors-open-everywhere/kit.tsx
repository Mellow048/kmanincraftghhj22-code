import type React from 'react';
import { Block, Vox, clamp01, easings, kneelPose } from '../../engine';
import type { EaseName, ShotSubject, Vec3 } from '../../engine';
import {
  BadgePop,
  ChestGridUI,
  FloatingHeart,
  OpeningChest,
  ServerPlayer,
} from '../../../Topics/ServerLore';
import { SoundRings, Zombie } from '../../../Topics/InThisTown';

export { BadgePop, ChestGridUI, FloatingHeart, OpeningChest, ServerPlayer, SoundRings, Zombie, kneelPose };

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

export const DOOR_BOX = (key: string): ShotSubject => ({
  key,
  center: [0, 1.0, 0],
  size: [1.05, 2.0, 0.35],
});

export const CHEST_BOX: ShotSubject = {
  key: 'chest',
  center: [0, 0.45, 0],
  size: [1.0, 0.9, 0.95],
};

/** Interactive Minecraft wooden or iron door that visibly swings open on hinges! */
export const SwingingDoor: React.FC<{
  position: Vec3;
  open?: number;
  iron?: boolean;
  plate?: boolean;
  platePressed?: number;
}> = ({ position, open = 0, iron = false, plate = false, platePressed = 0 }) => {
  const angle = -open * 1.42;
  return (
    <group position={position}>
      {/* Door frame posts */}
      <Vox kind="log" position={[-0.56, 1.05, 0]} size={[0.16, 2.1, 0.22]} tint="#5c4028" />
      <Vox kind="log" position={[0.56, 1.05, 0]} size={[0.16, 2.1, 0.22]} tint="#5c4028" />
      <Vox kind="log" position={[0, 2.12, 0]} size={[1.28, 0.18, 0.24]} tint="#5c4028" />
      {/* Hinged door leaf */}
      <group position={[-0.46, 0, 0]} rotation={[0, angle, 0]}>
        <Vox
          kind={iron ? 'stoneBrick' : 'planks'}
          position={[0.46, 1.0, 0]}
          size={[0.92, 1.96, 0.12]}
          tint={iron ? '#cfd6de' : '#a86e3b'}
        />
        {/* Door window cutouts / panels */}
        <Block position={[0.46, 1.48, 0.068]} size={[0.54, 0.46, 0.02]} color={iron ? '#47525e' : '#4a311c'} />
        <Block position={[0.46, 0.56, 0.068]} size={[0.54, 0.54, 0.02]} color={iron ? '#9ba6b2' : '#80522b'} />
        <Block position={[0.8, 0.96, 0.075]} size={[0.1, 0.14, 0.04]} color={iron ? '#404954' : '#3d2817'} />
      </group>
      {/* Optional wooden pressure plates outside & inside */}
      {plate && (
        <>
          <Vox
            kind="planks"
            position={[0, 0.04 - 0.025 * platePressed, 0.72]}
            size={[0.84, 0.06, 0.84]}
            tint={platePressed > 0.3 ? '#f0c975' : '#c99352'}
          />
          <Vox
            kind="planks"
            position={[0, 0.04, -0.72]}
            size={[0.84, 0.06, 0.84]}
            tint="#c99352"
          />
        </>
      )}
    </group>
  );
};

/** Falling rain streaks for the heartbreak beat outside Milo's locked cottage. */
export const RainStreaks: React.FC<{ t: number }> = ({ t }) => (
  <group>
    {Array.from({ length: 28 }, (_, i) => {
      const x = -4.5 + ((i * 37) % 90) * 0.1;
      const z = -2.5 + ((i * 53) % 60) * 0.1;
      const y = 4.8 - ((t * 6.5 + i * 0.43) % 4.8);
      return (
        <Block
          key={i}
          position={[x, y, z]}
          size={[0.028, 0.38, 0.028]}
          color="#9cc6f0"
          opacity={0.55}
          castShadow={false}
        />
      );
    })}
  </group>
);
