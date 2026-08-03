import Phaser from 'phaser';
import { assetKey, getQuestionImageAssets, IMAGE_ASSETS } from '../assets';
import { t } from '../i18n';
import { gameStorage } from '../sdk/storage';
import { fontSize, getViewport } from './sceneHelpers';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super('PreloadScene');
  }

  preload(): void {
    const viewport = getViewport(this);
    const barWidth = Math.min(viewport.width - viewport.margin * 2, viewport.shortSide * 0.78);
    const barHeight = Math.max(18, viewport.shortSide * 0.04);

    this.cameras.main.setBackgroundColor('#dcefed');

    const progressBox = this.add.graphics();
    const progressFill = this.add.graphics();
    progressBox.fillStyle(0xffffff, 0.82);
    progressBox.fillRoundedRect(viewport.centerX - barWidth / 2, viewport.centerY - barHeight / 2, barWidth, barHeight, barHeight / 2);

    this.add
      .text(viewport.centerX, viewport.centerY - viewport.shortSide * 0.14, t(gameStorage.getLanguage(), 'loadingRoute'), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.045, 16),
        fontStyle: '800',
        color: '#12343f'
      })
      .setOrigin(0.5);

    this.load.on(Phaser.Loader.Events.PROGRESS, (value: number) => {
      progressFill.clear();
      progressFill.fillStyle(0x2f8f83, 1);
      progressFill.fillRoundedRect(
        viewport.centerX - barWidth / 2 + barHeight * 0.25,
        viewport.centerY - barHeight * 0.28,
        Math.max(barHeight * 0.55, (barWidth - barHeight * 0.5) * value),
        barHeight * 0.56,
        barHeight * 0.28
      );
    });

    Object.entries(IMAGE_ASSETS).forEach(([key, url]) => this.load.image(key, url));
    getQuestionImageAssets().forEach((url) => this.load.svg(assetKey(url), url, { width: 300, height: 200 }));
  }

  create(): void {
    const screen = new URLSearchParams(window.location.search).get('screen');

    if (screen === 'topics') {
      this.scene.start('TopicSelectScene');
      return;
    }

    if (screen === 'quiz') {
      this.scene.start('QuizScene', { topicId: 'flags' });
      return;
    }

    if (screen === 'result') {
      this.scene.start('ResultScene', {
        topicId: 'random-route',
        score: 880,
        correctAnswers: 8,
        totalQuestions: 10,
        bestStreak: 5,
        isBest: true
      });
      return;
    }

    this.scene.start('MenuScene');
  }
}
