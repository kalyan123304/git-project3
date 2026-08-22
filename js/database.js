/**
 * ============================================================================
 * NEXUSVERSE - INDEXEDDB CLIENT DATABASE ORM LAYER
 * ============================================================================
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusDB = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const DB_NAME = 'NexusVerseDB';
  const DB_VERSION = 1;

  class NexusDatabase {
    constructor() {
      this.db = null;
      this.isReady = false;
      this.initPromise = this.init();
    }

    async init() {
      if (this.isReady) return this.db;

      return new Promise((resolve, reject) => {
        if (!window.indexedDB) {
          console.warn('IndexedDB not supported. Falling back to LocalStorage adapter.');
          this.isReady = true;
          resolve(null);
          return;
        }

        const request = window.indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {
          const db = event.target.result;

          // 1. Users Store
          if (!db.objectStoreNames.contains('users')) {
            const userStore = db.createObjectStore('users', { keyPath: 'id' });
            userStore.createIndex('email', 'email', { unique: true });
            userStore.createIndex('username', 'username', { unique: true });
          }

          // 2. Courses Progress Store
          if (!db.objectStoreNames.contains('courseProgress')) {
            const courseStore = db.createObjectStore('courseProgress', { keyPath: 'courseId' });
            courseStore.createIndex('userId', 'userId', { unique: false });
          }

          // 3. Game High Scores Store
          if (!db.objectStoreNames.contains('gameScores')) {
            const scoreStore = db.createObjectStore('gameScores', { keyPath: 'id', autoIncrement: true });
            scoreStore.createIndex('gameId', 'gameId', { unique: false });
            scoreStore.createIndex('score', 'score', { unique: false });
            scoreStore.createIndex('userId', 'userId', { unique: false });
          }

          // 4. Community Posts Store
          if (!db.objectStoreNames.contains('posts')) {
            const postStore = db.createObjectStore('posts', { keyPath: 'id' });
            postStore.createIndex('category', 'category', { unique: false });
            postStore.createIndex('createdAt', 'createdAt', { unique: false });
            postStore.createIndex('upvotes', 'upvotes', { unique: false });
          }

          // 5. Community Comments Store
          if (!db.objectStoreNames.contains('comments')) {
            const commentStore = db.createObjectStore('comments', { keyPath: 'id' });
            commentStore.createIndex('postId', 'postId', { unique: false });
          }

          // 6. Achievements Store
          if (!db.objectStoreNames.contains('achievements')) {
            const achStore = db.createObjectStore('achievements', { keyPath: 'id' });
            achStore.createIndex('category', 'category', { unique: false });
            achStore.createIndex('unlocked', 'unlocked', { unique: false });
          }

          // 7. Notifications Store
          if (!db.objectStoreNames.contains('notifications')) {
            const notifStore = db.createObjectStore('notifications', { keyPath: 'id' });
            notifStore.createIndex('read', 'read', { unique: false });
            notifStore.createIndex('timestamp', 'timestamp', { unique: false });
          }

          // 8. User Notes & Sandbox Code Store
          if (!db.objectStoreNames.contains('userNotes')) {
            db.createObjectStore('userNotes', { keyPath: 'lessonId' });
          }
        };

        request.onsuccess = (event) => {
          this.db = event.target.result;
          this.isReady = true;
          resolve(this.db);
        };

        request.onerror = (event) => {
          console.error('IndexedDB open error:', event.target.error);
          resolve(null);
        };
      });
    }

    async getStore(storeName, mode = 'readonly') {
      await this.initPromise;
      if (!this.db) return null;
      const tx = this.db.transaction(storeName, mode);
      return tx.objectStore(storeName);
    }

    async get(storeName, key) {
      const store = await this.getStore(storeName, 'readonly');
      if (!store) {
        return NexusStorage.get(`db_${storeName}_${key}`, null);
      }
      return new Promise((resolve, reject) => {
        const req = store.get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    }

    async getAll(storeName) {
      const store = await this.getStore(storeName, 'readonly');
      if (!store) {
        return NexusStorage.get(`db_${storeName}_all`, []);
      }
      return new Promise((resolve, reject) => {
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    }

    async put(storeName, value) {
      const store = await this.getStore(storeName, 'readwrite');
      if (!store) {
        const key = value.id || value.courseId || value.lessonId;
        NexusStorage.set(`db_${storeName}_${key}`, value);
        return value;
      }
      return new Promise((resolve, reject) => {
        const req = store.put(value);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }

    async delete(storeName, key) {
      const store = await this.getStore(storeName, 'readwrite');
      if (!store) {
        NexusStorage.remove(`db_${storeName}_${key}`);
        return true;
      }
      return new Promise((resolve, reject) => {
        const req = store.delete(key);
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error);
      });
    }

    async clear(storeName) {
      const store = await this.getStore(storeName, 'readwrite');
      if (!store) return true;
      return new Promise((resolve, reject) => {
        const req = store.clear();
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error);
      });
    }
  }

  return new NexusDatabase();
}));
