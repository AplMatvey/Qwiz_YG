import Phaser from 'phaser';

export const BUTTON_CURSOR =
  'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2728%27 height=%2728%27 viewBox=%270 0 28 28%27%3E%3Cpath d=%27M5 3l14 13-7 1.2L9 24 5 3z%27 fill=%27%23fff8d6%27 stroke=%27%230d2630%27 stroke-width=%272.5%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M18.5 16.2l5.2 5.1-3.2 3.2-5-5.3%27 fill=%27none%27 stroke=%27%230d2630%27 stroke-width=%273%27 stroke-linecap=%27round%27/%3E%3C/svg%3E") 5 3, pointer';

export interface ButtonOptions {
  width: number;
  height: number;
  label: string;
  icon?: string;
  backgroundColor?: number;
  hoverColor?: number;
  pressedColor?: number;
  strokeColor?: number;
  textColor?: string;
  fontSize?: number;
  iconFontSize?: number;
  hitPadding?: number;
  hoverScale?: number;
  pressScale?: number;
  clickCooldownMs?: number;
  useHandCursor?: boolean;
  immediateClick?: boolean;
  onClick?: () => void;
}

type ButtonVisualState = 'normal' | 'hover' | 'pressed' | 'disabled';

export class Button extends Phaser.GameObjects.Container {
  private readonly hitZone: Phaser.GameObjects.Zone;
  protected readonly background: Phaser.GameObjects.Graphics;
  protected readonly labelText: Phaser.GameObjects.Text;
  protected readonly iconText?: Phaser.GameObjects.Text;
  protected readonly buttonWidth: number;
  protected readonly buttonHeight: number;
  private readonly colors: Required<Pick<ButtonOptions, 'backgroundColor' | 'hoverColor' | 'pressedColor' | 'strokeColor'>>;
  private readonly hoverScale: number;
  private readonly pressScale: number;
  private readonly clickCooldownMs: number;
  private readonly immediateClick: boolean;
  private enabled = true;
  private pressed = false;
  private hovered = false;
  private activationLocked = false;
  private lastClickAt = -Infinity;
  private clickHandler?: () => void;

  constructor(scene: Phaser.Scene, x: number, y: number, options: ButtonOptions) {
    super(scene, x, y);

    this.buttonWidth = options.width;
    this.buttonHeight = options.height;
    this.colors = {
      backgroundColor: options.backgroundColor ?? 0x246b73,
      hoverColor: options.hoverColor ?? 0x2b7f88,
      pressedColor: options.pressedColor ?? 0x1d565d,
      strokeColor: options.strokeColor ?? 0xffffff
    };
    this.hoverScale = options.hoverScale ?? 1.025;
    this.pressScale = options.pressScale ?? 0.96;
    this.clickCooldownMs = options.clickCooldownMs ?? 260;
    this.immediateClick = options.immediateClick ?? false;
    this.clickHandler = options.onClick;

    this.background = scene.add.graphics();
    this.add(this.background);

    const isIconOnly = Boolean(options.icon) && options.label.trim().length === 0;

    if (options.icon) {
      const iconX = isIconOnly ? 0 : -this.buttonWidth / 2 + Phaser.Math.Clamp(this.buttonWidth * 0.22, 24, 44);
      this.iconText = scene.add
        .text(iconX, 0, options.icon, {
          fontFamily: '"Segoe UI Symbol", "Segoe UI Emoji", Arial, sans-serif',
          fontSize: `${Math.round(options.iconFontSize ?? (options.fontSize ?? 30) * 1.08)}px`,
          color: options.textColor ?? '#ffffff'
        })
        .setOrigin(0.5);
      this.add(this.iconText);
    }

    const textOffset = options.icon && !isIconOnly ? Phaser.Math.Clamp(this.buttonWidth * 0.07, 10, 24) : 0;
    const reservedIconWidth = options.icon && !isIconOnly ? Phaser.Math.Clamp(this.buttonWidth * 0.48, 70, 120) : 0;
    const labelWrapWidth = Math.max(24, this.buttonWidth - reservedIconWidth);
    this.labelText = scene.add
      .text(textOffset, 0, options.label, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: `${options.fontSize ?? 30}px`,
        fontStyle: '700',
        color: options.textColor ?? '#ffffff',
        align: 'center',
        wordWrap: { width: labelWrapWidth, useAdvancedWrap: true }
      })
      .setOrigin(0.5);
    this.labelText.setVisible(!isIconOnly);
    this.add(this.labelText);

    const hitPadding = options.hitPadding ?? 6;
    this.hitZone = scene.add.zone(0, 0, this.buttonWidth + hitPadding * 2, this.buttonHeight + hitPadding * 2).setOrigin(0.5);
    this.hitZone.setInteractive();
    if (this.hitZone.input) {
      this.hitZone.input.cursor = options.useHandCursor === false ? false : BUTTON_CURSOR;
    }
    this.add(this.hitZone);

    this.hitZone.on(Phaser.Input.Events.POINTER_OVER, () => {
      if (!this.canReceivePointer()) {
        return;
      }
      this.hovered = true;
      this.applyVisualState(this.pressed ? 'pressed' : 'hover');
    });
    this.hitZone.on(Phaser.Input.Events.POINTER_OUT, () => {
      this.hovered = false;
      this.resetToNormal();
    });
    this.hitZone.on(Phaser.Input.Events.POINTER_DOWN, () => {
      if (!this.canReceivePointer()) {
        return;
      }
      this.pressed = true;
      this.applyVisualState('pressed');
    });
    this.hitZone.on(Phaser.Input.Events.POINTER_UP, () => {
      if (!this.canReceivePointer() || !this.pressed) {
        return;
      }
      this.activate();
    });
    this.hitZone.on('pointerupoutside', () => this.resetToNormal());
    this.hitZone.on('pointercancel', () => this.resetToNormal());

