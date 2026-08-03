import Phaser from 'phaser';
import { ASSET_KEYS } from '../assets';
import { BUTTON_CURSOR } from './Button';

export type AnswerButtonState = 'normal' | 'disabled' | 'correct' | 'wrong' | 'hidden';

export const ANSWER_BUTTON_ACTIVATE_START = 'answer-button-activate-start';

const STATE_COLORS: Record<Exclude<AnswerButtonState, 'hidden'>, { fill: number; stroke: number; text: string; badge: number }> = {
  normal: { fill: 0xffffff, stroke: 0xd8e5e4, text: '#17343b', badge: 0x2f8f83 },
  disabled: { fill: 0xe4eceb, stroke: 0xc4d0cf, text: '#7a8b8f', badge: 0x9aa8aa },
  correct: { fill: 0xdff6ea, stroke: 0x36a66f, text: '#123b2b', badge: 0x36a66f },
  wrong: { fill: 0xffe4df, stroke: 0xd85f4f, text: '#4a1f1a', badge: 0xd85f4f }
};

export class AnswerButton extends Phaser.GameObjects.Container {
  private readonly hitZone: Phaser.GameObjects.Zone;
  private readonly hoverFrame: Phaser.GameObjects.Graphics;
  private readonly background?: Phaser.GameObjects.Graphics;
  private readonly backgroundImage?: Phaser.GameObjects.Image;
  private readonly badge: Phaser.GameObjects.Graphics;
  private readonly badgeText: Phaser.GameObjects.Text;
  private readonly answerText: Phaser.GameObjects.Text;
  private readonly widthValue: number;
  private readonly heightValue: number;
  private readonly badgeRadius: number;
  private readonly badgeX: number;
  private readonly answerTextX: number;
  private readonly answerTextWrap: number;
  private readonly baseFontSize: number;
  private answerState: AnswerButtonState = 'normal';
  private answer = '';
  private pressed = false;
  private hovered = false;
  private interactionEnabled = true;
  private activationLocked = false;
  private lastClickAt = -Infinity;
  private clickHandler?: (answer: string, button: AnswerButton) => void;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    index: number,
    width: number,
    height: number,
    onClick: (answer: string, button: AnswerButton) => void
  ) {
    super(scene, x, y);

    this.widthValue = width;
    this.heightValue = height;
    this.badgeRadius = Math.max(11, Math.min(27, height * 0.28));
    this.badgeX = Math.max(this.badgeRadius + 12, Math.min(54, height * 0.5));
    this.answerTextX = -width / 2 + this.badgeX + this.badgeRadius + Math.max(10, height * 0.14);
    this.answerTextWrap = Math.max(96, width - (this.badgeX + this.badgeRadius + Math.max(24, height * 0.3)));
    this.baseFontSize = Math.max(14, Math.min(30, height * 0.28));
    this.clickHandler = onClick;

    this.hoverFrame = scene.add.graphics();
    this.hoverFrame.setVisible(false);

    if (scene.textures.exists(ASSET_KEYS.ui.answerDefault)) {
      this.backgroundImage = scene.add.image(0, 0, ASSET_KEYS.ui.answerDefault).setDisplaySize(width, height);
    } else {
      this.background = scene.add.graphics();
    }
    this.badge = scene.add.graphics();
    this.badgeText = scene.add
      .text(-width / 2 + this.badgeX, 0, String.fromCharCode(65 + index), {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: `${Math.round(Math.max(12, this.baseFontSize * 0.92))}px`,
        fontStyle: '800',
        color: '#ffffff'
      })
      .setOrigin(0.5);
    this.answerText = scene.add
      .text(this.answerTextX, 0, '', {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: `${Math.round(this.baseFontSize)}px`,
        fontStyle: '700',
        color: '#17343b',
        wordWrap: { width: this.answerTextWrap, useAdvancedWrap: true }
      })
      .setOrigin(0, 0.5);

    this.answerText.setShadow(0, 1, 'rgba(13, 38, 48, 0.16)', 2, false, true);
    this.badgeText.setShadow(0, 2, 'rgba(13, 38, 48, 0.35)', 3, false, true);

    this.add([
      this.hoverFrame,
      ...(this.backgroundImage ? [this.backgroundImage] : []),
      ...(this.background ? [this.background] : []),
      this.badge,
      this.badgeText,
      this.answerText
    ]);
    const hitPadding = 6;
    this.hitZone = scene.add.zone(0, 0, width + hitPadding * 2, height + hitPadding * 2).setOrigin(0.5);
    this.hitZone.setInteractive();
    if (this.hitZone.input) {
      this.hitZone.input.cursor = BUTTON_CURSOR;
    }
    this.add(this.hitZone);

    this.hitZone.on(Phaser.Input.Events.POINTER_DOWN, () => {
      if (!this.canReceivePointer()) {
        return;
      }
      this.pressed = true;
      this.applyPressVisuals();
    });
    this.hitZone.on(Phaser.Input.Events.POINTER_UP, () => {
      if (!this.canReceivePointer() || !this.pressed) {
        return;
      }
      this.activate();
    });

    this.hitZone.on(Phaser.Input.Events.POINTER_OVER, () => {
      if (this.canReceivePointer()) {
        this.hovered = true;
        if (!this.pressed) {
          this.applyHoverVisuals();
        }
      }
    });
    this.hitZone.on(Phaser.Input.Events.POINTER_OUT, () => {
      this.hovered = false;
      this.resetPressVisuals();
    });
    this.hitZone.on('pointerupoutside', () => this.resetPressVisuals());
    this.hitZone.on('pointercancel', () => this.resetPressVisuals());

    scene.add.existing(this);
    this.redraw();
  }

  setAnswer(answer: string, label = answer): this {
    this.answer = answer;
    this.answerText.setText(label);
    this.fitAnswerText(label);
    return this;
  }

  getAnswer(): string {
    return this.answer;
  }

  setState(state: AnswerButtonState): this {
    this.answerState = state;
    this.pressed = false;
    this.hovered = false;
    this.activationLocked = false;
    this.scene.tweens.killTweensOf(this);
    this.backgroundImage?.clearTint();
    this.clearHoverFrame();
    this.setVisible(state !== 'hidden');
    this.setAlpha(state === 'disabled' ? 0.55 : 1);
    this.setScale(1);

    if (this.hitZone.input) {
      this.hitZone.input.enabled = state === 'normal' && this.interactionEnabled;
    }

    this.redraw();
    return this;
  }

  getState(): AnswerButtonState {
    return this.answerState;
  }

  setInteractionEnabled(enabled: boolean, resetVisuals = true): this {
    this.interactionEnabled = enabled;

    if (this.hitZone.input) {
      this.hitZone.input.enabled = enabled && this.answerState === 'normal' && !this.activationLocked;
    }

    if (!enabled && resetVisuals) {
      this.pressed = false;
      this.hovered = false;
      this.backgroundImage?.clearTint();
      this.clearHoverFrame();
      this.scene.tweens.killTweensOf(this);
      this.setScale(1);
    }

    return this;
  }

  private redraw(): void {
    if (this.answerState === 'hidden') {
      return;
    }

    const colors = STATE_COLORS[this.answerState];

    if (this.backgroundImage) {
      const texture = this.answerState === 'correct'
        ? ASSET_KEYS.ui.answerCorrect
        : this.answerState === 'wrong'
          ? ASSET_KEYS.ui.answerWrong
          : ASSET_KEYS.ui.answerDefault;
      this.backgroundImage.setTexture(texture).setDisplaySize(this.widthValue, this.heightValue);
      this.backgroundImage.setAlpha(this.answerState === 'disabled' ? 0.72 : 1);
    } else if (this.background) {
      this.background.clear();
      this.background.fillStyle(colors.fill, 1);
      this.background.fillRoundedRect(-this.widthValue / 2, -this.heightValue / 2, this.widthValue, this.heightValue, 8);
      this.background.lineStyle(3, colors.stroke, this.answerState === 'normal' ? 0.55 : 1);
      this.background.strokeRoundedRect(-this.widthValue / 2, -this.heightValue / 2, this.widthValue, this.heightValue, 8);
    }

    this.badge.clear();
    this.badge.fillStyle(colors.badge, 1);
    this.badge.fillCircle(-this.widthValue / 2 + this.badgeX, 0, this.badgeRadius);
    this.answerText.setColor(colors.text);

    if (this.answerState === 'normal') {
      this.drawNormalFrame();
    } else {
      this.clearHoverFrame();
    }
  }

  private applyPressVisuals(): void {
    this.scene.tweens.killTweensOf(this);
    this.drawHoverFrame(true, true);
    this.scene.tweens.add({
      targets: this,
      scaleX: 0.96,
      scaleY: 0.96,
      duration: 80,
      ease: 'Sine.easeOut'
    });
    this.backgroundImage?.setTint(0xecf5f2);
  }

  private resetPressVisuals(keepHover = false): void {
    if (this.activationLocked) {
      return;
    }

    this.pressed = false;
    this.backgroundImage?.clearTint();
    if (keepHover && this.hovered && this.answerState === 'normal') {
      this.drawHoverFrame(true, false);
    } else if (this.answerState === 'normal') {
      this.drawNormalFrame();
    } else {
      this.clearHoverFrame();
    }
    this.scene.tweens.killTweensOf(this);
    this.scene.tweens.add({
      targets: this,
      scaleX: keepHover && this.hovered && this.answerState === 'normal' ? 1.012 : 1,
      scaleY: keepHover && this.hovered && this.answerState === 'normal' ? 1.012 : 1,
      duration: 100,
      ease: 'Back.easeOut'
    });
  }

  private applyHoverVisuals(): void {
    this.scene.tweens.killTweensOf(this);
    this.drawHoverFrame(true, false);
    this.scene.tweens.add({
      targets: this,
      scaleX: 1.02,
      scaleY: 1.02,
      duration: 90,
      ease: 'Sine.easeOut'
    });
    this.backgroundImage?.setTint(0xf8fffd);
  }

  private activate(): void {
    const now = this.scene.time.now;

    if (now - this.lastClickAt < 260) {
      this.resetPressVisuals();
      return;
    }

    this.lastClickAt = now;
    this.activationLocked = true;
    this.pressed = false;
    this.hovered = false;

    if (this.hitZone.input) {
      this.hitZone.input.enabled = false;
    }

    this.emit(ANSWER_BUTTON_ACTIVATE_START, this);
    this.backgroundImage?.clearTint();
    this.clearHoverFrame();
    this.scene.tweens.killTweensOf(this);
    this.scene.tweens.add({
      targets: this,
      scaleX: 1,
      scaleY: 1,
      duration: 100,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.activationLocked = false;
        this.clickHandler?.(this.answer, this);
      }
    });
  }

  private canReceivePointer(): boolean {
    return this.answerState === 'normal' && this.interactionEnabled && !this.activationLocked;
  }

  private drawNormalFrame(): void {
    this.hoverFrame.clear();
    this.hoverFrame.setVisible(true);
    this.hoverFrame.fillStyle(0x0d2630, 0.1);
    this.hoverFrame.fillRoundedRect(-this.widthValue / 2 + 2, -this.heightValue / 2 + 5, this.widthValue, this.heightValue, 11);
    this.hoverFrame.lineStyle(2, 0xffffff, 0.42);
    this.hoverFrame.strokeRoundedRect(-this.widthValue / 2, -this.heightValue / 2, this.widthValue, this.heightValue, 9);
    this.hoverFrame.lineStyle(1, 0x0d2630, 0.12);
    this.hoverFrame.strokeRoundedRect(-this.widthValue / 2, -this.heightValue / 2, this.widthValue, this.heightValue, 9);
  }

  private drawHoverFrame(visible: boolean, pressed: boolean): void {
    this.hoverFrame.clear();
    this.hoverFrame.setVisible(visible);

    if (!visible) {
      return;
    }

    this.hoverFrame.fillStyle(0x0d2630, pressed ? 0.2 : 0.14);
    this.hoverFrame.fillRoundedRect(-this.widthValue / 2 + 3, -this.heightValue / 2 + 7, this.widthValue, this.heightValue, 13);
    this.hoverFrame.lineStyle(pressed ? 4 : 5, 0xffffff, pressed ? 0.78 : 0.96);
    this.hoverFrame.strokeRoundedRect(-this.widthValue / 2 - 5, -this.heightValue / 2 - 5, this.widthValue + 10, this.heightValue + 10, 13);
    this.hoverFrame.lineStyle(2, 0x0d2630, pressed ? 0.22 : 0.18);
    this.hoverFrame.strokeRoundedRect(-this.widthValue / 2 - 1, -this.heightValue / 2 - 1, this.widthValue + 2, this.heightValue + 2, 9);
  }

  private clearHoverFrame(): void {
    this.drawHoverFrame(false, false);
  }

  private fitAnswerText(answer: string): void {
    const fontSize = answer.length > 48 ? this.baseFontSize * 0.76 : answer.length > 34 ? this.baseFontSize * 0.86 : this.baseFontSize;

    this.answerText.setStyle({
      fontFamily: '"Segoe UI", Arial, sans-serif',
      fontSize: `${Math.round(fontSize)}px`,
      fontStyle: '700',
      color: '#17343b',
      wordWrap: { width: this.answerTextWrap, useAdvancedWrap: true }
    });
    this.answerText.setLineSpacing(fontSize <= 24 ? 0 : 3);
  }
}
