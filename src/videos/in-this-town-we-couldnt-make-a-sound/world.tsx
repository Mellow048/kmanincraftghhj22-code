import { Block, Dust, Glow, GodRay, LightPool, SolidBox, Vox, Zone } from '../../engine';
import type { Vec3 } from '../../engine';
import { Hut } from '../../../Topics/InThisTown';
import { chestMark, ledgeMark } from './kit';
import { BRIDGE_SOLIDS, MARKET_SOLIDS, ROOM_SOLIDS } from './staging';

const Lantern = ({ at, soul = false }: { at: Vec3; soul?: boolean }) => (
  <group position={at}>
    <Vox kind="stoneBrick" size={[0.32, 0.38, 0.32]} tint="#5f4a50" />
    <Block
      size={[0.24, 0.24, 0.35]}
      color={soul ? '#9bf7ff' : '#ffda94'}
      emissive={soul ? '#48e6f5' : '#ffb466'}
      emissiveIntensity={0.65}
    />
    <Block
      size={[0.36, 0.24, 0.24]}
      color={soul ? '#9bf7ff' : '#ffda94'}
      emissive={soul ? '#48e6f5' : '#ffb466'}
      emissiveIntensity={0.65}
    />
  </group>
);

const Pilaster = ({ at, ruined = false }: { at: Vec3; ruined?: boolean }) => (
  <group position={at}>
    <Vox kind="stoneBrick" size={[1.08, 0.44, 1.05]} position={[0, 0.22, 0]} tint="#4d4b5c" />
    <Vox kind="stoneBrick" size={[0.75, ruined ? 2.55 : 4.7, 0.82]} position={[0, ruined ? 1.53 : 2.74, 0]} tint="#525263" />
    <Vox kind="basalt" size={[0.84, 0.22, 0.88]} position={[0, 2.48, 0]} tint="#363a46" />
    {!ruined && <Vox kind="stoneBrick" size={[1.04, 0.35, 1.03]} position={[0, 5.17, 0]} tint="#454e5b" />}
  </group>
);

const Stall = ({ at, cloth }: { at: Vec3; cloth: string }) => (
  <group position={at}>
    <Vox kind="planks" size={[2, 0.2, 0.95]} position={[0, 1.07, 0]} tint="#8c684d" />
    <Vox kind="darkPlanks" size={[1.75, 0.88, 0.76]} position={[0, 0.54, -0.02]} />
    {[-0.9, 0.9].map((x) => (
      <Vox key={x} kind="log" size={[0.16, 2.83, 0.17]} position={[x, 1.41, -0.35]} tint="#63534e" />
    ))}
    {[-0.81, -0.49, -0.17, 0.15, 0.47, 0.79].map((x, i) => (
      <Vox
        key={x}
        kind="wool"
        size={[0.31, 0.12, 1.21]}
        position={[x, 2.72, -0.05]}
        tint={i % 2 ? cloth : '#d2b48c'}
        rotation={[0.13, 0, 0]}
        tile={0.55}
      />
    ))}
    <Vox kind="planks" size={[0.4, 0.34, 0.44]} position={[0.58, 1.34, -0.06]} tint="#c28f5a" />
    <Lantern at={[-0.85, 2.27, -0.2]} />
  </group>
);

const WoolBanner = ({ z }: { z: number }) => (
  <group position={[0, 4.35, z]}>
    <Block position={[0, 0.12, 0]} size={[8.4, 0.06, 0.06]} color="#4a3e38" />
    {[-3.2, -1.6, 0, 1.6, 3.2].map((x, i) => (
      <group key={x} position={[x, -0.18, 0]}>
        <Vox
          kind="wool"
          size={[0.55, 0.42, 0.12]}
          tint={['#b86d5c', '#588c85', '#c9a675', '#8a6885', '#b86d5c'][i]}
          tile={0.5}
        />
        {i % 2 === 1 && <Lantern at={[0, -0.42, 0]} />}
      </group>
    ))}
  </group>
);

