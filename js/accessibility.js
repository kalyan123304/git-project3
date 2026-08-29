/**
 * ============================================================================
 * NEXUSVERSE - ACCESSIBILITY (A11Y) & KEYBOARD SHORTCUTS ENGINE
 * Provides WCAG 2.1 AA compliant keyboard navigation, ARIA live region
 * announcements, focus trapping, and shortcut overlay management.
 * ============================================================================
 */

const NexusA11y = (function () {
  'use strict';

  const shortcuts = new Map();
  let liveRegion = null;

  /**
   * Initializes the accessibility live announcer region.
   */
  function initLiveRegion() {
    if (typeof document === 'undefined') return;
    if (!liveRegion) {
      liveRegion = document.createElement('div');
      liveRegion.id = 'nexus-a11y-live-announcer';
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.setAttribute('aria-atomic', 'true');
      liveRegion.style.position = 'absolute';
      liveRegion.style.width = '1px';
      liveRegion.style.height = '1px';
      liveRegion.style.padding = '0';
      liveRegion.style.margin = '-1px';
      liveRegion.style.overflow = 'hidden';
      liveRegion.style.clip = 'rect(0, 0, 0, 0)';
      liveRegion.style.whiteSpace = 'nowrap';
      liveRegion.style.border = '0';
      document.body.appendChild(liveRegion);
    }
  }

  /**
   * Announce message to assistive screen reader devices.
   * @param {string} message - Announcement text
   * @param {'polite'|'assertive'} politeness - Politeness level
   */
  function announce(message, politeness = 'polite') {
    if (typeof document === 'undefined') return;
    initLiveRegion();
    if (liveRegion) {
      liveRegion.setAttribute('aria-live', politeness);
      liveRegion.textContent = '';
      setTimeout(() => {
        liveRegion.textContent = message;
      }, 50);
    }
  }

  /**
   * Registers a keyboard shortcut with descriptive metadata.
   * @param {string} keyCombo - e.g. "Alt+H", "Alt+G", "Escape", "?"
   * @param {Function} handler - Action callback
   * @param {string} description - User-facing description
   */
  function registerShortcut(keyCombo, handler, description = '') {
    shortcuts.set(keyCombo.toLowerCase(), {
      rawCombo: keyCombo,
      handler,
      description
    });
  }

  /**
   * Dispatches registered shortcut actions based on keyboard event.
   * @param {KeyboardEvent} e - Keyboard event
   */
  function handleKeyDown(e) {
    if (!e || !e.key) return;

    // Do not trigger shortcuts when user is typing inside text inputs/textareas
    const targetTag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
    const isEditing = targetTag === 'input' || targetTag === 'textarea' || (e.target && e.target.isContentEditable);

    if (e.key === 'Escape') {
      // Escape works everywhere
      const escShortcut = shortcuts.get('escape');
      if (escShortcut && typeof escShortcut.handler === 'function') {
        escShortcut.handler(e);
      }
      return;
    }

    if (isEditing) return;

    const parts = [];
    if (e.ctrlKey) parts.push('ctrl');
    if (e.altKey) parts.push('alt');
    if (e.shiftKey && e.key.length > 1) parts.push('shift');
    parts.push(e.key.toLowerCase());

    const combo = parts.join('+');
    const matched = shortcuts.get(combo);

    if (matched && typeof matched.handler === 'function') {
      e.preventDefault();
      matched.handler(e);
    }
  }

  /**
   * Traps keyboard focus inside a modal or dialog container.
   * @param {HTMLElement} container
   */
  function trapFocus(container) {
    if (!container || typeof container.querySelectorAll !== 'function') return () => {};

    const focusableElements = container.querySelectorAll(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    function keyListener(e) {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    }

    container.addEventListener('keydown', keyListener);
    if (firstElement) firstElement.focus();

    return function cleanup() {
      container.removeEventListener('keydown', keyListener);
    };
  }

  /**
   * Setup standard platform shortcuts.
   */
  function setupDefaultShortcuts() {
    registerShortcut('Alt+h', () => {
      announce('Navigating to Home');
      if (typeof window !== 'undefined') window.location.href = '/index.html';
    }, 'Go to Home / Landing Page');

    registerShortcut('Alt+g', () => {
      announce('Navigating to Game Center');
      if (typeof window !== 'undefined') window.location.href = '/games/game-center.html';
    }, 'Go to Arcade Games Center');

    registerShortcut('Alt+d', () => {
      announce('Navigating to Dashboard');
      if (typeof window !== 'undefined') window.location.href = '/dashboard.html';
    }, 'Go to Developer Dashboard');

    registerShortcut('Alt+c', () => {
      announce('Navigating to Community');
      if (typeof window !== 'undefined') window.location.href = '/community.html';
    }, 'Go to Community Forum');

    registerShortcut('Escape', () => {
      if (typeof document !== 'undefined') {
        const modals = document.querySelectorAll('.modal.active, .overlay.active, [role="dialog"][open]');
        modals.forEach(m => m.classList.remove('active'));
      }
    }, 'Close active modal / overlay');
  }

  // Initialize event listeners in browser
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
      initLiveRegion();
      setupDefaultShortcuts();
      window.addEventListener('keydown', handleKeyDown);
    });
  }

  return {
    initLiveRegion,
    announce,
    registerShortcut,
    handleKeyDown,
    trapFocus,
    setupDefaultShortcuts,
    getShortcuts: () => Array.from(shortcuts.values())
  };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = NexusA11y;
}
