/**
 * ============================================================================
 * NEXUSVERSE - COMMUNITY FORUM & DISCUSSION CONTROLLER
 * ============================================================================
 */

(function () {
  'use strict';

  class CommunityController {
    constructor() {
      this.posts = [];
      this.init();
    }

    init() {
      document.addEventListener('DOMContentLoaded', () => {
        this.loadPosts();
        this.renderFeed();
        this.bindCreatePostModal();
      });
    }

    loadPosts() {
      const stored = NexusStorage.get('forum_posts', null);
      if (stored) {
        this.posts = stored;
      } else if (window.NexusCommunityData) {
        this.posts = NexusCommunityData;
        NexusStorage.set('forum_posts', this.posts);
      }
    }

    renderFeed() {
      const feed = document.getElementById('community-posts-feed');
      if (!feed) return;

      feed.innerHTML = this.posts.map(p => `
        <div class="post-card">
          <div class="post-vote-box">
            <button class="vote-btn" onclick="NexusCommunity.upvote('${p.id}')">▲</button>
            <span class="vote-count">${p.upvotes}</span>
          </div>
          <div class="post-main-content">
            <div class="post-author-meta">
              <img src="${p.author.avatar}" class="avatar avatar-xs" alt="${p.author.username}">
              <span class="post-author-name">${p.author.displayName}</span>
              <span>•</span>
              <span>${NexusUtils.timeAgo(p.createdAt)}</span>
              <span class="badge badge-primary">${p.category}</span>
            </div>
            <a href="#" class="post-title">${NexusUtils.sanitizeHTML(p.title)}</a>
            <div class="post-excerpt">${NexusUtils.sanitizeHTML(p.content.substring(0, 180))}...</div>
            <div class="post-tags-list">
              ${p.tags.map(t => `<span class="tag">#${t}</span>`).join('')}
            </div>
            <div class="post-footer-actions">
              <span class="post-action-btn">💬 ${p.comments ? p.comments.length : 0} Comments</span>
              <span class="post-action-btn">👁️ ${p.views || 100} Views</span>
              <span class="post-action-btn" onclick="NexusUtils.copyToClipboard(window.location.href); NexusNotifications.info('Link Copied', 'Post URL copied to clipboard');">🔗 Share</span>
            </div>
          </div>
        </div>
      `).join('');
    }

    upvote(postId) {
      const post = this.posts.find(p => p.id === postId);
      if (post) {
        post.upvotes++;
        NexusStorage.set('forum_posts', this.posts);
        this.renderFeed();
        if (window.NexusAudio) NexusAudio.playClick();
      }
    }

    bindCreatePostModal() {
      const btn = document.getElementById('create-post-btn');
      const modal = document.getElementById('create-post-modal');
      const form = document.getElementById('create-post-form');

      if (btn && modal) {
        btn.addEventListener('click', () => modal.classList.add('active'));
        const closeBtn = modal.querySelector('.modal-close-btn');
        if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('active'));
      }

      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const user = NexusAuth.getUser();
          const title = form.title.value;
          const content = form.content.value;
          const category = form.category.value;

          const newPost = {
            id: 'post-' + NexusUtils.generateUUID().substring(0, 8),
            title,
            content,
            category,
            tags: [category.toLowerCase(), 'discussion'],
            author: {
              username: user.username,
              displayName: user.displayName,
              avatar: user.avatar,
              badge: 'Voyager'
            },
            upvotes: 1,
            views: 1,
            createdAt: Date.now(),
            comments: []
          };

          this.posts.unshift(newPost);
          NexusStorage.set('forum_posts', this.posts);
          this.renderFeed();
          modal.classList.remove('active');
          form.reset();

          if (window.NexusNotifications) NexusNotifications.success('Post Published!', 'Your discussion is now live in the community.');
          if (window.NexusAuth) NexusAuth.addXP(100);
        });
      }
    }
  }

  window.NexusCommunity = new CommunityController();
})();
