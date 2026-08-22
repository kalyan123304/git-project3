/**
 * NexusVerse Core - Event Bus & Asynchronous Message Dispatcher
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusEventBus = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class EventBus {
    constructor() {
      this.listeners = new Map();
      this.interceptors = [];
      this.history = [];
      this.maxHistory = 1000;
    }

    on(event, callback, priority = 0) {
      if (!this.listeners.has(event)) {
        this.listeners.set(event, []);
      }
      const entry = { callback, priority, id: Math.random().toString(36).substring(2) };
      const list = this.listeners.get(event);
      list.push(entry);
      list.sort((a, b) => b.priority - a.priority);
      return () => this.off(event, entry.id);
    }

    once(event, callback, priority = 0) {
      const unbind = this.on(event, (data) => {
        unbind();
        callback(data);
      }, priority);
      return unbind;
    }

    off(event, idOrCallback) {
      if (!this.listeners.has(event)) return;
      const list = this.listeners.get(event);
      this.listeners.set(event, list.filter(item => {
        if (typeof idOrCallback === 'string') return item.id !== idOrCallback;
        return item.callback !== idOrCallback;
      }));
    }

    use(interceptor) {
      this.interceptors.push(interceptor);
      return () => {
        this.interceptors = this.interceptors.filter(fn => fn !== interceptor);
      };
    }

    async emit(event, payload = {}) {
      let processedPayload = { ...payload, __timestamp: Date.now(), __event: event };
      
      for (const interceptor of this.interceptors) {
        try {
          processedPayload = await interceptor(event, processedPayload);
          if (processedPayload === false) return; // Cancel dispatch
        } catch (err) {
          console.error(`[EventBus] Interceptor error on event '${event}':`, err);
        }
      }

      this.history.push({ event, payload: processedPayload, time: Date.now() });
      if (this.history.length > this.maxHistory) this.history.shift();

      if (this.listeners.has(event)) {
        const handlers = [...this.listeners.get(event)];
        for (const handler of handlers) {
          try {
            await handler.callback(processedPayload);
          } catch (err) {
            console.error(`[EventBus] Error executing handler for '${event}':`, err);
          }
        }
      }

      // Wildcard listener support
      if (event.includes(':')) {
        const namespace = event.split(':')[0] + ':*';
        if (this.listeners.has(namespace)) {
          for (const handler of this.listeners.get(namespace)) {
            try { handler.callback(processedPayload); } catch (e) { console.error(e); }
          }
        }
      }
    }

    getEventHistory(eventFilter = null) {
      if (!eventFilter) return [...this.history];
      return this.history.filter(h => h.event === eventFilter);
    }

    clear() {
      this.listeners.clear();
      this.interceptors = [];
      this.history = [];
    }
  }

  return new EventBus();
}));
