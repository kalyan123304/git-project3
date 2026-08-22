/**
 * ============================================================================
 * NEXUSVERSE - DEVELOPER SPEED TYPING GAME ENGINE
 * ============================================================================
 */

(function () {
  'use strict';

  class TypingGame {
    constructor() {
      this.passage = "";
      this.charIndex = 0;
      this.errors = 0;
      this.startTime = null;
      this.timerInterval = null;
      this.isFinished = false;

      this.init();
    }

    init() {
      document.addEventListener('DOMContentLoaded', () => {
        this.loadPassage();
        this.bindEvents();
      });
    }

    loadPassage() {
      if (window.NexusTypingPassages) {
        const item = NexusUtils.randomChoice(NexusTypingPassages);
        this.passage = item ? item.text : "const developer = { name: 'NexusPilot', speed: 100 };";
      } else {
        this.passage = "function calculateVelocity(distance, time) { return distance / time; }";
      }

      this.charIndex = 0;
      this.errors = 0;
      this.startTime = null;
      this.isFinished = false;
      this.renderPassage();
    }

    renderPassage() {
      const container = document.getElementById('typing-passage');
      if (!container) return;

      container.innerHTML = this.passage.split('').map((char, i) => `
        <span class="typing-char ${i === 0 ? 'current' : ''}" data-index="${i}">${NexusUtils.sanitizeHTML(char)}</span>
      `).join('');
    }

    bindEvents() {
      const input = document.getElementById('typing-input');
      if (input) {
        input.addEventListener('input', (e) => this.handleInput(e));
      }

      const restartBtn = document.getElementById('typing-restart-btn');
      if (restartBtn) {
        restartBtn.addEventListener('click', () => {
          if (input) input.value = '';
          this.loadPassage();
        });
      }
    }

    handleInput(e) {
      if (this.isFinished) return;
      if (!this.startTime) {
        this.startTime = Date.now();
        this.startTimer();
      }

      const typed = e.target.value;
      this.charIndex = typed.length;

      const chars = document.querySelectorAll('.typing-char');
      let currentErrors = 0;

      chars.forEach((span, i) => {
        span.classList.remove('current', 'correct', 'incorrect');
        if (i < typed.length) {
          if (typed[i] === this.passage[i]) {
            span.classList.add('correct');
          } else {
            span.classList.add('incorrect');
            currentErrors++;
          }
        } else if (i === typed.length) {
          span.classList.add('current');
        }
      });

      this.errors = currentErrors;
      this.updateStats();

      if (window.NexusAudio) NexusAudio.playTypingKey();

      if (typed.length >= this.passage.length) {
        this.finishGame();
      }
    }

    startTimer() {
      if (this.timerInterval) clearInterval(this.timerInterval);
      this.timerInterval = setInterval(() => this.updateStats(), 500);
    }

    updateStats() {
      if (!this.startTime) return;
      const elapsedMins = (Date.now() - this.startTime) / 60000;
      const wordsTyped = this.charIndex / 5;
      const wpm = elapsedMins > 0 ? Math.round(wordsTyped / elapsedMins) : 0;
      const accuracy = this.charIndex > 0 ? Math.max(0, Math.round(((this.charIndex - this.errors) / this.charIndex) * 100)) : 100;

      const wpmEl = document.getElementById('typing-wpm');
      if (wpmEl) wpmEl.textContent = wpm;

      const accEl = document.getElementById('typing-accuracy');
      if (accEl) accEl.textContent = `${accuracy}%`;
    }

    finishGame() {
      this.isFinished = true;
      clearInterval(this.timerInterval);

      if (window.NexusAudio) NexusAudio.playSuccess();
      if (window.NexusAuth) NexusAuth.addXP(200);
      NexusUtils.triggerConfetti();

      const overlay = document.getElementById('typing-overlay');
      if (overlay) overlay.classList.add('active');
    }
  }

  window.NexusTyping = new TypingGame();
})();
