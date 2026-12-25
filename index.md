---
layout: default
title: Home
description: "Beyond The Platforms: AI, Copilot Studio, Microsoft Fabric and Power Platform insights."
redirect_from:
  - /live-session/
  - /past-events/
  - /home/
  - /newsletter/
---
{%- assign latest = site.posts.first -%}
<section class="hero">
  <div class="hero__glow" aria-hidden="true"></div>
  <div class="wrap hero__grid">
    <div class="hero__copy">
      <p class="eyebrow">AI · Copilot Studio · Microsoft Fabric · Power Platform</p>
      <h1>Going <em>beyond</em> the tools.</h1>
      <p class="lead lead--big">Ideas, guides and practical content to go beyond the tools: building real solutions, AI agents and automations in the Microsoft world.</p>
      <div class="hero__actions">
        <a class="btn btn--primary" href="{{ '/blog/' | relative_url }}">Read the articles <span aria-hidden="true">→</span></a>
        <a class="btn btn--ghost" href="{{ '/portfolio/' | relative_url }}">See my projects</a>
      </div>
    </div>
    {%- if latest %}
    <div class="hero__latest">
      <p class="hero__label"><span class="dot" aria-hidden="true"></span> Latest article</p>
      {% include post-card.html post=latest big=true %}
    </div>
    {%- endif %}
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section__head" data-reveal>
      <div>
        <p class="eyebrow">From the blog</p>
        <h2>Recent <em>articles.</em></h2>
      </div>
      <a class="link-arrow" href="{{ '/blog/' | relative_url }}">All articles <span aria-hidden="true">→</span></a>
    </div>
    <div class="grid grid-3">
      {% for post in site.posts offset: 1 limit: 6 %}
        {% include post-card.html post=post %}
      {% endfor %}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section__head" data-reveal>
      <div>
        <p class="eyebrow">Topics</p>
        <h2>What I write <em>about.</em></h2>
      </div>
    </div>
    <div class="chips chips--topics" data-reveal>
      {% for tag in site.data.topics %}<a class="chip" href="{{ '/blog/' | relative_url }}?tag={{ tag | url_encode }}">{{ tag }}</a>{% endfor %}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <a class="teaser" href="{{ '/portfolio/' | relative_url }}" data-reveal>
      <div>
        <p class="eyebrow">Portfolio</p>
        <h2>Eleven real projects, <em>from brief to adoption.</em></h2>
        <p class="lead">AI agents, apps, portals, automations and Power BI reports built for companies like IKEA, Dolce&amp;Gabbana Beauty and FLOS.</p>
        <p class="teaser__note"><svg class="teaser__lock" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg> Password protected: ask me for access.</p>
      </div>
      <span class="btn btn--primary">Open the portfolio <span aria-hidden="true">↗</span></span>
    </a>
  </div>
</section>

