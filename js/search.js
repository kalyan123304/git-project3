/**
 * ============================================================================
 * NEXUSVERSE - GLOBAL SEARCH ENGINE & FUZZY SEARCH INDEX
 * ============================================================================
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusSearch = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class GlobalSearchEngine {
    constructor() {
      this.index = [];
      this.modal = null;
      this.initIndex();
      this.bindShortcuts();
    }

    initIndex() {
      this.index = [
        // Courses
        { title: 'Web Development Masterclass', category: 'Courses', url: 'learning/course-details.html?id=web-dev', desc: 'Complete full stack web development roadmap from scratch.' },
        { title: 'Modern JavaScript (ES6+ & Beyond)', category: 'Courses', url: 'learning/course-details.html?id=javascript', desc: 'Master closures, async/await, DOM, and event loop architecture.' },
        { title: 'Python for Data Science & AI', category: 'Courses', url: 'learning/course-details.html?id=python', desc: 'Learn Python programming, pandas, numpy, and machine learning.' },
        { title: 'HTML5 & Responsive CSS Mastery', category: 'Courses', url: 'learning/course-details.html?id=html-css', desc: 'Build modern glassmorphic responsive websites and layouts.' },
        { title: 'SQL & Database Architecture', category: 'Courses', url: 'learning/course-details.html?id=sql', desc: 'Relational databases, indexing, query optimization, and normalization.' },
        { title: 'Git & GitHub Version Control', category: 'Courses', url: 'learning/course-details.html?id=git', desc: 'Branching strategies, pull requests, merges, and workflow mastery.' },
        
        // Games
        { title: 'Cyber Snake Arcade', category: 'Games', url: 'games/snake-game.html', desc: 'Classic snake with neon powerups, speed modifiers, and maze obstacles.' },
        { title: 'Neuro Match Memory Game', category: 'Games', url: 'games/memory-game.html', desc: '3D card flip memory matching challenge with combo multipliers.' },
        { title: 'Quantum Tic-Tac-Toe', category: 'Games', url: 'games/tic-tac-toe.html', desc: 'Play vs unbeatable Minimax AI or 2-player local arcade.' },
        { title: 'Code Trivia Quiz Showdown', category: 'Games', url: 'games/quiz-game.html', desc: '500+ trivia questions with lifelines, streaks, and timed rounds.' },
        { title: 'Speed Typing Test', category: 'Games', url: 'games/typing-game.html', desc: 'Developer code typing test with real-time WPM and accuracy metrics.' },
        { title: '15-Tile Sliding Puzzle', category: 'Games', url: 'games/puzzle-game.html', desc: 'Mathematical tile slide game with solvable algorithmic shuffle.' },
        { title: 'High-Low Number Guessing Game', category: 'Games', url: 'games/number-game.html', desc: 'Binary search proximity heat radar number challenge.' },

        // Pages
        { title: 'Command Center Dashboard', category: 'Navigation', url: 'dashboard.html', desc: 'Personal metrics, analytics charts, daily quests, and streak calendar.' },
        { title: 'Global Leaderboards', category: 'Navigation', url: 'leaderboard.html', desc: 'Competitive player rankings across games, courses, and total XP.' },
        { title: 'Achievement Showcase (100 Badges)', category: 'Navigation', url: 'achievements.html', desc: 'Unlockable achievements across Gaming, Learning, and Community.' },
        { title: 'Developer Community Forum', category: 'Navigation', url: 'community.html', desc: 'Discussions, code snippets, questions, solutions, and tags.' },
        { title: 'User Profile & Activity Heatmap', category: 'Navigation', url: 'profile.html', desc: 'Customize your bio, showcase badges, and track activity.' },
        { title: 'Platform Settings & Appearance', category: 'Navigation', url: 'settings.html', desc: 'Themes, sound effects, security, and data backup controls.' }
      ];
    }

    bindShortcuts() {
      document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
          e.preventDefault();
          this.openSearchModal();
        }
        if (e.key === 'Escape' && this.modal) {
          this.closeSearchModal();
        }
      });
    }

    search(query) {
      if (!query || query.trim() === '') return [];
      const cleanQ = query.toLowerCase().trim();

      return this.index.filter(item => {
        return item.title.toLowerCase().includes(cleanQ) ||
               item.category.toLowerCase().includes(cleanQ) ||
               item.desc.toLowerCase().includes(cleanQ);
      });
    }

    openSearchModal() {
      let modal = document.getElementById('nexus-search-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'nexus-search-modal';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
          <div class="modal-dialog">
            <div class="modal-header" style="border: none; padding-bottom: 0;">
              <div class="input-group">
                <input type="text" id="global-search-input" class="form-control input-with-left-icon" placeholder="Search courses, games, achievements, topics... (Ctrl+K)" autocomplete="off">
              </div>
            </div>
            <div class="modal-body" id="global-search-results" style="max-height: 400px; overflow-y: auto;">
              <div style="font-size: var(--font-size-xs); color: var(--text-muted); padding: var(--space-2);">Type to search across NexusVerse...</div>
            </div>
          </div>
        `;
        document.body.appendChild(modal);

        const input = modal.querySelector('#global-search-input');
        const resultsEl = modal.querySelector('#global-search-results');

        input.addEventListener('input', (e) => {
          const results = this.search(e.target.value);
          if (results.length === 0) {
            resultsEl.innerHTML = '<div style="padding: var(--space-4); text-align: center; color: var(--text-muted);">No results found. Try a different keyword.</div>';
            return;
          }

          resultsEl.innerHTML = results.map(r => `
            <a href="${r.url}" style="display: block; padding: var(--space-3); border-radius: var(--radius-md); text-decoration: none; border-bottom: 1px solid var(--border-subtle); transition: background 0.15s;">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <span style="font-weight: var(--font-weight-bold); color: var(--text-primary);">${NexusUtils.sanitizeHTML(r.title)}</span>
                <span class="badge badge-primary">${r.category}</span>
              </div>
              <p style="font-size: var(--font-size-xs); color: var(--text-secondary); margin: 4px 0 0 0;">${NexusUtils.sanitizeHTML(r.desc)}</p>
            </a>
          `).join('');
        });

        modal.addEventListener('click', (e) => {
          if (e.target === modal) this.closeSearchModal();
        });
      }

      this.modal = modal;
      modal.classList.add('active');
      const searchInput = modal.querySelector('#global-search-input');
      if (searchInput) {
        searchInput.value = '';
        setTimeout(() => searchInput.focus(), 100);
      }
    }

    closeSearchModal() {
      if (this.modal) {
        this.modal.classList.remove('active');
      }
    }
  }

  return new GlobalSearchEngine();
}));
