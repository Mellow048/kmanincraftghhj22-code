import { blockedRoute } from '../../engine';
import type { SetSolid, Timing } from '../../engine';
import { wordClock } from '../../../Topics/InThisTown';
import clock from './timing.json';

export const timing = clock as Timing;
export const wordAt = wordClock(timing);
export const cue = (id: string) => timing.cues.find((c) => c.id === id)!.start;
export const at = (id: string) =>
  cue(id) - cue(timing.cues.find((c) => c.id.split('.')[0] === id.split('.')[0])!.id);

export const CAVE_SOLIDS: SetSolid[] = [
  { name: 'cave west wall', position: [-3.2, 2.0, -2.0], size: [0.6, 4.0, 14.0] },
  { name: 'cave east wall', position: [3.2, 2.0, -2.0], size: [0.6, 4.0, 14.0] },
];

export const CABIN_SOLIDS: SetSolid[] = [
  { name: 'noah cabin', position: [0, 2.0, -4.0], size: [6.0, 4.0, 3.8] },
];

export const SPAWN_SOLIDS: SetSolid[] = [
  { name: 'spawn houses', position: [0, 2.0, -4.4], size: [18.0, 4.0, 3.6] },
];

export const IRL_SOLIDS: SetSolid[] = [
  { name: 'irl back wall', position: [0, 2.0, -3.4], size: [9.0, 4.0, 0.4] },
];

export const CLINIC_SOLIDS: SetSolid[] = [
  { name: 'clinic back wall', position: [0, 2.0, -3.6], size: [8.0, 4.0, 0.4] },
];

const BODY = { radius: 0.3, height: 1.75 };

export const caveWalkNoah = blockedRoute(
  '1.tunnel / noah',
  [
    [-0.4, 0.05, 0.8],
    [-0.8, 0.05, -0.8],
    [-1.45, 0.05, -1.85],
  ],
  CAVE_SOLIDS,
  BODY,
);

export const cabinApproachBullies = blockedRoute(
  '2.prank / bully',
  [
    [-2.8, 0.05, 1.6],
    [-1.4, 0.05, 0.2],
    [-1.1, 0.05, -0.75],
  ],
  CABIN_SOLIDS,
  BODY,
);

export const cabinWalkNoah = blockedRoute(
  '4.walk / noah',
  [
    [-2.2, 0.05, 2.2],
    [-0.8, 0.05, 0.8],
    [-0.35, 0.05, -0.45],
  ],
  CABIN_SOLIDS,
  BODY,
);
