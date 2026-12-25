---
layout: default
title: RIRO Lab News
permalink: "/news/newslist"
main_nav: true
---

{% assign entries = site.data.news | reverse | sort: "date" | reverse %}
{% assign years = entries | group_by_exp: "item", "item.date | slice: 0, 4" %}
<div class="home news-page">
  <header class="wrapper">
    <div class="news-heading">
      <h1>{{ page.title }}</h1>
      <input hidden type="search" aria-label="Search news" placeholder="Search news" autocomplete="off">
    </div>
    <nav aria-label="News by year">
      {% for year in years %}
        <a href="#news-{{ year.name | default: 'earlier' }}">{{ year.name | default: 'Earlier news' }}</a>
      {% endfor %}
    </nav>
    <div class="news-status" role="status"></div>
  </header>
  {% for year in years %}
    <section class="wrapper lab-news" id="news-{{ year.name | default: 'earlier' }}">
      <h2>{{ year.name | default: 'Earlier news' }} <span>{{ year.items.size }}</span></h2>
      <ul>
        {% for entry in year.items %}
          {% include news_item.html item=entry %}
        {% endfor %}
      </ul>
    </section>
  {% endfor %}
</div>
<script defer src="{{ '/assets/js/news.js' | relative_url }}"></script>