export function World() {
  return (
    <>
      <Zone name="market">
        {MARKET_SOLIDS.map((s) => (
          <SolidBox key={s.name} name={s.name} position={s.position} size={s.size} />
        ))}
        {/* Grounded stone-brick Warden village street + wool carpet highway */}
        <Vox kind="stoneBrick" position={[0, -0.25, -4.5]} size={[38, 0.5, 38]} tint="#4e4b57" />
        {Array.from({ length: 16 }, (_, i) => (
          <Vox
            key={i}
            kind="wool"
            tile={0.7}
            position={[-0.18 + (i % 2) * 0.03, 0.018, 6.2 - i * 0.89]}
            size={[3.05, 0.04, 0.88]}
            tint={['#948b6f', '#a18f6f', '#8e866d'][i % 3]}
          />
        ))}
        {/* Village houses lining both sides of the Warden street */}
        <Hut at={[-7.2, 0, -2.5]} w={5.6} h={4.2} wall="cobble" tint="#4b5363" roof="#2d5259" turn={Math.PI / 2} windows={[-1.4, 1.4]} lit />
        <Hut at={[-7.2, 0, -9.2]} w={6.0} h={4.6} wall="cobble" tint="#454d5e" roof="#365c63" turn={Math.PI / 2} windows={[-1.6, 1.6]} lit />
        <Hut at={[7.6, 0, -2.8]} w={5.6} h={4.2} wall="cobble" tint="#4b5363" roof="#32585e" turn={-Math.PI / 2} windows={[-1.4, 1.4]} lit />
        <Hut at={[7.6, 0, -9.5]} w={6.0} h={4.6} wall="cobble" tint="#454d5e" roof="#2c4e57" turn={-Math.PI / 2} windows={[-1.6, 1.6]} lit />

        {/* Ancient City Deep Dark cavern backdrop & grand town gate */}
        <Vox kind="basalt" position={[0, 7, -14.5]} size={[44, 15, 2]} tint="#222b38" tile={1.6} />
        {[
          [-4, 0, -7],
          [4, 0, -7],
          [-4.5, 0, -0.8],
          [5.3, 0, -0.8],
          [-6.2, 0, -5.5],
          [6.4, 0, -5.8],
        ].map((at, i) => (
          <Pilaster key={i} at={at as Vec3} ruined={i === 2 || i === 5} />
        ))}
        <Vox kind="stoneBrick" position={[0, 5.39, -7]} size={[9.2, 0.48, 0.83]} tint="#494e5b" />
        <Vox kind="basalt" position={[0, 4.97, -7.08]} size={[7.7, 0.24, 0.64]} tint="#414e59" />
        <WoolBanner z={-1.8} />
        <WoolBanner z={-5.2} />
        <Stall at={[-2.85, 0, -2.8]} cloth="#b86b5e" />
        <Stall at={[3.2, 0, -3.18]} cloth="#4f8f88" />
        <Vox kind="wool" position={[-4.2, 0.35, -1.6]} size={[0.7, 0.7, 0.7]} tint="#b58d72" tile={0.5} />
        <Vox kind="wool" position={[-4.2, 0.95, -1.6]} size={[0.55, 0.5, 0.55]} tint="#7e9994" tile={0.5} />
        <Vox kind="wool" position={[4.5, 0.35, -1.9]} size={[0.7, 0.7, 0.7]} tint="#a66c65" tile={0.5} />

        <Lantern at={[-3.93, 2.1, -6.53]} soul />
        <Lantern at={[4.02, 2.1, -6.53]} soul />
        {Array.from({ length: 34 }, (_, i) => {
          const x = (i % 2 ? -1 : 1) * (2.15 + ((i * 7) % 16) * 0.28);
          const z = -10.2 + ((i * 11) % 39) * 0.34;
          const width = 0.32 + (i % 4) * 0.13;
          return (
            <group key={i} position={[x, 0.01, z]}>
              <Vox kind="basalt" size={[width, 0.055, width * 1.35]} tint={i % 4 ? '#285763' : '#284d59'} rotationY={i * 0.6} />
              <Block
                position={[0.08, 0.032, -0.04]}
                size={[0.085 + (i % 3) * 0.04, 0.016, 0.085]}
                color="#70f0df"
                emissive="#32d9e6"
                emissiveIntensity={0.45}
              />
            </group>
          );
        })}
        <Vox kind="stoneBrick" tint="#6a6873" position={[1.75, 1.55, -6.65]} size={[0.7, 3.1, 0.72]} />
        <Vox kind="stoneBrick" tint="#5b6170" position={[-1.75, 1.65, -6.65]} size={[0.72, 3.3, 0.78]} />
        <Vox kind="stoneBrick" tint="#575c6b" position={[0, 3.35, -6.65]} size={[4.2, 0.35, 0.85]} />
        <Lantern at={[1.63, 2.28, -6.18]} />
        <Lantern at={[-1.63, 2.28, -6.18]} />

        {/* Balanced glare-free lighting */}
        <directionalLight position={[-2.4, 5.5, 5.2]} color="#ffe0b8" intensity={0.85} />
        <pointLight position={[0.15, 4.2, 2.8]} color="#ffd4a0" intensity={5.5} distance={12} />
        <pointLight position={[0.1, 4.2, -3.9]} color="#ffd6a6" intensity={5.0} distance={11} />
        <pointLight position={[-2.2, 3.8, 2.6]} color="#ffc98c" intensity={4.5} distance={10} />
        <pointLight position={[2.8, 4.0, -1.6]} color="#66dcd0" intensity={4.0} distance={10} />
        <pointLight position={[-2.8, 4.0, -6.0]} color="#ffbe7a" intensity={5.5} distance={11} />
        <LightPool position={[-0.2, 0.042, 0.3]} width={3.6} depth={4.0} color="#ffd49c" opacity={0.12} />
        <LightPool position={[-2.85, 0.042, -2.3]} width={3.0} depth={3.4} color="#f8bc7c" opacity={0.11} />
        <Glow position={[4.02, 2.1, -6.53]} size={0.58} color="#68f0e8" opacity={0.18} />
        <GodRay position={[3.8, 3.5, -8.5]} width={4.8} height={8.0} color="#68e8d8" opacity={0.028} />
        <Dust position={[0, 2.4, -4.5]} area={[14, 5, 10]} color="#82e0da" size={0.032} count={34} opacity={0.55} />
      </Zone>
      <BridgeSet />
      <RoomSet />
    </>
  );
}

