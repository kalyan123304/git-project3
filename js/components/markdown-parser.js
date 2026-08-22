/**
 * NexusVerse Markdown Tokenizer & Component Parser
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusMarkdown = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class MarkdownParser {
    static parse(markdown) {
      if (!markdown || typeof markdown !== 'string') return '';

      let html = markdown
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      // Headings
      html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
      html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
      html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

      // Alerts
      html = html.replace(/> \[\!NOTE\] (.*$)/gim, '<div class="alert alert-info"><strong>Note:</strong> $1</div>');
      html = html.replace(/> \[\!TIP\] (.*$)/gim, '<div class="alert alert-success"><strong>Tip:</strong> $1</div>');
      html = html.replace(/> \[\!WARNING\] (.*$)/gim, '<div class="alert alert-warning"><strong>Warning:</strong> $1</div>');
      html = html.replace(/> \[\!IMPORTANT\] (.*$)/gim, '<div class="alert alert-danger"><strong>Important:</strong> $1</div>');

      // Fenced Code Blocks
      html = html.replace(/```([a-z]*)\r?\n([\s\S]*?)```/gim, function (match, lang, code) {
        return '<pre class="code-block" data-lang="' + lang + '"><code>' + code + '</code></pre>';
      });

      // Inline code
      html = html.replace(/`([^`]+)`/gim, '<code class="inline-code">$1</code>');

      // Bold & Italic
      html = html.replace(/\*\*([^*]+)\*\*/gim, '<strong>$1</strong>');
      html = html.replace(/\*([^*]+)\*/gim, '<em>$1</em>');

      // Checklists & Bullet lists
      html = html.replace(/^- \[x\] (.*$)/gim, '<div class="checklist-item checked"><span class="check-icon">✓</span> $1</div>');
      html = html.replace(/^- \[ \] (.*$)/gim, '<div class="checklist-item"><span class="check-icon">○</span> $1</div>');
      html = html.replace(/^- (.*$)/gim, '<li>$1</li>');

      // Horizontal rules
      html = html.replace(/^---$/gim, '<hr class="divider">');

      // Paragraphs
      html = html.replace(/\n\n/gim, '</p><p>');

      return '<div class="markdown-rendered-content"><p>' + html + '</p></div>';
    }
  }

  return MarkdownParser;
}));
