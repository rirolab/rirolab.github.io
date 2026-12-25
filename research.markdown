---
layout: default
title: Research Areas
permalink: /research/topics
main_nav: true
highlight_pdf: /assets/document/2026_research_highlight.pdf
highlight_uploaded: "2026-12-20"
highlight_as_of: "December 2026"
description: "We study robot foundation models, humanoid robotics, and deformable object manipulation at the RIRO Lab at KAIST."
---

<div class="home research-topics">
  <header class="wrapper">
    <h1>{{ page.title }}</h1>
    <div class="research-vision lab-join">
      <p>We study how robots learn from people and physical interaction to navigate unfamiliar environments, handle everyday objects, and adapt to change.</p>
      <div class="research-highlight">
        <div class="join-links">
          <a href="{{ page.highlight_pdf | relative_url }}" download>
            <i class="fa-solid fa-download" aria-hidden="true"></i>Research Highlight (PDF)
          </a>
        </div>
        <small>Research as of {{ page.highlight_as_of }}<br>
          Uploaded <time datetime="{{ page.highlight_uploaded }}">{{ page.highlight_uploaded | date: "%B %-d, %Y" }}</time>
        </small>
      </div>
    </div>
    <nav class="area-index" aria-label="Research areas">
      {% for area in site.data.research_areas %}
      <a href="#{{ area.id }}"><span>0{{ forloop.index }}</span>{{ area.title }}</a>
      {% endfor %}
    </nav>
  </header>
  {% for area in site.data.research_areas %}
    {% include research_area.html area=area number=forloop.index %}
  {% endfor %}
  <section class="wrapper lab-join" aria-labelledby="join-research">
    <h2 id="join-research">Join Our Research</h2>
    <div class="join-content">
      <p>Explore opportunities to work with us on robot learning, humanoid robotics, and manipulation at KAIST.</p>
      <div class="join-links">
        <a href="{{ '/position/graduates/' | relative_url }}">Graduate positions →</a>
        <a href="{{ '/position/undergrads/' | relative_url }}">Undergraduate research →</a>
        <a href="{{ '/position/postdoc/' | relative_url }}">Postdoctoral positions →</a>
      </div>
    </div>
  </section>
</div>
<script defer src="{{ '/assets/js/research.js' | relative_url }}"></script>
