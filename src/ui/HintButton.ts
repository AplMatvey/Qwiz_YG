import Phaser from 'phaser';
import { Button } from './Button';

export class HintButton extends Button {
  private used = false;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    label: string,
    icon: string,
    onClick: () => void,
    options: { width?: number; height?: number; fontSize?: number } = {}
  ) {
    super(scene, x, y, {
      width: options.width ?? 374,
      height: options.height ?? 78,
      label,
      icon,
      fontSize: options.fontSize ?? 23,
      backgroundColor: 0x214f5a,
      hoverColor: 0x2a6470,
      pressedColor: 0x183c45,
      onClick
    });
  }

  markUsed(label = 'Использовано'): void {
    this.used = true;
    this.setLabel(label);
    this.setEnabled(false);
  }

  reset(label: string): void {
    this.used = false;
    this.setLabel(label);
    this.setEnabled(true);
  }

  isUsed(): boolean {
    return this.used;
  }
}
