import Phaser from 'phaser';
import { ASSET_KEYS } from '../assets';
import { GAME_HEIGHT, GAME_WIDTH } from '../gameConfig';
import { LANGUAGES, t, type Language } from '../i18n';
import { applyOrientationMode, ORIENTATION_MODES, type OrientationMode } from '../orientation';
import { gameStorage } from '../sdk/storage';
import { yandexSdk } from '../sdk/yandexSdk';
import { Button } from '../ui/Button';
import { addCoverBackground, addPanel, fontSize, getPortraitFrame, getViewport, palette } from './sceneHelpers';

export class MenuScene extends Phaser.Scene {
  private language: Language = 'ru';
  private orientationMode: OrientationMode = 'portrait';
  private soundEnabled = true;

  constructor() {
    super('MenuScene');
  }

  create(): void {
    yandexSdk.gameplayStop();
    this.language = gameStorage.getLanguage();
    this.orientationMode = gameStorage.getOrientationMode();
    this.soundEnabled = gameStorage.getSoundEnabled();

    const viewport = getViewport(this);
    addCoverBackground(this, ASSET_KEYS.backgrounds.menu);
    this.add.rectangle(viewport.centerX, viewport.centerY, viewport.width, viewport.height, 0xffffff, 0.1);

    if (viewport.isLandscape) {
      this.drawLandscapeLayout();
    } else {
      this.drawPortraitLayout();
    }

    this.drawLanguageSelector();
    this.drawSoundToggle();
    yandexSdk.markLoadingReady();
  }

  private drawPortraitLayout(): void {
    const frame = getPortraitFrame(this);

    this.add
      .text(frame.x(GAME_WIDTH / 2), frame.y(116), t(this.language, 'appTitle'), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(frame.size(55), 20),
        fontStyle: '900',
        color: palette.ink,
        align: 'center',
        wordWrap: { width: frame.size(760), useAdvancedWrap: true }
      })
      .setOrigin(0.5);

