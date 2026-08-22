/**
 * ============================================================================
 * NEXUSVERSE - MAIN APPLICATION BOOTSTRAP & LIFECYCLE CONTROLLER
 * ============================================================================
 */

(function () {
  'use strict';

  class NexusApplication {
    constructor() {
      this.init();
    }

    init() {
      document.addEventListener('DOMContentLoaded', () => {
        this.bindNavbar();
        this.bindMobileMenu();
        this.bindUserDropdown();
        this.checkStreak();
      });
    }

    bindNavbar() {
      const navbar = document.querySelector('.nexus-navbar');
      if (navbar) {
        window.addEventListener('scroll', NexusUtils.throttle(() => {
          if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
          } else {
            navbar.classList.remove('scrolled');
          }
        }, 100));
      }

      // Search button trigger
      const searchBtn = document.querySelector('.navbar-search-btn');
      if (searchBtn && window.NexusSearch) {
        searchBtn.addEventListener('click', () => NexusSearch.openSearchModal());
      }

      // Notification button trigger
      const notifBtn = document.getElementById('navbar-notif-btn');
      const notifPopover = document.getElementById('navbar-notif-popover');
      if (notifBtn && notifPopover) {
        notifBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          notifPopover.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
          if (!notifPopover.contains(e.target) && e.target !== notifBtn) {
            notifPopover.classList.remove('active');
          }
        });
      }
    }

    bindMobileMenu() {
      const toggle = document.querySelector('.mobile-menu-toggle');
      const drawer = document.querySelector('.mobile-drawer');
      const overlay = document.querySelector('.mobile-drawer-overlay');

      if (toggle && drawer && overlay) {
        toggle.addEventListener('click', () => {
          drawer.classList.add('open');
          overlay.classList.add('open');
        });

        overlay.addEventListener('click', () => {
          drawer.classList.remove('open');
          overlay.classList.remove('open');
        });
      }
    }

    bindUserDropdown() {
      const user = NexusAuth.getUser();
      if (user) {
        document.querySelectorAll('.user-name-label').forEach(el => el.textContent = user.displayName || user.username);
        document.querySelectorAll('.user-avatar-img').forEach(el => el.src = user.avatar);
        document.querySelectorAll('.user-xp-label').forEach(el => el.textContent = NexusUtils.formatXP(user.xp));
        document.querySelectorAll('.user-level-label').forEach(el => el.textContent = `Lvl ${user.level}`);
      }
    }

    checkStreak() {
      const lastLogin = NexusStorage.get('last_login_date', null);
      const today = new Date().toISOString().split('T')[0];

      if (lastLogin !== today) {
        NexusStorage.set('last_login_date', today);
        // Reward daily login XP
        if (window.NexusAuth) {
          NexusAuth.addXP(50);
          if (window.NexusNotifications) {
            NexusNotifications.info('Daily Login Bonus', '+50 XP awarded for logging in today!');
          }
        }
      }
    }
  }

  window.NexusApp = new NexusApplication();
})();
