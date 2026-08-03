import Phaser from 'phaser';
export class ProgressBar extends Phaser.GameObjects.Container {
  private readonly background?: Phaser.GameObjects.Graphics;
  private readonly fill?: Phaser.GameObjects.Graphics;
  private readonly widthValue: number;
  private readonly heightValue: number;
  private readonly fillColor: number;

  constructor(scene: Phaser.Scene, x: number, y: number, width: number, height: number, fillColor = 0x2f8f83) {
    super(scene, x, y);

    this.widthValue = width;
    this.heightValue = height;
    this.fillColor = fillColor;
    this.background = scene.add.graphics();
    this.fill = scene.add.graphics();
    this.add([this.background, this.fill]);
    scene.add.existing(this);
    this.setProgress(0);
  }

  setProgress(progress: number): this {
    const clamped = Phaser.Math.Clamp(progress, 0, 1);
    const radius = this.heightValue / 2;

    this.background?.clear();
    this.background?.fillStyle(0xd9e8e7, 1);
    this.background?.fillRoundedRect(-this.widthValue / 2, -this.heightValue / 2, this.widthValue, this.heightValue, radius);

    this.fill?.clear();
    this.fill?.fillStyle(this.fillColor, 1);
    this.fill?.fillRoundedRect(
      -this.widthValue / 2,
      -this.heightValue / 2,
      Math.max(this.heightValue, this.widthValue * clamped),
      this.heightValue,
      radius
    );

    return this;
  }
}
