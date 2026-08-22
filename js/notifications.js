/**
 * ============================================================================
 * NEXUSVERSE - NOTIFICATION CENTER & TOAST ENGINE
 * ============================================================================
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusNotifications = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class NotificationSystem {
    constructor() {
      this.container = null;
      this.notifications = [];
      this.init();
    }

    init() {
      this.createToastContainer();
      this.loadNotifications();
    }

    createToastContainer() {
      let container = document.getElementById('nexus-toast-container');
      if (!container) {
        container = document.createElement('div');
        container.id = 'nexus-toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
      }
      this.container = container;
    }

    loadNotifications() {
      this.notifications = NexusStorage.get('notifications_list', [
        {
          id: 'notif_welcome',
          title: 'Welcome to NexusVerse!',
          message: 'Explore courses, challenge players in games, and unlock your first achievement.',
          type: 'info',
          category: 'system',
          read: false,
          timestamp: Date.now() - 3600000
        },
        {
          id: 'notif_quest',
          title: 'Daily Quests Available',
          message: 'Complete 3 lessons today to earn a 250 XP bonus.',
          type: 'success',
          category: 'quest',
          read: false,
          timestamp: Date.now() - 7200000
        }
      ]);
      this.updateNavbarBadge();
    }

    saveNotifications() {
      NexusStorage.set('notifications_list', this.notifications);
      this.updateNavbarBadge();
    }

    updateNavbarBadge() {
      const badge = document.getElementById('navbar-notif-badge');
      const unreadCount = this.notifications.filter(n => !n.read).length;
      if (badge) {
        if (unreadCount > 0) {
          badge.textContent = unreadCount > 9 ? '9+' : unreadCount;
          badge.style.display = 'flex';
        } else {
          badge.style.display = 'none';
        }
      }
    }

    showToast({ title, message, type = 'info', duration = 4000 }) {
      if (!this.container) this.createToastContainer();

      const toast = document.createElement('div');
      toast.className = `toast toast-${type}`;

      const iconMap = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
      };

      toast.innerHTML = `
        <div style="font-size: 1.25rem; font-weight: bold;">${iconMap[type] || 'ℹ'}</div>
        <div class="toast-content">
          <div class="toast-title">${NexusUtils.sanitizeHTML(title)}</div>
          <p class="toast-message">${NexusUtils.sanitizeHTML(message)}</p>
        </div>
        <button class="toast-close" aria-label="Close">&times;</button>
      `;

      const closeBtn = toast.querySelector('.toast-close');
      const removeToast = () => {
        toast.style.animation = 'fadeOut 0.25s forwards';
        setTimeout(() => toast.remove(), 250);
      };

      closeBtn.addEventListener('click', removeToast);

      this.container.appendChild(toast);

      // Play Sound FX
      if (window.NexusAudio) {
        if (type === 'success') NexusAudio.playSuccess();
        else if (type === 'error') NexusAudio.playError();
        else NexusAudio.playClick();
      }

      if (duration > 0) {
        setTimeout(removeToast, duration);
      }

      // Also persist to notification center
      this.addNotification({ title, message, type });
    }

    success(title, message, duration = 4000) {
      this.showToast({ title, message, type: 'success', duration });
    }

    error(title, message, duration = 5000) {
      this.showToast({ title, message, type: 'error', duration });
    }

    warning(title, message, duration = 4500) {
      this.showToast({ title, message, type: 'warning', duration });
    }

    info(title, message, duration = 4000) {
      this.showToast({ title, message, type: 'info', duration });
    }

    addNotification({ title, message, type = 'info', category = 'system' }) {
      const notif = {
        id: 'notif_' + NexusUtils.generateUUID(),
        title,
        message,
        type,
        category,
        read: false,
        timestamp: Date.now()
      };

      this.notifications.unshift(notif);
      if (this.notifications.length > 50) {
        this.notifications.pop();
      }
      this.saveNotifications();

      window.dispatchEvent(new CustomEvent('nexus:notification-added', { detail: notif }));
    }

    markAllRead() {
      this.notifications.forEach(n => n.read = true);
      this.saveNotifications();
    }

    deleteNotification(id) {
      this.notifications = this.notifications.filter(n => n.id !== id);
      this.saveNotifications();
    }

    clearAll() {
      this.notifications = [];
      this.saveNotifications();
    }
  }

  return new NotificationSystem();
}));
