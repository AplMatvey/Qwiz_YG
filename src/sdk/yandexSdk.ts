export interface YandexPlayer {
  isAuthorized?: () => boolean;
  getData?: (keys?: string[]) => Promise<Record<string, unknown>>;
  setData?: (data: Record<string, unknown>, flush?: boolean) => Promise<void>;
  setStats?: (stats: Record<string, number>) => Promise<void>;
  incrementStats?: (increments: Record<string, number>) => Promise<Record<string, number>>;
  getStats?: (keys?: string[]) => Promise<Record<string, number>>;
}

export interface YandexGamesSdk {
  adv?: {
    showFullscreenAdv?: (options?: {
      callbacks?: {
        onOpen?: () => void;
        onClose?: (wasShown: boolean) => void;
        onError?: (error: unknown) => void;
      };
    }) => void;
    showRewardedVideo?: (options?: {
      callbacks?: {
        onOpen?: () => void;
        onRewarded?: () => void;
        onClose?: (wasShown: boolean) => void;
        onError?: (error: unknown) => void;
      };
    }) => void;
  };
  features?: {
    LoadingAPI?: {
      ready?: () => void;
    };
    GameplayAPI?: {
      start?: () => void;
      stop?: () => void;
    };
  };
  getPlayer?: (options?: { signed?: boolean }) => Promise<YandexPlayer>;
  getStorage?: () => Promise<Storage>;
  auth?: {
    openAuthDialog?: () => Promise<void>;
  };
  EVENTS?: {
    ACCOUNT_SELECTION_DIALOG_CLOSED?: string;
    ACCOUNT_SELECTION_DIALOG_OPENED?: string;
    EXIT?: string;
    HISTORY_BACK?: string;
  };
  on?: (eventName: string, listener: () => void) => (() => void) | void;
  off?: (eventName: string, listener: () => void) => void;
  dispatchEvent?: (eventName: string, detail?: object) => Promise<unknown>;
}

declare global {
  interface Window {
    YaGames?: {
      init: (options?: { signed?: boolean }) => Promise<YandexGamesSdk>;
    };
  }
}

class YandexSdkService {
  private sdk: YandexGamesSdk | null = null;
  private initPromise: Promise<YandexGamesSdk | null> | null = null;
  private playerPromise: Promise<YandexPlayer | null> | null = null;
  private loadingReadySent = false;
  private sdkEventsBound = false;
  private applicationPaused = false;
  private readonly pauseHandlers = new Set<() => void>();
  private readonly resumeHandlers = new Set<() => void>();

  init(): Promise<YandexGamesSdk | null> {
    if (this.initPromise) {
      return this.initPromise;
    }

    this.initPromise = this.initInternal();
    return this.initPromise;
  }

  getSdk(): YandexGamesSdk | null {
    return this.sdk;
  }

  isLocalDevelopment(): boolean {
    const hostname = window.location.hostname.toLowerCase();
    return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '';
  }

  isSdkAvailable(): boolean {
    return Boolean(this.sdk);
  }

  async getPlayer(): Promise<YandexPlayer | null> {
    if (this.playerPromise) {
      return this.playerPromise;
    }

    this.playerPromise = this.getPlayerInternal();
    return this.playerPromise;
  }

  markLoadingReady(): void {
    if (this.loadingReadySent) {
      return;
    }

    this.loadingReadySent = true;
    this.sdk?.features?.LoadingAPI?.ready?.();
    this.logDev('LoadingAPI.ready sent');
  }

  gameplayStart(): void {
    this.sdk?.features?.GameplayAPI?.start?.();
  }

  gameplayStop(): void {
    this.sdk?.features?.GameplayAPI?.stop?.();
  }

  pauseApplication(): void {
    if (this.applicationPaused) {
      return;
    }

    this.applicationPaused = true;
    this.pauseHandlers.forEach((handler) => handler());
  }

  resumeApplication(): void {
    if (!this.applicationPaused) {
      return;
    }

    this.applicationPaused = false;
    this.resumeHandlers.forEach((handler) => handler());
  }

  onApplicationPause(handler: () => void): () => void {
    this.pauseHandlers.add(handler);
    return () => this.pauseHandlers.delete(handler);
  }

  onApplicationResume(handler: () => void): () => void {
    this.resumeHandlers.add(handler);
    return () => this.resumeHandlers.delete(handler);
  }

  private async getPlayerInternal(): Promise<YandexPlayer | null> {
    const sdk = await this.init();

    if (!sdk?.getPlayer) {
      this.logDev('Yandex player is unavailable, using local storage only');
      return null;
    }

    try {
      return await sdk.getPlayer();
    } catch (error) {
      console.warn('Yandex player initialization failed', error);
      return null;
    }
  }

  private async initInternal(): Promise<YandexGamesSdk | null> {
    const sdkScriptSrc = this.getSdkScriptSrc();

    if (!window.YaGames && sdkScriptSrc) {
      try {
        await this.loadSdkScript(sdkScriptSrc);
      } catch (error) {
        console.warn('Yandex SDK script loading failed', error);
      }
    }

    if (!window.YaGames) {
      this.logDev('Yandex SDK is unavailable, local fallback mode is active');
      return null;
    }

    try {
      this.sdk = await window.YaGames.init();
      this.bindSdkEvents(this.sdk);
      this.logDev('Yandex SDK initialized');
      return this.sdk;
    } catch (error) {
      console.warn('Yandex SDK initialization failed', error);
      return null;
    }
  }

  private getSdkScriptSrc(): string | null {
    const params = new URLSearchParams(window.location.search);
    const hostname = window.location.hostname.toLowerCase();
    const shouldForceSdk = params.has('ysdk');
    const isYandexHost = hostname.includes('yandex.');
    const isLocalHost = hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '';

    if (params.get('ysdk') === '0') {
      return null;
    }

    if (isYandexHost || shouldForceSdk || !isLocalHost) {
      return '/sdk.js';
    }

    return null;
  }

  private loadSdkScript(src: string): Promise<void> {
    const targetSrc = new URL(src, window.location.href).href;
    const existingScript = [...document.querySelectorAll<HTMLScriptElement>('script[data-yandex-games-sdk="true"]')]
      .find((script) => script.src === targetSrc);

    if (existingScript) {
      return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.dataset.yandexGamesSdk = 'true';
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Unable to load /sdk.js'));
      document.head.append(script);
    });
  }

  private bindSdkEvents(sdk: YandexGamesSdk): void {
    if (this.sdkEventsBound || !sdk.on) {
      return;
    }

    this.sdkEventsBound = true;

    sdk.on('game_api_pause', () => {
      this.logDev('game_api_pause received');
      this.pauseApplication();
    });
    sdk.on('game_api_resume', () => {
      this.logDev('game_api_resume received');
      this.resumeApplication();
    });

    const accountSelectionClosed = sdk.EVENTS?.ACCOUNT_SELECTION_DIALOG_CLOSED;
    if (accountSelectionClosed) {
      sdk.on(accountSelectionClosed, () => {
        this.logDev('account selection dialog closed');
        window.location.reload();
      });
    }
  }

  private logDev(message: string): void {
    if (import.meta.env.DEV) {
      console.info(`[YandexSDK] ${message}`);
    }
  }
}

export const yandexSdk = new YandexSdkService();
