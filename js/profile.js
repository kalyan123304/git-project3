/**
 * ============================================================================
 * NEXUSVERSE - USER PROFILE & SETTINGS CONTROLLER
 * ============================================================================
 */

(function () {
  'use strict';

  class ProfileController {
    constructor() {
      this.init();
    }

    init() {
      document.addEventListener('DOMContentLoaded', () => {
        this.renderProfileDetails();
        this.renderActivityHeatmap();
        this.renderBadgeShowcase();
        this.bindEditModal();
      });
    }

    renderProfileDetails() {
      const user = NexusAuth.getUser();
      if (!user) return;

      document.querySelectorAll('.profile-name-title').forEach(el => el.textContent = user.displayName || user.username);
      document.querySelectorAll('.profile-handle').forEach(el => el.textContent = `@${user.username}`);
      document.querySelectorAll('.profile-bio-text').forEach(el => el.textContent = user.bio);
      document.querySelectorAll('.profile-avatar-lg').forEach(el => el.src = user.avatar);

      const skillList = document.getElementById('profile-skill-tags');
      if (skillList && user.skills) {
        skillList.innerHTML = user.skills.map(s => `<span class="tag">${NexusUtils.sanitizeHTML(s)}</span>`).join('');
      }
    }

    renderActivityHeatmap() {
      const heatmap = document.getElementById('profile-heatmap-grid');
      if (!heatmap) return;

      let cellsHTML = '';
      for (let week = 0; week < 52; week++) {
        for (let day = 0; day < 7; day++) {
          const rand = Math.random();
          let levelClass = '';
          if (rand > 0.85) levelClass = 'level-4';
          else if (rand > 0.65) levelClass = 'level-3';
          else if (rand > 0.45) levelClass = 'level-2';
          else if (rand > 0.25) levelClass = 'level-1';

          cellsHTML += `<div class="heatmap-cell ${levelClass}" title="Week ${week + 1}, Day ${day + 1}"></div>`;
        }
      }
      heatmap.innerHTML = cellsHTML;
    }

    renderBadgeShowcase() {
      const container = document.getElementById('profile-badges-showcase');
      if (!container || !window.NexusAchievementsData) return;

      const topBadges = NexusAchievementsData.slice(0, 8);
      container.innerHTML = topBadges.map((b, i) => `
        <div class="achievement-card ${i < 6 ? 'unlocked' : 'locked'}">
          <div class="achievement-badge-icon">${b.icon}</div>
          <div>
            <div style="font-weight: var(--font-weight-bold); font-size: var(--font-size-sm); color: var(--text-primary);">${NexusUtils.sanitizeHTML(b.title)}</div>
            <div style="font-size: var(--font-size-xs); color: var(--text-secondary);">${NexusUtils.sanitizeHTML(b.desc)}</div>
            <div style="font-size: 0.65rem; color: var(--color-accent-amber); font-weight: bold; margin-top: 4px;">⚡ +${b.xp} XP</div>
          </div>
        </div>
      `).join('');
    }

    bindEditModal() {
      const editBtn = document.getElementById('edit-profile-btn');
      const modal = document.getElementById('edit-profile-modal');
      if (editBtn && modal) {
        editBtn.addEventListener('click', () => modal.classList.add('active'));
        const closeBtn = modal.querySelector('.modal-close-btn');
        if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('active'));
      }
    }
  }

  window.NexusProfile = new ProfileController();
})();
