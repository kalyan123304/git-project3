/**
 * ============================================================================
 * NEXUSVERSE - 15-PUZZLE SLIDING TILE GAME ENGINE
 * ============================================================================
 */

(function () {
  'use strict';

  class PuzzleGame {
    constructor() {
      this.size = 4;
      this.board = [];
      this.moves = 0;
      this.isSolved = false;

      this.init();
    }

    init() {
      document.addEventListener('DOMContentLoaded', () => {
        this.bindEvents();
        this.resetGame();
      });
    }

    resetGame() {
      this.moves = 0;
      this.isSolved = false;
      this.board = this.generateSolvableBoard();
      this.renderBoard();
      this.updateHUD();

      const overlay = document.getElementById('puzzle-overlay');
      if (overlay) overlay.classList.remove('active');
    }

    generateSolvableBoard() {
      let tiles = Array.from({ length: 15 }, (_, i) => i + 1);
      tiles.push(0); // 0 = empty slot

      // Perform 80 random valid slide moves from solved state to ensure solvability
      for (let i = 0; i < 80; i++) {
        const emptyIdx = tiles.indexOf(0);
        const validNeighbors = this.getValidNeighbors(emptyIdx);
        const randNeighbor = NexusUtils.randomChoice(validNeighbors);
        tiles[emptyIdx] = tiles[randNeighbor];
        tiles[randNeighbor] = 0;
      }
      return tiles;
    }

    getValidNeighbors(idx) {
      const neighbors = [];
      const row = Math.floor(idx / 4);
      const col = idx % 4;

      if (row > 0) neighbors.push(idx - 4);
      if (row < 3) neighbors.push(idx + 4);
      if (col > 0) neighbors.push(idx - 1);
      if (col < 3) neighbors.push(idx + 1);

      return neighbors;
    }

    renderBoard() {
      const grid = document.getElementById('puzzle-grid');
      if (!grid) return;

      grid.innerHTML = this.board.map((val, idx) => `
        <div class="puzzle-tile ${val === 0 ? 'empty' : ''}" data-tile-index="${idx}">
          ${val === 0 ? '' : val}
        </div>
      `).join('');

      grid.querySelectorAll('.puzzle-tile:not(.empty)').forEach(tile => {
        tile.addEventListener('click', () => this.handleTileClick(parseInt(tile.dataset.tileIndex)));
      });
    }

    handleTileClick(idx) {
      if (this.isSolved) return;

      const emptyIdx = this.board.indexOf(0);
      const neighbors = this.getValidNeighbors(emptyIdx);

      if (neighbors.includes(idx)) {
        this.board[emptyIdx] = this.board[idx];
        this.board[idx] = 0;
        this.moves++;
        this.renderBoard();
        this.updateHUD();

        if (window.NexusAudio) NexusAudio.playCardFlip();

        if (this.checkWin()) {
          this.victory();
        }
      }
    }

    checkWin() {
      for (let i = 0; i < 15; i++) {
        if (this.board[i] !== i + 1) return false;
      }
      return this.board[15] === 0;
    }

    victory() {
      this.isSolved = true;
      if (window.NexusAudio) NexusAudio.playSuccess();
      if (window.NexusAuth) NexusAuth.addXP(300);
      NexusUtils.triggerConfetti();

      const overlay = document.getElementById('puzzle-overlay');
      if (overlay) overlay.classList.add('active');
    }

    updateHUD() {
      const movesEl = document.getElementById('puzzle-moves');
      if (movesEl) movesEl.textContent = this.moves;
    }

    bindEvents() {
      const restartBtn = document.getElementById('puzzle-restart-btn');
      if (restartBtn) restartBtn.addEventListener('click', () => this.resetGame());
    }
  }

  window.NexusPuzzle = new PuzzleGame();
})();
