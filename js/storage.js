/**
 * ============================================================================
 * NEXUSVERSE - LOCAL & SESSION STORAGE MANAGEMENT SYSTEM
 * ============================================================================
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusStorage = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class StorageManager {
    constructor(prefix = 'nexus_') {
      this.prefix = prefix;
      this.inMemoryFallback = new Map();
      this.isStorageAvailable = this.testStorageAvailability();
    }

    testStorageAvailability() {
      try {
        const testKey = `${this.prefix}__storage_test__`;
        localStorage.setItem(testKey, '1');
        localStorage.removeItem(testKey);
        return true;
      } catch (e) {
        console.warn('LocalStorage is not available. Falling back to in-memory store.');
        return false;
      }
    }

    _getKey(key) {
      return `${this.prefix}${key}`;
    }

    get(key, defaultValue = null) {
      const fullKey = this._getKey(key);
      if (!this.isStorageAvailable) {
        return this.inMemoryFallback.has(fullKey) ? this.inMemoryFallback.get(fullKey) : defaultValue;
      }

      try {
        const item = localStorage.getItem(fullKey);
        if (item === null) return defaultValue;

        const parsed = JSON.parse(item);
        if (parsed && typeof parsed === 'object' && parsed.__hasExpiry) {
          if (Date.now() > parsed.expiry) {
            this.remove(key);
            return defaultValue;
          }
          return parsed.value;
        }
        return parsed;
      } catch (e) {
        console.error(`Error reading key "${key}" from storage:`, e);
        return defaultValue;
      }
    }

    set(key, value, ttlSeconds = null) {
      const fullKey = this._getKey(key);
      let payload = value;

      if (ttlSeconds && typeof ttlSeconds === 'number') {
        payload = {
          __hasExpiry: true,
          expiry: Date.now() + (ttlSeconds * 1000),
          value: value
        };
      }

      if (!this.isStorageAvailable) {
        this.inMemoryFallback.set(fullKey, payload);
        return true;
      }

      try {
        localStorage.setItem(fullKey, JSON.stringify(payload));
        return true;
      } catch (e) {
        console.error(`Error writing key "${key}" to storage:`, e);
        this.inMemoryFallback.set(fullKey, payload);
        return false;
      }
    }

    remove(key) {
      const fullKey = this._getKey(key);
      if (!this.isStorageAvailable) {
        this.inMemoryFallback.delete(fullKey);
        return;
      }
      try {
        localStorage.removeItem(fullKey);
      } catch (e) {
        console.error(`Error removing key "${key}" from storage:`, e);
      }
    }

    clear() {
      if (!this.isStorageAvailable) {
        this.inMemoryFallback.clear();
        return;
      }
      try {
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && key.startsWith(this.prefix)) {
            keysToRemove.push(key);
          }
        }
        keysToRemove.forEach(k => localStorage.removeItem(k));
      } catch (e) {
        console.error('Error clearing Nexus storage:', e);
      }
    }

    getAllKeys() {
      const keys = [];
      if (!this.isStorageAvailable) {
        for (const key of this.inMemoryFallback.keys()) {
          keys.push(key.replace(this.prefix, ''));
        }
        return keys;
      }
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && key.startsWith(this.prefix)) {
            keys.push(key.replace(this.prefix, ''));
          }
        }
      } catch (e) {}
      return keys;
    }
  }

  return new StorageManager();
}));
