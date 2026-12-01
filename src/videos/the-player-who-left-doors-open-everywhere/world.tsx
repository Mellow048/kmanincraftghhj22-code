import type React from 'react';
import { Bed, Block, Clouds, Dust, Glow, GodRay, LightPool, SolidBox, Tree, Vox, Zone } from '../../engine';
import { Hut, LampPost } from '../../../Topics/InThisTown';
import { DeskSetup, HospitalCorridor } from '../../../Topics/ServerLore';
import { COTTAGE_SOLIDS, HOSPITAL_SOLIDS, IRL_SOLIDS, SPAWN_SOLIDS } from './staging';

export const World: React.FC = () => (
  <>
    <Zone name="spawn">
      {SPAWN_SOLIDS.map((s) => (
        <SolidBox key={s.name} name={s.name} position={s.position} size={s.size} />
      ))}
      <Vox kind="grass" position={[0, -0.5, 0]} size={[90, 1, 80]} />
      <Vox kind="path" position={[0, 0.02, 1.3]} size={[36, 0.06, 4.4]} />
      {/* Three colourful SMP spawn houses (unlit windows so daytime frames stay crisp with zero glare) */}
      <Hut at={[-5.4, 0, -5.2]} w={5.2} h={3.8} tint="#d8c39b" roof="#8a3f2d" windows={[-1.4, 1.4]} />
      <Hut at={[0.4, 0, -5.2]} w={5.6} h={4.1} wall="cobble" tint="#b5b2ba" roof="#3d6199" windows={[-1.5, 1.5]} />
      <Hut at={[6.2, 0, -5.2]} w={5.2} h={3.8} tint="#cfa66d" roof="#3f6e3a" windows={[-1.4, 1.4]} />
      {/* Cozy lamp posts & oak trees */}
      <LampPost position={[-7.8, 0, 3.8]} seed={1} />
      <LampPost position={[7.8, 0, 3.8]} seed={3} />
      {[
        [-11.5, -3.5, 4.4],
        [11.5, -3.0, 4.2],
        [-9.5, 6.5, 4.0],
        [9.5, 6.2, 4.5],
      ].map(([x, z, h], i) => (
        <Tree key={i} position={[x, 0, z]} height={h} leaf={i % 2 ? '#3e7f2d' : '#4d9135'} />
      ))}
      <Clouds y={38} center={[0, 0, 0]} />
      <LightPool position={[0, 0.07, 1.2]} width={12} depth={6} color="#ffe8b8" opacity={0.05} />
      <Dust position={[0, 2.0, 1.0]} area={[18, 4, 10]} count={28} size={0.035} color="#fff5d4" opacity={0.42} />
    </Zone>

    <Zone name="cottage">
      {COTTAGE_SOLIDS.map((s) => (
        <SolidBox key={s.name} name={s.name} position={s.position} size={s.size} />
      ))}
      <Vox kind="grass" position={[0, -0.5, 0]} size={[80, 1, 80]} />
      <Vox kind="path" position={[0, 0.02, 0.4]} size={[4.2, 0.06, 9.0]} />
      {/* Milo's warm oak starter cottage */}
      <Hut at={[0, 0, -4.0]} w={6.6} h={3.9} tint="#cfa56e" roof="#7a422b" windows={[-1.8, 1.8]} />
      <LampPost position={[-3.4, 0, -1.6]} seed={4} />
      <LampPost position={[3.4, 0, -1.6]} seed={5} />
      <Tree position={[-6.8, 0, -3.5]} height={4.4} leaf="#3e7f2d" />
      <Tree position={[6.8, 0, -3.2]} height={4.2} leaf="#4a8e34" />
      <Clouds y={36} center={[0, 0, 0]} />
      <LightPool position={[0, 0.07, -1.5]} width={7} depth={6} color="#ffe3b0" opacity={0.05} />
      <Dust position={[0, 1.8, -1.2]} area={[12, 3.6, 8]} count={22} size={0.03} color="#fff2cf" opacity={0.38} />
    </Zone>

    <Zone name="irl">
      {IRL_SOLIDS.map((s) => (
        <SolidBox key={s.name} name={s.name} position={s.position} size={s.size} />
      ))}
      <Vox kind="planks" position={[0, -0.2, 0]} size={[8.5, 0.4, 8.5]} tint="#6b4e39" />
      <Vox kind="planks" position={[0, 2.0, -3.4]} size={[8.2, 4.0, 0.3]} tint="#414b5c" />
      <Vox kind="planks" position={[-4.0, 2.0, 0]} size={[0.3, 4.0, 8.0]} tint="#384152" />
      <Vox kind="planks" position={[4.0, 2.0, 0]} size={[0.3, 4.0, 8.0]} tint="#384152" />
      {/* Desk rotated +90 deg so monitor sits on the left (-X) facing +X, and chair sits at [-0.43, 0, -0.8] facing -X toward monitor */}
      <DeskSetup position={[-1.25, 0, -0.8]} rotationY={Math.PI / 2} screenText="WHISPER" screenColor="#58e69a" clockText="11:42 PM" lampOn />
      <directionalLight position={[2, 4, 4]} color="#ffe5c4" intensity={0.55} />
      <pointLight position={[0.4, 2.2, 0.6]} color="#ffd5a6" intensity={7} distance={7} />
      <GodRay position={[-1.1, 2.2, -0.8]} width={2.4} height={4.0} color="#7ce8b4" opacity={0.018} />
      <Glow position={[-1.4, 1.3, -0.8]} size={0.55} color="#58e69a" opacity={0.08} />
      <LightPool position={[-0.6, 0.04, -0.8]} width={3.2} depth={2.8} color="#8fe0ff" opacity={0.05} />
      <Dust position={[-0.6, 1.6, -0.8]} area={[4, 2.8, 4]} count={18} size={0.025} color="#e6f5ff" opacity={0.38} />
    </Zone>

    <Zone name="hospital">
      {HOSPITAL_SOLIDS.map((s) => (
        <SolidBox key={s.name} name={s.name} position={s.position} size={s.size} />
      ))}
      <HospitalCorridor position={[0, 0, 0]} length={12} />
      <Bed position={[-1.4, 0, -2.5]} />
      {/* Soft muted window glow at far end of the quiet hospital hall */}
      <Block position={[0, 1.9, -5.8]} size={[2.2, 1.8, 0.14]} color="#b8dcf2" emissive="#7ec4eb" emissiveIntensity={0.38} />
      <directionalLight position={[0, 3.2, 4]} color="#dceeff" intensity={0.48} />
      <pointLight position={[0, 2.5, -0.5]} color="#cce4ff" intensity={7} distance={8} />
      <LightPool position={[0, 0.04, -1.0]} width={3.2} depth={5.5} color="#c2e2ff" opacity={0.04} />
      <Dust position={[0, 1.6, -1.0]} area={[4, 3, 8]} count={18} size={0.025} color="#e0f2ff" opacity={0.35} />
    </Zone>
  </>
);
