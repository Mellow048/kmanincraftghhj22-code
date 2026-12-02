import type React from 'react';
import { Block, Clouds, Dust, Glow, GodRay, LightPool, SolidBox, Tree, Vox, Zone } from '../../engine';
import type { Vec3 } from '../../engine';
import { DeskSetup } from '../../../Topics/ServerLore';
import { CABIN_SOLIDS, CAVE_SOLIDS, CLINIC_SOLIDS, IRL_SOLIDS, SPAWN_SOLIDS } from './staging';

/** Real Minecraft house with open doorway cutout & interior (front doorway flush at at[2] + depth/2). */
const DoorHouse: React.FC<{
  at: Vec3;
  width?: number;
  depth?: number;
  height?: number;
  wallKind?: 'planks' | 'cobble';
  wallTint: string;
  roofTint: string;
}> = ({ at, width = 5.0, depth = 3.6, height = 3.6, wallKind = 'planks', wallTint, roofTint }) => {
  const halfW = width / 2;
  const halfD = depth / 2;
  const doorW = 1.24;
  const doorH = 2.24;
  const sideW = (width - doorW) / 2;
  const sideCenterX = doorW / 2 + sideW / 2;
  const topH = height - doorH;

  return (
    <group position={at}>
      <Vox kind="darkPlanks" position={[0, 0.04, 0]} size={[width - 0.3, 0.08, depth - 0.3]} tint="#5c422c" />
      <Vox kind={wallKind} position={[0, height / 2, -halfD + 0.15]} size={[width, height, 0.3]} tint={wallTint} />
      <Vox kind={wallKind} position={[-halfW + 0.15, height / 2, 0]} size={[0.3, height, depth]} tint={wallTint} />
      <Vox kind={wallKind} position={[halfW - 0.15, height / 2, 0]} size={[0.3, height, depth]} tint={wallTint} />
      <Vox kind={wallKind} position={[-sideCenterX, height / 2, halfD - 0.15]} size={[sideW, height, 0.3]} tint={wallTint} />
      <Vox kind={wallKind} position={[sideCenterX, height / 2, halfD - 0.15]} size={[sideW, height, 0.3]} tint={wallTint} />
      <Vox kind={wallKind} position={[0, doorH + topH / 2, halfD - 0.15]} size={[doorW, topH, 0.3]} tint={wallTint} />
      {[
        [-halfW + 0.12, halfD - 0.12],
        [halfW - 0.12, halfD - 0.12],
        [-halfW + 0.12, -halfD + 0.12],
        [halfW - 0.12, -halfD + 0.12],
      ].map(([x, z], i) => (
        <Vox key={i} kind="log" position={[x!, height / 2, z!]} size={[0.32, height + 0.08, 0.32]} tint="#4d3420" />
      ))}
      {[-sideCenterX, sideCenterX].map((wx, i) => (
        <group key={i} position={[wx, 1.55, halfD + 0.02]}>
          <Block position={[0, 0, 0]} size={[0.96, 0.92, 0.08]} color="#3a2819" />
          <Block position={[0, 0, 0.03]} size={[0.78, 0.74, 0.04]} color="#6da6cc" />
        </group>
      ))}
      <Vox kind="darkPlanks" position={[0, height + 0.25, 0]} size={[width + 0.6, 0.5, depth + 0.6]} tint={roofTint} />
      <Vox kind="darkPlanks" position={[0, height + 0.72, 0]} size={[width - 0.5, 0.48, depth - 0.4]} tint={roofTint} />
      <Vox kind="darkPlanks" position={[0, height + 1.16, 0]} size={[width - 1.6, 0.44, depth - 1.2]} tint={roofTint} />
    </group>
  );
};

