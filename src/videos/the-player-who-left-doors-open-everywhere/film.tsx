import { defineFilm } from '../../engine';
import { timing } from './staging';
import { World } from './world';
import { scene1 } from './scene1';
import { scene2 } from './scene2';
import { scene3 } from './scene3';
import { scene4 } from './scene4';

export const film = defineFilm({
  id: 'the-player-who-left-doors-open-everywhere',
  title: 'The Player Who Left Doors Open Everywhere',
  topic: 'server-lore',
  pictureCheck: true,
  look: 'town-day',
  post: { shaders: 'lantern-story', exposure: 0.82, bloom: 0.12 },
  audio: { src: 'audio/the-player-who-left-doors-open-everywhere/mix.mp3' },
  captions: {
    words: timing.words,
    y: 0.62,
    motion: 'on-beat',
    highlightWords: ['DOOR', 'OWNER', 'HOSPITAL', 'PLATES', 'HOME', 'SUBSCRIBE'],
    dangerWords: ['ZOMBIES', 'BAN', 'IRON', 'LOCKED', 'SORRY', 'TRAPPED'],
  },
  World,
  scenes: [scene1, scene2, scene3, scene4],
});
