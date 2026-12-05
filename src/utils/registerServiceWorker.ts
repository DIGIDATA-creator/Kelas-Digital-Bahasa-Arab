import { registerSW } from 'virtual:pwa-register';
import { offlineCacheService } from '../services/offlineCacheService';
import { Materi } from '../types';

export function registerServiceWorker() {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }

  try {
    registerSW({
      immediate: true,
      onOfflineReady() {
        console.log('[PWA] Aplikasi siap digunakan secara offline.');
      },
      onRegisterError(error) {
        console.warn('[PWA] ServiceWorker registration warning:', error);
      },
    });
  } catch (err) {
    console.warn('[PWA] ServiceWorker init note:', err);
  }
}

export function syncServiceWorkerMateriCache(materiList: Materi[]) {
  offlineCacheService.cacheAllMateriAndKosakata(materiList);
}
