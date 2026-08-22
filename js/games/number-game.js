/**
 * ============================================================================
 * NEXUSVERSE - HIGH-LOW NUMBER GUESSING RADAR GAME
 * ============================================================================
 */

(function () {
  'use strict';

  class NumberGuessingGame {
    constructor() {
      this.targetNumber = 0;
      this.attempts = 0;
      this.maxAttempts = 7;
      this.minRange = 1;
      this.maxRange = 100;
      this.isGameOver = false;

      this.init();
    }

    init() {
      document.addEventListener('DOMContentLoaded', () => {
        this.bindEvents();
        this.resetGame();
      });
    }

    resetGame() {
      this.targetNumber = NexusUtils.randomInt(this.minRange, this.maxRange);
      this.attempts = 0;
      this.isGameOver = false;

      const feedbackEl = document.getElementById('number-feedback');
      if (feedbackEl) feedbackEl.textContent = `I'm thinking of a number between ${this.minRange} and ${this.maxRange}.`;

      this.updateHUD();

      const input = document.getElementById('number-input');
      if (input) {
        input.value = '';
        input.disabled = false;
      }

      const overlay = document.getElementById('number-overlay');
      if (overlay) overlay.classList.remove('active');
    }

    handleGuess(guess) {
      if (this.isGameOver || isNaN(guess)) return;

      this.attempts++;
      const feedbackEl = document.getElementById('number-feedback');

      if (guess === this.targetNumber) {
        this.isGameOver = true;
        if (feedbackEl) feedbackEl.innerHTML = `<span style="color: var(--color-success); font-weight: bold;">🎉 BINGO! ${guess} is correct!</span>`;
        if (window.NexusAudio) NexusAudio.playSuccess();
        if (window.NexusAuth) NexusAuth.addXP(200);
        NexusUtils.triggerConfetti();

        const overlay = document.getElementById('number-overlay');
        if (overlay) overlay.classList.add('active');
      } else if (guess < this.targetNumber) {
        const diff = this.targetNumber - guess;
        const heat = diff <= 5 ? "BURNING HOT 🔥" : diff <= 15 ? "WARM ☀️" : "COLD ❄️";
        if (feedbackEl) feedbackEl.textContent = `TOO LOW! [${heat}] Try a higher number.`;
        if (window.NexusAudio) NexusAudio.playError();
      } else {
        const diff = guess - this.targetNumber;
        const heat = diff <= 5 ? "BURNING HOT 🔥" : diff <= 15 ? "WARM ☀️" : "COLD ❄️";
        if (feedbackEl) feedbackEl.textContent = `TOO HIGH! [${heat}] Try a lower number.`;
        if (window.NexusAudio) NexusAudio.playError();
      }

      this.updateHUD();

      if (this.attempts >= this.maxAttempts && !this.isGameOver) {
        this.isGameOver = true;
        if (feedbackEl) feedbackEl.innerHTML = `<span style="color: var(--color-danger);">Game Over! The mystery number was ${this.targetNumber}.</span>`;
        if (window.NexusAudio) NexusAudio.playGameOver();
      }
    }

    updateHUD() {
      const attemptsEl = document.getElementById('number-attempts');
      if (attemptsEl) attemptsEl.textContent = `${this.attempts} / ${this.maxAttempts}`;
    }

    bindEvents() {
      const form = document.getElementById('number-form');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const input = document.getElementById('number-input');
          if (input) {
            this.handleGuess(parseInt(input.value));
            input.value = '';
            input.focus();
          }
        });
      }

      const restartBtn = document.getElementById('number-restart-btn');
      if (restartBtn) restartBtn.addEventListener('click', () => this.resetGame());
    }
  }

  window.NexusNumberGame = new NumberGuessingGame();
})();
