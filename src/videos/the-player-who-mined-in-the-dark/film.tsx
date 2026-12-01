import { defineFilm } from '../../engine';
import { timing } from './staging';
import { World } from './world';
import { scene1 } from './scene1';
import { scene2 } from './scene2';
import { scene3 } from './scene3';
import { scene4 } from './scene4';

export const film = defineFilm({
  id: 'the-player-who-mined-in-the-dark',
  title: 'The Player Who Never Placed A Single Torch',
  topic: 'server-lore',
  pictureCheck: true,
  look: 'lantern-night',
  post: { shaders: 'lantern-story', exposure: 0.92, bloom: 0.14 },
  audio: { src: 'audio/the-player-who-mined-in-the-dark/mix.mp3' },
  captions: {
    words: timing.words,
    y: 0.62,
    motion: 'on-beat',
    highlightWords: ['FORTY', 'TORCH', 'MIGRAINES', 'SLABS', 'SOUL', 'BLUE', 'SUBSCRIBE'],
    dangerWords: ['HACKER', 'CHEATER', 'BAN', 'FIFTY', 'WHITE', 'HURT'],
  },
  World,
  scenes: [scene1, scene2, scene3, scene4],
});
