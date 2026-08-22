/**
 * NexusVerse Core - Immutable State Store with Actions & Reducers
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusStateStore = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class StateStore {
    constructor(initialState = {}, rootReducer = null) {
      this.state = Object.freeze({ ...initialState });
      this.reducer = rootReducer || ((state, action) => ({ ...state, ...action.payload }));
      this.listeners = new Set();
      this.middlewares = [];
      this.actionHistory = [];
    }

    getState() {
      return this.state;
    }

    subscribe(listener) {
      this.listeners.add(listener);
      return () => this.listeners.delete(listener);
    }

    applyMiddleware(...middlewares) {
      this.middlewares.push(...middlewares);
    }

    dispatch(action) {
      if (typeof action === 'function') {
        return action(this.dispatch.bind(this), this.getState.bind(this));
      }

      if (!action || typeof action.type !== 'string') {
        throw new Error('Actions must be objects with a string "type" property');
      }

      const chain = this.middlewares.map(middleware => middleware(this));
      const composed = chain.reduce((a, b) => (...args) => a(b(...args)), (act) => this._rawDispatch(act));
      return composed(action);
    }

    _rawDispatch(action) {
      const prevState = this.state;
      this.state = Object.freeze(this.reducer(this.state, action));
      this.actionHistory.push({ action, timestamp: Date.now(), state: this.state });
      
      for (const listener of this.listeners) {
        try {
          listener(this.state, prevState, action);
        } catch (err) {
          console.error('[StateStore] Subscriber notification error:', err);
        }
      }
      return action;
    }

    select(selectorFn) {
      return selectorFn(this.state);
    }
  }

  const initialAppGlobalState = {
    user: {
      id: 'usr-default-alex',
      username: 'Alex Mercer',
      email: 'alex.mercer@nexusverse.io',
      level: 14,
      xp: 8450,
      streak: 12,
      tier: 'Diamond V'
    },
    ui: {
      activeTheme: 'dark',
      soundMuted: false,
      sidebarCollapsed: false,
      activeModal: null
    },
    courses: {
      enrolled: ['web-dev', 'javascript', 'python'],
      progress: {
        'web-dev': 68,
        'javascript': 45,
        'python': 20
      }
    },
    games: {
      highScores: {
        snake: 2450,
        memory: 12,
        typing: 84,
        trivia: 950
      }
    }
  };

  function rootAppReducer(state = initialAppGlobalState, action) {
    switch (action.type) {
      case 'USER_AWARD_XP':
        return {
          ...state,
          user: {
            ...state.user,
            xp: state.user.xp + action.payload.amount,
            level: Math.floor((state.user.xp + action.payload.amount) / 600) + 1
          }
        };
      case 'THEME_SWITCH':
        return {
          ...state,
          ui: { ...state.ui, activeTheme: action.payload.theme }
        };
      case 'GAME_RECORD_SCORE':
        return {
          ...state,
          games: {
            ...state.games,
            highScores: {
              ...state.games.highScores,
              [action.payload.game]: Math.max(state.games.highScores[action.payload.game] || 0, action.payload.score)
            }
          }
        };
      default:
        return state;
    }
  }

  return new StateStore(initialAppGlobalState, rootAppReducer);
}));