export const World: React.FC = () => (
  <>
    {/* ZONE 1: DEEP DARK MINE TUNNEL */}
    <Zone name="cave">
      {CAVE_SOLIDS.map((s) => (
        <SolidBox key={s.name} name={s.name} position={s.position} size={s.size} />
      ))}
      <Vox kind="stoneBrick" position={[0, -0.25, -2.0]} size={[7.0, 0.5, 16.0]} tint="#464d59" />
      <Vox kind="stoneBrick" position={[0, 4.1, -2.0]} size={[7.0, 0.5, 16.0]} tint="#3b414d" />
      <Vox kind="stoneBrick" position={[-3.2, 2.0, -2.0]} size={[0.6, 4.2, 16.0]} tint="#49515e" />
      <Vox kind="stoneBrick" position={[3.2, 2.0, -2.0]} size={[0.6, 4.2, 16.0]} tint="#49515e" />
      <Vox kind="stoneBrick" position={[0, 2.0, -6.5]} size={[7.0, 4.2, 0.6]} tint="#3d4452" />
      {[-4.2, -1.2, 1.8].map((z) => (
        <group key={z} position={[0, 0, z]}>
          <Vox kind="log" position={[-2.75, 1.9, 0]} size={[0.32, 3.8, 0.32]} tint="#5c3e26" />
          <Vox kind="log" position={[2.75, 1.9, 0]} size={[0.32, 3.8, 0.32]} tint="#5c3e26" />
          <Vox kind="log" position={[0, 3.65, 0]} size={[5.8, 0.32, 0.32]} tint="#5c3e26" />
        </group>
      ))}
      {[
        [-0.3, 1.15, -3.55],
        [0.45, 0.9, -3.55],
        [-2.85, 1.6, -2.2],
        [2.85, 1.3, -1.5],
      ].map(([x, y, z], i) => (
        <group key={i} position={[x!, y!, z!]}>
          <Vox kind="stoneBrick" size={[0.78, 0.78, 0.78]} tint="#586170" />
          <Block position={[0, 0.08, 0.4]} size={[0.24, 0.22, 0.04]} color="#5cf2eb" emissive="#32d6d6" emissiveIntensity={0.65} />
          <Block position={[-0.2, -0.15, 0.4]} size={[0.18, 0.18, 0.04]} color="#5cf2eb" emissive="#32d6d6" emissiveIntensity={0.65} />
        </group>
      ))}
      <directionalLight position={[0, 3.2, 5.0]} color="#a8d8f5" intensity={0.72} />
      <pointLight position={[0, 2.8, -1.5]} color="#68d8f0" intensity={5.0} distance={10} />
      <Glow position={[0, 1.2, -3.2]} size={0.85} color="#58e8e8" opacity={0.18} />
      <GodRay position={[0, 2.6, -3.0]} width={3.4} height={5.2} color="#68dff0" opacity={0.03} />
      <LightPool position={[0, 0.04, -1.2]} width={4.2} depth={6.0} color="#68d6eb" opacity={0.07} />
      <Dust position={[0, 1.6, -1.2]} area={[5, 3, 8]} count={24} size={0.028} color="#9cf0ff" opacity={0.45} />
    </Zone>

    {/* ZONE 2: NOAH'S STARTER CABIN (flush doorway at z = -2.00) */}
    <Zone name="cabin">
      {CABIN_SOLIDS.map((s) => (
        <SolidBox key={s.name} name={s.name} position={s.position} size={s.size} />
      ))}
      <Vox kind="grass" position={[0, -0.5, 0]} size={[80, 1, 80]} />
      <Vox kind="path" position={[0, 0.02, 1.2]} size={[4.2, 0.06, 7.5]} />
      <DoorHouse at={[0, 0, -4.0]} width={6.0} depth={4.0} height={3.8} wallKind="planks" wallTint="#c79b65" roofTint="#5c3624" />
      <Tree position={[-6.8, 0, -3.4]} height={4.4} leaf="#3c7a2c" />
      <Tree position={[6.8, 0, -3.2]} height={4.2} leaf="#478732" />
      <Clouds y={36} center={[0, 0, 0]} />
      <directionalLight position={[2.5, 6.5, 5.5]} color="#c4dcff" intensity={0.62} />
      <pointLight position={[0, 3.8, 2.2]} color="#98d8ff" intensity={4.0} distance={13} />
      <LightPool position={[0, 0.07, -0.4]} width={6.5} depth={5.5} color="#8fe4ff" opacity={0.05} />
      <Dust position={[0, 1.8, -0.6]} area={[12, 3.6, 8]} count={22} size={0.03} color="#cceeff" opacity={0.38} />
    </Zone>

    {/* ZONE 3: SMP SPAWN STREET */}
    <Zone name="spawn">
      {SPAWN_SOLIDS.map((s) => (
        <SolidBox key={s.name} name={s.name} position={s.position} size={s.size} />
      ))}
      <Vox kind="grass" position={[0, -0.5, 0]} size={[90, 1, 80]} />
      <Vox kind="path" position={[0, 0.02, 0.5]} size={[36, 0.06, 4.8]} />
      <DoorHouse at={[-5.6, 0, -4.4]} width={4.8} depth={3.6} height={3.6} wallKind="planks" wallTint="#d1b588" roofTint="#7d3b2b" />
      <DoorHouse at={[0.0, 0, -4.4]} width={5.2} depth={3.6} height={3.9} wallKind="cobble" wallTint="#a1a8b3" roofTint="#335587" />
      <DoorHouse at={[5.6, 0, -4.4]} width={4.8} depth={3.6} height={3.6} wallKind="planks" wallTint="#c79b65" roofTint="#356132" />
      <Tree position={[-11.0, 0, -3.2]} height={4.4} leaf="#3c7a2c" />
      <Tree position={[11.0, 0, -3.0]} height={4.2} leaf="#478732" />
      <Clouds y={38} center={[0, 0, 0]} />
      <directionalLight position={[3, 7, 6]} color="#e6f2ff" intensity={0.82} />
      <pointLight position={[-3.0, 4.2, 2.4]} color="#ffd599" intensity={5.5} distance={14} />
      <pointLight position={[3.0, 4.2, 2.4]} color="#ffd599" intensity={5.5} distance={14} />
      <LightPool position={[0, 0.07, 0.5]} width={14} depth={5.5} color="#ffe8b8" opacity={0.07} />
      <Dust position={[0, 2.0, 0.5]} area={[18, 4, 10]} count={26} size={0.032} color="#fff5d4" opacity={0.42} />
    </Zone>

    {/* ZONE 4: DOCTOR'S CLINIC OFFICE (where Doctor hands Noah his PHOTOPHOBIA / MIGRAINES paper!) */}
    <Zone name="clinic">
      {CLINIC_SOLIDS.map((s) => (
        <SolidBox key={s.name} name={s.name} position={s.position} size={s.size} />
      ))}
      <Block position={[0, -0.15, 0]} size={[8.2, 0.3, 8.2]} color="#dde5ed" />
      <Block position={[0, 2.0, -3.6]} size={[8.2, 4.2, 0.35]} color="#c4d9e8" />
      <Block position={[-4.0, 2.0, 0]} size={[0.35, 4.2, 8.2]} color="#b8cfe0" />
      <Block position={[4.0, 2.0, 0]} size={[0.35, 4.2, 8.2]} color="#b8cfe0" />
      {/* Red medical cross wall sign + clinic desk */}
      <Block position={[0, 2.35, -3.38]} size={[0.9, 0.9, 0.06]} color="#ffffff" />
      <Block position={[0, 2.35, -3.34]} size={[0.56, 0.18, 0.04]} color="#d94848" />
      <Block position={[0, 2.35, -3.34]} size={[0.18, 0.56, 0.04]} color="#d94848" />
      <Vox kind="planks" position={[1.4, 0.45, -2.5]} size={[1.8, 0.9, 0.9]} tint="#9cb0bf" />
      <directionalLight position={[1, 4, 5]} color="#f5faff" intensity={0.85} />
      <pointLight position={[0, 3.2, 0.4]} color="#e8f4ff" intensity={5.0} distance={9} />
    </Zone>

    {/* ZONE 5: IRL BEDROOM DESK (with visible Brightness Slider & warm face key) */}
    <Zone name="irl">
      {IRL_SOLIDS.map((s) => (
        <SolidBox key={s.name} name={s.name} position={s.position} size={s.size} />
      ))}
      <Vox kind="planks" position={[0, -0.2, 0]} size={[9.0, 0.4, 9.0]} tint="#5e4533" />
      <Vox kind="planks" position={[0, 2.0, -3.4]} size={[9.0, 4.2, 0.3]} tint="#333c4d" />
      <Vox kind="planks" position={[4.2, 2.0, 0]} size={[0.3, 4.2, 8.6]} tint="#2c3445" />
      <DeskSetup position={[-1.25, 0, -0.8]} rotationY={Math.PI / 2} screenText="BRIGHTNESS" screenColor="#4bc4e8" clockText="10:15 PM" lampOn={false} />
      <directionalLight position={[-2, 4, 4]} color="#ffecd4" intensity={0.68} />
      <pointLight position={[-0.4, 2.3, 1.2]} color="#ffe0bf" intensity={4.0} distance={8} />
      <LightPool position={[-0.6, 0.04, -0.8]} width={3.2} depth={2.8} color="#70d0f0" opacity={0.05} />
      <Dust position={[-0.6, 1.6, -0.8]} area={[4, 2.8, 4]} count={18} size={0.025} color="#cceeff" opacity={0.35} />
    </Zone>
  </>
);