function BridgeSet() {
  return (
    <Zone name="bridge">
      {BRIDGE_SOLIDS.map((s) => (
        <SolidBox key={s.name} name={s.name} position={s.position} size={s.size} />
      ))}
      {/* Grounded Deep Dark canyon terrain + terraced stone cliffs (NO floating island in empty void!) */}
      <Vox kind="basalt" position={[0, -5.6, -3.4]} size={[48, 0.8, 48]} tint="#1c2833" tile={1.4} />
      <Block position={[0, -5.18, -1.2]} size={[18, 0.08, 16]} color="#26686e" emissive="#229ba3" emissiveIntensity={0.32} opacity={0.75} />
      {/* Solid grounded valley embankments on near & far banks so the village rests on real earth */}
      <Vox kind="basalt" position={[0, -2.8, 8.2]} size={[36, 5.6, 10.5]} tint="#2e3947" tile={1.5} />
      <Vox kind="basalt" position={[0, -2.8, -10.8]} size={[36, 5.6, 9.5]} tint="#2a3542" tile={1.5} />
      <Vox kind="basalt" position={[0, 4.5, -14.8]} size={[44, 16, 3.0]} tint="#1f2a36" tile={1.8} />
      <Vox kind="basalt" position={[-8.8, 2, -5.2]} size={[4, 14, 24]} tint="#313f4d" tile={1.6} />
      <Vox kind="basalt" position={[8.4, 3, -4.6]} size={[3, 15, 24]} tint="#303e4c" tile={1.6} />

      {/* Grounded Warden town buildings on the near bank */}
      <Hut at={[-3.2, 0, 7.2]} w={5.2} h={3.8} wall="cobble" tint="#475060" roof="#2d5259" turn={Math.PI} windows={[-1.3, 1.3]} lit />
      <Hut at={[3.6, 0, 7.6]} w={5.4} h={4.1} wall="cobble" tint="#434b5c" roof="#345a61" turn={Math.PI} windows={[-1.4, 1.4]} lit />
      <Lantern at={[-1.6, 2.2, 4.6]} />
      <Lantern at={[2.2, 2.2, 4.6]} />

      {/* Bridge banks, broken gap lips, and lower rescue step */}
      <Vox kind="stoneBrick" position={[0, -1.04, 2.33]} size={[5.8, 2.06, 4.24]} tint="#5e6170" tile={0.92} />
      <Vox kind="stoneBrick" position={[0, -1.05, -4.32]} size={[6.5, 2.08, 5.24]} tint="#636675" tile={0.92} />
      <Vox kind="stoneBrick" position={[0.37, -0.22, 0.06]} size={[1.03, 0.43, 0.4]} tint="#5f6875" />
      <Vox kind="stoneBrick" position={[0.36, -0.22, -1.56]} size={[1.24, 0.43, 0.27]} tint="#5f6875" />
      <Vox kind="stoneBrick" position={[ledgeMark[0], -0.915, ledgeMark[2]]} size={[0.86, 0.39, 0.78]} tint="#a6a6a4" tile={0.75} />
      <Vox kind="stoneBrick" position={[ledgeMark[0], -2.16, 0.08]} size={[0.43, 2.29, 0.43]} tint="#566270" />

      {/* SCULK GOO OVERGROWTH covering the far-bank chest area (dark glossy black-teal sculk + cyan tendrils!) */}
      {[
        [-0.2, 0.025, -4.3, 2.6, 0.07, 2.2],
        [-1.3, 0.03, -3.7, 1.3, 0.08, 1.4],
        [0.95, 0.03, -4.5, 1.4, 0.08, 1.2],
        [-0.7, 0.32, -4.65, 0.65, 0.55, 0.55],
        [0.35, 0.26, -4.62, 0.58, 0.45, 0.52],
      ].map(([x, y, z, w, h, d], i) => (
        <group key={i} position={[x!, y!, z!]}>
          <Block size={[w!, h!, d!]} color="#0a1620" roughness={0.22} metalness={0.35} />
          <Block position={[0.12, h! / 2 + 0.015, 0.08]} size={[w! * 0.45, 0.025, d! * 0.35]} color="#165e6b" emissive="#25d4c8" emissiveIntensity={0.35} />
        </group>
      ))}
      {/* Black sculk goo dripping across the chest base */}
      <Block position={[chestMark[0] - 0.32, 0.22, chestMark[2] + 0.16]} size={[0.24, 0.44, 0.36]} color="#08131c" roughness={0.18} />
      <Block position={[chestMark[0] + 0.34, 0.18, chestMark[2] - 0.12]} size={[0.26, 0.36, 0.32]} color="#08131c" roughness={0.18} />
      <Block position={[chestMark[0] + 0.28, 0.36, chestMark[2] + 0.22]} size={[0.14, 0.12, 0.14]} color="#28e0d0" emissive="#25d4c8" emissiveIntensity={0.45} />

      {/* Six wool stepping stones on the right side */}
      {[0.3, -0.04, -0.4, -0.79, -1.19, -1.55].map((z, i) => (
        <group key={z} position={[1.52 + (i === 2 ? 0.09 : 0), 0, z]}>
          <Vox kind="stoneBrick" position={[0, -0.16, 0]} size={[0.63, 0.31, 0.36]} tint="#6b6e7d" />
          {i !== 2 && (
            <Vox kind="wool" position={[0, 0.012, 0]} size={[0.58, 0.034, 0.34]} tint={i % 2 ? '#8f828a' : '#ba9682'} tile={0.51} />
          )}
        </group>
      ))}
      <Vox kind="wool" position={[0.54, 0.012, -3.12]} size={[1.02, 0.04, 0.96]} tint="#cca683" tile={0.58} />
      <Vox kind="wool" position={[0.23, 0.014, 1.47]} size={[3.15, 0.04, 1.7]} tint="#b39282" tile={0.7} />
      <Vox kind="wool" position={[1.5, 0.014, -2.36]} size={[0.64, 0.04, 1.3]} tint="#a89085" tile={0.66} />

      {/* Intact wooden side planks on the west side */}
      <Vox kind="darkPlanks" position={[-4.8, -0.24, -2.4]} size={[1.14, 0.48, 10.2]} tint="#78685d" tile={0.8} />
      {[1.28, -3.36].map((z) => (
        <Vox key={z} kind="darkPlanks" position={[-3.85, -0.24, z]} size={[2.5, 0.48, 1.29]} tint="#87735d" tile={0.8} />
      ))}
      {[-6, -5.6, -4.6, -3.3, -1.8, -0.3, 1.29, 2.2].map((z) => (
        <Vox key={z} kind="log" position={[-5.42, 0.36, z]} size={[0.17, 1.21, 0.17]} tint="#736258" />
      ))}

      {/* Far bank ruined sculk archway framing the goo-covered chest */}
      {[-3.4, 3.45].map((x, i) => (
        <group key={x} position={[x, 0, -6.06 + i * 0.56]}>
          <Pilaster at={[0, 0, 0]} ruined />
          <Lantern at={[0, 1.8, 0.48]} soul />
        </group>
      ))}
      <Vox kind="stoneBrick" position={[0, 2.95, -6.15]} size={[7.6, 0.45, 0.72]} tint="#4c5161" />
      <Lantern at={[0, 2.45, -5.85]} soul />

      {/* Glare-free bridge lighting */}
      <directionalLight position={[2.8, 7.5, 3.4]} color="#ebf1ff" intensity={1.15} />
      <pointLight position={[0.4, 4.5, -3.2]} color="#ffd6a8" intensity={6.5} distance={12} />
      <pointLight position={[0.2, 4.6, 2.4]} color="#a8d0f0" intensity={5.0} distance={12} />
      <pointLight position={[-3.2, 1.4, -0.6]} color="#70d8cc" intensity={2.6} distance={9} />
      <LightPool position={[0.4, 0.03, -3.1]} width={3.4} depth={3.4} color="#ffe3b5" opacity={0.11} />
      <Glow position={[-3.4, 1.8, -5.58]} size={0.58} color="#68f0e8" opacity={0.18} />
      <GodRay position={[0.4, 3.5, -2.5]} width={5.2} height={8.5} color="#8ceee2" opacity={0.025} />
      <Dust position={[0, 0.6, -2]} area={[12, 5.5, 11]} color="#9bf0d6" count={32} size={0.026} opacity={0.52} />
    </Zone>
  );
}

