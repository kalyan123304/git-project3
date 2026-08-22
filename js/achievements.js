/**
 * ============================================================================
 * NEXUSVERSE - 100 ACHIEVEMENTS SHOWCASE CONTROLLER
 * ============================================================================
 */

(function () {
  'use strict';

  class AchievementsController {
    constructor() {
      this.currentCategory = 'all';
      this.unlockedIds = new Set(['game_first_play', 'snake_score_50', 'typing_30_wpm', 'learn_first_lesson', 'forum_first_post', 'streak_3_days', 'profile_bio_written']);
      this.init();
    }

    init() {
      document.addEventListener('DOMContentLoaded', () => {
        this.renderStatsHeader();
        this.renderAchievementsGrid();
        this.bindCategoryFilters();
      });
    }

    renderStatsHeader() {
      if (!window.NexusAchievementsData) return;
      const total = NexusAchievementsData.length;
      const unlocked = this.unlockedIds.size;
      const percent = Math.round((unlocked / total) * 100);

      const countEl = document.getElementById('ach-unlocked-count');
      if (countEl) countEl.textContent = `${unlocked} / ${total} Unlocked (${percent}%)`;

      const barEl = document.getElementById('ach-progress-bar');
      if (barEl) barEl.style.width = `${percent}%`;
    }

    renderAchievementsGrid() {
      const grid = document.getElementById('achievements-grid');
      if (!grid || !window.NexusAchievementsData) return;

      let list = NexusAchievementsData;
      if (this.currentCategory !== 'all') {
        list = list.filter(a => a.category.toLowerCase() === this.currentCategory.toLowerCase());
      }

      grid.innerHTML = list.map(a => {
        const isUnlocked = this.unlockedIds.has(a.id);
        return `
          <div class="achievement-card ${isUnlocked ? 'unlocked' : 'locked'}">
            <div class="achievement-badge-icon">${a.icon}</div>
            <div style="flex: 1;">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <span style="font-weight: var(--font-weight-bold); font-size: var(--font-size-sm); color: var(--text-primary);">${NexusUtils.sanitizeHTML(a.title)}</span>
                <span class="badge ${isUnlocked ? 'badge-success' : 'badge-primary'}">${a.category}</span>
              </div>
              <p style="font-size: var(--font-size-xs); color: var(--text-secondary); margin: 4px 0;">${NexusUtils.sanitizeHTML(a.desc)}</p>
              <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 6px;">
                <span style="font-size: 0.7rem; color: var(--color-accent-amber); font-weight: bold;">⚡ +${a.xp} XP</span>
                <span style="font-size: 0.7rem; color: ${isUnlocked ? 'var(--color-success)' : 'var(--text-muted)'}; font-weight: bold;">${isUnlocked ? '✓ UNLOCKED' : '🔒 LOCKED'}</span>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    bindCategoryFilters() {
      document.querySelectorAll('[data-ach-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-ach-filter]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.currentCategory = btn.dataset.achFilter;
          this.renderAchievementsGrid();
        });
      });
    }
  }

  window.NexusAchievements = new AchievementsController();
})();
