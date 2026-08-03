import Phaser from 'phaser';
import { ASSET_KEYS, assetKey } from '../assets';
import { QUESTIONS } from '../data/questions';
import { getTopic, type TopicId } from '../data/topics';
import { GAME_HEIGHT, GAME_WIDTH } from '../gameConfig';
import { localizeQuestionText, localizeTopic, t, type Language } from '../i18n';
import { adService } from '../sdk/ads';
import { gameStorage } from '../sdk/storage';
import { yandexSdk } from '../sdk/yandexSdk';
import { QuizManager } from '../systems/QuizManager';
import { ScoreManager } from '../systems/ScoreManager';
import { ANSWER_BUTTON_ACTIVATE_START, AnswerButton } from '../ui/AnswerButton';
import { Button } from '../ui/Button';
import { HintButton } from '../ui/HintButton';
import { ProgressBar } from '../ui/ProgressBar';
import { addCoverBackground, fontSize, getPortraitFrame, getViewport, palette } from './sceneHelpers';

interface QuizSceneData {
  topicId?: TopicId;
}

interface QuizLayout {
  isLandscape: boolean;
  questionPanelX: number;
  questionPanelY: number;
  questionPanelWidth: number;
  questionPanelHeight: number;
  questionImageX: number;
  questionImageY: number;
  questionImageWidth: number;
  questionImageHeight: number;
  questionTextX: number;
  questionTextY: number;
  questionTextWithImageY: number;
  questionTextWrap: number;
  routeStartX: number;
  routeEndX: number;
  routeY: number;
}

export class QuizScene extends Phaser.Scene {
  private quizManager!: QuizManager;
  private readonly scoreManager = new ScoreManager();
  private language: Language = 'ru';
  private topicId: TopicId = 'world-capitals';
  private progressBar!: ProgressBar;
  private routeGraphics!: Phaser.GameObjects.Graphics;
  private questionText!: Phaser.GameObjects.Text;
  private questionImage!: Phaser.GameObjects.Image;
  private planeIcon!: Phaser.GameObjects.Image;
  private metaText!: Phaser.GameObjects.Text;
  private scoreText!: Phaser.GameObjects.Text;
  private feedbackText!: Phaser.GameObjects.Text;
  private layout!: QuizLayout;
  private answerButtons: AnswerButton[] = [];
  private removeTwoButton!: HintButton;
  private removeTwoUsed = false;
  private secondChanceUsed = false;
  private secondChanceActive = false;
  private resolving = false;
  private lastRouteIndex = -1;

  constructor() {
    super('QuizScene');
  }

