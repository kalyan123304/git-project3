/**
 * ============================================================================
 * NEXUSVERSE - CORE UTILITY TOOLKIT & HELPER LIBRARY
 * ============================================================================
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusUtils = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const NexusUtils = {
    // ------------------------------------------------------------------------
    // DOM Selection & Manipulation Helpers
    // ------------------------------------------------------------------------
    $(selector, context = document) {
      return context.querySelector(selector);
    },

    $$(selector, context = document) {
      return Array.from(context.querySelectorAll(selector));
    },

    createElement(tag, attributes = {}, children = []) {
      const element = document.createElement(tag);
      for (const [key, value] of Object.entries(attributes)) {
        if (key === 'className') {
          element.className = value;
        } else if (key === 'dataset') {
          for (const [dataKey, dataVal] of Object.entries(value)) {
            element.dataset[dataKey] = dataVal;
          }
        } else if (key.startsWith('on') && typeof value === 'function') {
          element.addEventListener(key.substring(2).toLowerCase(), value);
        } else if (key === 'innerHTML') {
          element.innerHTML = value;
        } else if (key === 'textContent') {
          element.textContent = value;
        } else {
          element.setAttribute(key, value);
        }
      }

      if (Array.isArray(children)) {
        children.forEach(child => {
          if (typeof child === 'string') {
            element.appendChild(document.createTextNode(child));
          } else if (child instanceof HTMLElement) {
            element.appendChild(child);
          }
        });
      }

      return element;
    },

    sanitizeHTML(str) {
      if (!str) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    },

    // ------------------------------------------------------------------------
    // Formatting Utilities
    // ------------------------------------------------------------------------
    timeAgo(dateInput) {
      const date = new Date(dateInput);
      const now = new Date();
      const seconds = Math.floor((now - date) / 1000);

      if (seconds < 5) return 'just now';
      if (seconds < 60) return `${seconds}s ago`;

      const minutes = Math.floor(seconds / 60);
      if (minutes < 60) return `${minutes}m ago`;

      const hours = Math.floor(minutes / 60);
      if (hours < 24) return `${hours}h ago`;

      const days = Math.floor(hours / 24);
      if (days < 30) return `${days}d ago`;

      const months = Math.floor(days / 30);
      if (months < 12) return `${months}mo ago`;

      const years = Math.floor(days / 365);
      return `${years}y ago`;
    },

    formatDate(dateInput, format = 'medium') {
      const date = new Date(dateInput);
      if (isNaN(date.getTime())) return '';

      if (format === 'short') {
        return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      } else if (format === 'long') {
        return date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
      } else if (format === 'time') {
        return date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
      }
      return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    },

    formatDuration(seconds) {
      const sec = Math.floor(seconds);
      const hrs = Math.floor(sec / 3600);
      const mins = Math.floor((sec % 3600) / 60);
      const remainingSecs = sec % 60;

      if (hrs > 0) {
        return `${hrs}h ${mins}m`;
      }
      if (mins > 0) {
        return `${mins}m ${remainingSecs}s`;
      }
      return `${remainingSecs}s`;
    },

    formatNumber(num) {
      if (num === null || num === undefined) return '0';
      return new Intl.NumberFormat().format(num);
    },

    formatCompactNumber(num) {
      if (num === null || num === undefined) return '0';
      return new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 }).format(num);
    },

    formatXP(xp) {
      return `${this.formatNumber(xp)} XP`;
    },

    // ------------------------------------------------------------------------
    // Asynchronous & Control Flow Utilities
    // ------------------------------------------------------------------------
    debounce(func, wait = 300) {
      let timeout;
      return function executedFunction(...args) {
        const later = () => {
          clearTimeout(timeout);
          func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
      };
    },

    throttle(func, limit = 300) {
      let inThrottle;
      return function (...args) {
        if (!inThrottle) {
          func.apply(this, args);
          inThrottle = true;
          setTimeout(() => inThrottle = false, limit);
        }
      };
    },

    sleep(ms) {
      return new Promise(resolve => setTimeout(resolve, ms));
    },

    // ------------------------------------------------------------------------
    // Math & Randomization Helpers
    // ------------------------------------------------------------------------
    generateUUID() {
      if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
      }
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
      });
    },

    randomInt(min, max) {
      min = Math.ceil(min);
      max = Math.floor(max);
      return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    randomChoice(array) {
      if (!Array.isArray(array) || array.length === 0) return null;
      return array[Math.floor(Math.random() * array.length)];
    },

    shuffleArray(array) {
      const copy = [...array];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    },

    clamp(value, min, max) {
      return Math.min(Math.max(value, min), max);
    },

    lerp(start, end, amt) {
      return (1 - amt) * start + amt * end;
    },

    // ------------------------------------------------------------------------
    // Clipboard & User Actions
    // ------------------------------------------------------------------------
    async copyToClipboard(text) {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          return true;
        } else {
          const textArea = document.createElement('textarea');
          textArea.value = text;
          textArea.style.position = 'fixed';
          textArea.style.left = '-999999px';
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          const successful = document.execCommand('copy');
          textArea.remove();
          return successful;
        }
      } catch (err) {
        console.error('Failed to copy to clipboard: ', err);
        return false;
      }
    },

    // ------------------------------------------------------------------------
    // Event Bus (Pub / Sub System)
    // ------------------------------------------------------------------------
    EventEmitter: class {
      constructor() {
        this.events = {};
      }

      on(eventName, listener) {
        if (!this.events[eventName]) {
          this.events[eventName] = [];
        }
        this.events[eventName].push(listener);
        return () => this.off(eventName, listener);
      }

      off(eventName, listener) {
        if (!this.events[eventName]) return;
        this.events[eventName] = this.events[eventName].filter(l => l !== listener);
      }

      emit(eventName, ...args) {
        if (!this.events[eventName]) return;
        this.events[eventName].forEach(listener => {
          try {
            listener(...args);
          } catch (err) {
            console.error(`Error in event listener for "${eventName}":`, err);
          }
        });
      }

      once(eventName, listener) {
        const unsubscribe = this.on(eventName, (...args) => {
          unsubscribe();
          listener(...args);
        });
        return unsubscribe;
      }
    },

    // ------------------------------------------------------------------------
    // Confetti Particle Burst Engine
    // ------------------------------------------------------------------------
    triggerConfetti(x = window.innerWidth / 2, y = window.innerHeight / 2, particleCount = 80) {
      const colors = ['#6366f1', '#06b6d4', '#ec4899', '#f59e0b', '#10b981', '#a855f7'];
      const particles = [];

      const container = document.createElement('div');
      container.style.position = 'fixed';
      container.style.top = '0';
      container.style.left = '0';
      container.style.width = '100vw';
      container.style.height = '100vh';
      container.style.pointerEvents = 'none';
      container.style.zIndex = '99999';
      document.body.appendChild(container);

      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const color = this.randomChoice(colors);
        const size = this.randomInt(6, 12);

        particle.style.position = 'absolute';
        particle.style.width = `${size}px`;
        particle.style.height = `${size * 0.7}px`;
        particle.style.backgroundColor = color;
        particle.style.borderRadius = '2px';
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;

        container.appendChild(particle);

        const angle = Math.random() * Math.PI * 2;
        const velocity = this.randomInt(6, 15);
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity - 5;
        const rotationSpeed = this.randomInt(-15, 15);

        particles.push({
          element: particle,
          x,
          y,
          vx,
          vy,
          rotation: 0,
          rotationSpeed,
          opacity: 1,
          gravity: 0.35
        });
      }

      let animationFrame;
      const startTime = performance.now();

      const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        let activeParticles = 0;

        particles.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += p.gravity;
          p.rotation += p.rotationSpeed;
          p.opacity -= 0.015;

          if (p.opacity > 0) {
            activeParticles++;
            p.element.style.transform = `translate3d(${p.x - x}px, ${p.y - y}px, 0) rotate(${p.rotation}deg)`;
            p.element.style.opacity = p.opacity;
          } else {
            p.element.style.display = 'none';
          }
        });

        if (activeParticles > 0 && elapsed < 3000) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          cancelAnimationFrame(animationFrame);
          container.remove();
        }
      };

      animationFrame = requestAnimationFrame(animate);
    }
  };

  return NexusUtils;
}));
