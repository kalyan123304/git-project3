/**
 * ============================================================================
 * NEXUSVERSE - CLIENT ROUTING & ACTIVE NAVIGATION SYNC
 * ============================================================================
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusRouter = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class NexusRouter {
    constructor() {
      this.currentPath = window.location.pathname;
      this.initActiveLinks();
    }

    initActiveLinks() {
      const pageName = this.getCurrentPageName();
      document.querySelectorAll('.nav-link, .sidebar-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href && (href === pageName || href.endsWith(pageName))) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }

    getCurrentPageName() {
      const parts = window.location.pathname.split('/');
      return parts[parts.length - 1] || 'index.html';
    }

    getQueryParams() {
      const params = {};
      const search = window.location.search.substring(1);
      if (!search) return params;

      search.split('&').forEach(pair => {
        const [key, value] = pair.split('=');
        if (key) params[decodeURIComponent(key)] = decodeURIComponent(value || '');
      });
      return params;
    }
  }

  return new NexusRouter();
}));
