import { blockedRoute } from '../../engine';
import type { SetSolid, Timing, Vec3 } from '../../engine';
import { wordClock } from '../../../Topics/InThisTown';
import clock from './timing.json';

export const timing = clock as Timing;
export const wordAt = wordClock(timing);
export const cue = (id: string) => timing.cues.find((c) => c.id === id)!.start;
export const at = (id: string) =>
  cue(id) - cue(timing.cues.find((c) => c.id.split('.')[0] === id.split('.')[0])!.id);

export const SPAWN_SOLIDS: SetSolid[] = [
  { name: 'spawn north houses', position: [0, 2.2, -7.5], size: [26, 4.4, 4.2] },
];

export const COTTAGE_SOLIDS: SetSolid[] = [
  { name: 'milo cottage', position: [0, 2.1, -6.2], size: [7.2, 4.2, 4.6] },
];

export const IRL_SOLIDS: SetSolid[] = [
  { name: 'irl back wall', position: [0, 2.0, -3.4], size: [8.0, 4.0, 0.4] },
];

export const HOSPITAL_SOLIDS: SetSolid[] = [
  { name: 'hospital west wall', position: [-2.4, 1.75, 0], size: [0.5, 3.5, 12] },
  { name: 'hospital east wall', position: [2.4, 1.75, 0], size: [0.5, 3.5, 12] },
];

const BODY = { radius: 0.3, height: 1.75 };

export const spawnRunMilo = blockedRoute(
  '1.night / milo',
  [
    [-4.8, 0.05, 1.2],
    [-1.6, 0.05, 1.2],
    [1.6, 0.05, 1.2],
    [4.6, 0.05, 1.2],
  ],
  SPAWN_SOLIDS,
  BODY,
);

export const spawnWalkReturn = blockedRoute(
  '4.walk / milo',
  [
    [-4.6, 0.05, 1.5],
    [-1.4, 0.05, 1.5],
    [1.8, 0.05, 1.5],
    [4.4, 0.05, 1.5],
  ],
  SPAWN_SOLIDS,
  BODY,
);

export const cottageApproachBully = blockedRoute(
  '2.bully / bully',
  [
    [-3.6, 0.05, 0.8],
    [-1.6, 0.05, -1.2],
    [-0.9, 0.05, -2.4],
  ],
  COTTAGE_SOLIDS,
  BODY,
);

export const cottageWalkMilo = blockedRoute(
  '2.rain / milo',
  [
    [-2.4, 0.05, 1.6],
    [-0.8, 0.05, 0.1],
    [0.0, 0.05, -1.8],
  ],
  COTTAGE_SOLIDS,
  BODY,
);

export const hospitalWalkMilo = blockedRoute(
  '3.hosp / milo',
  [
    [0.0, 0.02, -3.2],
    [0.0, 0.02, -1.2],
    [0.0, 0.02, 0.8],
  ],
  HOSPITAL_SOLIDS,
  BODY,
);
