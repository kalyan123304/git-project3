/**
 * ============================================================================
 * NEXUSVERSE - DASHBOARD CONTROLLER & WIDGET ORCHESTRATOR
 * ============================================================================
 */

(function () {
  'use strict';

  class DashboardController {
    constructor() {
      this.init();
    }

    init() {
      document.addEventListener('DOMContentLoaded', () => {
        this.renderUserHero();
        this.renderCharts();
        this.renderDailyQuests();
        this.renderStreakGrid();
        this.renderActiveCourses();
        this.renderRecentActivity();
      });
    }

    renderUserHero() {
      const user = NexusAuth.getUser();
      if (!user) return;

      const welcomeName = document.getElementById('dash-welcome-name');
      if (welcomeName) welcomeName.textContent = user.displayName || user.username;

      const userRank = document.getElementById('dash-user-rank');
      if (userRank) userRank.textContent = user.rank || 'Diamond V';

      const userXp = document.getElementById('dash-user-xp');
      if (userXp) userXp.textContent = NexusUtils.formatXP(user.xp);

      const userStreak = document.getElementById('dash-user-streak');
      if (userStreak) userStreak.textContent = `${user.streak || 12} Days`;
    }

    renderCharts() {
      if (!window.NexusCharts) return;

      // 1. Learning Velocity Chart (Line)
      const lineCanvas = document.getElementById('chart-learning-velocity');
      if (lineCanvas) {
        NexusCharts.renderLineChart(lineCanvas, {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [
            {
              label: 'XP Gained',
              data: [180, 320, 240, 480, 390, 620, 510],
              borderColor: '#6366f1',
              backgroundColor: 'rgba(99, 102, 241, 0.3)'
            },
            {
              label: 'Lessons Completed',
              data: [2, 4, 3, 6, 4, 8, 7],
              borderColor: '#06b6d4',
              backgroundColor: 'rgba(6, 182, 212, 0.15)'
            }
          ]
        });
      }

      // 2. Gaming Performance Chart (Bar)
      const barCanvas = document.getElementById('chart-game-stats');
      if (barCanvas) {
        NexusCharts.renderBarChart(barCanvas, {
          labels: ['Snake', 'Memory', 'TicTacToe', 'Typing', 'Quiz', 'Puzzle', 'Numbers'],
          data: [85, 92, 78, 96, 88, 72, 90],
          colors: ['#6366f1', '#06b6d4', '#ec4899', '#f59e0b', '#10b981', '#a855f7', '#3b82f6']
        });
      }
    }

    renderDailyQuests() {
      const questContainer = document.getElementById('dash-quest-list');
      if (!questContainer) return;

      const quests = [
        { id: 'q1', title: 'Complete 2 programming lessons', xp: 150, current: 2, target: 2, completed: true },
        { id: 'q2', title: 'Achieve 60+ WPM in Speed Typing', xp: 200, current: 1, target: 1, completed: true },
        { id: 'q3', title: 'Upvote 3 helpful forum threads', xp: 100, current: 1, target: 3, completed: false }
      ];

      questContainer.innerHTML = quests.map(q => `
        <div class="quest-item ${q.completed ? 'completed' : ''}">
          <div class="quest-info">
            <div class="quest-title">${q.completed ? '✓ ' : ''}${NexusUtils.sanitizeHTML(q.title)}</div>
            <div class="quest-xp-reward">⚡ +${q.xp} XP</div>
          </div>
          <div>
            ${q.completed 
              ? '<span class="badge badge-success">Done</span>' 
              : `<span class="badge badge-warning">${q.current}/${q.target}</span>`}
          </div>
        </div>
      `).join('');
    }

    renderStreakGrid() {
      const grid = document.getElementById('dash-streak-grid');
      if (!grid) return;

      const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
      const activeDays = [true, true, true, true, true, true, true];

      grid.innerHTML = days.map((day, idx) => `
        <div class="streak-day-cell ${activeDays[idx] ? 'active' : ''}">
          <span>${day}</span>
          <span style="font-size: 0.6rem;">${activeDays[idx] ? '🔥' : '·'}</span>
        </div>
      `).join('');
    }

    renderActiveCourses() {
      const container = document.getElementById('dash-active-courses');
      if (!container || !window.NexusCoursesData) return;

      const activeCourses = NexusCoursesData.slice(0, 3);
      container.innerHTML = activeCourses.map((c, i) => {
        const progress = [68, 42, 15][i];
        return `
          <div class="card card-interactive" onclick="window.location.href='learning/lessons.html?id=${c.id}'">
            <div style="display: flex; align-items: center; gap: var(--space-4);">
              <div style="font-size: 2.2rem;">${c.icon}</div>
              <div style="flex: 1;">
                <div style="font-weight: var(--font-weight-bold); font-size: var(--font-size-md); color: var(--text-primary);">${NexusUtils.sanitizeHTML(c.title)}</div>
                <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 8px;">
                  <span style="font-size: var(--font-size-xs); color: var(--text-secondary);">${progress}% Complete</span>
                  <span style="font-size: var(--font-size-xs); color: var(--color-primary-400);">Continue &rarr;</span>
                </div>
                <div class="progress-bar-container" style="margin-top: 6px;">
                  <div class="progress-bar-fill" style="width: ${progress}%;"></div>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    renderRecentActivity() {
      const container = document.getElementById('dash-recent-activity');
      if (!container) return;

      const activities = [
        { icon: '🏆', text: 'Unlocked "Flawless Mnemonics" achievement (+200 XP)', time: '12m ago' },
        { icon: '⌨️', text: 'Reached high score of 84 WPM in Developer Speed Typing', time: '45m ago' },
        { icon: '📜', text: 'Completed lesson 1.2 "Semantic HTML & Accessibility"', time: '2h ago' },
        { icon: '💬', text: 'Commented on "Web Audio Synthesizer Engine"', time: '5h ago' }
      ];

      container.innerHTML = activities.map(a => `
        <div class="activity-item">
          <div class="activity-icon">${a.icon}</div>
          <div class="activity-content">
            <div class="activity-text">${NexusUtils.sanitizeHTML(a.text)}</div>
            <div class="activity-time">${a.time}</div>
          </div>
        </div>
      `).join('');
    }
  }

  window.NexusDashboard = new DashboardController();
})();
