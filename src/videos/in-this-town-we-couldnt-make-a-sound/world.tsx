import { Block, Dust, Glow, GodRay, LightPool, SolidBox, Vox, Zone } from '../../engine';
import type { Vec3 } from '../../engine';
import { Hut } from '../../../Topics/InThisTown';
import { ledgeMark } from './kit';
import { BRIDGE_SOLIDS, MARKET_SOLIDS, ROOM_SOLIDS } from './staging';

const Lantern = ({ at, soul = false }: { at: Vec3; soul?: boolean }) => (
  <group position={at}>
    <Vox kind="stoneBrick" size={[0.32, 0.38, 0.32]} tint="#5f4a50" />
    <Block
      size={[0.24, 0.24, 0.35]}
      color={soul ? '#9bf7ff' : '#ffda94'}
      emissive={soul ? '#48e6f5' : '#ffb466'}
      emissiveIntensity={1.45}
    />
    <Block
      size={[0.36, 0.24, 0.24]}
      color={soul ? '#9bf7ff' : '#ffda94'}
      emissive={soul ? '#48e6f5' : '#ffb466'}
      emissiveIntensity={1.45}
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
        {/* Street ground and layered wool carpet highway */}
        <Vox kind="stoneBrick" position={[0, -0.25, -4.5]} size={[34, 0.5, 34]} tint="#4e4b57" />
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
        {/* Real Minecraft village houses lining both sides of the Warden street */}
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
        {/* Stacked wool bales beside stalls */}
        <Vox kind="wool" position={[-4.2, 0.35, -1.6]} size={[0.7, 0.7, 0.7]} tint="#b58d72" tile={0.5} />
        <Vox kind="wool" position={[-4.2, 0.95, -1.6]} size={[0.55, 0.5, 0.55]} tint="#7e9994" tile={0.5} />
        <Vox kind="wool" position={[4.5, 0.35, -1.9]} size={[0.7, 0.7, 0.7]} tint="#a66c65" tile={0.5} />

        <Lantern at={[-3.93, 2.1, -6.53]} soul />
        <Lantern at={[4.02, 2.1, -6.53]} soul />
        {/* Glowing cyan sculk clusters bordering the wool street */}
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
                emissiveIntensity={0.68}
              />
            </group>
          );
        })}
        {/* Grand town gate archway */}
        <Vox kind="stoneBrick" tint="#6a6873" position={[1.75, 1.55, -6.65]} size={[0.7, 3.1, 0.72]} />
        <Vox kind="stoneBrick" tint="#5b6170" position={[-1.75, 1.65, -6.65]} size={[0.72, 3.3, 0.78]} />
        <Vox kind="stoneBrick" tint="#575c6b" position={[0, 3.35, -6.65]} size={[4.2, 0.35, 0.85]} />
        <Lantern at={[1.63, 2.28, -6.18]} />
        <Lantern at={[-1.63, 2.28, -6.18]} />

        {/* 3-job lighting: warm face key, cool cyan sculk practicals, soft rim separation */}
        <directionalLight position={[-2.4, 5.5, 5.2]} color="#ffe8c8" intensity={1.22} />
        <pointLight position={[0.15, 2.6, 2.2]} color="#ffe0b5" intensity={38} distance={10} />
        <pointLight position={[0.1, 2.3, -3.9]} color="#ffe2ba" intensity={32} distance={9} />
        <pointLight position={[-1.8, 2.2, 2.6]} color="#ffd59e" intensity={28} distance={9} />
        <pointLight position={[2.4, 2.4, -1.6]} color="#78ede0" intensity={22} distance={9} />
        <pointLight position={[-2.8, 2.3, -6.0]} color="#ffc987" intensity={40} distance={10} />
        <LightPool position={[-0.2, 0.042, 0.3]} width={3.6} depth={4.0} color="#ffd49c" opacity={0.16} />
        <LightPool position={[-2.85, 0.042, -2.3]} width={3.0} depth={3.4} color="#f8bc7c" opacity={0.14} />
        <Glow position={[4.02, 2.1, -6.53]} size={0.68} color="#68f0e8" opacity={0.22} />
        <GodRay position={[3.8, 3.5, -8.5]} width={4.8} height={8.0} color="#68e8d8" opacity={0.032} />
        <Dust position={[0, 2.4, -4.5]} area={[14, 5, 10]} color="#82e0da" size={0.032} count={34} opacity={0.58} />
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
      {/* Deep abyss floor with glowing cyan sculk river mist & ancient ruins below */}
      <Vox kind="basalt" position={[0, -5.6, -3.4]} size={[34, 0.65, 32]} tint="#21313d" tile={1.2} />
      <Block position={[0, -5.22, -1.2]} size={[14, 0.08, 12]} color="#2f7d82" emissive="#27b3b8" emissiveIntensity={0.42} opacity={0.72} />
      {[
        [-3.6, -3.6, -1.8, 3.8],
        [3.8, -3.8, -1.4, 3.4],
        [-2.2, -4.2, -5.5, 2.8],
        [2.6, -4.0, -5.2, 3.2],
      ].map(([x, y, z, h], i) => (
        <group key={i} position={[x, y, z]}>
          <Vox kind="stoneBrick" size={[0.85, h, 0.85]} tint="#3c4c59" />
          <Block position={[0, h / 2 + 0.06, 0]} size={[0.45, 0.12, 0.45]} color="#68e8da" emissive="#40d4c8" emissiveIntensity={0.75} />
        </group>
      ))}
      {/* Canyon cliff walls */}
      <Vox kind="basalt" position={[-8.8, 2, -5.2]} size={[4, 14, 22]} tint="#384754" tile={1.6} />
      <Vox kind="basalt" position={[8.4, 3, -4.6]} size={[3, 15, 22]} tint="#374154" tile={1.6} />
      {/* Distant Warden town skyline behind Dad on the near bank */}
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
      {/* Far bank ruined archway framing the chest */}
      {[-3.4, 3.45].map((x, i) => (
        <group key={x} position={[x, 0, -6.06 + i * 0.56]}>
          <Pilaster at={[0, 0, 0]} ruined />
          <Lantern at={[0, 1.8, 0.48]} />
        </group>
      ))}
      <Vox kind="stoneBrick" position={[0, 2.95, -6.15]} size={[7.6, 0.45, 0.72]} tint="#4c5161" />
      <Lantern at={[0, 2.45, -5.85]} soul />

      {/* 3-job bridge lighting */}
      <directionalLight position={[2.8, 7.5, 3.4]} color="#ebf1ff" intensity={1.25} />
      <pointLight position={[0.4, 2.6, -3.2]} color="#ffe2bd" intensity={42} distance={10} />
      <pointLight position={[0.2, 2.6, 1.65]} color="#d0ebff" intensity={38} distance={10} />
      <pointLight position={[-2.1, -0.25, -0.5]} color="#9ef7ea" intensity={36} distance={8} />
      <LightPool position={[0.4, 0.03, -3.1]} width={3.4} depth={3.4} color="#ffe3b5" opacity={0.13} />
      <Glow position={[-3.4, 1.8, -5.58]} size={0.68} color="#ffce88" opacity={0.22} />
      <GodRay position={[0.4, 3.5, -2.5]} width={5.2} height={8.5} color="#8ceee2" opacity={0.03} />
      <Dust position={[0, 0.6, -2]} area={[12, 5.5, 11]} color="#9bf0d6" count={32} size={0.026} opacity={0.54} />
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
      {/* Back wall + cozy left & right timber-and-wool walls so orbiting never sees void */}
      <Vox kind="planks" position={[0, 2.28, -3.11]} size={[7.8, 4.55, 0.3]} tint="#a67258" tile={0.78} />
      <Vox kind="planks" position={[-3.85, 2.28, -0.35]} size={[0.3, 4.55, 6.2]} tint="#9c6a52" tile={0.78} />
      <Vox kind="planks" position={[3.85, 2.28, -0.35]} size={[0.3, 4.55, 6.2]} tint="#9c6a52" tile={0.78} />
      {/* Overhead ceiling rafters */}
      {[-2.2, -0.6, 1.0].map((z) => (
        <Vox key={z} kind="log" position={[0, 4.25, z]} size={[7.8, 0.26, 0.28]} tint="#785640" />
      ))}
      {/* Colorful sound-muffling patchwork wool on back and side walls */}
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
        [-1.58, 0, 0.63],
      ].map((a, i) => (
        <group key={i} position={a as Vec3} rotation={[0, i === 1 ? -0.35 : 0.2, 0]}>
          <Vox kind="planks" position={[0, 0.25, 0]} size={[0.75, 0.45, 0.73]} tint="#a1715b" tile={0.59} />
          <Vox kind="wool" position={[0, 0.51, 0]} size={[0.75, 0.145, 0.72]} tint={['#eba986', '#97bab3', '#d49aa2'][i]} tile={0.47} />
        </group>
      ))}
      {/* Warm safe wool listening room lighting */}
      <directionalLight position={[2, 4.5, 5]} color="#ffedd9" intensity={1.22} />
      <pointLight position={[1.45, 2.35, 0.1]} color="#ffcb91" intensity={45} distance={9} />
      <pointLight position={[-2.1, 2.6, -1.8]} color="#ffd4ab" intensity={42} distance={9} />
      <LightPool position={[0, 0.06, -0.4]} width={4.4} depth={3.6} color="#ffd8a6" opacity={0.16} />
      <Glow position={[-3.15, 2.54, -2.52]} size={0.62} color="#ffd491" opacity={0.25} />
      <GodRay position={[0.4, 2.6, -2.2]} width={3.8} height={5.4} color="#ffe3b8" opacity={0.035} />
      <Dust position={[0, 1.8, -0.6]} area={[6.5, 3.5, 5.5]} color="#ffe8c4" count={28} size={0.026} opacity={0.54} />
    </Zone>
  );
}