    this.add
      .text(frame.x(GAME_WIDTH / 2), frame.y(180), t(this.language, 'appSubtitle'), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(frame.size(27), 12),
        fontStyle: '700',
        color: palette.muted,
        align: 'center',
        wordWrap: { width: frame.size(700), useAdvancedWrap: true }
      })
      .setOrigin(0.5);

    this.add.image(frame.x(190), frame.y(296), ASSET_KEYS.icons.suitcase).setDisplaySize(frame.size(146), frame.size(146)).setAngle(-8);
    this.add.image(frame.x(710), frame.y(302), ASSET_KEYS.icons.globe).setDisplaySize(frame.size(154), frame.size(154)).setAngle(7);
    this.drawScorePanel(frame.x(GAME_WIDTH / 2), frame.y(412), frame.size(720), frame.size(244), frame.size(1));
    this.drawOrientationSelector(frame.x(GAME_WIDTH / 2), frame.y(660), frame.size(660), false);
    this.drawCompass(frame.x(GAME_WIDTH / 2), frame.y(940), frame.scale * 0.82);

    new Button(this, frame.x(GAME_WIDTH / 2), frame.y(GAME_HEIGHT - 456), {
      width: frame.size(650),
      height: frame.size(88),
      label: t(this.language, 'play'),
      icon: '▶',
      backgroundColor: palette.teal,
      hoverColor: 0x37a093,
      pressedColor: 0x24746a,
      fontSize: Math.round(frame.size(34)),
      immediateClick: true,
      onClick: () => void this.startTopicSelect()
    });

    new Button(this, frame.x(GAME_WIDTH / 2), frame.y(GAME_HEIGHT - 350), {
      width: frame.size(650),
      height: frame.size(82),
      label: t(this.language, 'randomRoute'),
      icon: '✈',
      backgroundColor: palette.gold,
      hoverColor: 0xe7b24c,
      pressedColor: 0xc48d2d,
      fontSize: Math.round(frame.size(30)),
      immediateClick: true,
      onClick: () => void this.startRandomRoute()
    });
  }

  private drawLandscapeLayout(): void {
    const viewport = getViewport(this);
    const titleY = Math.max(32, viewport.height * 0.105);
    const panelWidth = Math.min(viewport.width * 0.36, 330);
    const panelHeight = Phaser.Math.Clamp(viewport.height * 0.37, 126, 154);
    const buttonWidth = Math.min(viewport.width * 0.36, 330);
    const buttonHeight = Phaser.Math.Clamp(viewport.height * 0.145, 48, 62);
    const centerX = viewport.centerX;
    const groupGap = Phaser.Math.Clamp(viewport.width * 0.045, 28, 42);
    const groupWidth = panelWidth + groupGap + buttonWidth;
    const leftX = centerX - groupWidth / 2 + panelWidth / 2;
    const rightX = centerX + groupWidth / 2 - buttonWidth / 2;

    this.add
      .text(centerX, titleY, t(this.language, 'appTitle'), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.07, 22),
        fontStyle: '900',
        color: palette.ink,
        align: 'center',
        wordWrap: { width: viewport.width - viewport.margin * 2 - 160, useAdvancedWrap: true }
      })
      .setOrigin(0.5);

    this.add
      .text(centerX, titleY + viewport.shortSide * 0.075, t(this.language, 'appSubtitle'), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.033, 12),
        fontStyle: '700',
        color: palette.muted,
        align: 'center',
        wordWrap: { width: viewport.width - viewport.margin * 2 - 180, useAdvancedWrap: true }
      })
      .setOrigin(0.5);

    this.drawOrientationSelector(centerX, viewport.height * 0.305, Math.min(342, viewport.width * 0.4), true);
    this.drawScorePanel(leftX, viewport.height * 0.56, panelWidth, panelHeight, viewport.height / 390);

    new Button(this, rightX, viewport.height * 0.5, {
      width: buttonWidth,
      height: buttonHeight,
      label: t(this.language, 'play'),
      icon: '▶',
      backgroundColor: palette.teal,
      hoverColor: 0x37a093,
      pressedColor: 0x24746a,
      fontSize: Math.round(Phaser.Math.Clamp(viewport.shortSide * 0.052, 18, 28)),
      immediateClick: true,
      onClick: () => void this.startTopicSelect()
    });

    new Button(this, rightX, viewport.height * 0.69, {
      width: buttonWidth,
      height: buttonHeight,
      label: t(this.language, 'randomRoute'),
      icon: '✈',
      backgroundColor: palette.gold,
      hoverColor: 0xe7b24c,
      pressedColor: 0xc48d2d,
      fontSize: Math.round(Phaser.Math.Clamp(viewport.shortSide * 0.044, 15, 24)),
      immediateClick: true,
      onClick: () => void this.startRandomRoute()
    });
  }

  private drawScorePanel(x: number, y: number, width: number, height: number, scale: number): void {
    const score = `${gameStorage.getBestScore()}`;
    const scoreFont = Phaser.Math.Clamp(
      Math.min(70 * scale, height * 0.4, (width - 46) / Math.max(1.15, score.length * 0.58)),
      24,
      70 * scale
    );
    const labelFont = Math.min(26 * scale, height * 0.16);
    const pointsFont = Math.min(23 * scale, height * 0.14);

    addPanel(this, x, y, width, height);

    this.add
      .text(x, y - height * 0.34, t(this.language, 'bestScore'), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(labelFont, 12),
        fontStyle: '800',
        color: palette.muted,
        align: 'center',
        wordWrap: { width: width - 42, useAdvancedWrap: true }
      })
      .setOrigin(0.5);

    this.add
      .text(x, y + height * 0.02, score, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(scoreFont, 24),
        fontStyle: '900',
        color: palette.ink
      })
      .setOrigin(0.5);

    this.add
      .text(x, y + height * 0.36, t(this.language, 'points'), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(pointsFont, 11),
        fontStyle: '700',
        color: palette.muted
      })
      .setOrigin(0.5);
  }

  private drawLanguageSelector(): void {
    const viewport = getViewport(this);
    const buttonWidth = viewport.isLandscape ? 44 : 48;
    const buttonHeight = viewport.isLandscape ? 30 : 34;
    const gap = 8;
    const totalWidth = LANGUAGES.length * buttonWidth + (LANGUAGES.length - 1) * gap;
    const y = viewport.margin + buttonHeight / 2;
    const startX = viewport.width - viewport.margin - totalWidth + buttonWidth / 2;

    LANGUAGES.forEach((language, index) => {
      const selected = language.code === this.language;
      new Button(this, startX + index * (buttonWidth + gap), y, {
        width: buttonWidth,
        height: buttonHeight,
        label: language.label,
        backgroundColor: selected ? palette.teal : 0x496066,
        hoverColor: selected ? 0x37a093 : 0x566f76,
        pressedColor: selected ? 0x24746a : 0x394d52,
        strokeColor: selected ? 0xffffff : 0xd5e2df,
        fontSize: viewport.isLandscape ? 13 : 14,
        hoverScale: 1.04,
        onClick: () => void this.changeLanguage(language.code)
      });
    });
  }

  private drawSoundToggle(): void {
    const viewport = getViewport(this);
    const size = viewport.isLandscape ? 34 : 42;
    const icon = this.soundEnabled ? '♪' : '×';

    new Button(this, viewport.margin + size / 2, viewport.margin + size / 2, {
      width: size,
      height: size,
      label: '',
      icon,
      backgroundColor: this.soundEnabled ? palette.teal : 0x496066,
      hoverColor: this.soundEnabled ? 0x37a093 : 0x566f76,
      pressedColor: this.soundEnabled ? 0x24746a : 0x394d52,
      strokeColor: 0xffffff,
      fontSize: viewport.isLandscape ? 18 : 22,
      iconFontSize: viewport.isLandscape ? 21 : 26,
      hoverScale: 1.04,
      immediateClick: true,
      onClick: () => void this.toggleSound()
    });
  }

  private drawOrientationSelector(x: number, y: number, width: number, compact: boolean): void {
    const buttonGap = compact ? 7 : 10;
    const labelY = compact ? y - 28 : y - 48;
    const buttonHeight = compact ? 34 : 58;
    const buttonWidth = (width - buttonGap) / 2;
    const font = compact ? 13 : 18;

    this.add
      .text(x, labelY, t(this.language, 'orientationTitle'), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(compact ? 13 : 22, 11),
        fontStyle: '800',
        color: palette.ink,
        align: 'center'
      })
      .setOrigin(0.5);

    ORIENTATION_MODES.forEach((item, index) => {
      const selected = item.mode === this.orientationMode;
      const label = t(this.language, item.mode === 'portrait' ? 'portraitMode' : 'landscapeMode');
      const currentX = x - width / 2 + buttonWidth / 2 + index * (buttonWidth + buttonGap);

      new Button(this, currentX, y, {
        width: buttonWidth,
        height: buttonHeight,
        label,
        backgroundColor: selected ? palette.teal : 0x496066,
        hoverColor: selected ? 0x37a093 : 0x566f76,
        pressedColor: selected ? 0x24746a : 0x394d52,
        strokeColor: selected ? 0xffffff : 0xd5e2df,
        fontSize: font,
        hoverScale: 1.025,
        immediateClick: true,
        onClick: () => void this.changeOrientationMode(item.mode)
      });
    });
  }

  private async toggleSound(): Promise<void> {
    this.soundEnabled = !this.soundEnabled;
    await gameStorage.setSoundEnabled(this.soundEnabled);
    this.scene.restart();
  }

  private async changeLanguage(language: Language): Promise<void> {
    if (language === this.language) {
      return;
    }

    await gameStorage.setLanguage(language);
    this.scene.restart();
  }

  private async changeOrientationMode(mode: OrientationMode): Promise<void> {
    if (mode === this.orientationMode) {
      await applyOrientationMode(mode);
      return;
    }

    await applyOrientationMode(mode);
    this.orientationMode = mode;
    await gameStorage.setOrientationMode(mode);
    await new Promise((resolve) => this.time.delayedCall(120, resolve));
    this.scene.restart();
  }

  private async startTopicSelect(): Promise<void> {
    await applyOrientationMode(gameStorage.getOrientationMode());
    this.scene.start('TopicSelectScene');
  }

  private async startRandomRoute(): Promise<void> {
    await applyOrientationMode(gameStorage.getOrientationMode());
    this.scene.start('QuizScene', { topicId: 'random-route' });
  }

  private drawCompass(x: number, y: number, scale: number): void {
    const graphics = this.add.graphics();
    const radius = 116 * scale;

    graphics.fillStyle(0xffffff, 0.86);
    graphics.fillCircle(x, y, radius);
    graphics.lineStyle(Math.max(2, 4 * scale), 0x9db9b4, 0.9);
    graphics.strokeCircle(x, y, radius);
    graphics.fillStyle(palette.coral, 1);
    graphics.fillTriangle(x, y - 90 * scale, x + 26 * scale, y + 10 * scale, x, y - 4 * scale);
    graphics.fillStyle(0x2f8f83, 1);
    graphics.fillTriangle(x, y + 90 * scale, x - 26 * scale, y - 10 * scale, x, y + 4 * scale);
    graphics.fillStyle(0x17343b, 1);
    graphics.fillCircle(x, y, Math.max(5, 12 * scale));

    this.add
      .text(x, y + 156 * scale, t(this.language, 'stops'), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(27 * scale, 11),
        fontStyle: '800',
        color: palette.ink
      })
      .setOrigin(0.5);
  }
}
