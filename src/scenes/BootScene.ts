import Phaser from 'phaser';
import { gameStorage } from '../sdk/storage';
import { yandexSdk } from '../sdk/yandexSdk';
import { t } from '../i18n';
import { drawTravelBackground, fontSize, getViewport, palette } from './sceneHelpers';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  async create(): Promise<void> {
    drawTravelBackground(this, palette.teal);
    const viewport = getViewport(this);
    const language = gameStorage.getLanguage();

    this.add
      .text(viewport.centerX, viewport.centerY - viewport.shortSide * 0.05, t(language, 'appTitle'), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.07, 20),
        fontStyle: '900',
        color: palette.ink
      })
      .setOrigin(0.5);

    this.add
      .text(viewport.centerX, viewport.centerY + viewport.shortSide * 0.06, t(language, 'loadingRoute'), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.04, 14),
        fontStyle: '700',
        color: palette.muted
      })
      .setOrigin(0.5);

    await yandexSdk.init();
    await gameStorage.init();
    this.scene.start('PreloadScene');
  }
}
