/**
 * NEXUSVERSE Progressive Web App (PWA) Client Controller
 * Manages service worker lifecycle, installation prompts, and offline network state.
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusPWA = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class PWAManager {
    constructor() {
      this.deferredPrompt = null;
      this.isOnline = typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean' ? navigator.onLine : true;
      this.listeners = new Set();
    }

    init() {
      if (typeof window === 'undefined') return;

      this._registerServiceWorker();
      this._bindInstallPrompt();
      this._bindNetworkListeners();
    }

    _registerServiceWorker() {
      if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
        window.addEventListener('load', () => {
          navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
              console.log('[PWA] Service Worker registered with scope:', registration.scope);
            })
            .catch((err) => {
              console.warn('[PWA] Service Worker registration failed:', err);
            });
        });
      }
    }

    _bindInstallPrompt() {
      window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        this.deferredPrompt = e;
        this._notify('installable', true);
      });

      window.addEventListener('appinstalled', () => {
        this.deferredPrompt = null;
        this._notify('installed', true);
        console.log('[PWA] Application successfully installed.');
      });
    }

    _bindNetworkListeners() {
      window.addEventListener('online', () => {
        this.isOnline = true;
        this._notify('network', { online: true });
      });

      window.addEventListener('offline', () => {
        this.isOnline = false;
        this._notify('network', { online: false });
      });
    }

    async promptInstall() {
      if (!this.deferredPrompt) {
        return { outcome: 'dismissed', reason: 'no-prompt' };
      }
      this.deferredPrompt.prompt();
      const choice = await this.deferredPrompt.userChoice;
      this.deferredPrompt = null;
      return choice;
    }

    on(callback) {
      this.listeners.add(callback);
      return () => this.listeners.delete(callback);
    }

    _notify(event, data) {
      for (const listener of this.listeners) {
        try {
          listener(event, data);
        } catch (e) {
          console.error('[PWA Event Error]', e);
        }
      }
    }
  }

  const pwa = new PWAManager();
  if (typeof window !== 'undefined') {
    pwa.init();
  }

  return pwa;
}));
