import { yandexSdk } from './yandexSdk';

class AdService {
  private readonly interstitialCooldownMs = 60_000;
  private isAdActive = false;
  private lastInterstitialAt = -Infinity;

  async showRewarded(): Promise<boolean> {
    const sdk = await yandexSdk.init();
    const showRewardedVideo = sdk?.adv?.showRewardedVideo;

    if (!showRewardedVideo) {
      if (yandexSdk.isLocalDevelopment()) {
        console.info('[YandexAds] Rewarded ad is mocked in local development.');
        return true;
      }

      return false;
    }

    if (this.isAdActive) {
      return false;
    }

    this.isAdActive = true;
    yandexSdk.pauseApplication();
    yandexSdk.gameplayStop();

    return new Promise((resolve) => {
      let rewarded = false;

      try {
        showRewardedVideo({
          callbacks: {
            onRewarded: () => {
              rewarded = true;
            },
            onClose: () => {
              this.finishAd(true);
              resolve(rewarded);
            },
            onError: (error) => {
              console.warn('Rewarded ad failed', error);
              this.finishAd(true);
              resolve(false);
            }
          }
        });
      } catch (error) {
        console.warn('Rewarded ad call failed', error);
        this.finishAd(true);
        resolve(false);
      }
    });
  }

  async showInterstitial(): Promise<void> {
    const sdk = await yandexSdk.init();
    const showFullscreenAdv = sdk?.adv?.showFullscreenAdv;

    if (!showFullscreenAdv || this.isAdActive || !this.canShowInterstitial()) {
      return;
    }

    this.isAdActive = true;
    this.lastInterstitialAt = Date.now();
    yandexSdk.pauseApplication();
    yandexSdk.gameplayStop();

    await new Promise<void>((resolve) => {
      try {
        showFullscreenAdv({
          callbacks: {
            onClose: () => {
              this.finishAd(false);
              resolve();
            },
            onError: (error) => {
              console.warn('Interstitial ad failed', error);
              this.finishAd(false);
              resolve();
            }
          }
        });
      } catch (error) {
        console.warn('Interstitial ad call failed', error);
        this.finishAd(false);
        resolve();
      }
    });
  }

  private canShowInterstitial(): boolean {
    return Date.now() - this.lastInterstitialAt >= this.interstitialCooldownMs;
  }

  private finishAd(resumeGameplay: boolean): void {
    this.isAdActive = false;
    yandexSdk.resumeApplication();
    if (resumeGameplay) {
      yandexSdk.gameplayStart();
    }
  }
}

export const adService = new AdService();
