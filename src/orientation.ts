export type OrientationMode = 'portrait' | 'landscape';

export const ORIENTATION_MODES: { mode: OrientationMode; icon: string }[] = [
  { mode: 'portrait', icon: '↕' },
  { mode: 'landscape', icon: '↔' }
];

export function normalizeOrientationMode(mode: string | null | undefined): OrientationMode {
  return mode === 'landscape' ? 'landscape' : 'portrait';
}

export async function applyOrientationMode(mode: OrientationMode): Promise<void> {
  if (typeof window === 'undefined') {
    return;
  }

  const lockTarget: OrientationLockType = mode === 'landscape' ? 'landscape' : 'portrait';

  try {
    if (document.fullscreenEnabled && !document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    }
  } catch {
    // Some embeds do not allow fullscreen; orientation lock may still work or be ignored.
  }

  try {
    await window.screen.orientation?.lock?.(lockTarget);
  } catch {
    // Browser support varies, so the game keeps its responsive layout as fallback.
  }
}
