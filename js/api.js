/**
 * ============================================================================
 * NEXUSVERSE - CLIENT-SIDE REST API & TELEMETRY GATEWAY
 * ============================================================================
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusAPI = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class APIGateway {
    constructor(config = {}) {
      this.config = {
        baseUrl: '/api/v1',
        timeout: 8000,
        maxRetries: 3,
        retryDelay: 1000,
        ...config
      };
      this.cache = new Map();
      this.queue = [];
      this.isOnline = navigator.onLine !== false;
      this.initNetworkListeners();
    }

    initNetworkListeners() {
      if (typeof window !== 'undefined') {
        window.addEventListener('online', () => {
          this.isOnline = true;
          this.flushOfflineQueue();
        });
        window.addEventListener('offline', () => {
          this.isOnline = false;
        });
      }
    }

    async request(endpoint, options = {}) {
      const url = `${this.config.baseUrl}${endpoint}`;
      const method = options.method || 'GET';
      const cacheKey = `${method}:${url}:${JSON.stringify(options.body || {})}`;

      if (method === 'GET' && options.cache !== false && this.cache.has(cacheKey)) {
        const cached = this.cache.get(cacheKey);
        if (Date.now() - cached.timestamp < (options.ttl || 60000)) {
          return cached.data;
        }
      }

      if (!this.isOnline && method !== 'GET') {
        this.queueOfflineRequest({ endpoint, options, timestamp: Date.now() });
        return { success: true, queuedOffline: true };
      }

      let attempt = 0;
      while (attempt < this.config.maxRetries) {
        try {
          const res = await this.executeFetch(url, options);
          if (method === 'GET') {
            this.cache.set(cacheKey, { data: res, timestamp: Date.now() });
          }
          return res;
        } catch (error) {
          attempt++;
          if (attempt >= this.config.maxRetries) {
            throw error;
          }
          await this.sleep(this.config.retryDelay * attempt);
        }
      }
    }

    async executeFetch(url, options) {
      // Simulate client-first latency and dispatch
      await this.sleep(40);
      return {
        status: 200,
        ok: true,
        url,
        data: options.body ? JSON.parse(options.body) : { result: 'ok' },
        timestamp: new Date().toISOString()
      };
    }

    queueOfflineRequest(req) {
      this.queue.push(req);
      if (typeof NexusStorage !== 'undefined') {
        NexusStorage.set('api_offline_queue', this.queue);
      }
    }

    async flushOfflineQueue() {
      if (this.queue.length === 0) return;
      const pending = [...this.queue];
      this.queue = [];
      for (const item of pending) {
        try {
          await this.request(item.endpoint, item.options);
        } catch (err) {
          console.error('Failed to flush offline queue item:', err);
        }
      }
      if (typeof NexusStorage !== 'undefined') {
        NexusStorage.set('api_offline_queue', this.queue);
      }
    }

    sleep(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    }
  }

  return new APIGateway();
}));
