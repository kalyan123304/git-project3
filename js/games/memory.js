/**
 * ============================================================================
 * NEXUSVERSE - NEURO MATCH 3D CARD FLIP MEMORY GAME
 * ============================================================================
 */

(function () {
  'use strict';

  class MemoryGame {
    constructor() {
      this.symbols = ['🚀', '🧠', '⚡', '🎮', '💎', '🔥', '🛡️', '🌟'];
      this.cards = [];
      this.flippedCards = [];
      this.matchedCount = 0;
      this.moves = 0;
      this.timerSeconds = 0;
      this.timerInterval = null;
      this.isLocked = false;

      this.init();
    }

    init() {
      document.addEventListener('DOMContentLoaded', () => {
        this.bindControls();
        this.startNewGame();
      });
    }

    startNewGame() {
      this.moves = 0;
      this.matchedCount = 0;
      this.flippedCards = [];
      this.isLocked = false;
      this.timerSeconds = 0;

      if (this.timerInterval) clearInterval(this.timerInterval);
      this.timerInterval = setInterval(() => {
        this.timerSeconds++;
        const timerEl = document.getElementById('memory-timer');
        if (timerEl) timerEl.textContent = NexusUtils.formatDuration(this.timerSeconds);
      }, 1000);

      this.updateHUD();
      this.renderBoard();
    }

    renderBoard() {
      const grid = document.getElementById('memory-grid');
      if (!grid) return;

      const deck = NexusUtils.shuffleArray([...this.symbols, ...this.symbols]);
      grid.innerHTML = deck.map((symbol, idx) => `
        <div class="memory-card" data-card-id="${idx}" data-symbol="${symbol}">
          <div class="memory-card-front">?</div>
          <div class="memory-card-back">${symbol}</div>
        </div>
      `).join('');

      grid.querySelectorAll('.memory-card').forEach(card => {
        card.addEventListener('click', () => this.handleCardClick(card));
      });
    }

    handleCardClick(card) {
      if (this.isLocked || card.classList.contains('flipped') || card.classList.contains('matched')) return;

      card.classList.add('flipped');
      this.flippedCards.push(card);

      if (window.NexusAudio) NexusAudio.playCardFlip();

      if (this.flippedCards.length === 2) {
        this.moves++;
        this.updateHUD();
        this.checkMatch();
      }
    }

    checkMatch() {
      const [card1, card2] = this.flippedCards;
      const match = card1.dataset.symbol === card2.dataset.symbol;

      if (match) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        this.matchedCount++;
        this.flippedCards = [];

        if (window.NexusAudio) NexusAudio.playCoin();

        if (this.matchedCount === this.symbols.length) {
          this.victory();
        }
      } else {
        this.isLocked = true;
        setTimeout(() => {
          card1.classList.remove('flipped');
          card2.classList.remove('flipped');
          this.flippedCards = [];
          this.isLocked = false;
        }, 900);
      }
    }

    victory() {
      clearInterval(this.timerInterval);
      if (window.NexusAudio) NexusAudio.playSuccess();
      if (window.NexusAuth) NexusAuth.addXP(250);
      NexusUtils.triggerConfetti();

      const overlay = document.getElementById('memory-overlay');
      if (overlay) overlay.classList.add('active');
    }

    updateHUD() {
      const movesEl = document.getElementById('memory-moves');
      if (movesEl) movesEl.textContent = this.moves;
    }

    bindControls() {
      const restartBtn = document.getElementById('memory-restart-btn');
      if (restartBtn) restartBtn.addEventListener('click', () => this.startNewGame());
    }
  }

  window.NexusMemory = new MemoryGame();
})();
