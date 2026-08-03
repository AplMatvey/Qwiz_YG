import Phaser from 'phaser';
import { ASSET_KEYS } from '../assets';
import { getTopic, type TopicId } from '../data/topics';
import { GAME_HEIGHT, GAME_WIDTH } from '../gameConfig';
import { localizeRank, localizeTopic, t, type Language } from '../i18n';
import { adService } from '../sdk/ads';
import { gameStorage } from '../sdk/storage';
import { yandexSdk } from '../sdk/yandexSdk';
import { getTravelerRank } from '../systems/RankSystem';
import { Button } from '../ui/Button';
import { addCoverBackground, addHeader, addPanel, adjustColor, cssColor, fontSize, getPortraitFrame, getViewport, palette } from './sceneHelpers';

interface ResultSceneData {
  topicId: TopicId;
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  bestStreak: number;
  isBest: boolean;
}

export class ResultScene extends Phaser.Scene {
  private language: Language = 'ru';

  constructor() {
    super('ResultScene');
  }

  create(data: ResultSceneData): void {
    yandexSdk.gameplayStop();
    this.language = gameStorage.getLanguage();
    addCoverBackground(this, ASSET_KEYS.backgrounds.result);
    const viewport = getViewport(this);
    this.add.rectangle(viewport.centerX, viewport.centerY, viewport.width, viewport.height, 0xffffff, 0.08);

    if (viewport.isLandscape) {
      this.drawLandscapeLayout(data);
    } else {
      this.drawPortraitLayout(data);
    }
  }

