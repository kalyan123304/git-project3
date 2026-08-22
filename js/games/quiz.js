/**
 * ============================================================================
 * NEXUSVERSE - TRIVIA SHOWDOWN QUIZ ENGINE
 * ============================================================================
 */

(function () {
  'use strict';

  class QuizGame {
    constructor() {
      this.questions = [];
      this.currentIndex = 0;
      this.score = 0;
      this.streak = 0;
      this.timerSeconds = 15;
      this.timerInterval = null;

      this.init();
    }

    init() {
      document.addEventListener('DOMContentLoaded', () => {
        this.loadQuestions();
        this.startQuiz();
      });
    }

    loadQuestions() {
      if (window.NexusQuizQuestions) {
        this.questions = NexusUtils.shuffleArray(NexusQuizQuestions).slice(0, 10);
      }
    }

    startQuiz() {
      this.currentIndex = 0;
      this.score = 0;
      this.streak = 0;
      this.renderQuestion();
    }

    renderQuestion() {
      if (this.currentIndex >= this.questions.length) {
        this.endQuiz();
        return;
      }

      const q = this.questions[this.currentIndex];
      const titleEl = document.getElementById('quiz-question-title');
      const optionsEl = document.getElementById('quiz-options-grid');
      const countEl = document.getElementById('quiz-progress-count');

      if (titleEl) titleEl.textContent = q.q;
      if (countEl) countEl.textContent = `Question ${this.currentIndex + 1} of ${this.questions.length}`;

      if (optionsEl) {
        optionsEl.innerHTML = q.options.map((opt, idx) => `
          <button class="btn btn-outline btn-full" style="text-align: left; padding: var(--space-4);" onclick="NexusQuiz.selectAnswer(${idx})">
            ${String.fromCharCode(65 + idx)}. ${NexusUtils.sanitizeHTML(opt)}
          </button>
        `).join('');
      }

      this.startTimer();
    }

    startTimer() {
      this.timerSeconds = 15;
      if (this.timerInterval) clearInterval(this.timerInterval);

      const timerEl = document.getElementById('quiz-timer');
      if (timerEl) timerEl.textContent = `${this.timerSeconds}s`;

      this.timerInterval = setInterval(() => {
        this.timerSeconds--;
        if (timerEl) timerEl.textContent = `${this.timerSeconds}s`;

        if (this.timerSeconds <= 0) {
          clearInterval(this.timerInterval);
          this.selectAnswer(-1); // Timed out
        }
      }, 1000);
    }

    selectAnswer(index) {
      clearInterval(this.timerInterval);
      const q = this.questions[this.currentIndex];
      const isCorrect = index === q.answer;

      if (isCorrect) {
        this.score += 100 + this.streak * 20;
        this.streak++;
        if (window.NexusAudio) NexusAudio.playSuccess();
      } else {
        this.streak = 0;
        if (window.NexusAudio) NexusAudio.playError();
      }

      const scoreEl = document.getElementById('quiz-score');
      if (scoreEl) scoreEl.textContent = this.score;

      this.currentIndex++;
      setTimeout(() => this.renderQuestion(), 1000);
    }

    endQuiz() {
      if (window.NexusAudio) NexusAudio.playLevelUp();
      if (window.NexusAuth) NexusAuth.addXP(this.score);
      NexusUtils.triggerConfetti();

      const overlay = document.getElementById('quiz-overlay');
      const finalScoreEl = document.getElementById('quiz-final-score');
      if (finalScoreEl) finalScoreEl.textContent = this.score;
      if (overlay) overlay.classList.add('active');
    }
  }

  window.NexusQuiz = new QuizGame();
})();
