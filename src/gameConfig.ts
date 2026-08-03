import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene';
import { PreloadScene } from './scenes/PreloadScene';
import { MenuScene } from './scenes/MenuScene';
import { TopicSelectScene } from './scenes/TopicSelectScene';
import { QuizScene } from './scenes/QuizScene';
import { ResultScene } from './scenes/ResultScene';

export const GAME_WIDTH = 900;
export const GAME_HEIGHT = 1600;

const initialWidth = typeof window === 'undefined' ? GAME_WIDTH : window.innerWidth;
const initialHeight = typeof window === 'undefined' ? GAME_HEIGHT : window.innerHeight;

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'app',
  width: initialWidth,
  height: initialHeight,
  backgroundColor: '#f7efe2',
  scene: [BootScene, PreloadScene, MenuScene, TopicSelectScene, QuizScene, ResultScene],
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: initialWidth,
    height: initialHeight
  },
  render: {
    antialias: true,
    roundPixels: true
  },
  input: {
    activePointers: 3
  }
};
