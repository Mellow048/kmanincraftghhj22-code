import { Block, Vox } from '../../engine';
import type { Vec3 } from '../../engine';
import { add, Chip, kick } from './kit';

export const approach: Vec3 = [1.52, 0.04, 1.24];
export const dropOff: Vec3 = [1.82, 0.04, 0.99];
export const chestSide: Vec3 = [0.32, 0.04, -3.45];
export const homeSide: Vec3 = [0.36, 0.038, 2.48];
export const bare: Vec3 = [-0.15, 0.02, -2.89];
export const danger: Vec3 = [0.41, -0.1, -0.29];

export function Loose({ position = danger, age = -1, slip = 0, chip = -1 }: { position?: Vec3; age?: number; slip?: number; chip?: number }) {
  return (
    <group position={add(position, [0.05 * slip, -0.07 * slip - Math.min(6, Math.max(0, age) ** 2 * 5.7), -0.04 * slip])}>
      <group
        rotation={[0.06 * slip + Math.min(2, Math.max(0, age) * 2.8), 0, 0.12 * slip]}
      >
        <Vox kind="stoneBrick" tint="#827e87" size={[0.81, 0.245, 0.65]} tile={0.7} />
        <Block position={[0.105, 0.128, -0.07]} size={[0.029, 0.013, 0.27]} color="#2a2f36" />
        <Block position={[0.03, 0.128, 0.066]} size={[0.186, 0.01, 0.025]} color="#2a2f36" />
        <Block position={[-0.06, 0.128, 0.13]} size={[0.028, 0.013, 0.13]} color="#2a2f36" />
      </group>
      {chip >= 0 &&
        chip < 1.25 &&
        Array.from({ length: 4 }, (_, i) => (
          <group
            key={i}
            rotation={[chip * 3, chip * (i + 2), 0]}
            position={[-0.02 - 0.81 * chip - i * 0.075, -0.08 - Math.min(5, chip * chip * 5), -0.38 - i * 0.09]}
          >
            <Chip at={[0, 0, 0]} />
          </group>
        ))}
    </group>
  );
}

export function Signal({ age = -1, reverse = false }: { age?: number; reverse?: boolean }) {
  return (
    <group key="signal">
      {Array.from({ length: 29 }, (_, i) => {
        const n = i / 28;
        const z = -3 + n * 5.7;
        const x = -0.15 + (0.61 + Math.sin(n * 5) * 0.34) * n;
        const flight = reverse ? 1 - n : n;
        const pulse = kick(age, flight * 1.45, 0.42);
        const tread = z > -1.7 && z < 0.23;
        return (
          <Block
            key={i}
            position={[tread ? 1.52 + Math.cos(i * 2) * 0.13 : x + Math.cos(i * 2) * 0.13, tread ? 0.041 : 0.035, z]}
            size={[0.105 + (i % 3) * 0.028, 0.048, 0.13]}
            color={pulse > 0.1 ? '#c6ffeb' : '#3d7069'}
            emissive="#4bf2ca"
            emissiveIntensity={0.14 + 1.85 * pulse}
          />
        );
      })}
    </group>
  );
}
