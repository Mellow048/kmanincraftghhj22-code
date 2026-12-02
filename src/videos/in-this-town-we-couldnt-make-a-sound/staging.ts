import { blockedRoute } from '../../engine';
import type { SetSolid, Timing, Vec3 } from '../../engine';
import { wordClock } from '../../../Topics/InThisTown';
import clock from './timing.json';

export const timing = clock as Timing;
export const wordAt = wordClock(timing);
export const cue = (id: string) => timing.cues.find((c) => c.id === id)!.start;
export const at = (id: string) =>
  cue(id) - cue(timing.cues.find((c) => c.id.split('.')[0] === id.split('.')[0])!.id);
export const angle = (a: Vec3, b: Vec3) => Math.atan2(b[0] - a[0], b[2] - a[2]);
export const waist = (a: Vec3, y = 1.15): Vec3 => [a[0], a[1] + y, a[2]];

// Shared world solids used BOTH for <SolidBox> in world.tsx AND blockedRoute() checks here.
export const MARKET_SOLIDS: SetSolid[] = [
  { name: 'breakfast table', position: [0.32, 0.39, 0.29], size: [0.78, 0.78, 0.61] },
  { name: 'left stall', position: [-2.85, 1.4, -2.8], size: [2.0, 2.8, 0.95] },
  { name: 'right stall', position: [3.2, 1.4, -3.18], size: [2.0, 2.8, 0.95] },
  { name: 'market back wall', position: [0, 6, -10.3], size: [36, 12, 2] },
  { name: 'market west wall', position: [-10.5, 6, -2], size: [2, 12, 22] },
  { name: 'market east wall', position: [11.5, 6, -3], size: [2, 12, 24] },
];

export const BRIDGE_SOLIDS: SetSolid[] = [
  { name: 'bridge west cliff', position: [-8.8, 2, -5.2], size: [4, 13, 17] },
  { name: 'bridge east cliff', position: [8.4, 3, -4.6], size: [3, 14, 18] },
  { name: 'bridge chest', position: [-0.18, 0.26, -4.24], size: [0.82, 0.52, 0.66] },
];

export const ROOM_SOLIDS: SetSolid[] = [
  { name: 'room back wall', position: [0, 2.28, -3.11], size: [7.6, 4.55, 0.35] },
  { name: 'jukebox stand', position: [0.38, 0.265, -0.72], size: [0.91, 0.53, 0.82] },
];

const KID_BODY = { radius: 0.28, height: 1.46 };
const WARDEN_BODY = { radius: 0.58, height: 2.55 };

// Author physical obstacle-checked routes once at module load.
export const marketStreetWalk = blockedRoute(
  '1.street / kid',
  [
    [-0.45, 0.04, -3.65],
    [-0.55, 0.04, -2.35],
    [-0.65, 0.04, -1.15],
  ],
  MARKET_SOLIDS,
  KID_BODY,
);

export const marketFarewellWalk = blockedRoute(
  '1.mean / kid',
  [
    [-0.48, 0.04, -3.36],
    [-0.35, 0.04, -4.95],
    [0.25, 0.04, -6.45],
  ],
  MARKET_SOLIDS,
  KID_BODY,
);

export const bridgeDeliveryWalk = blockedRoute(
  '2.route / kid',
  [
    [1.25, 0.04, 3.45],
    [1.42, 0.04, 2.35],
    [1.52, 0.04, 1.24],
  ],
  BRIDGE_SOLIDS,
  KID_BODY,
);

export const bridgeWoolCross = blockedRoute(
  '2.step / kid',
  [
    [1.52, 0.04, 1.24],
    [1.52, 0.04, 0.25],
    [1.52, 0.04, -1.55],
    [1.42, 0.04, -2.55],
    [0.32, 0.04, -3.45],
  ],
  BRIDGE_SOLIDS,
  KID_BODY,
);

export const bridgePlankReturnKid = blockedRoute(
  '6.back / kid',
  [
    [-1.45, 0.04, 1.18],
    [-3.15, 0.04, 1.25],
    [-4.75, 0.04, 1.15],
    [-4.75, 0.04, -1.65],
  ],
  BRIDGE_SOLIDS,
  KID_BODY,
);

export const bridgePlankReturnDad = blockedRoute(
  '6.back / dad',
  [
    [-0.15, 0.04, 1.55],
    [-1.95, 0.04, 1.35],
    [-4.75, 0.04, -0.45],
    [-4.75, 0.04, -3.25],
  ],
  BRIDGE_SOLIDS,
  WARDEN_BODY,
);

export const roomMumEnter = blockedRoute(
  '6.mum / mum',
  [
    [2.65, 0.06, 1.55],
    [1.85, 0.06, 0.72],
    [1.52, 0.06, -0.18],
  ],
  ROOM_SOLIDS,
  WARDEN_BODY,
);

// Word-locked audiovisual timings (never brittle magic offsets).
export const hit = {
  catch: Math.max(0.28, wordAt('1.rule', 'make') - 0.12),
  marketDrop: at('1.drop') + wordAt('1.drop', 'dropped'),
  marketSnap: at('1.drop') + wordAt('1.drop', 'snapped'),
  tap1: at('1.pattern') + wordAt('1.pattern', 'two'),
  tap2: at('1.pattern') + wordAt('1.pattern', 'quick') + 0.12,
  tap3: at('1.pattern') + wordAt('1.pattern', 'slow'),

  slot: at('2.slide') + wordAt('2.slide', 'slid'),
  song: at('2.slide') + wordAt('2.slide', 'inside'),

  beat1: at('3.same') + wordAt('3.same', 'two'),
  beat2: at('3.same') + wordAt('3.same', 'quick') + 0.1,
  beat3: at('3.same') + wordAt('3.same', 'slow'),
  heel: at('3.heel') + wordAt('3.heel', 'slipped'),
  ear: at('3.other') + wordAt('3.other', 'turned'),

  stop: at('4.stop') + wordAt('4.stop', 'yanked'),

  leap: at('5.leap') + wordAt('5.leap', 'jumped'),
  grip: at('5.grip') + wordAt('5.grip', 'caught'),
  chip: at('5.fall') + wordAt('5.fall', 'chip'),
  knock: [
    at('5.pattern') + wordAt('5.pattern', 'two'),
    at('5.pattern') + wordAt('5.pattern', 'quick') + 0.12,
    at('5.pattern') + wordAt('5.pattern', 'slow'),
  ] as [number, number, number],
  ears: at('5.ears') + wordAt('5.ears', 'flared'),
  break: at('5.turn') + wordAt('5.turn', 'dropped'),
  grab: at('5.arm') + wordAt('5.arm', 'grabbed'),

  reply1: at('6.reply') + wordAt('6.reply', 'tapped'),
  answer1: at('6.tap') + wordAt('6.tap', 'two'),
  answer2: at('6.tap') + wordAt('6.tap', 'quick') + 0.1,
  answer3: at('6.tap') + wordAt('6.tap', 'slow'),
  replay: at('6.end') + wordAt('6.end', 'put'),
  subTap: at('6.sub') + wordAt('6.sub', 'tapped'),
};
