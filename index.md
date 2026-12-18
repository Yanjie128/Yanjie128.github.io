---
layout: splash
author_profile: false
title: "Mi Yanjie"
classes: bento-page
---

<div class="bento-grid">
  <section class="bento-card bento-span-2 bento-hero" aria-label="Introduction">
    <div class="bento-hero__top">
      <img class="bento-hero__avatar" src="{{ '/assets/avatar.webp' | relative_url }}" alt="Mi Yanjie" width="76" height="76" decoding="async">
      <div>
        <div class="bento-status">
          <span class="bento-status__dot" aria-hidden="true"></span>
          <span>Graduate Student (Year 1) · DUT</span>
        </div>
      </div>
    </div>
    <h1>Mi Yanjie</h1>
    <p class="bento-hero__lead">
      First-year graduate student at <strong>Dalian University of Technology (DUT)</strong> (B.Eng. in Electronic Information Engineering, Harbin Engineering University). Focused on <strong>art and music</strong> — turning scattered notes into reproducible workflows and public projects.
    </p>
    <div class="bento-actions">
      <a class="bento-btn bento-btn--primary" href="{{ '/projects/' | relative_url }}">
        <i class="fas fa-layer-group" aria-hidden="true"></i> View Projects
      </a>
      <a class="bento-btn bento-btn--ghost" href="{{ '/blogs/' | relative_url }}">
        <i class="fas fa-pen-nib" aria-hidden="true"></i> Read Blog
      </a>
      <a class="bento-btn bento-btn--ghost" href="{{ '/resume/' | relative_url }}">
        <i class="fas fa-file-alt" aria-hidden="true"></i> Resume
      </a>
    </div>
  </section>

  <section class="bento-card" aria-label="Academic and Current Focus">
    <span class="bento-label">Academic &amp; Now</span>
    <h2>Current Trajectory</h2>
    <ul class="bento-timeline">
      <li>
        <span class="bento-timeline__role">M.Eng. Student (Year 1)</span>
        <span class="bento-timeline__org">Dalian University of Technology (DUT) · Present</span>
      </li>
      <li>
        <span class="bento-timeline__role">B.Eng., Electronic Information Engineering</span>
        <span class="bento-timeline__org">Harbin Engineering University (HEU)</span>
      </li>
    </ul>
    <p style="margin-top: 0.9rem; font-size: 0.9rem;">
      Building solid backend fundamentals (Java / Spring Boot, MySQL), Linux CLI efficiency, and AI-assisted research &amp; coding workflows.
    </p>
  </section>

  <section class="bento-card" aria-label="Core Tech Stack">
    <span class="bento-label">Tech Stack</span>
    <h2>Tools &amp; Languages</h2>
    <p style="font-size: 0.9rem;">Technologies used in daily development, coursework, and ongoing practice:</p>
    <div class="bento-pills">
      <span class="bento-pill bento-pill--accent">Python</span>
      <span class="bento-pill bento-pill--accent">Linux / WSL</span>
      <span class="bento-pill bento-pill--accent">Git / CLI</span>
      <span class="bento-pill">Java / Spring Boot</span>
      <span class="bento-pill">MySQL</span>
      <span class="bento-pill">TypeScript</span>
      <span class="bento-pill">LaTeX</span>
      <span class="bento-pill">Jekyll</span>
      <span class="bento-pill">VSCode</span>
    </div>
  </section>

  <section class="bento-card bento-span-2" aria-label="Featured Projects">
    <div class="bento-card__header">
      <div>
        <span class="bento-label">Selected Work</span>
        <h2>Featured Projects</h2>
      </div>
      <a class="bento-more" href="{{ '/projects/' | relative_url }}">All projects &rarr;</a>
    </div>
    <div class="bento-subgrid">
      <a class="bento-subcard" href="{{ '/projects/' | relative_url }}">
        <div>
          <h3>Personal Bento Knowledge Base</h3>
          <p>Jekyll + Minimal Mistakes refactored into a light/dark Bento architecture with WebP assets and bilingual search.</p>
        </div>
        <div class="bento-pills">
          <span class="bento-pill">Jekyll</span>
          <span class="bento-pill">SCSS</span>
          <span class="bento-pill">Lunr.js</span>
        </div>
      </a>
      <a class="bento-subcard" href="{{ '/blogs/' | relative_url }}">
        <div>
          <h3>Engineering &amp; Tooling Field Notes</h3>
          <p>Reproducible setup guides for WSL, Git CLI, Node/TypeScript, Codex CLI, and HeuThesis LaTeX workflows.</p>
        </div>
        <div class="bento-pills">
          <span class="bento-pill">WSL</span>
          <span class="bento-pill">LaTeX</span>
          <span class="bento-pill">AI CLI</span>
        </div>
      </a>
    </div>
  </section>

  <section class="bento-card bento-span-2" aria-label="Latest Blog Posts">
    <div class="bento-card__header">
      <div>
        <span class="bento-label">Writing</span>
        <h2>Recent Posts</h2>
      </div>
      <a class="bento-more" href="{{ '/blogs/' | relative_url }}">All {{ site.posts | size }} posts &rarr;</a>
    </div>
    <ul class="bento-list">
      {% for post in site.posts limit: 5 %}
        <li>
          <div class="bento-post-row">
            <a class="bento-post-row__title" href="{{ post.url | relative_url }}">{{ post.title }}</a>
            <span class="bento-post-row__meta">
              <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%Y-%m-%d" }}</time>
              {% if post.tags.size > 0 %}
                <span class="bento-pill">{{ post.tags.first }}</span>
              {% endif %}
            </span>
          </div>
        </li>
      {% endfor %}
    </ul>
  </section>

  <section class="bento-card" aria-label="Connect and Explore">
    <span class="bento-label">Explore &amp; Connect</span>
    <h2>Quick Links</h2>
    <div class="bento-links">
      <a class="bento-link-item" href="https://github.com/Yanjie128" target="_blank" rel="noopener noreferrer">
        <span><i class="fab fa-github" aria-hidden="true"></i>GitHub (@Yanjie128)</span>
        <span aria-hidden="true">&nearr;</span>
      </a>
      <a class="bento-link-item" href="mailto:yli413241@gmail.com">
        <span><i class="fas fa-envelope" aria-hidden="true"></i>yli413241@gmail.com</span>
        <span aria-hidden="true">&rarr;</span>
      </a>
      <a class="bento-link-item" href="{{ '/search/' | relative_url }}">
        <span><i class="fas fa-search" aria-hidden="true"></i>Search Notes (Cmd/Ctrl+K)</span>
        <span aria-hidden="true">&rarr;</span>
      </a>
      <a class="bento-link-item" href="{{ '/tags/' | relative_url }}">
        <span><i class="fas fa-tags" aria-hidden="true"></i>Browse by Tags</span>
        <span aria-hidden="true">&rarr;</span>
      </a>
      <a class="bento-link-item" href="{{ '/feed.xml' | relative_url }}">
        <span><i class="fas fa-rss" aria-hidden="true"></i>Atom / RSS Feed</span>
        <span aria-hidden="true">&rarr;</span>
      </a>
    </div>
  </section>
</div>
