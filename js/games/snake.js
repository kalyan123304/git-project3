/**
 * ============================================================================
 * NEXUSVERSE - CYBER SNAKE ARCADE GAME ENGINE
 * ============================================================================
 */

(function () {
  'use strict';

  class SnakeGame {
    constructor() {
      this.canvas = null;
      this.ctx = null;
      this.gridSize = 20;
      this.tileCount = 25;
      this.snake = [];
      this.direction = { x: 0, y: 0 };
      this.nextDirection = { x: 0, y: 0 };
      this.food = { x: 5, y: 5 };
      this.goldenApple = null;
      this.score = 0;
      this.highScore = NexusStorage.get('snake_high_score', 0);
      this.speed = 100;
      this.gameLoopTimer = null;
      this.isPaused = false;
      this.isGameOver = false;

      this.init();
    }

    init() {
      document.addEventListener('DOMContentLoaded', () => {
        this.canvas = document.getElementById('snake-canvas');
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.bindEvents();
        this.resetGame();
      });
    }

    resetGame() {
      this.snake = [
        { x: 12, y: 12 },
        { x: 11, y: 12 },
        { x: 10, y: 12 }
      ];
      this.direction = { x: 1, y: 0 };
      this.nextDirection = { x: 1, y: 0 };
      this.score = 0;
      this.speed = 100;
      this.isGameOver = false;
      this.isPaused = false;
      this.spawnFood();
      this.updateHUD();

      const overlay = document.getElementById('snake-overlay');
      if (overlay) overlay.classList.remove('active');

      if (this.gameLoopTimer) clearInterval(this.gameLoopTimer);
      this.gameLoopTimer = setInterval(() => this.tick(), this.speed);
    }

    spawnFood() {
      this.food = {
        x: Math.floor(Math.random() * this.tileCount),
        y: Math.floor(Math.random() * this.tileCount)
      };

      // 20% chance for golden apple
      if (Math.random() < 0.25) {
        this.goldenApple = {
          x: Math.floor(Math.random() * this.tileCount),
          y: Math.floor(Math.random() * this.tileCount)
        };
      } else {
        this.goldenApple = null;
      }
    }

    tick() {
      if (this.isPaused || this.isGameOver) return;

      this.direction = this.nextDirection;
      const head = {
        x: this.snake[0].x + this.direction.x,
        y: this.snake[0].y + this.direction.y
      };

      // Wall collision check (Wrap around or die)
      if (head.x < 0 || head.x >= this.tileCount || head.y < 0 || head.y >= this.tileCount) {
        this.gameOver();
        return;
      }

      // Self collision
      for (let i = 0; i < this.snake.length; i++) {
        if (head.x === this.snake[i].x && head.y === this.snake[i].y) {
          this.gameOver();
          return;
        }
      }

      this.snake.unshift(head);

      // Check food collision
      if (head.x === this.food.x && head.y === this.food.y) {
        this.score += 10;
        if (window.NexusAudio) NexusAudio.playCoin();
        this.spawnFood();
        this.updateHUD();
      } else if (this.goldenApple && head.x === this.goldenApple.x && head.y === this.goldenApple.y) {
        this.score += 30;
        this.goldenApple = null;
        if (window.NexusAudio) NexusAudio.playSuccess();
        this.updateHUD();
      } else {
        this.snake.pop();
      }

      this.draw();
    }

    draw() {
      if (!this.ctx) return;
      const w = this.canvas.width;
      const h = this.canvas.height;

      // Dark background
      this.ctx.fillStyle = '#090a14';
      this.ctx.fillRect(0, 0, w, h);

      // Draw Grid
      this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      for (let i = 0; i < this.tileCount; i++) {
        this.ctx.beginPath();
        this.ctx.moveTo(i * this.gridSize, 0);
        this.ctx.lineTo(i * this.gridSize, h);
        this.ctx.stroke();

        this.ctx.beginPath();
        this.ctx.moveTo(0, i * this.gridSize);
        this.ctx.lineTo(w, i * this.gridSize);
        this.ctx.stroke();
      }

      // Draw Food
      this.ctx.fillStyle = '#ef4444';
      this.ctx.shadowColor = '#ef4444';
      this.ctx.shadowBlur = 10;
      this.ctx.beginPath();
      this.ctx.arc(
        this.food.x * this.gridSize + this.gridSize / 2,
        this.food.y * this.gridSize + this.gridSize / 2,
        this.gridSize / 2 - 2, 0, Math.PI * 2
      );
      this.ctx.fill();
      this.ctx.shadowBlur = 0;

      // Draw Golden Apple
      if (this.goldenApple) {
        this.ctx.fillStyle = '#f59e0b';
        this.ctx.shadowColor = '#f59e0b';
        this.ctx.shadowBlur = 15;
        this.ctx.beginPath();
        this.ctx.arc(
          this.goldenApple.x * this.gridSize + this.gridSize / 2,
          this.goldenApple.y * this.gridSize + this.gridSize / 2,
          this.gridSize / 2 - 1, 0, Math.PI * 2
        );
        this.ctx.fill();
        this.ctx.shadowBlur = 0;
      }

      // Draw Snake Body
      this.snake.forEach((segment, idx) => {
        if (idx === 0) {
          this.ctx.fillStyle = '#06b6d4'; // Cyan Head
          this.ctx.shadowColor = '#06b6d4';
          this.ctx.shadowBlur = 12;
        } else {
          this.ctx.fillStyle = '#6366f1'; // Indigo Body
          this.ctx.shadowBlur = 0;
        }

        this.ctx.beginPath();
        this.ctx.roundRect(
          segment.x * this.gridSize + 1,
          segment.y * this.gridSize + 1,
          this.gridSize - 2,
          this.gridSize - 2,
          idx === 0 ? [6, 6, 6, 6] : [4, 4, 4, 4]
        );
        this.ctx.fill();
      });
      this.ctx.shadowBlur = 0;
    }

    updateHUD() {
      const scoreEl = document.getElementById('snake-score');
      if (scoreEl) scoreEl.textContent = this.score;

      const highEl = document.getElementById('snake-high-score');
      if (highEl) highEl.textContent = this.highScore;
    }

    gameOver() {
      this.isGameOver = true;
      clearInterval(this.gameLoopTimer);

      if (this.score > this.highScore) {
        this.highScore = this.score;
        NexusStorage.set('snake_high_score', this.highScore);
      }

      if (window.NexusAudio) NexusAudio.playGameOver();
      if (window.NexusAuth) NexusAuth.addXP(Math.floor(this.score * 1.5));

      const overlay = document.getElementById('snake-overlay');
      const finalScore = document.getElementById('snake-final-score');
      if (finalScore) finalScore.textContent = this.score;
      if (overlay) overlay.classList.add('active');
    }

    bindEvents() {
      window.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
          if (this.direction.y === 0) this.nextDirection = { x: 0, y: -1 };
        } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
          if (this.direction.y === 0) this.nextDirection = { x: 0, y: 1 };
        } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
          if (this.direction.x === 0) this.nextDirection = { x: -1, y: 0 };
        } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
          if (this.direction.x === 0) this.nextDirection = { x: 1, y: 0 };
        } else if (e.key === ' ' || e.key === 'p') {
          this.isPaused = !this.isPaused;
        }
      });

      const restartBtn = document.getElementById('snake-restart-btn');
      if (restartBtn) restartBtn.addEventListener('click', () => this.resetGame());
    }
  }

  window.NexusSnake = new SnakeGame();
})();
