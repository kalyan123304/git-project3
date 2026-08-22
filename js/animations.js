/**
 * ============================================================================
 * NEXUSVERSE - UI ANIMATIONS & VISUAL EFFECTS CONTROLLER
 * ============================================================================
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusAnimations = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class AnimationController {
    constructor() {
      this.initRippleEffect();
      this.initScrollObserver();
      this.init3DCardTilt();
    }

    initRippleEffect() {
      document.addEventListener('click', (e) => {
        const target = e.target.closest('.btn, .card-interactive, .tab-btn');
        if (!target) return;

        const rect = target.getBoundingClientRect();
        const ripple = document.createElement('span');
        const diameter = Math.max(rect.width, rect.height);
        const radius = diameter / 2;

        ripple.style.width = ripple.style.height = `${diameter}px`;
        ripple.style.left = `${e.clientX - rect.left - radius}px`;
        ripple.style.top = `${e.clientY - rect.top - radius}px`;
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'rippleEffect 0.6s linear';
        ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
        ripple.style.pointerEvents = 'none';

        const existingRipple = target.querySelector('.ripple-effect');
        if (existingRipple) existingRipple.remove();

        ripple.classList.add('ripple-effect');
        target.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
      });
    }

    initScrollObserver() {
      if (!('IntersectionObserver' in window)) return;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
    }

    init3DCardTilt() {
      document.addEventListener('mousemove', (e) => {
        const card = e.target.closest('.card-tilt');
        if (!card) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      document.addEventListener('mouseout', (e) => {
        const card = e.target.closest('.card-tilt');
        if (!card) return;
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    }

    animateNumber(element, startValue, endValue, duration = 1500) {
      if (!element) return;
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.floor(startValue + (endValue - startValue) * easeOut);

        element.textContent = currentVal.toLocaleString();

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          element.textContent = endValue.toLocaleString();
        }
      };

      requestAnimationFrame(updateCount);
    }
  }

  return new AnimationController();
}));
