/**
 * Unit Tests - Progressive Web App (PWA) Offline Engine
 */

'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

describe('PWA & Offline Engine Verification', () => {
  it('should have a valid web app manifest.json structure', () => {
    const manifestPath = path.resolve(__dirname, '../manifest.json');
    assert.strictEqual(fs.existsSync(manifestPath), true, 'manifest.json must exist');

    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    assert.strictEqual(manifest.name, 'NexusVerse - Digital Learning & Arcade Platform');
    assert.strictEqual(manifest.display, 'standalone');
    assert.strictEqual(Array.isArray(manifest.icons), true);
    assert.strictEqual(manifest.icons.length >= 2, true);
    assert.strictEqual(Array.isArray(manifest.shortcuts), true);
  });

  it('should have a valid service worker script with cache keys', () => {
    const swPath = path.resolve(__dirname, '../sw.js');
    assert.strictEqual(fs.existsSync(swPath), true, 'sw.js must exist');

    const swContent = fs.readFileSync(swPath, 'utf8');
    assert.strictEqual(swContent.includes('CACHE_NAME'), true);
    assert.strictEqual(swContent.includes('STATIC_ASSETS'), true);
    assert.strictEqual(swContent.includes('caches.match'), true);
  });

  it('should export client-side PWA controller properly', () => {
    const pwa = require('../js/pwa');
    assert.strictEqual(typeof pwa.promptInstall, 'function');
    assert.strictEqual(typeof pwa.on, 'function');
    assert.strictEqual(typeof pwa.isOnline, 'boolean');
  });
});
