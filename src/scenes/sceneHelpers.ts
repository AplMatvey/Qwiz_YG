import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH } from '../gameConfig';

export const palette = {
  ink: '#12343f',
  muted: '#5d7478',
  paper: 0xf7efe2,
  panel: 0xffffff,
  teal: 0x2f8f83,
  coral: 0xd85f4f,
  gold: 0xe0a33a
};

export interface ViewportLayout {
  width: number;
  height: number;
  centerX: number;
  centerY: number;
  shortSide: number;
  longSide: number;
  isLandscape: boolean;
  margin: number;
}

export interface PortraitFrame {
  scale: number;
  left: number;
  top: number;
  width: number;
  height: number;
  x: (value: number) => number;
  y: (value: number) => number;
  size: (value: number) => number;
}

export function getViewport(scene: Phaser.Scene): ViewportLayout {
  const width = scene.scale.width;
  const height = scene.scale.height;
  const shortSide = Math.min(width, height);

  return {
    width,
    height,
    centerX: width / 2,
    centerY: height / 2,
    shortSide,
    longSide: Math.max(width, height),
    isLandscape: width > height * 1.05,
    margin: Phaser.Math.Clamp(shortSide * 0.05, 16, 40)
  };
}

export function getPortraitFrame(scene: Phaser.Scene): PortraitFrame {
  const viewport = getViewport(scene);
  const scale = Math.min(viewport.width / GAME_WIDTH, viewport.height / GAME_HEIGHT);
  const width = GAME_WIDTH * scale;
  const height = GAME_HEIGHT * scale;
  const left = (viewport.width - width) / 2;
  const top = (viewport.height - height) / 2;

  return {
    scale,
    left,
    top,
    width,
    height,
    x: (value: number) => left + value * scale,
    y: (value: number) => top + value * scale,
    size: (value: number) => value * scale
  };
}

export function fontSize(value: number, min = 12): string {
  return `${Math.max(min, Math.round(value))}px`;
}

export function addCoverBackground(scene: Phaser.Scene, key: string): Phaser.GameObjects.Image {
  const viewport = getViewport(scene);
  const image = scene.add.image(viewport.centerX, viewport.centerY, key);
  const texture = scene.textures.get(key);
  const source = texture.getSourceImage() as HTMLImageElement | HTMLCanvasElement;
  const scale = Math.max(viewport.width / source.width, viewport.height / source.height);

  image.setScale(scale);
  return image;
}

