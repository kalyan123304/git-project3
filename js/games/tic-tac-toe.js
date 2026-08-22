/**
 * ============================================================================
 * NEXUSVERSE - QUANTUM TIC-TAC-TOE WITH MINIMAX AI
 * ============================================================================
 */

(function () {
  'use strict';

  class TicTacToeGame {
    constructor() {
      this.board = Array(9).fill(null);
      this.humanPlayer = 'X';
      this.aiPlayer = 'O';
      this.currentPlayer = 'X';
      this.isVsAI = true;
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
      this.board = Array(9).fill(null);
      this.currentPlayer = 'X';
      this.isGameOver = false;
      this.renderBoard();

      const statusEl = document.getElementById('ttt-status');
      if (statusEl) statusEl.textContent = "Player X's Turn";
    }

    renderBoard() {
      const boardEl = document.getElementById('ttt-board');
      if (!boardEl) return;

      boardEl.innerHTML = this.board.map((cell, idx) => `
        <div class="ttt-cell ${cell ? cell.toLowerCase() : ''}" data-cell-index="${idx}">
          ${cell || ''}
        </div>
      `).join('');

      boardEl.querySelectorAll('.ttt-cell').forEach(cell => {
        cell.addEventListener('click', () => this.handleCellClick(parseInt(cell.dataset.cellIndex)));
      });
    }

    handleCellClick(index) {
      if (this.board[index] || this.isGameOver) return;

      this.makeMove(index, this.currentPlayer);

      if (this.checkWin(this.board, this.currentPlayer)) {
        this.endGame(`${this.currentPlayer} Wins!`);
        return;
      }

      if (this.isBoardFull(this.board)) {
        this.endGame("It's a Draw!");
        return;
      }

      this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';

      if (this.isVsAI && this.currentPlayer === this.aiPlayer && !this.isGameOver) {
        setTimeout(() => this.makeAIMove(), 300);
      }
    }

    makeMove(index, player) {
      this.board[index] = player;
      this.renderBoard();
      if (window.NexusAudio) NexusAudio.playClick();
    }

    makeAIMove() {
      const bestMove = this.getBestMove();
      this.makeMove(bestMove, this.aiPlayer);

      if (this.checkWin(this.board, this.aiPlayer)) {
        this.endGame("AI Wins!");
        return;
      }

      if (this.isBoardFull(this.board)) {
        this.endGame("It's a Draw!");
        return;
      }

      this.currentPlayer = this.humanPlayer;
    }

    getBestMove() {
      let bestScore = -Infinity;
      let move = -1;

      for (let i = 0; i < 9; i++) {
        if (!this.board[i]) {
          this.board[i] = this.aiPlayer;
          const score = this.minimax(this.board, 0, false);
          this.board[i] = null;
          if (score > bestScore) {
            bestScore = score;
            move = i;
          }
        }
      }
      return move !== -1 ? move : 0;
    }

    minimax(board, depth, isMaximizing) {
      if (this.checkWin(board, this.aiPlayer)) return 10 - depth;
      if (this.checkWin(board, this.humanPlayer)) return depth - 10;
      if (this.isBoardFull(board)) return 0;

      if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
          if (!board[i]) {
            board[i] = this.aiPlayer;
            const score = this.minimax(board, depth + 1, false);
            board[i] = null;
            bestScore = Math.max(score, bestScore);
          }
        }
        return bestScore;
      } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
          if (!board[i]) {
            board[i] = this.humanPlayer;
            const score = this.minimax(board, depth + 1, true);
            board[i] = null;
            bestScore = Math.min(score, bestScore);
          }
        }
        return bestScore;
      }
    }

    checkWin(board, player) {
      const winConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
      ];
      return winConditions.some(comb => comb.every(idx => board[idx] === player));
    }

    isBoardFull(board) {
      return board.every(cell => cell !== null);
    }

    endGame(message) {
      this.isGameOver = true;
      const statusEl = document.getElementById('ttt-status');
      if (statusEl) statusEl.textContent = message;

      if (message.includes('X Wins')) {
        if (window.NexusAudio) NexusAudio.playSuccess();
        if (window.NexusAuth) NexusAuth.addXP(150);
        NexusUtils.triggerConfetti();
      } else if (message.includes('AI Wins')) {
        if (window.NexusAudio) NexusAudio.playGameOver();
      }
    }

    bindEvents() {
      const restartBtn = document.getElementById('ttt-restart-btn');
      if (restartBtn) restartBtn.addEventListener('click', () => this.resetGame());
    }
  }

  window.NexusTTT = new TicTacToeGame();
})();
