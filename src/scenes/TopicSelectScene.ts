import Phaser from 'phaser';
import { ASSET_KEYS } from '../assets';
import { TOPICS, type Topic } from '../data/topics';
import { GAME_HEIGHT, GAME_WIDTH } from '../gameConfig';
import { localizeTopic, t, type Language } from '../i18n';
import { gameStorage } from '../sdk/storage';
import { yandexSdk } from '../sdk/yandexSdk';
import { Button, BUTTON_CURSOR } from '../ui/Button';
import { addCoverBackground, addHeader, cssColor, fontSize, getPortraitFrame, getViewport, palette } from './sceneHelpers';

interface TopicCardLayout {
  x: number;
  y: number;
  width: number;
  height: number;
  titleFontSize: number;
  subtitleFontSize: number;
  iconSize: number;
}

export class TopicSelectScene extends Phaser.Scene {
  private language: Language = 'ru';

  constructor() {
    super('TopicSelectScene');
  }

  create(): void {
    yandexSdk.gameplayStop();
    this.language = gameStorage.getLanguage();
    addCoverBackground(this, ASSET_KEYS.backgrounds.quiz);
    const viewport = getViewport(this);
    this.add.rectangle(viewport.centerX, viewport.centerY, viewport.width, viewport.height, 0xffffff, 0.12);

    if (viewport.isLandscape) {
      this.drawLandscapeLayout();
    } else {
      this.drawPortraitLayout();
    }
  }

  private drawPortraitLayout(): void {
    const frame = getPortraitFrame(this);

    addHeader(this, t(this.language, 'topicSelectTitle'), t(this.language, 'roundSubtitle'));
    TOPICS.forEach((topic, index) => {
      this.addTopicButton(localizeTopic(topic, this.language), {
        x: frame.x(GAME_WIDTH / 2),
        y: frame.y(292 + index * 126),
        width: frame.size(720),
        height: frame.size(108),
        titleFontSize: Math.round(frame.size(30)),
        subtitleFontSize: Math.round(frame.size(21)),
        iconSize: frame.size(62)
      });
    });

    new Button(this, frame.x(GAME_WIDTH / 2), frame.y(GAME_HEIGHT - 152), {
      width: frame.size(650),
      height: frame.size(78),
      label: t(this.language, 'back'),
      icon: '‹',
      backgroundColor: 0x496066,
      hoverColor: 0x566f76,
      pressedColor: 0x394d52,
      fontSize: Math.round(frame.size(28)),
      immediateClick: true,
      onClick: () => this.scene.start('MenuScene')
    });
  }

