/**
 * ============================================================================
 * NEXUSVERSE - CANVAS CHARTING ENGINE (NO EXTERNAL DEPENDENCY)
 * ============================================================================
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusCharts = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class CanvasChartEngine {
    constructor() {}

    setupCanvas(canvas) {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = (rect.width || 400) * dpr;
      canvas.height = (rect.height || 250) * dpr;
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      return { ctx, width: rect.width || 400, height: rect.height || 250 };
    }

    // 1. Line Chart
    renderLineChart(canvasId, { labels, datasets }) {
      const canvas = typeof canvasId === 'string' ? document.getElementById(canvasId) : canvasId;
      if (!canvas) return;

      const { ctx, width, height } = this.setupCanvas(canvas);
      const padding = { top: 30, right: 30, bottom: 40, left: 50 };
      const chartW = width - padding.left - padding.right;
      const chartH = height - padding.top - padding.bottom;

      ctx.clearRect(0, 0, width, height);

      // Find max value
      let maxVal = 0;
      datasets.forEach(ds => {
        const m = Math.max(...ds.data);
        if (m > maxVal) maxVal = m;
      });
      maxVal = Math.ceil(maxVal * 1.15) || 100;

      // Draw Grid Lines
      const gridSteps = 4;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 1;
      ctx.fillStyle = '#64748b';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'right';

      for (let i = 0; i <= gridSteps; i++) {
        const y = padding.top + (chartH / gridSteps) * i;
        const val = Math.round(maxVal - (maxVal / gridSteps) * i);
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(width - padding.right, y);
        ctx.stroke();
        ctx.fillText(val.toString(), padding.left - 10, y + 4);
      }

      // Draw X-axis labels
      ctx.textAlign = 'center';
      const stepX = chartW / (labels.length - 1);
      labels.forEach((label, i) => {
        const x = padding.left + i * stepX;
        ctx.fillText(label, x, height - padding.bottom + 20);
      });

      // Draw Datasets
      datasets.forEach((ds) => {
        const color = ds.borderColor || '#6366f1';
        const points = ds.data.map((val, i) => ({
          x: padding.left + i * stepX,
          y: padding.top + chartH - (val / maxVal) * chartH
        }));

        // Fill gradient
        const grad = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom);
        grad.addColorStop(0, ds.backgroundColor || 'rgba(99, 102, 241, 0.35)');
        grad.addColorStop(1, 'rgba(99, 102, 241, 0.0)');

        ctx.beginPath();
        ctx.moveTo(points[0].x, height - padding.bottom);
        points.forEach(p => ctx.lineTo(p.x, p.y));
        ctx.lineTo(points[points.length - 1].x, height - padding.bottom);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        // Stroke line
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        points.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();

        // Points
        points.forEach(p => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
          ctx.fillStyle = '#090a10';
          ctx.fill();
          ctx.strokeStyle = color;
          ctx.lineWidth = 2;
          ctx.stroke();
        });
      });
    }

    // 2. Bar Chart
    renderBarChart(canvasId, { labels, data, colors }) {
      const canvas = typeof canvasId === 'string' ? document.getElementById(canvasId) : canvasId;
      if (!canvas) return;

      const { ctx, width, height } = this.setupCanvas(canvas);
      const padding = { top: 30, right: 20, bottom: 40, left: 45 };
      const chartW = width - padding.left - padding.right;
      const chartH = height - padding.top - padding.bottom;

      ctx.clearRect(0, 0, width, height);

      const maxVal = Math.ceil(Math.max(...data) * 1.15) || 100;
      const barWidth = (chartW / labels.length) * 0.55;
      const gap = chartW / labels.length;

      // Draw bars
      data.forEach((val, i) => {
        const barH = (val / maxVal) * chartH;
        const x = padding.left + i * gap + (gap - barWidth) / 2;
        const y = padding.top + chartH - barH;

        const color = (colors && colors[i]) || '#06b6d4';
        const grad = ctx.createLinearGradient(0, y, 0, y + barH);
        grad.addColorStop(0, color);
        grad.addColorStop(1, 'rgba(6, 182, 212, 0.4)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barH, [6, 6, 0, 0]);
        ctx.fill();

        // Label
        ctx.fillStyle = '#94a3b8';
        ctx.font = '11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(labels[i], x + barWidth / 2, height - padding.bottom + 18);
      });
    }

    // 3. Doughnut Chart
    renderDoughnutChart(canvasId, { labels, data, colors }) {
      const canvas = typeof canvasId === 'string' ? document.getElementById(canvasId) : canvasId;
      if (!canvas) return;

      const { ctx, width, height } = this.setupCanvas(canvas);
      ctx.clearRect(0, 0, width, height);

      const total = data.reduce((a, b) => a + b, 0) || 1;
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(centerX, centerY) * 0.75;
      const innerRadius = radius * 0.65;

      let currentAngle = -Math.PI / 2;

      data.forEach((val, i) => {
        const sliceAngle = (val / total) * Math.PI * 2;
        const color = colors[i] || '#6366f1';

        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.arc(centerX, centerY, innerRadius, currentAngle + sliceAngle, currentAngle, true);
        ctx.closePath();

        ctx.fillStyle = color;
        ctx.fill();

        currentAngle += sliceAngle;
      });

      // Center text
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 22px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(total.toString(), centerX, centerY);
    }
  }

  return new CanvasChartEngine();
}));
