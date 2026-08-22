/**
 * ============================================================================
 * NEXUSVERSE - CENTRALIZED REACTIVE STATE STORE
 * ============================================================================
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusState = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class ReactiveStore {
    constructor(initialState = {}) {
      this.state = new Proxy(initialState, {
        set: (target, prop, value) => {
          const oldVal = target[prop];
          target[prop] = value;
          this.notify(prop, value, oldVal);
          return true;
        }
      });
      this.subscribers = new Map();
      this.history = [];
    }

    get(key) {
      return this.state[key];
    }

    set(key, value) {
      this.history.push({ key, value, timestamp: Date.now() });
      if (this.history.length > 200) this.history.shift();
      this.state[key] = value;
    }

    subscribe(key, listener) {
      if (!this.subscribers.has(key)) {
        this.subscribers.set(key, new Set());
      }
      this.subscribers.get(key).add(listener);
      return () => this.subscribers.get(key).delete(listener);
    }

    notify(key, newVal, oldVal) {
      if (this.subscribers.has(key)) {
        for (const fn of this.subscribers.get(key)) {
          try {
            fn(newVal, oldVal);
          } catch (err) {
            console.error(`Error in state subscriber for ${key}:`, err);
          }
        }
      }
    }
  }

  return new ReactiveStore({
    currentUser: null,
    activeTheme: 'dark',
    soundEnabled: true,
    activeCourseId: null,
    activeLessonId: null,
    totalXP: 0,
    dailyStreak: 0
  });
}));