  private drawLandscapeLayout(): void {
    const viewport = getViewport(this);
    const cardGap = Math.max(8, viewport.height * 0.025);
    const cardHeight = Phaser.Math.Clamp((viewport.height - 150) / 3, 58, 72);
    const cardWidth = Math.min((viewport.width - viewport.margin * 3) / 2, 360);
    const leftX = viewport.centerX - cardWidth / 2 - viewport.margin * 0.45;
    const rightX = viewport.centerX + cardWidth / 2 + viewport.margin * 0.45;
    const topY = Math.max(120, viewport.height * 0.31);

    this.add
      .text(viewport.centerX, viewport.height * 0.095, t(this.language, 'topicSelectTitle'), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.067, 22),
        fontStyle: '900',
        color: palette.ink,
        align: 'center',
        wordWrap: { width: viewport.width - viewport.margin * 2, useAdvancedWrap: true }
      })
      .setOrigin(0.5);

    this.add
      .text(viewport.centerX, viewport.height * 0.17, t(this.language, 'roundSubtitle'), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.036, 13),
        fontStyle: '700',
        color: palette.muted
      })
      .setOrigin(0.5);

    TOPICS.forEach((topic, index) => {
      const row = Math.floor(index / 2);
      const isLastSingle = index === TOPICS.length - 1;
      const x = isLastSingle ? viewport.centerX : index % 2 === 0 ? leftX : rightX;
      const y = topY + row * (cardHeight + cardGap);
      const width = isLastSingle ? Math.min(cardWidth * 1.25, viewport.width - viewport.margin * 2) : cardWidth;

      this.addTopicButton(localizeTopic(topic, this.language), {
        x,
        y,
        width,
        height: cardHeight,
        titleFontSize: Math.round(Phaser.Math.Clamp(viewport.shortSide * 0.046, 16, 22)),
        subtitleFontSize: Math.round(Phaser.Math.Clamp(viewport.shortSide * 0.032, 11, 15)),
        iconSize: Math.min(48, cardHeight * 0.68)
      });
    });

    new Button(this, viewport.margin + 22, viewport.margin + 19, {
      width: Math.min(48, viewport.height * 0.13),
      height: Math.min(40, viewport.height * 0.11),
      label: '‹',
      backgroundColor: 0x496066,
      hoverColor: 0x566f76,
      pressedColor: 0x394d52,
      fontSize: Math.round(Phaser.Math.Clamp(viewport.shortSide * 0.06, 18, 28)),
      immediateClick: true,
      onClick: () => this.scene.start('MenuScene')
    });
  }

  private addTopicButton(topic: Topic, layout: TopicCardLayout): void {
    const container = this.add.container(layout.x, layout.y);
    const shadow = this.add.graphics();
    const card = this.add.graphics();
    const accent = this.add.graphics();
    const iconBadge = this.add.graphics();
    const iconX = -layout.width / 2 + layout.iconSize * 0.74 + 22;
    const textX = iconX + layout.iconSize * 0.62 + 26;
    const rightEdge = layout.width / 2 - 48;
    const textWrap = Math.max(120, rightEdge - textX);
    const titleY = -layout.height * 0.17;
    const subtitleY = layout.height * 0.2;

    const redraw = (state: 'normal' | 'hover' | 'pressed'): void => {
      const yOffset = state === 'pressed' ? 2 : 0;
      shadow.clear();
      card.clear();
      accent.clear();
      iconBadge.clear();

      shadow.fillStyle(0x0d2630, state === 'hover' ? 0.14 : 0.1);
      shadow.fillRoundedRect(-layout.width / 2 + 3, -layout.height / 2 + 6, layout.width, layout.height, 10);

      card.fillStyle(state === 'pressed' ? 0xf1faf7 : 0xffffff, 0.96);
      card.fillRoundedRect(-layout.width / 2, -layout.height / 2 + yOffset, layout.width, layout.height, 8);
      card.lineStyle(state === 'hover' ? 3 : 2, state === 'hover' ? topic.accent : 0xd5e2df, state === 'hover' ? 0.82 : 0.92);
      card.strokeRoundedRect(-layout.width / 2, -layout.height / 2 + yOffset, layout.width, layout.height, 8);

      accent.fillStyle(topic.accent, 1);
      accent.fillRoundedRect(-layout.width / 2 + 12, -layout.height / 2 + 14 + yOffset, 8, layout.height - 28, 4);

      iconBadge.fillStyle(topic.accent, state === 'pressed' ? 0.22 : 0.16);
      iconBadge.fillCircle(iconX, yOffset, layout.iconSize / 2);
    };

    redraw('normal');

    const icon = this.add
      .text(iconX, 0, topic.icon, {
        fontFamily: '"Segoe UI Symbol", "Segoe UI Emoji", Arial, sans-serif',
        fontSize: `${Math.round(layout.iconSize * 0.64)}px`,
        color: cssColor(topic.accent)
      })
      .setOrigin(0.5);
    const title = this.add
      .text(textX, titleY, topic.title, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: `${Math.max(14, layout.titleFontSize)}px`,
        fontStyle: '900',
        color: palette.ink,
        wordWrap: { width: textWrap, useAdvancedWrap: true }
      })
      .setOrigin(0, 0.5);
    const subtitle = this.add
      .text(textX, subtitleY, topic.subtitle, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: `${Math.max(10, layout.subtitleFontSize)}px`,
        fontStyle: '700',
        color: palette.muted,
        wordWrap: { width: textWrap, useAdvancedWrap: true }
      })
      .setOrigin(0, 0.5);
    const arrow = this.add
      .text(layout.width / 2 - 28, 0, '>', {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: `${Math.round(Math.max(18, layout.titleFontSize * 0.9))}px`,
        fontStyle: '900',
        color: cssColor(topic.accent)
      })
      .setOrigin(0.5);
    const hitZone = this.add.zone(0, 0, layout.width + 8, layout.height + 8).setOrigin(0.5).setInteractive();
    if (hitZone.input) {
      hitZone.input.cursor = BUTTON_CURSOR;
    }

    container.add([shadow, card, accent, iconBadge, icon, title, subtitle, arrow, hitZone]);
    hitZone.on(Phaser.Input.Events.POINTER_OVER, () => {
      redraw('hover');
      this.tweens.add({ targets: container, scaleX: 1.012, scaleY: 1.012, duration: 90, ease: 'Sine.easeOut' });
    });
    hitZone.on(Phaser.Input.Events.POINTER_OUT, () => {
      redraw('normal');
      this.tweens.add({ targets: container, scaleX: 1, scaleY: 1, duration: 100, ease: 'Sine.easeOut' });
    });
    hitZone.on(Phaser.Input.Events.POINTER_DOWN, () => {
      redraw('pressed');
      this.tweens.add({ targets: container, scaleX: 0.982, scaleY: 0.982, duration: 70, ease: 'Sine.easeOut' });
    });
    hitZone.on(Phaser.Input.Events.POINTER_UP, () => {
      redraw('normal');
      this.scene.start('QuizScene', { topicId: topic.id });
    });
    hitZone.on('pointerupoutside', () => redraw('normal'));
  }
}