  create(data: QuizSceneData): void {
    this.language = gameStorage.getLanguage();
    this.topicId = data.topicId ?? 'world-capitals';
    this.quizManager = new QuizManager(QUESTIONS);
    this.quizManager.startRound(this.topicId, 10);
    this.scoreManager.reset();
    this.removeTwoUsed = false;
    this.secondChanceUsed = false;
    this.secondChanceActive = false;
    this.resolving = false;
    this.lastRouteIndex = -1;

    addCoverBackground(this, ASSET_KEYS.backgrounds.quiz);
    this.drawLayout();
    this.renderQuestion();

    yandexSdk.gameplayStart();
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => yandexSdk.gameplayStop());
  }

  private drawLayout(): void {
    const topic = localizeTopic(getTopic(this.topicId), this.language);
    const viewport = getViewport(this);

    if (viewport.isLandscape) {
      this.drawLandscapeLayout();
      return;
    }

    const frame = getPortraitFrame(this);

    this.layout = {
      isLandscape: false,
      questionPanelX: frame.x(GAME_WIDTH / 2),
      questionPanelY: frame.y(432),
      questionPanelWidth: frame.size(760),
      questionPanelHeight: frame.size(350),
      questionImageX: frame.x(GAME_WIDTH / 2),
      questionImageY: frame.y(338),
      questionImageWidth: frame.size(188),
      questionImageHeight: frame.size(126),
      questionTextX: frame.x(GAME_WIDTH / 2),
      questionTextY: frame.y(432),
      questionTextWithImageY: frame.y(492),
      questionTextWrap: frame.size(660),
      routeStartX: frame.x(160),
      routeEndX: frame.x(GAME_WIDTH - 160),
      routeY: frame.y(224)
    };

    new Button(this, frame.x(70), frame.y(68), {
      width: frame.size(76),
      height: frame.size(64),
      label: '‹',
      backgroundColor: 0x496066,
      hoverColor: 0x566f76,
      pressedColor: 0x394d52,
      fontSize: Math.round(frame.size(42)),
      onClick: () => this.scene.start('TopicSelectScene')
    });

    this.add
      .text(frame.x(GAME_WIDTH / 2), frame.y(58), topic.title, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(frame.size(38), 14),
        fontStyle: '900',
        color: palette.ink,
        align: 'center',
        wordWrap: { width: frame.size(560), useAdvancedWrap: true }
      })
      .setOrigin(0.5);

    this.metaText = this.add
      .text(frame.x(106), frame.y(132), '', {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(frame.size(26), 11),
        fontStyle: '800',
        color: palette.muted
      })
      .setOrigin(0, 0.5);

    this.scoreText = this.add
      .text(frame.x(GAME_WIDTH - 106), frame.y(132), '', {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(frame.size(26), 11),
        fontStyle: '800',
        color: palette.ink
      })
      .setOrigin(1, 0.5);

    this.progressBar = new ProgressBar(this, frame.x(GAME_WIDTH / 2), frame.y(178), frame.size(690), Math.max(8, frame.size(20)), topic.accent);
    this.routeGraphics = this.add.graphics();
    this.planeIcon = this.add.image(frame.x(160), frame.y(224), ASSET_KEYS.icons.plane).setDisplaySize(frame.size(58), frame.size(58)).setDepth(4);

    this.add.image(this.layout.questionPanelX, this.layout.questionPanelY, ASSET_KEYS.ui.questionPanel).setDisplaySize(this.layout.questionPanelWidth, this.layout.questionPanelHeight);
    this.questionImage = this.add.image(this.layout.questionImageX, this.layout.questionImageY, ASSET_KEYS.maps.world).setVisible(false);

    this.questionText = this.add
      .text(this.layout.questionTextX, this.layout.questionTextY, '', {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(frame.size(36), 14),
        fontStyle: '900',
        color: palette.ink,
        align: 'center',
        wordWrap: { width: this.layout.questionTextWrap, useAdvancedWrap: true }
      })
      .setOrigin(0.5);

    this.answerButtons = [0, 1, 2, 3].map((index) => {
      const button = new AnswerButton(this, frame.x(GAME_WIDTH / 2), frame.y(682 + index * 126), index, frame.size(760), frame.size(108), (answer, answerButton) =>
        this.handleAnswer(answer, answerButton)
      );
      button.on(ANSWER_BUTTON_ACTIVATE_START, (activeButton: AnswerButton) => this.lockAnswerInput(activeButton));
      return button;
    });

    this.feedbackText = this.add
      .text(frame.x(GAME_WIDTH / 2), frame.y(1222), '', {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(frame.size(24), 11),
        fontStyle: '800',
        color: palette.ink,
        align: 'center',
        wordWrap: { width: frame.size(710), useAdvancedWrap: true },
        lineSpacing: 2
      })
      .setOrigin(0.5);

    this.removeTwoButton = new HintButton(this, frame.x(248), frame.y(1348), t(this.language, 'removeTwo'), '−2', () => void this.handleRemoveTwoHint(), {
      width: frame.size(374),
      height: frame.size(78),
      fontSize: Math.round(frame.size(23))
    });

    new HintButton(this, frame.x(652), frame.y(1348), t(this.language, 'secondChance'), '↺', () => {
      this.showInfoModal(
        t(this.language, 'secondChanceTitle'),
        this.secondChanceUsed ? t(this.language, 'secondChanceUsed') : t(this.language, 'secondChanceHint'),
        t(this.language, 'oneMoreTry')
      );
    }, {
      width: frame.size(374),
      height: frame.size(78),
      fontSize: Math.round(frame.size(23))
    }).setEnabled(false);
  }

  private drawLandscapeLayout(): void {
    const viewport = getViewport(this);
    const topic = localizeTopic(getTopic(this.topicId), this.language);
    const topY = Math.max(24, viewport.height * 0.075);
    const progressY = Math.max(74, viewport.height * 0.2);
    const routeY = progressY + Math.max(20, viewport.height * 0.055);
    const panelTop = routeY + Math.max(18, viewport.height * 0.045);
    const hintHeight = Phaser.Math.Clamp(viewport.height * 0.105, 34, 44);
    const hintY = viewport.height - viewport.margin - hintHeight / 2;
    const availableHeight = Math.max(156, hintY - panelTop - viewport.margin * 0.75);
    const columnGap = Math.max(18, viewport.width * 0.025);
    const questionWidth = Math.min(viewport.width * 0.44, 390);
    const answerWidth = Math.min(viewport.width - questionWidth - columnGap - viewport.margin * 2, 390);
    const totalWidth = questionWidth + columnGap + answerWidth;
    const questionX = viewport.centerX - totalWidth / 2 + questionWidth / 2;
    const answerX = questionX + questionWidth / 2 + columnGap + answerWidth / 2;
    const panelHeight = Math.min(availableHeight, Math.max(164, viewport.height * 0.5));
    const panelY = panelTop + panelHeight / 2;
    const answerGap = Math.max(7, viewport.height * 0.018);
    const answerHeight = Math.max(38, (panelHeight - answerGap * 3) / 4);

    this.layout = {
      isLandscape: true,
      questionPanelX: questionX,
      questionPanelY: panelY,
      questionPanelWidth: questionWidth,
      questionPanelHeight: panelHeight,
      questionImageX: questionX,
      questionImageY: panelY - panelHeight * 0.27,
      questionImageWidth: Math.min(126, questionWidth * 0.32),
      questionImageHeight: Math.min(84, panelHeight * 0.32),
      questionTextX: questionX,
      questionTextY: panelY,
      questionTextWithImageY: panelY + panelHeight * 0.22,
      questionTextWrap: questionWidth - 38,
      routeStartX: viewport.margin + 88,
      routeEndX: viewport.width - viewport.margin - 88,
      routeY
    };

    new Button(this, viewport.margin + 20, topY, {
      width: 42,
      height: 38,
      label: '‹',
      backgroundColor: 0x496066,
      hoverColor: 0x566f76,
      pressedColor: 0x394d52,
      fontSize: 24,
      onClick: () => this.scene.start('TopicSelectScene')
    });

    this.add
      .text(viewport.centerX, topY, topic.title, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.05, 15),
        fontStyle: '900',
        color: palette.ink,
        align: 'center',
        wordWrap: { width: viewport.width - viewport.margin * 4 - 96, useAdvancedWrap: true }
      })
      .setOrigin(0.5);

    this.metaText = this.add
      .text(viewport.margin + 78, progressY - 18, '', {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.034, 12),
        fontStyle: '800',
        color: palette.muted
      })
      .setOrigin(0, 0.5);

    this.scoreText = this.add
      .text(viewport.width - viewport.margin - 78, progressY - 18, '', {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.034, 12),
        fontStyle: '800',
        color: palette.ink
      })
      .setOrigin(1, 0.5);

    this.progressBar = new ProgressBar(this, viewport.centerX, progressY, viewport.width - viewport.margin * 2 - 128, 9, topic.accent);
    this.routeGraphics = this.add.graphics();
    this.planeIcon = this.add.image(this.layout.routeStartX, this.layout.routeY, ASSET_KEYS.icons.plane).setDisplaySize(34, 34).setDepth(4);

    this.add.image(this.layout.questionPanelX, this.layout.questionPanelY, ASSET_KEYS.ui.questionPanel).setDisplaySize(this.layout.questionPanelWidth, this.layout.questionPanelHeight);
    this.questionImage = this.add.image(this.layout.questionImageX, this.layout.questionImageY, ASSET_KEYS.maps.world).setVisible(false);

    this.questionText = this.add
      .text(this.layout.questionTextX, this.layout.questionTextY, '', {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.045, 15),
        fontStyle: '900',
        color: palette.ink,
        align: 'center',
        wordWrap: { width: this.layout.questionTextWrap, useAdvancedWrap: true }
      })
      .setOrigin(0.5);

    this.answerButtons = [0, 1, 2, 3].map((index) => {
      const y = panelY - panelHeight / 2 + answerHeight / 2 + index * (answerHeight + answerGap);
      const button = new AnswerButton(this, answerX, y, index, answerWidth, answerHeight, (answer, answerButton) =>
        this.handleAnswer(answer, answerButton)
      );
      button.on(ANSWER_BUTTON_ACTIVATE_START, (activeButton: AnswerButton) => this.lockAnswerInput(activeButton));
      return button;
    });

    this.feedbackText = this.add
      .text(questionX, hintY - hintHeight * 0.88, '', {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(viewport.shortSide * 0.027, 10),
        fontStyle: '800',
        color: palette.ink,
        align: 'center',
        wordWrap: { width: questionWidth, useAdvancedWrap: true },
        lineSpacing: 1
      })
      .setOrigin(0.5);

    const hintWidth = Math.min(answerWidth * 0.48, 178);
    this.removeTwoButton = new HintButton(this, answerX - hintWidth * 0.56, hintY, t(this.language, 'removeTwo'), '−2', () => void this.handleRemoveTwoHint(), {
      width: hintWidth,
      height: hintHeight,
      fontSize: Math.round(Phaser.Math.Clamp(viewport.shortSide * 0.032, 11, 15))
    });

    new HintButton(this, answerX + hintWidth * 0.56, hintY, t(this.language, 'secondChance'), '↺', () => {
      this.showInfoModal(
        t(this.language, 'secondChanceTitle'),
        this.secondChanceUsed ? t(this.language, 'secondChanceUsed') : t(this.language, 'secondChanceHint'),
        t(this.language, 'oneMoreTry')
      );
    }, {
      width: hintWidth,
      height: hintHeight,
      fontSize: Math.round(Phaser.Math.Clamp(viewport.shortSide * 0.032, 11, 15))
    }).setEnabled(false);
  }

  private renderQuestion(): void {
    const question = this.quizManager.getCurrentQuestion();
    const localizedQuestion = localizeQuestionText(question, this.language);
    const currentIndex = this.quizManager.getCurrentIndex();
    const total = this.quizManager.getTotalQuestions();

    this.secondChanceActive = false;
    this.resolving = false;
    this.metaText.setText(t(this.language, 'questionProgress', { current: currentIndex + 1, total }));
    this.progressBar.setProgress((currentIndex + 1) / total);
    this.feedbackText.setText('');
    this.updateScoreText();
    this.drawRoute(currentIndex, total);

    if (question.image) {
      this.questionImage
        .setTexture(assetKey(question.image))
        .setPosition(this.layout.questionImageX, this.layout.questionImageY)
        .setDisplaySize(this.layout.questionImageWidth, this.layout.questionImageHeight)
        .setVisible(true);
      this.questionText.setPosition(this.layout.questionTextX, this.layout.questionTextWithImageY);
    } else {
      this.questionImage.setVisible(false);
      this.questionText.setPosition(this.layout.questionTextX, this.layout.questionTextY);
    }

    this.questionText.setText(localizedQuestion.question);

    question.answers.forEach((answer, index) => {
      this.answerButtons[index].setInteractionEnabled(true).setAnswer(answer, localizedQuestion.answers[index]).setState('normal');
    });

    if (this.removeTwoUsed) {
      this.removeTwoButton.markUsed(t(this.language, 'removedTwoShort'));
    } else {
      this.removeTwoButton.reset(t(this.language, 'removeTwo'));
    }
  }

  private drawRoute(currentIndex: number, total: number): void {
    const { routeStartX, routeEndX, routeY } = this.layout;
    const spacing = (routeEndX - routeStartX) / (total - 1);
    const dotRadius = this.layout.isLandscape ? 8 : 10;
    const passedRadius = this.layout.isLandscape ? 10 : 13;

    this.routeGraphics.clear();
    this.routeGraphics.lineStyle(this.layout.isLandscape ? 3 : 4, 0x9eb9b3, 0.75);
    this.routeGraphics.beginPath();
    this.routeGraphics.moveTo(routeStartX, routeY);

    for (let index = 1; index < total; index += 1) {
      this.routeGraphics.lineTo(routeStartX + spacing * index, routeY);
    }
    this.routeGraphics.strokePath();

    for (let index = 0; index < total; index += 1) {
      const { x } = this.getRoutePoint(index, total);
      const isPassed = index <= currentIndex;
      this.routeGraphics.fillStyle(isPassed ? getTopic(this.topicId).accent : 0xffffff, 1);
      this.routeGraphics.fillCircle(x, routeY, isPassed ? passedRadius : dotRadius);
      this.routeGraphics.lineStyle(3, 0xffffff, 0.95);
      this.routeGraphics.strokeCircle(x, routeY, isPassed ? passedRadius : dotRadius);
    }

    this.movePlane(currentIndex, total);
  }

  private getRoutePoint(index: number, total: number): { x: number; y: number } {
    const spacing = (this.layout.routeEndX - this.layout.routeStartX) / (total - 1);
    return { x: this.layout.routeStartX + spacing * index, y: this.layout.routeY };
  }

  private movePlane(currentIndex: number, total: number): void {
    const target = this.getRoutePoint(currentIndex, total);

    if (this.lastRouteIndex >= 0 && currentIndex > this.lastRouteIndex) {
      this.tweens.add({
        targets: this.planeIcon,
        x: target.x,
        y: target.y,
        angle: -10 + currentIndex * 2,
        duration: 520,
        ease: 'Sine.easeInOut'
      });
    } else {
      this.planeIcon.setPosition(target.x, target.y).setAngle(-10 + currentIndex * 2);
    }

    this.lastRouteIndex = currentIndex;
  }

  private handleAnswer(answer: string, button: AnswerButton): void {
    if (this.resolving) {
      return;
    }

    const isCorrect = this.quizManager.isAnswerCorrect(answer);
    this.setAnswerButtonsEnabled(false);
    this.removeTwoButton.setEnabled(false);

    if (isCorrect) {
      const gained = this.scoreManager.recordCorrect(this.secondChanceActive);
      button.setState('correct');
      this.playAnswerFeedback(true);
      this.feedbackText.setColor('#126b45');
      this.feedbackText.setText(`${t(this.language, 'correct', { points: gained })}\n${this.getCurrentFactText()}`);
      this.updateScoreText();
      this.finishQuestionAfterDelay();
      return;
    }

    button.setState('wrong');
    this.playAnswerFeedback(false);

    if (!this.secondChanceUsed && !this.secondChanceActive) {
      void this.offerSecondChance(button);
      return;
    }

    this.finishWrongAnswer(t(this.language, 'wrong'));
  }

  private async offerSecondChance(wrongButton: AnswerButton): Promise<void> {
    this.resolving = true;

    const accepted = await this.showChoiceModal(
      t(this.language, 'secondChanceTitle'),
      t(this.language, 'secondChanceMessage'),
      t(this.language, 'secondChanceReward'),
      t(this.language, 'watchAd'),
      t(this.language, 'continue')
    );

    if (!accepted) {
      this.finishWrongAnswer(t(this.language, 'wrong'));
      return;
    }

    const rewarded = await adService.showRewarded();

    if (!rewarded) {
      this.finishWrongAnswer(t(this.language, 'adUnavailable'));
      return;
    }

    this.secondChanceUsed = true;
    this.secondChanceActive = true;
    wrongButton.setState('hidden');
    this.feedbackText.setColor('#246b73');
    this.feedbackText.setText(t(this.language, 'secondChanceActive'));
    this.setAnswerButtonsEnabled(true);
    this.removeTwoButton.setEnabled(false);
    this.resolving = false;
  }

  private finishWrongAnswer(message: string): void {
    this.scoreManager.recordWrong();
    this.revealCorrectAnswer();
    this.feedbackText.setColor('#a3362b');
    this.feedbackText.setText(`${message}\n${this.getCurrentFactText()}`);
    this.updateScoreText();
    this.finishQuestionAfterDelay();
  }

  private async handleRemoveTwoHint(): Promise<void> {
    if (this.removeTwoUsed || this.resolving) {
      return;
    }

    this.resolving = true;
    this.setAnswerButtonsEnabled(false);
    this.removeTwoButton.setEnabled(false);

    const accepted = await this.showChoiceModal(
      t(this.language, 'removeTwoTitle'),
      t(this.language, 'removeTwoMessage'),
      t(this.language, 'removeTwoReward'),
      t(this.language, 'watchAd'),
      t(this.language, 'cancel')
    );

    if (!accepted) {
      this.setAnswerButtonsEnabled(true);
      this.removeTwoButton.setEnabled(true);
      this.resolving = false;
      return;
    }

    const rewarded = await adService.showRewarded();

    if (!rewarded) {
      this.feedbackText.setColor('#a3362b');
      this.feedbackText.setText(t(this.language, 'adUnavailable'));
      this.setAnswerButtonsEnabled(true);
      this.removeTwoButton.setEnabled(true);
      this.resolving = false;
      return;
    }

    const answersToHide = this.quizManager.getTwoWrongAnswersToHide();
    this.answerButtons.forEach((button) => {
      if (answersToHide.includes(button.getAnswer())) {
        button.setState('hidden');
      }
    });

    this.removeTwoUsed = true;
    this.removeTwoButton.markUsed(t(this.language, 'removedTwoShort'));
    this.feedbackText.setColor('#246b73');
    this.feedbackText.setText(t(this.language, 'removedTwo'));
    this.setAnswerButtonsEnabled(true);
    this.resolving = false;
  }

  private revealCorrectAnswer(): void {
    const correctAnswer = this.quizManager.getCorrectAnswer();

    this.answerButtons.forEach((button) => {
      if (button.getAnswer() === correctAnswer) {
        button.setState('correct');
      } else if (button.getState() !== 'hidden' && button.getState() !== 'wrong') {
        button.setState('disabled');
      }
    });
  }

  private setAnswerButtonsEnabled(enabled: boolean): void {
    this.answerButtons.forEach((button) => {
      const state = button.getState();

      if (state === 'hidden' || state === 'correct' || state === 'wrong') {
        return;
      }

      button.setInteractionEnabled(enabled);
      button.setState(enabled ? 'normal' : 'disabled');
    });
  }

  private lockAnswerInput(activeButton: AnswerButton): void {
    this.answerButtons.forEach((button) => button.setInteractionEnabled(false, button !== activeButton));
    this.removeTwoButton.setEnabled(false);
  }

  private finishQuestionAfterDelay(): void {
    this.resolving = true;
    this.time.delayedCall(3200, () => {
      if (this.quizManager.moveNext()) {
        this.renderQuestion();
        return;
      }

      void this.finishRound();
    });
  }

  private async finishRound(): Promise<void> {
    const snapshot = this.scoreManager.getSnapshot();
    const { isBest } = await gameStorage.saveRoundResult(snapshot.score, snapshot.bestStreak);

    yandexSdk.gameplayStop();
    this.scene.start('ResultScene', {
      topicId: this.topicId,
      score: snapshot.score,
      correctAnswers: snapshot.correctAnswers,
      totalQuestions: this.quizManager.getTotalQuestions(),
      bestStreak: snapshot.bestStreak,
      isBest
    });
  }

  private getCurrentFactText(): string {
    const localizedQuestion = localizeQuestionText(this.quizManager.getCurrentQuestion(), this.language);
    const fact = localizedQuestion.explanation.trim();
    return fact ? t(this.language, 'fact', { text: fact }) : '';
  }

  private playAnswerFeedback(isCorrect: boolean): void {
    this.flashAnswer(isCorrect);
    this.playAnswerSound(isCorrect);
  }

  private flashAnswer(isCorrect: boolean): void {
    const viewport = getViewport(this);
    const color = isCorrect ? 0x36a66f : 0xd85f4f;
    const overlay = this.add
      .rectangle(viewport.centerX, viewport.centerY, viewport.width, viewport.height, color, 0)
      .setDepth(900);

    this.tweens.add({
      targets: overlay,
      alpha: { from: 0, to: isCorrect ? 0.2 : 0.24 },
      duration: 90,
      yoyo: true,
      ease: 'Sine.easeOut',
      onComplete: () => overlay.destroy()
    });

    this.cameras.main.shake(isCorrect ? 80 : 130, isCorrect ? 0.0015 : 0.0035);
  }

  private playAnswerSound(isCorrect: boolean): void {
    if (!gameStorage.getSoundEnabled()) {
      return;
    }

    const AudioContextCtor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) {
      return;
    }

    const context = new AudioContextCtor();
    const gain = context.createGain();
    gain.connect(context.destination);
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.055, context.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + (isCorrect ? 0.28 : 0.22));

    const frequencies = isCorrect ? [660, 880] : [220, 150];
    frequencies.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      oscillator.type = isCorrect ? 'sine' : 'triangle';
      oscillator.frequency.setValueAtTime(frequency, context.currentTime + index * 0.08);
      oscillator.connect(gain);
      oscillator.start(context.currentTime + index * 0.08);
      oscillator.stop(context.currentTime + index * 0.08 + 0.12);
    });

    window.setTimeout(() => void context.close(), isCorrect ? 360 : 300);
  }

  private updateScoreText(): void {
    this.scoreText.setText(t(this.language, 'score', { score: this.scoreManager.getSnapshot().score }));
  }

  private showInfoModal(title: string, message: string, reward: string): void {
    void this.showChoiceModal(title, message, reward, t(this.language, 'ok'), undefined);
  }

  private showChoiceModal(
    title: string,
    message: string,
    reward: string,
    confirmLabel: string,
    cancelLabel?: string
  ): Promise<boolean> {
    return new Promise((resolve) => {
      const viewport = getViewport(this);
      const panelWidth = Math.min(viewport.width - viewport.margin * 2, viewport.isLandscape ? 620 : 708);
      const panelHeight = Math.min(viewport.height - viewport.margin * 2, viewport.isLandscape ? 320 : 500);
      const panelY = viewport.centerY;
      const textWrap = panelWidth - 72;
      const buttonWidth = Math.min(panelWidth - 64, viewport.isLandscape ? 260 : 560);
      const buttonHeight = Phaser.Math.Clamp(panelHeight * 0.14, 42, 78);
      const titleY = panelY - panelHeight * 0.33;
      const messageY = panelY - panelHeight * 0.12;
      const rewardY = panelY + panelHeight * 0.08;
      const confirmY = panelY + (cancelLabel ? panelHeight * 0.29 : panelHeight * 0.33);
      const cancelY = panelY + panelHeight * 0.43;
      const modal = this.add.container(0, 0).setDepth(1000);
      const blocker = this.add.rectangle(viewport.centerX, viewport.centerY, viewport.width, viewport.height, 0x102d36, 0.64).setInteractive();
      const panel = this.add.image(viewport.centerX, panelY, ASSET_KEYS.ui.modalPanel).setDisplaySize(panelWidth, panelHeight);

      const titleText = this.add
        .text(viewport.centerX, titleY, title, {
          fontFamily: '"Segoe UI", Arial, sans-serif',
          fontSize: fontSize(viewport.shortSide * 0.052, 18),
          fontStyle: '900',
          color: palette.ink,
          align: 'center',
          wordWrap: { width: textWrap, useAdvancedWrap: true }
        })
        .setOrigin(0.5);

      const messageText = this.add
        .text(viewport.centerX, messageY, message, {
          fontFamily: '"Segoe UI", Arial, sans-serif',
          fontSize: fontSize(viewport.shortSide * 0.039, 14),
          fontStyle: '700',
          color: palette.muted,
          align: 'center',
          wordWrap: { width: textWrap, useAdvancedWrap: true }
        })
        .setOrigin(0.5);

      const rewardText = this.add
        .text(viewport.centerX, rewardY, reward, {
          fontFamily: '"Segoe UI", Arial, sans-serif',
          fontSize: fontSize(viewport.shortSide * 0.037, 13),
          fontStyle: '800',
          color: '#246b73',
          align: 'center',
          wordWrap: { width: textWrap, useAdvancedWrap: true }
        })
        .setOrigin(0.5);

      const cleanup = (result: boolean): void => {
        modal.destroy(true);
        resolve(result);
      };

      const confirmButton = new Button(this, viewport.centerX, confirmY, {
        width: buttonWidth,
        height: buttonHeight,
        label: confirmLabel,
        icon: '▶',
        backgroundColor: palette.teal,
        hoverColor: 0x37a093,
        pressedColor: 0x24746a,
        fontSize: Math.round(Phaser.Math.Clamp(viewport.shortSide * 0.037, 13, 24)),
        onClick: () => cleanup(true)
      });
      modal.add([blocker, panel, titleText, messageText, rewardText, confirmButton]);

      if (cancelLabel) {
        const cancelButton = new Button(this, viewport.centerX, cancelY, {
          width: buttonWidth,
          height: buttonHeight * 0.9,
          label: cancelLabel,
          backgroundColor: 0x728488,
          hoverColor: 0x82969a,
          pressedColor: 0x5f7074,
          fontSize: Math.round(Phaser.Math.Clamp(viewport.shortSide * 0.034, 12, 22)),
          onClick: () => cleanup(false)
        });
        modal.add(cancelButton);
      }
    });
  }
}