export function drawTravelBackground(scene: Phaser.Scene, accent = palette.teal): Phaser.GameObjects.Graphics {
  const viewport = getViewport(scene);
  const sx = viewport.width / GAME_WIDTH;
  const sy = viewport.height / GAME_HEIGHT;
  const px = (value: number) => value * sx;
  const py = (value: number) => value * sy;

  scene.cameras.main.setBackgroundColor(palette.paper);

  const graphics = scene.add.graphics();
  graphics.fillStyle(0xdcefed, 1);
  graphics.fillRect(0, 0, viewport.width, viewport.height);
  graphics.fillStyle(0xf7efe2, 1);
  graphics.fillRect(0, viewport.height * 0.62, viewport.width, viewport.height * 0.38);

  graphics.fillStyle(0xcbdab8, 0.78);
  graphics.fillPoints(
    [
      new Phaser.Geom.Point(px(52), py(338)),
      new Phaser.Geom.Point(px(190), py(250)),
      new Phaser.Geom.Point(px(330), py(324)),
      new Phaser.Geom.Point(px(294), py(430)),
      new Phaser.Geom.Point(px(154), py(458)),
      new Phaser.Geom.Point(px(76), py(406))
    ],
    true
  );
  graphics.fillPoints(
    [
      new Phaser.Geom.Point(px(275), py(470)),
      new Phaser.Geom.Point(px(360), py(536)),
      new Phaser.Geom.Point(px(330), py(724)),
      new Phaser.Geom.Point(px(242), py(810)),
      new Phaser.Geom.Point(px(206), py(644))
    ],
    true
  );
  graphics.fillPoints(
    [
      new Phaser.Geom.Point(px(420), py(320)),
      new Phaser.Geom.Point(px(566), py(286)),
      new Phaser.Geom.Point(px(690), py(356)),
      new Phaser.Geom.Point(px(650), py(516)),
      new Phaser.Geom.Point(px(494), py(520)),
      new Phaser.Geom.Point(px(398), py(432))
    ],
    true
  );
  graphics.fillPoints(
    [
      new Phaser.Geom.Point(px(536), py(524)),
      new Phaser.Geom.Point(px(650), py(536)),
      new Phaser.Geom.Point(px(704), py(698)),
      new Phaser.Geom.Point(px(620), py(846)),
      new Phaser.Geom.Point(px(492), py(744))
    ],
    true
  );
  graphics.fillPoints(
    [
      new Phaser.Geom.Point(px(668), py(430)),
      new Phaser.Geom.Point(px(806), py(472)),
      new Phaser.Geom.Point(px(846), py(604)),
      new Phaser.Geom.Point(px(764), py(694)),
      new Phaser.Geom.Point(px(656), py(626))
    ],
    true
  );

  graphics.lineStyle(Math.max(2, viewport.shortSide * 0.006), accent, 0.42);
  graphics.beginPath();
  graphics.moveTo(px(92), py(1036));
  [
    [138, 994],
    [188, 956],
    [250, 936],
    [326, 920],
    [390, 884],
    [436, 850],
    [500, 798],
    [564, 760],
    [620, 770],
    [704, 782],
    [764, 708],
    [810, 642]
  ].forEach(([x, y]) => graphics.lineTo(px(x), py(y)));
  graphics.strokePath();

  const routeDots = [
    [92, 1036],
    [250, 936],
    [436, 850],
    [620, 770],
    [810, 642]
  ];
  routeDots.forEach(([x, y]) => {
    graphics.fillStyle(0xffffff, 1);
    graphics.fillCircle(px(x), py(y), Math.max(6, viewport.shortSide * 0.018));
    graphics.lineStyle(Math.max(2, viewport.shortSide * 0.005), accent, 0.85);
    graphics.strokeCircle(px(x), py(y), Math.max(6, viewport.shortSide * 0.018));
  });

  return graphics;
}

export function addHeader(scene: Phaser.Scene, title: string, subtitle?: string): void {
  const frame = getPortraitFrame(scene);

  scene.add
    .text(frame.x(GAME_WIDTH / 2), frame.y(110), title, {
      fontFamily: '"Segoe UI", Arial, sans-serif',
      fontSize: fontSize(frame.size(56), 18),
      fontStyle: '900',
      color: palette.ink,
      align: 'center',
      wordWrap: { width: frame.size(760), useAdvancedWrap: true }
    })
    .setOrigin(0.5);

  if (subtitle) {
    scene.add
      .text(frame.x(GAME_WIDTH / 2), frame.y(174), subtitle, {
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: fontSize(frame.size(27), 12),
        fontStyle: '600',
        color: palette.muted,
        align: 'center',
        wordWrap: { width: frame.size(720), useAdvancedWrap: true }
      })
      .setOrigin(0.5);
  }
}

export function addPanel(scene: Phaser.Scene, x: number, y: number, width: number, height: number, color = palette.panel): Phaser.GameObjects.Graphics {
  const panel = scene.add.graphics();
  panel.fillStyle(color, 0.94);
  panel.fillRoundedRect(x - width / 2, y - height / 2, width, height, 8);
  panel.lineStyle(2, 0xd5e2df, 0.9);
  panel.strokeRoundedRect(x - width / 2, y - height / 2, width, height, 8);
  return panel;
}

export function adjustColor(color: number, amount: number): number {
  const red = Phaser.Math.Clamp(((color >> 16) & 0xff) + amount, 0, 255);
  const green = Phaser.Math.Clamp(((color >> 8) & 0xff) + amount, 0, 255);
  const blue = Phaser.Math.Clamp((color & 0xff) + amount, 0, 255);
  return (red << 16) + (green << 8) + blue;
}

export function cssColor(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}
