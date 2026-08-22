/**
 * ============================================================================
 * NEXUSVERSE - THEME SWITCHER & APPEARANCE ENGINE
 * ============================================================================
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusTheme = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class ThemeManager {
    constructor() {
      this.themes = ['dark', 'light', 'cyberpunk', 'purple', 'green', 'contrast', 'sunset'];
      this.currentTheme = this.loadSavedTheme();
      this.applyTheme(this.currentTheme);
    }

    loadSavedTheme() {
      try {
        const saved = localStorage.getItem('nexus_theme');
        if (saved && this.themes.includes(saved)) {
          return saved;
        }
      } catch (e) {}

      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        return 'dark'; // Default to modern dark
      }
      return 'dark';
    }

    applyTheme(themeName) {
      if (!this.themes.includes(themeName)) themeName = 'dark';
      document.documentElement.setAttribute('data-theme', themeName);
      this.currentTheme = themeName;

      try {
        localStorage.setItem('nexus_theme', themeName);
      } catch (e) {}

      // Dispatch global theme change event
      window.dispatchEvent(new CustomEvent('nexus:theme-changed', { detail: { theme: themeName } }));

      // Update UI active buttons if present
      document.querySelectorAll('[data-theme-btn]').forEach(btn => {
        if (btn.dataset.themeBtn === themeName) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
    }

    setTheme(themeName) {
      this.applyTheme(themeName);
    }

    toggleLightDark() {
      const nextTheme = this.currentTheme === 'light' ? 'dark' : 'light';
      this.setTheme(nextTheme);
      return nextTheme;
    }
  }

  return new ThemeManager();
}));