function RoomSet() {
  return (
    <Zone name="room">
      {ROOM_SOLIDS.map((s) => (
        <SolidBox key={s.name} name={s.name} position={s.position} size={s.size} />
      ))}
      <Vox kind="darkPlanks" position={[0, -0.25, -0.65]} size={[9.4, 0.5, 8.8]} tint="#825f4d" tile={0.71} />
      <Vox kind="planks" position={[0, 2.28, -3.11]} size={[7.8, 4.55, 0.3]} tint="#a67258" tile={0.78} />
      <Vox kind="planks" position={[-3.85, 2.28, -0.35]} size={[0.3, 4.55, 6.2]} tint="#9c6a52" tile={0.78} />
      <Vox kind="planks" position={[3.85, 2.28, -0.35]} size={[0.3, 4.55, 6.2]} tint="#9c6a52" tile={0.78} />
      {[-2.2, -0.6, 1.0].map((z) => (
        <Vox key={z} kind="log" position={[0, 4.25, z]} size={[7.8, 0.26, 0.28]} tint="#785640" />
      ))}
      {Array.from({ length: 21 }, (_, i) => (
        <Vox
          key={i}
          kind="wool"
          position={[((i % 7) - 3) * 0.77, 0.44 + Math.floor(i / 7) * 0.76, -2.91]}
          size={[0.75, 0.74, 0.29]}
          tint={['#8a5a6a', '#bd7262', '#bf8a75', '#9c6877', '#a68091', '#829599', '#6e8b8e'][(i * 5 + Math.floor(i / 7)) % 7]}
          tile={0.57}
        />
      ))}
      {[-1, 1].map((side) =>
        Array.from({ length: 6 }, (_, i) => (
          <Vox
            key={`${side}-${i}`}
            kind="wool"
            position={[side * 3.62, 0.75 + (i % 2) * 0.9, -2.0 + Math.floor(i / 2) * 1.4]}
            size={[0.22, 0.82, 1.25]}
            tint={['#b87d68', '#789491', '#a66f7d'][i % 3]}
            tile={0.55}
          />
        )),
      )}
      <Vox kind="wool" position={[0, 0.018, -0.63]} size={[5.4, 0.047, 3.95]} tint="#c9a496" tile={0.78} />
      <Vox kind="wool" position={[0, 0.044, -0.63]} size={[4.0, 0.022, 2.9]} tint="#a3828d" tile={0.55} />
      {[-3.15, 3.15].map((x) => (
        <group key={x}>
          <Vox kind="log" position={[x, 1.88, -2.8]} size={[0.25, 3.76, 0.33]} tint="#946c52" />
          <Lantern at={[x, 2.54, -2.52]} />
        </group>
      ))}
      <Vox kind="planks" position={[0.38, 0.265, -0.72]} size={[0.91, 0.53, 0.82]} tint="#b58360" tile={0.52} />
      {[
        [-1.16, 0, -1.1],
        [1.23, 0, -1.53],
        [-2.65, 0, 0.85],
      ].map((a, i) => (
        <group key={i} position={a as Vec3} rotation={[0, i === 1 ? -0.35 : 0.2, 0]}>
          <Vox kind="planks" position={[0, 0.25, 0]} size={[0.75, 0.45, 0.73]} tint="#a1715b" tile={0.59} />
          <Vox kind="wool" position={[0, 0.51, 0]} size={[0.75, 0.145, 0.72]} tint={['#eba986', '#97bab3', '#d49aa2'][i]} tile={0.47} />
        </group>
      ))}
      <directionalLight position={[2, 4.5, 5]} color="#ffedd9" intensity={1.15} />
      <pointLight position={[1.6, 3.6, 0.8]} color="#ffc285" intensity={6.5} distance={11} />
      <pointLight position={[-2.2, 3.6, -1.4]} color="#ffc999" intensity={6.0} distance={11} />
      <LightPool position={[0, 0.06, -0.4]} width={4.4} depth={3.6} color="#ffd8a6" opacity={0.14} />
      <Glow position={[-3.15, 2.54, -2.52]} size={0.58} color="#ffd491" opacity={0.22} />
      <GodRay position={[0.4, 2.6, -2.2]} width={3.8} height={5.4} color="#ffe3b8" opacity={0.03} />
      <Dust position={[0, 1.8, -0.6]} area={[6.5, 3.5, 5.5]} color="#ffe8c4" count={28} size={0.026} opacity={0.52} />
    </Zone>
  );
}
