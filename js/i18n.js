/**
 * ============================================================================
 * NEXUSVERSE - INTERNATIONALIZATION (i18n) ENGINE
 * ============================================================================
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusI18n = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const translations = {
    en: {
      "app.title": "NexusVerse - Digital Learning & Arcade Platform",
      "nav.dashboard": "Dashboard",
      "nav.courses": "Courses",
      "nav.arcade": "Arcade",
      "nav.community": "Community",
      "nav.rankings": "Rankings",
      "nav.badges": "Badges",
      "nav.pricing": "Pricing",
      "hero.title": "Master Code. Conquer Games. Build the Future.",
      "hero.cta.courses": "Explore 10 Courses",
      "hero.cta.arcade": "Enter Arcade Center",
      "games.snake": "Cyber Snake Arcade",
      "games.memory": "Neuro Match Memory",
      "games.tictactoe": "Quantum Tic-Tac-Toe",
      "games.typing": "Developer Speed Typing",
      "games.quiz": "Code Trivia Showdown",
      "games.puzzle": "15-Tile Sliding Puzzle",
      "games.number": "High-Low Number Radar"
    },
    es: {
      "app.title": "NexusVerse - Plataforma de Aprendizaje y Arcade",
      "nav.dashboard": "Panel de Control",
      "nav.courses": "Cursos",
      "nav.arcade": "Arcade",
      "nav.community": "Comunidad",
      "nav.rankings": "Clasificaciones",
      "nav.badges": "Insignias",
      "nav.pricing": "Precios",
      "hero.title": "Domina el Código. Conquista Juegos. Construye el Futuro.",
      "hero.cta.courses": "Explorar 10 Cursos",
      "hero.cta.arcade": "Entrar al Centro Arcade",
      "games.snake": "Cyber Snake Arcade",
      "games.memory": "Memoria Neuro Match",
      "games.tictactoe": "Tres en Raya Cuántico",
      "games.typing": "Mecanografía para Desarrolladores",
      "games.quiz": "Batalla de Trivia de Código",
      "games.puzzle": "Rompecabezas de 15 Fichas",
      "games.number": "Radar de Números Alto-Bajo"
    }
  };

  class I18nManager {
    constructor() {
      this.currentLocale = 'en';
      this.translations = translations;
    }

    setLocale(locale) {
      if (this.translations[locale]) {
        this.currentLocale = locale;
        return true;
      }
      return false;
    }

    t(key, fallback = '') {
      const dict = this.translations[this.currentLocale] || this.translations['en'];
      return dict[key] || fallback || key;
    }
  }

  return new I18nManager();
}));
