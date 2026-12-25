---
layout: default
title: Awards & Honors
permalink: "/news/awards"
main_nav: true
---

<div class="home awards-page">
  <header class="wrapper">
    <h1>{{ page.title | escape }}</h1>
    <p>Recognition of our research contributions and the achievements of our students and researchers.</p>
  </header>
  {% assign categories = "international,domestic" | split: "," %}
  {% for category in categories %}
    {% assign records = site.data.awards | where: "category", category %}
    {% assign years = "" | split: "," %}
    {% for award in records %}
      {% if award.years %}
        {% assign years = years | concat: award.years %}
      {% else %}
        {% assign paper = site.data.research_papers[award.publication_id] %}
        {% assign year = award.year | default: paper.year %}
        {% assign years = years | push: year %}
      {% endif %}
    {% endfor %}
    {% assign years = years | uniq | sort | reverse %}
    <section class="wrapper" aria-labelledby="{{ category }}">
      <h2 id="{{ category }}"><span>0{{ forloop.index }}.</span> {{ category | capitalize }} Awards</h2>
      {% for year in years %}
        <div class="award-year">
          <h3>{{ year }}</h3>
          <div>
            {% for award in records %}
              {% assign paper = site.data.research_papers[award.publication_id] %}
              {% assign award_year = award.year | default: paper.year %}
              {% if award_year == year or award.years contains year %}
                {% include award.html %}
              {% endif %}
            {% endfor %}
          </div>
        </div>
      {% endfor %}
    </section>
  {% endfor %}
  <dialog aria-label="Enlarged award image">
    <button type="button" aria-label="Close enlarged image" autofocus>×</button>
    <img alt="">
  </dialog>
</div>
<script defer src="{{ '/assets/js/awards.js' | relative_url }}"></script>
