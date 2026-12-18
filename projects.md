---
layout: splash
title: "Projects"
permalink: /projects/
author_profile: false
classes: bento-page
---

<div class="bento-grid">
  <section class="bento-card bento-span-3 bento-hero">
    <span class="bento-label">Portfolio</span>
    <h1>Projects &amp; Engineering Practice</h1>
    <p class="bento-hero__lead">
      What I am building, refining, and documenting publicly during my first year of graduate study — focused on clean engineering architecture, developer productivity, and reproducible workflows.
    </p>
  </section>

  <article class="bento-card bento-span-2">
    <div class="bento-card__header">
      <div>
        <span class="bento-label">01 · Web Architecture</span>
        <h2>Personal Bento Website &amp; Knowledge Base</h2>
      </div>
    </div>
    <p>
      <strong>Goal:</strong> Build a fast, accessible, zero-backend home for technical articles, project showcases, and an always-up-to-date graduate resume.
    </p>
    <p>
      <strong>Architecture &amp; Highlights:</strong> Refactored Jekyll + Minimal Mistakes into a responsive CSS Grid Bento design system with automatic Light/Dark theming, WebP asset compression, lazy-loaded CJK+EN hybrid Lunr search, and Schema.org JSON-LD metadata.
    </p>
    <div class="bento-pills">
      <span class="bento-pill bento-pill--accent">Jekyll</span>
      <span class="bento-pill bento-pill--accent">Liquid</span>
      <span class="bento-pill">SCSS Design Tokens</span>
      <span class="bento-pill">Lunr.js</span>
      <span class="bento-pill">WebP</span>
      <span class="bento-pill">GitHub Pages</span>
    </div>
    <div class="bento-actions">
      <a class="bento-btn bento-btn--primary" href="https://github.com/Yanjie128/Yanjie128.github.io" target="_blank" rel="noopener noreferrer">
        <i class="fab fa-github" aria-hidden="true"></i> Source Repository
      </a>
      <a class="bento-btn bento-btn--ghost" href="{{ '/' | relative_url }}">Live Site</a>
    </div>
  </article>

  <article class="bento-card">
    <span class="bento-label">02 · Technical Writing</span>
    <h2>Engineering Field Notes</h2>
    <p>
      <strong>Goal:</strong> Eliminate repeated environment setup friction by turning real troubleshooting sessions into step-by-step references.
    </p>
    <p>
      Covers Windows-to-WSL migration, Node/TypeScript &amp; VSCode setup, Git CLI commit verification, LaTeX thesis compilation, and Codex CLI session continuity.
    </p>
    <div class="bento-pills">
      <span class="bento-pill">Bash</span>
      <span class="bento-pill">WSL / Ubuntu</span>
      <span class="bento-pill">LaTeX</span>
      <span class="bento-pill">Markdown</span>
    </div>
    <div class="bento-actions">
      <a class="bento-btn bento-btn--ghost" href="{{ '/blogs/' | relative_url }}">Browse {{ site.posts | size }} Notes &rarr;</a>
    </div>
  </article>

  <section class="bento-card bento-span-3">
    <span class="bento-label">Roadmap</span>
    <h2>What's Next</h2>
    <div class="bento-subgrid">
      <div class="bento-subcard">
        <div>
          <h3>Backend Service Practice</h3>
          <p>Building end-to-end RESTful services with Java (Spring Boot) and MySQL, covering schema design, testing, and containerization.</p>
        </div>
        <div class="bento-pills">
          <span class="bento-pill bento-pill--accent">In Progress</span>
          <span class="bento-pill">Spring Boot</span>
          <span class="bento-pill">MySQL</span>
        </div>
      </div>
      <div class="bento-subcard">
        <div>
          <h3>AI-Assisted Developer Tooling</h3>
          <p>Exploring practical CLI automation, agentic coding workflows, and lightweight productivity utilities for research and engineering.</p>
        </div>
        <div class="bento-pills">
          <span class="bento-pill bento-pill--accent">Exploring</span>
          <span class="bento-pill">Python</span>
          <span class="bento-pill">CLI</span>
        </div>
      </div>
    </div>
  </section>
</div>
