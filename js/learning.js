/**
 * ============================================================================
 * NEXUSVERSE - LEARNING PLATFORM & SANDBOX CODE RUNNER CONTROLLER
 * ============================================================================
 */

(function () {
  'use strict';

  class LearningController {
    constructor() {
      this.init();
    }

    init() {
      document.addEventListener('DOMContentLoaded', () => {
        this.renderCatalog();
        this.initLessonPlayer();
        this.initCertificateCanvas();
      });
    }

    renderCatalog() {
      const container = document.getElementById('courses-catalog-grid');
      if (!container || !window.NexusCoursesData) return;

      container.innerHTML = NexusCoursesData.map(c => `
        <div class="course-card">
          <div class="course-card-banner" style="background: linear-gradient(135deg, ${c.color}22, #090a10);">
            <div class="course-banner-icon">${c.icon}</div>
          </div>
          <div class="course-card-body">
            <div style="display: flex; align-items: center; justify-content: space-between;">
              <span class="badge badge-primary">${c.category}</span>
              <span style="font-size: var(--font-size-xs); color: var(--color-accent-amber); font-weight: bold;">★ ${c.rating}</span>
            </div>
            <h3 class="course-card-title">${NexusUtils.sanitizeHTML(c.title)}</h3>
            <p class="course-card-desc">${NexusUtils.sanitizeHTML(c.tagline)}</p>
            <div style="display: flex; align-items: center; justify-content: space-between; font-size: var(--font-size-xs); color: var(--text-muted);">
              <span>⏱ ${c.duration}</span>
              <span>👥 ${NexusUtils.formatNumber(c.studentsCount)} enrolled</span>
            </div>
            <a href="course-details.html?id=${c.id}" class="btn btn-primary btn-full" style="margin-top: var(--space-3);">Explore Syllabus &rarr;</a>
          </div>
        </div>
      `).join('');
    }

    initLessonPlayer() {
      const runBtn = document.getElementById('sandbox-run-btn');
      const codeEditor = document.getElementById('sandbox-code-editor');
      const iframe = document.getElementById('sandbox-preview-iframe');

      if (runBtn && codeEditor && iframe) {
        runBtn.addEventListener('click', () => {
          const code = codeEditor.value;
          const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(code);
          iframeDoc.close();

          if (window.NexusAudio) NexusAudio.playClick();
          if (window.NexusNotifications) NexusNotifications.info('Code Executed', 'Live iframe sandbox reloaded.');
        });
      }
    }

    initCertificateCanvas() {
      const canvas = document.getElementById('certificate-canvas');
      if (!canvas) return;

      const user = NexusAuth.getUser();
      const ctx = canvas.getContext('2d');
      const w = canvas.width = 1200;
      const h = canvas.height = 800;

      // Background Gradient
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#090a14');
      grad.addColorStop(0.5, '#121426');
      grad.addColorStop(1, '#090a14');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Gold Border Frame
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 12;
      ctx.strokeRect(40, 40, w - 80, h - 80);

      ctx.strokeStyle = '#6366f1';
      ctx.lineWidth = 2;
      ctx.strokeRect(60, 60, w - 120, h - 120);

      // Certificate Title
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 44px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('NEXUSVERSE CERTIFICATE OF MASTERY', w / 2, 180);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '22px sans-serif';
      ctx.fillText('THIS IS PROUDLY PRESENTED TO', w / 2, 260);

      // Student Name
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 52px sans-serif';
      ctx.fillText((user ? user.displayName || user.username : 'Alex Mercer').toUpperCase(), w / 2, 360);

      // Course Name
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '24px sans-serif';
      ctx.fillText('for successfully mastering the curriculum of', w / 2, 440);

      ctx.fillStyle = '#06b6d4';
      ctx.font = 'bold 36px sans-serif';
      ctx.fillText('Full-Stack Web Development & Modern Software Architecture', w / 2, 510);

      // Verification ID
      ctx.fillStyle = '#64748b';
      ctx.font = '16px monospace';
      ctx.fillText(`Verification ID: NX-${Date.now().toString(36).toUpperCase()}`, w / 2, 680);
    }
  }

  window.NexusLearning = new LearningController();
})();