  private drawPortraitLayout(data: ResultSceneData): void {
    const frame = getPortraitFrame(this);
    const topic = localizeTopic(getTopic(data.topicId), this.language);
    const rank = localizeRank(getTravelerRank(data.correctAnswers), this.language);

    addHeader(this, t(this.language, 'result'), topic.title);

    addPanel(this, frame.x(GAME_WIDTH / 2), frame.y(488), frame.size(740), frame.size(420));
    this.add
      .text(frame.x(GAME_WIDTH / 2), frame.y(374), `${data.correctAnswers}/${data.totalQuestions}`, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(frame.size(92), 30),
        fontStyle: '900',
        color: palette.ink
      })
      .setOrigin(0.5);
    this.add
      .text(frame.x(GAME_WIDTH / 2), frame.y(470), t(this.language, 'correctAnswers'), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(frame.size(30), 12),
        fontStyle: '800',
        color: palette.muted
      })
      .setOrigin(0.5);
    this.add
      .text(frame.x(GAME_WIDTH / 2), frame.y(560), `${data.score} ${t(this.language, 'points')}`, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(frame.size(46), 18),
        fontStyle: '900',
        color: cssColor(rank.color)
      })
      .setOrigin(0.5);
    this.add
      .text(frame.x(GAME_WIDTH / 2), frame.y(632), t(this.language, 'bestStreak', { streak: data.bestStreak }), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(frame.size(28), 12),
        fontStyle: '800',
        color: palette.muted
      })
      .setOrigin(0.5);

    this.add
      .text(frame.x(GAME_WIDTH / 2), frame.y(836), data.isBest ? t(this.language, 'newRecord') : t(this.language, 'record', { score: gameStorage.getBestScore() }), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(frame.size(data.isBest ? 30 : 27), 12),
        fontStyle: data.isBest ? '900' : '800',
        color: data.isBest ? '#d85f4f' : palette.muted
      })
      .setOrigin(0.5);

    this.add
      .text(frame.x(GAME_WIDTH / 2), frame.y(744), rank.title, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(frame.size(40), 16),
        fontStyle: '900',
        color: cssColor(rank.color)
      })
      .setOrigin(0.5);
    this.add
      .text(frame.x(GAME_WIDTH / 2), frame.y(790), rank.subtitle, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(frame.size(25), 11),
        fontStyle: '800',
        color: palette.muted
      })
      .setOrigin(0.5);

    this.drawPassportStamp(frame.x(GAME_WIDTH / 2), frame.y(988), frame.scale, rank.stamp, rank.color);

    new Button(this, frame.x(GAME_WIDTH / 2), frame.y(GAME_HEIGHT - 340), {
      width: frame.size(650),
      height: frame.size(88),
      label: t(this.language, 'playAgain'),
      icon: '▶',
      backgroundColor: topic.accent,
      hoverColor: adjustColor(topic.accent, 18),
      pressedColor: adjustColor(topic.accent, -24),
      fontSize: Math.round(frame.size(32)),
      immediateClick: true,
      onClick: () => void this.startNextRound(data.topicId)
    });

    new Button(this, frame.x(GAME_WIDTH / 2), frame.y(GAME_HEIGHT - 235), {
      width: frame.size(650),
      height: frame.size(82),
      label: t(this.language, 'chooseTopic'),
      icon: '⌖',
      backgroundColor: 0x496066,
      hoverColor: 0x566f76,
      pressedColor: 0x394d52,
      fontSize: Math.round(frame.size(30)),
      immediateClick: true,
      onClick: () => void this.openTopicSelect()
    });

    new Button(this, frame.x(GAME_WIDTH / 2), frame.y(GAME_HEIGHT - 140), {
      width: frame.size(650),
      height: frame.size(72),
      label: t(this.language, 'mainMenu'),
      backgroundColor: 0x728488,
      hoverColor: 0x82969a,
      pressedColor: 0x5f7074,
      fontSize: Math.round(frame.size(26)),
      immediateClick: true,
      onClick: () => this.scene.start('MenuScene')
    });
  }

  private drawLandscapeLayout(data: ResultSceneData): void {
    const viewport = getViewport(this);
    const topic = localizeTopic(getTopic(data.topicId), this.language);
    const rank = localizeRank(getTravelerRank(data.correctAnswers), this.language);
    const panelWidth = Math.min(viewport.width * 0.36, 340);
    const panelHeight = Math.min(viewport.height * 0.46, 176);
    const panelX = viewport.margin + panelWidth / 2;
    const panelY = viewport.height * 0.48;
    const stampX = viewport.centerX;
    const stampY = viewport.height * 0.61;
    const buttonWidth = Math.min(viewport.width * 0.32, 286);
    const buttonX = viewport.width - viewport.margin - buttonWidth / 2;
    const buttonHeight = Phaser.Math.Clamp(viewport.height * 0.13, 44, 58);

    this.add
      .text(viewport.centerX, viewport.height * 0.1, t(this.language, 'result'), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.075, 22),
        fontStyle: '900',
        color: palette.ink,
        align: 'center'
      })
      .setOrigin(0.5);

    this.add
      .text(viewport.centerX, viewport.height * 0.18, topic.title, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.038, 13),
        fontStyle: '700',
        color: palette.muted,
        align: 'center',
        wordWrap: { width: viewport.width - viewport.margin * 2, useAdvancedWrap: true }
      })
      .setOrigin(0.5);

    addPanel(this, panelX, panelY, panelWidth, panelHeight);
    this.add
      .text(panelX, panelY - panelHeight * 0.27, `${data.correctAnswers}/${data.totalQuestions}`, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.1, 30),
        fontStyle: '900',
        color: palette.ink
      })
      .setOrigin(0.5);
    this.add
      .text(panelX, panelY - panelHeight * 0.02, t(this.language, 'correctAnswers'), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.034, 12),
        fontStyle: '800',
        color: palette.muted
      })
      .setOrigin(0.5);
    this.add
      .text(panelX, panelY + panelHeight * 0.22, `${data.score} ${t(this.language, 'points')}`, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.052, 17),
        fontStyle: '900',
        color: cssColor(rank.color)
      })
      .setOrigin(0.5);
    this.add
      .text(panelX, panelY + panelHeight * 0.43, t(this.language, 'bestStreak', { streak: data.bestStreak }), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.032, 11),
        fontStyle: '800',
        color: palette.muted
      })
      .setOrigin(0.5);

    this.add
      .text(stampX, viewport.height * 0.32, rank.title, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.056, 17),
        fontStyle: '900',
        color: cssColor(rank.color),
        align: 'center',
        wordWrap: { width: Math.min(260, viewport.width * 0.28), useAdvancedWrap: true }
      })
      .setOrigin(0.5);
    this.add
      .text(stampX, viewport.height * 0.4, rank.subtitle, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.032, 11),
        fontStyle: '800',
        color: palette.muted,
        align: 'center',
        wordWrap: { width: Math.min(260, viewport.width * 0.28), useAdvancedWrap: true }
      })
      .setOrigin(0.5);
    this.add
      .text(stampX, viewport.height * 0.82, data.isBest ? t(this.language, 'newRecord') : t(this.language, 'record', { score: gameStorage.getBestScore() }), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.036, 12),
        fontStyle: data.isBest ? '900' : '800',
        color: data.isBest ? '#d85f4f' : palette.muted
      })
      .setOrigin(0.5);

    this.drawPassportStamp(stampX, stampY, Math.min(0.5, viewport.height / 780), rank.stamp, rank.color);

    new Button(this, buttonX, viewport.height * 0.34, {
      width: buttonWidth,
      height: buttonHeight,
      label: t(this.language, 'playAgain'),
      icon: '▶',
      backgroundColor: topic.accent,
      hoverColor: adjustColor(topic.accent, 18),
      pressedColor: adjustColor(topic.accent, -24),
      fontSize: Math.round(Phaser.Math.Clamp(viewport.shortSide * 0.045, 15, 24)),
      immediateClick: true,
      onClick: () => void this.startNextRound(data.topicId)
    });

    new Button(this, buttonX, viewport.height * 0.52, {
      width: buttonWidth,
      height: buttonHeight,
      label: t(this.language, 'chooseTopic'),
      icon: '⌖',
      backgroundColor: 0x496066,
      hoverColor: 0x566f76,
      pressedColor: 0x394d52,
      fontSize: Math.round(Phaser.Math.Clamp(viewport.shortSide * 0.041, 14, 22)),
      immediateClick: true,
      onClick: () => void this.openTopicSelect()
    });

    new Button(this, buttonX, viewport.height * 0.69, {
      width: buttonWidth,
      height: buttonHeight * 0.88,
      label: t(this.language, 'mainMenu'),
      backgroundColor: 0x728488,
      hoverColor: 0x82969a,
      pressedColor: 0x5f7074,
      fontSize: Math.round(Phaser.Math.Clamp(viewport.shortSide * 0.036, 13, 20)),
      immediateClick: true,
      onClick: () => this.scene.start('MenuScene')
    });
  }

  private async startNextRound(topicId: TopicId): Promise<void> {
    await adService.showInterstitial();
    this.scene.start('QuizScene', { topicId });
  }

  private async openTopicSelect(): Promise<void> {
    await adService.showInterstitial();
    this.scene.start('TopicSelectScene');
  }

  private drawPassportStamp(x: number, y: number, scale: number, stamp: string, color: number): void {
    const graphics = this.add.graphics();
    const radius = 112 * scale;

    graphics.lineStyle(Math.max(3, 6 * scale), color, 0.92);
    graphics.strokeCircle(x, y, radius);
    graphics.lineStyle(Math.max(2, 3 * scale), color, 0.55);
    graphics.strokeCircle(x, y, 86 * scale);
    graphics.fillStyle(color, 0.12);
    graphics.fillCircle(x, y, 108 * scale);

    this.add.image(x, y - 8 * scale, ASSET_KEYS.icons.trophy).setDisplaySize(82 * scale, 82 * scale);

    this.add
      .text(x, y + 64 * scale, stamp, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(30 * scale, 11),
        fontStyle: '900',
        color: cssColor(color)
      })
      .setOrigin(0.5)
      .setAngle(-8);
  }
}