    scene.add.existing(this);
    this.redraw(this.colors.backgroundColor, 'normal');
  }

  setLabel(label: string): this {
    this.labelText.setText(label);
    return this;
  }

  setOnClick(handler: () => void): this {
    this.clickHandler = handler;
    return this;
  }

  setEnabled(enabled: boolean): this {
    this.enabled = enabled;
    this.pressed = false;
    this.hovered = false;
    this.activationLocked = false;
    this.scene.tweens.killTweensOf(this);
    this.setAlpha(enabled ? 1 : 0.56);
    this.setScale(1);

    if (this.hitZone.input) {
      this.hitZone.input.enabled = enabled;
    }

    this.applyVisualState(enabled ? 'normal' : 'disabled', false);
    return this;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  protected redraw(color: number, state: ButtonVisualState = 'normal'): void {
    const fillColor = this.enabled ? color : 0x8aa0a3;
    const isHover = state === 'hover';
    const isPressed = state === 'pressed';
    this.background.clear();

    if (this.enabled && (isHover || isPressed)) {
      this.background.fillStyle(0x0d2630, isPressed ? 0.22 : 0.16);
      this.background.fillRoundedRect(-this.buttonWidth / 2 + 3, -this.buttonHeight / 2 + 7, this.buttonWidth, this.buttonHeight, 9);
      this.background.lineStyle(isPressed ? 4 : 5, 0xffffff, isPressed ? 0.82 : 0.95);
      this.background.strokeRoundedRect(
        -this.buttonWidth / 2 - 5,
        -this.buttonHeight / 2 - 5,
        this.buttonWidth + 10,
        this.buttonHeight + 10,
        12
      );
      this.background.lineStyle(2, 0x0d2630, isPressed ? 0.28 : 0.22);
      this.background.strokeRoundedRect(
        -this.buttonWidth / 2 - 1,
        -this.buttonHeight / 2 - 1,
        this.buttonWidth + 2,
        this.buttonHeight + 2,
        9
      );
    }

    if (this.enabled && !isHover && !isPressed) {
      this.background.fillStyle(0x0d2630, 0.12);
      this.background.fillRoundedRect(-this.buttonWidth / 2 + 2, -this.buttonHeight / 2 + 5, this.buttonWidth, this.buttonHeight, 9);
    }

    this.background.fillStyle(fillColor, 1);
    this.background.fillRoundedRect(-this.buttonWidth / 2, -this.buttonHeight / 2, this.buttonWidth, this.buttonHeight, 8);
    this.background.lineStyle(isHover ? 4 : 2, this.colors.strokeColor, this.enabled ? (isHover ? 0.9 : 0.48) : 0.12);
    this.background.strokeRoundedRect(-this.buttonWidth / 2, -this.buttonHeight / 2, this.buttonWidth, this.buttonHeight, 8);
    if (this.enabled && !isHover && !isPressed) {
      this.background.lineStyle(1, 0x0d2630, 0.18);
      this.background.strokeRoundedRect(-this.buttonWidth / 2, -this.buttonHeight / 2, this.buttonWidth, this.buttonHeight, 8);
    }

    const textShadowColor = isHover || isPressed ? 'rgba(13, 38, 48, 0.55)' : 'rgba(13, 38, 48, 0.28)';
    this.labelText.setShadow(0, isHover ? 3 : 2, textShadowColor, isHover ? 5 : 3, false, true);
    this.iconText?.setShadow(0, isHover ? 3 : 2, textShadowColor, isHover ? 5 : 3, false, true);
  }

  private canReceivePointer(): boolean {
    return this.enabled && !this.activationLocked;
  }

  private activate(): void {
    const now = this.scene.time.now;

    if (now - this.lastClickAt < this.clickCooldownMs) {
      this.resetToNormal();
      return;
    }

    this.lastClickAt = now;
    this.activationLocked = true;
    this.pressed = false;
    this.hovered = false;

    if (this.hitZone.input) {
      this.hitZone.input.enabled = false;
    }

    if (this.immediateClick) {
      this.applyVisualState('normal', true, () => {
        if (this.hitZone.input && this.enabled) {
          this.hitZone.input.enabled = true;
        }
        this.activationLocked = false;
      });
      this.clickHandler?.();
      return;
    }

    this.applyVisualState('normal', true, () => {
      if (this.hitZone.input && this.enabled) {
        this.hitZone.input.enabled = true;
      }
      this.activationLocked = false;
      this.clickHandler?.();
    });
  }

  private resetToNormal(): void {
    if (this.activationLocked) {
      return;
    }

    this.pressed = false;
    this.applyVisualState(this.enabled ? 'normal' : 'disabled');
  }

  private applyVisualState(state: ButtonVisualState, animated = true, onComplete?: () => void): void {
    const color = state === 'pressed'
      ? this.colors.pressedColor
      : state === 'hover'
        ? this.colors.hoverColor
        : this.colors.backgroundColor;
    const targetScale = state === 'pressed'
      ? this.pressScale
      : state === 'hover'
        ? this.hoverScale
        : 1;

    this.redraw(color, state);
    this.setAlpha(state === 'disabled' ? 0.56 : 1);
    this.scene.tweens.killTweensOf(this);

    if (!animated) {
      this.setScale(targetScale);
      onComplete?.();
      return;
    }

    this.scene.tweens.add({
      targets: this,
      scaleX: targetScale,
      scaleY: targetScale,
      duration: state === 'pressed' ? 80 : 100,
      ease: state === 'pressed' ? 'Sine.easeOut' : 'Back.easeOut',
      onComplete
    });
  }
}
