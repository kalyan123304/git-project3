/**
 * ============================================================================
 * NEXUSVERSE - LEADERBOARD CONTROLLER & TIER ENGINE
 * ============================================================================
 */

(function () {
  'use strict';

  class LeaderboardController {
    constructor() {
      this.init();
    }

    init() {
      document.addEventListener('DOMContentLoaded', () => {
        this.renderLeaderboardTable('global');
        this.bindCategoryTabs();
      });
    }

    getMockLeaderboard(category = 'global') {
      const names = [
        { name: 'QuantumVortex', xp: 48250, score: 980, tier: 'Master I', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=QV' },
        { name: 'NeonSamurai', xp: 42100, score: 940, tier: 'Master II', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=NS' },
        { name: 'Alex Mercer (You)', xp: 38450, score: 890, tier: 'Diamond I', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=NexusAlex' },
        { name: 'CyberPhoenix', xp: 34200, score: 850, tier: 'Diamond II', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=CP' },
        { name: 'SynapseHacker', xp: 29800, score: 810, tier: 'Diamond III', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=SH' },
        { name: 'CodeValkyrie', xp: 26400, score: 770, tier: 'Platinum I', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=CV' },
        { name: 'BinaryGhost', xp: 22100, score: 730, tier: 'Platinum II', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=BG' },
        { name: 'PixelPilot', xp: 19500, score: 690, tier: 'Gold I', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=PP' },
        { name: 'AlgoRhythm', xp: 16800, score: 640, tier: 'Gold II', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=AR' },
        { name: 'ZeroCool', xp: 14200, score: 580, tier: 'Silver I', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=ZC' }
      ];
      return names;
    }

    renderLeaderboardTable(category) {
      const tbody = document.getElementById('leaderboard-tbody');
      if (!tbody) return;

      const entries = this.getMockLeaderboard(category);

      tbody.innerHTML = entries.map((e, idx) => {
        const isUser = e.name.includes('(You)');
        const rankMedal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
        return `
          <tr style="border-bottom: 1px solid var(--border-subtle); ${isUser ? 'background: rgba(99, 102, 241, 0.12);' : ''}">
            <td style="padding: var(--space-4); font-weight: bold; font-size: 1.1rem; text-align: center;">${rankMedal}</td>
            <td style="padding: var(--space-4);">
              <div style="display: flex; align-items: center; gap: var(--space-3);">
                <img src="${e.avatar}" class="avatar avatar-sm" alt="${e.name}">
                <span style="font-weight: ${isUser ? 'bold' : 'normal'}; color: ${isUser ? 'var(--color-primary-300)' : 'var(--text-primary)'};">${e.name}</span>
              </div>
            </td>
            <td style="padding: var(--space-4);"><span class="badge badge-purple">${e.tier}</span></td>
            <td style="padding: var(--space-4); font-family: var(--font-family-mono); font-weight: bold; color: var(--color-accent-amber);">${NexusUtils.formatXP(e.xp)}</td>
            <td style="padding: var(--space-4); font-family: var(--font-family-mono); color: var(--color-secondary-300);">${e.score} pts</td>
          </tr>
        `;
      }).join('');
    }

    bindCategoryTabs() {
      document.querySelectorAll('[data-leaderboard-tab]').forEach(tab => {
        tab.addEventListener('click', (e) => {
          document.querySelectorAll('[data-leaderboard-tab]').forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          this.renderLeaderboardTable(tab.dataset.leaderboardTab);
        });
      });
    }
  }

  window.NexusLeaderboard = new LeaderboardController();
})();
