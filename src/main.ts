import Phaser from 'phaser';
import { gameConfig } from './gameConfig';
import { yandexSdk } from './sdk/yandexSdk';
import './styles.css';

window.addEventListener('contextmenu', (event) => event.preventDefault());

const game = new Phaser.Game(gameConfig);
const platformPausedScenes = new Set<string>();

yandexSdk.onApplicationPause(() => {
  game.sound.pauseAll();
  platformPausedScenes.clear();

  game.scene.getScenes(true).forEach((scene) => {
    const sceneKey = scene.scene.key;

    if (!scene.scene.isPaused()) {
      platformPausedScenes.add(sceneKey);
      game.scene.pause(sceneKey);
    }
  });
});

yandexSdk.onApplicationResume(() => {
  platformPausedScenes.forEach((sceneKey) => {
    if (game.scene.isPaused(sceneKey)) {
      game.scene.resume(sceneKey);
    }
  });
  platformPausedScenes.clear();
  game.sound.resumeAll();
});
