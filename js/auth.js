/**
 * ============================================================================
 * NEXUSVERSE - USER AUTHENTICATION & SESSION MANAGEMENT
 * ============================================================================
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusAuth = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class AuthManager {
    constructor() {
      this.currentUser = null;
      this.loadSession();
    }

    loadSession() {
      const user = NexusStorage.get('current_user', null);
      if (user) {
        this.currentUser = user;
      } else {
        // Default guest user profile for interactive demo
        this.currentUser = {
          id: 'usr_guest_demo',
          username: 'CyberPilot',
          displayName: 'Alex Mercer',
          email: 'alex.mercer@nexusverse.io',
          avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=NexusAlex',
          level: 14,
          xp: 8450,
          rank: 'Diamond V',
          streak: 12,
          coins: 1250,
          joinedDate: '2026-01-15',
          bio: 'Full-stack software architect, speed typist, and gaming enthusiast exploring modern web technologies.',
          skills: ['JavaScript', 'HTML5/CSS3', 'Python', 'Algorithms', 'UI/UX Design']
        };
        NexusStorage.set('current_user', this.currentUser);
      }
    }

    isAuthenticated() {
      return this.currentUser !== null;
    }

    getUser() {
      return this.currentUser;
    }

    login(email, password, rememberMe = true) {
      // Simulate backend authentication check
      const users = NexusStorage.get('all_registered_users', []);
      let matched = users.find(u => u.email.toLowerCase() === email.toLowerCase());

      if (!matched && email.toLowerCase() === 'alex.mercer@nexusverse.io') {
        matched = this.currentUser;
      }

      if (matched) {
        this.currentUser = matched;
        NexusStorage.set('current_user', this.currentUser, rememberMe ? 86400 * 30 : null);
        window.dispatchEvent(new CustomEvent('nexus:auth-changed', { detail: { user: this.currentUser } }));
        return { success: true, user: this.currentUser };
      }

      // Allow demo login
      const newUser = {
        id: 'usr_' + NexusUtils.generateUUID().substring(0, 8),
        username: email.split('@')[0],
        displayName: email.split('@')[0],
        email: email,
        avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${email}`,
        level: 1,
        xp: 100,
        rank: 'Bronze I',
        streak: 1,
        coins: 100,
        joinedDate: new Date().toISOString().split('T')[0],
        bio: 'New NexusVerse voyager.',
        skills: ['Web Basics']
      };

      this.currentUser = newUser;
      NexusStorage.set('current_user', this.currentUser);
      window.dispatchEvent(new CustomEvent('nexus:auth-changed', { detail: { user: this.currentUser } }));
      return { success: true, user: this.currentUser };
    }

    register({ username, email, password }) {
      const newUser = {
        id: 'usr_' + NexusUtils.generateUUID().substring(0, 8),
        username: username,
        displayName: username,
        email: email,
        avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${username}`,
        level: 1,
        xp: 150,
        rank: 'Bronze I',
        streak: 1,
        coins: 200,
        joinedDate: new Date().toISOString().split('T')[0],
        bio: 'Explorer of the digital frontier.',
        skills: ['Beginner']
      };

      const users = NexusStorage.get('all_registered_users', []);
      users.push(newUser);
      NexusStorage.set('all_registered_users', users);

      this.currentUser = newUser;
      NexusStorage.set('current_user', this.currentUser);
      window.dispatchEvent(new CustomEvent('nexus:auth-changed', { detail: { user: this.currentUser } }));
      return { success: true, user: this.currentUser };
    }

    updateProfile(updatedFields) {
      if (!this.currentUser) return;
      this.currentUser = { ...this.currentUser, ...updatedFields };
      NexusStorage.set('current_user', this.currentUser);
      window.dispatchEvent(new CustomEvent('nexus:profile-updated', { detail: { user: this.currentUser } }));
      return this.currentUser;
    }

    addXP(amount) {
      if (!this.currentUser) return;
      this.currentUser.xp = (this.currentUser.xp || 0) + amount;
      const newLevel = Math.floor(Math.sqrt(this.currentUser.xp / 50)) + 1;
      
      if (newLevel > this.currentUser.level) {
        this.currentUser.level = newLevel;
        if (window.NexusNotifications) {
          NexusNotifications.success('Level Up!', `Congratulations! You reached Level ${newLevel}!`);
        }
        if (window.NexusAudio) {
          NexusAudio.playLevelUp();
        }
        NexusUtils.triggerConfetti();
      }

      NexusStorage.set('current_user', this.currentUser);
      window.dispatchEvent(new CustomEvent('nexus:xp-gained', { detail: { amount, total: this.currentUser.xp, level: this.currentUser.level } }));
    }

    logout() {
      NexusStorage.remove('current_user');
      this.currentUser = null;
      window.dispatchEvent(new CustomEvent('nexus:auth-changed', { detail: { user: null } }));
      window.location.href = 'index.html';
    }
  }

  return new AuthManager();
}));
