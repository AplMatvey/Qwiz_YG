import { yandexSdk, type YandexPlayer } from './yandexSdk';
import { normalizeLanguage, type Language } from '../i18n';
import { normalizeOrientationMode, type OrientationMode } from '../orientation';

const BEST_SCORE_KEY = 'around_world_quiz_best_score';
const PROGRESS_KEY = 'around_world_quiz_progress_v1';

export interface GameProgress {
  bestScore: number;
  playedRounds: number;
  bestStreak: number;
  soundEnabled: boolean;
  language: Language;
  orientationMode: OrientationMode;
}

export interface RoundSaveResult {
  isBest: boolean;
  progress: GameProgress;
}

const DEFAULT_PROGRESS: GameProgress = {
  bestScore: 0,
  playedRounds: 0,
  bestStreak: 0,
  soundEnabled: true,
  language: 'ru',
  orientationMode: 'portrait'
};

class GameStorage {
  private progress: GameProgress = { ...DEFAULT_PROGRESS };
  private player: YandexPlayer | null = null;

  async init(): Promise<void> {
    this.progress = this.readLocalProgress();
    this.player = await yandexSdk.getPlayer();

    if (!this.player?.getData) {
      return;
    }

    try {
      const data = await this.player.getData([PROGRESS_KEY, BEST_SCORE_KEY]);
      this.progress = this.mergeProgress(this.progress, data[PROGRESS_KEY], data[BEST_SCORE_KEY]);
      this.writeLocalProgress(this.progress);
    } catch (error) {
      console.warn('Cloud progress loading failed', error);
    }
  }

  getBestScore(): number {
    return this.progress.bestScore;
  }

  getBestStreak(): number {
    return this.progress.bestStreak;
  }

  getPlayedRounds(): number {
    return this.progress.playedRounds;
  }

  getSoundEnabled(): boolean {
    return this.progress.soundEnabled;
  }

  getLanguage(): Language {
    return this.progress.language;
  }

  getOrientationMode(): OrientationMode {
    return this.progress.orientationMode;
  }

  async saveBestScore(score: number): Promise<boolean> {
    if (score <= this.progress.bestScore) {
      return false;
    }

    this.progress.bestScore = score;
    await this.flushProgress();
    return true;
  }

  async saveRoundResult(score: number, bestStreak: number): Promise<RoundSaveResult> {
    const isBest = score > this.progress.bestScore;

    this.progress = {
      ...this.progress,
      bestScore: Math.max(this.progress.bestScore, score),
      playedRounds: this.progress.playedRounds + 1,
      bestStreak: Math.max(this.progress.bestStreak, bestStreak)
    };

    await this.flushProgress();
    return { isBest, progress: { ...this.progress } };
  }

  async setSoundEnabled(soundEnabled: boolean): Promise<void> {
    this.progress.soundEnabled = soundEnabled;
    await this.flushProgress();
  }

  async setLanguage(language: string): Promise<void> {
    this.progress.language = normalizeLanguage(language);
    await this.flushProgress();
  }

  async setOrientationMode(orientationMode: string): Promise<void> {
    this.progress.orientationMode = normalizeOrientationMode(orientationMode);
    await this.flushProgress();
  }

  private async flushProgress(): Promise<void> {
    this.writeLocalProgress(this.progress);

    try {
      await this.player?.setData?.({ [PROGRESS_KEY]: this.progress, [BEST_SCORE_KEY]: this.progress.bestScore }, true);
      await this.player?.setStats?.({
        bestScore: this.progress.bestScore,
        playedRounds: this.progress.playedRounds,
        bestStreak: this.progress.bestStreak
      });
    } catch (error) {
      console.warn('Cloud progress saving failed', error);
    }
  }

  private readLocalProgress(): GameProgress {
    try {
      const rawProgress = window.localStorage.getItem(PROGRESS_KEY);

      if (rawProgress) {
        return this.normalizeProgress(JSON.parse(rawProgress));
      }

      return this.normalizeProgress({ bestScore: Number(window.localStorage.getItem(BEST_SCORE_KEY) ?? 0) });
    } catch {
      return { ...DEFAULT_PROGRESS };
    }
  }

  private writeLocalProgress(progress: GameProgress): void {
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
      window.localStorage.setItem(BEST_SCORE_KEY, String(progress.bestScore));
    } catch {
      // Local storage may be disabled in embedded browsers.
    }
  }

  private mergeProgress(localProgress: GameProgress, cloudProgress: unknown, cloudBestScore: unknown): GameProgress {
    const hasCloudProgress = Boolean(cloudProgress && typeof cloudProgress === 'object');
    const normalizedCloud = hasCloudProgress ? this.normalizeProgress(cloudProgress) : localProgress;
    const legacyCloudBest = Number(cloudBestScore ?? 0);

    return {
      bestScore: Math.max(localProgress.bestScore, normalizedCloud.bestScore, Number.isFinite(legacyCloudBest) ? legacyCloudBest : 0),
      playedRounds: Math.max(localProgress.playedRounds, normalizedCloud.playedRounds),
      bestStreak: Math.max(localProgress.bestStreak, normalizedCloud.bestStreak),
      soundEnabled: hasCloudProgress ? normalizedCloud.soundEnabled : localProgress.soundEnabled,
      language: hasCloudProgress ? normalizedCloud.language : localProgress.language,
      orientationMode: hasCloudProgress ? normalizedCloud.orientationMode : localProgress.orientationMode
    };
  }

  private normalizeProgress(value: unknown): GameProgress {
    if (!value || typeof value !== 'object') {
      return { ...DEFAULT_PROGRESS };
    }

    const progress = value as Partial<GameProgress>;
    return {
      bestScore: this.safeNumber(progress.bestScore),
      playedRounds: this.safeNumber(progress.playedRounds),
      bestStreak: this.safeNumber(progress.bestStreak),
      soundEnabled: typeof progress.soundEnabled === 'boolean' ? progress.soundEnabled : DEFAULT_PROGRESS.soundEnabled,
      language: normalizeLanguage(progress.language),
      orientationMode: normalizeOrientationMode(progress.orientationMode)
    };
  }

  private safeNumber(value: unknown): number {
    const numberValue = Number(value ?? 0);
    return Number.isFinite(numberValue) && numberValue >= 0 ? numberValue : 0;
  }
}

export const gameStorage = new GameStorage();
