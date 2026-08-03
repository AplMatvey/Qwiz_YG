import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [localYandexSdkFallback()],
  server: {
    watch: {
      ignored: ['**/dist/**']
    }
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
    chunkSizeWarningLimit: 1500
  }
});

function localYandexSdkFallback() {
  const mockSdkSource = `
(() => {
  if (window.YaGames) return;

  const dataKey = '__around_world_quiz_mock_yandex_data__';
  const readData = () => {
    try {
      return JSON.parse(localStorage.getItem(dataKey) || '{}');
    } catch {
      return {};
    }
  };
  const writeData = (data) => {
    try {
      localStorage.setItem(dataKey, JSON.stringify(data));
    } catch {}
  };
  const delay = (callback) => window.setTimeout(callback, 220);
  const log = (...args) => console.info('[MockYandexSDK]', ...args);

  window.YaGames = {
    init: async () => {
      log('initialized local fallback');
      return {
        EVENTS: {
          ACCOUNT_SELECTION_DIALOG_CLOSED: 'ACCOUNT_SELECTION_DIALOG_CLOSED',
          ACCOUNT_SELECTION_DIALOG_OPENED: 'ACCOUNT_SELECTION_DIALOG_OPENED',
          EXIT: 'EXIT',
          HISTORY_BACK: 'HISTORY_BACK'
        },
        features: {
          LoadingAPI: {
            ready: () => log('LoadingAPI.ready')
          },
          GameplayAPI: {
            start: () => log('GameplayAPI.start'),
            stop: () => log('GameplayAPI.stop')
          }
        },
        adv: {
          showRewardedVideo: ({ callbacks = {} } = {}) => {
            log('showRewardedVideo');
            callbacks.onOpen?.();
            delay(() => {
              callbacks.onRewarded?.();
              callbacks.onClose?.(true);
            });
          },
          showFullscreenAdv: ({ callbacks = {} } = {}) => {
            log('showFullscreenAdv');
            callbacks.onOpen?.();
            delay(() => callbacks.onClose?.(true));
          }
        },
        getPlayer: async () => ({
          getData: async (keys) => {
            const data = readData();
            if (!keys) return data;
            return keys.reduce((result, key) => {
              result[key] = data[key];
              return result;
            }, {});
          },
          setData: async (data) => {
            writeData({ ...readData(), ...data });
          },
          setStats: async (stats) => log('setStats', stats)
        }),
        on: (eventName, listener) => {
          window.addEventListener(eventName, listener);
          return () => window.removeEventListener(eventName, listener);
        },
        off: (eventName, listener) => window.removeEventListener(eventName, listener),
        dispatchEvent: async (eventName, detail) => {
          window.dispatchEvent(new CustomEvent(eventName, { detail }));
        }
      };
    }
  };
})();
`;

  const serveMockSdk = (_request: unknown, response: { setHeader: (name: string, value: string) => void; end: (body: string) => void }) => {
    response.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    response.setHeader('Cache-Control', 'no-store');
    response.end(mockSdkSource);
  };

  return {
    name: 'local-yandex-sdk-fallback',
    apply: 'serve' as const,
    configureServer(server: { middlewares: { use: (path: string, handler: typeof serveMockSdk) => void } }) {
      server.middlewares.use('/sdk.js', serveMockSdk);
    },
    configurePreviewServer(server: { middlewares: { use: (path: string, handler: typeof serveMockSdk) => void } }) {
      server.middlewares.use('/sdk.js', serveMockSdk);
    }
  };
}
