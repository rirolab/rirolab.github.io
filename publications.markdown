---
title: Publications
layout: default
permalink: "/publication/international"
main_nav: true
scholar: "https://scholar.google.com/citations?user=5mWSk04AAAAJ"
---

{% assign catalog = site.data.research_papers %}
{% comment %}
  ISO date first, then reverse source index for stable ties after reverse sort.
  Under review sorts before numeric years. Other undated records sort last. Keep the dictionary keys used by Research.
{% endcomment %}
{% assign keys = "" | split: "," %}
{% for entry in catalog %}
  {% assign item = entry[1] %}
  {% assign year = item.year | default: "0000" %}
  {% assign bucket = year %}
  {% if item.status == "under-review" %}{% assign bucket = "under-review" %}{% endif %}
  {% assign day = item.date | default: "0000-00-00" %}
  {% assign order = 99999999 | minus: forloop.index0 %}
  {% capture key %}{{ bucket }}|{{ year }}|{{ day }}|{{ order }}|{{ entry[0] }}{% endcapture %}
  {% assign keys = keys | push: key %}
{% endfor %}
{% assign groups = keys | sort | reverse | group_by_exp: "key", "key | split: '|' | first" %}
<div class="home pub-library">
  <header class="wrapper pub-heading">
    <h1>{{ page.title }}</h1>
    <a class="scholar-link" href="{{ page.scholar }}" target="_blank" rel="noopener">Google Scholar <span aria-hidden="true">↗</span></a>
  </header>
  <div class="wrapper pub-tools" hidden>
    <form role="search">
      <label>Search
        <input name="q" type="search" placeholder="Title, author, or venue" autocomplete="off">
      </label>
      <label>Year<select name="year"><option value="">All years</option></select></label>
      <label>Publication type<select name="type">
        <option value="">All types</option>
        <option value="journal">Journal</option>
        <option value="conference">Conference</option>
        <option value="preprint">Preprint / Under Review</option>
      </select></label>
      <label>Venue<select name="venue"><option value="">All venues</option></select></label>
    </form>
    <div class="pub-results">
      <span role="status" aria-live="polite"></span>
      <button type="button">Clear filters</button>
    </div>
  </div>
  {% for group in groups %}
    {% assign heading = group.name %}
    {% if heading == "under-review" %}{% assign heading = "Under Review" %}{% endif %}
    {% if heading == "0000" %}{% assign heading = "Year not specified" %}{% endif %}
    <section class="wrapper pub-year" data-year="{{ heading }}" aria-labelledby="year-{{ group.name }}">
      <h2 id="year-{{ group.name }}">{{ heading }} <span>{{ group.items.size }}</span></h2>
      {% for key in group.items %}
        {% assign id = key | split: "|" | last %}
        {% assign paper = catalog[id] %}
        {% include publication.html %}
      {% endfor %}
    </section>
  {% endfor %}
  <dialog class="pub-viewer" aria-label="Publication media">
    <button type="button" aria-label="Close enlarged view">×</button>
    <div></div>
    <p></p>
  </dialog>
</div>
<script defer src="{{ '/assets/js/publications.js' | relative_url }}"></script>

{% comment %}
<!------------------- Workshop papers, Abstracts, and Posters --------------------->
<!--
<div class="publication">
<div class="pub-title"> Workshop papers, Abstracts, and Posters </div>

<ol>

<div class="pub-item"><li>
<b>Daehyung Park</b>, Michael Noseworthy, Rohan Paul, Subhro Roy, and Nicholas Roy, "Joint Goal and Constraint Inference using Bayesian Nonparametric Inverse Reinforcement Learning," <i>The 4th Multidisciplinary Conference on Reinforcement Learning and Decision Making</i>, 2019
</li></div>

<div class="pub-item"><li>
<b>Daehyung Park</b>, Yuuna Hoshi, Harshal P. Mahajan, Wendy Rogers, and Charles C. Kemp, "Active Feeding System using a General-purpose Manipulator," <i>International Symposium on Medical Robotics (ISMR)</i>, 2018 <a href="https://arxiv.org/abs/1904.03568#:~:text=The%20meal%2Dassistance%20system%20uses,head%20movement%20by%20the%20user." target="_blank">[PDF]</a>
</li></div>

<div class="pub-item"><li>
<b>Daehyung Park</b> and Charles C. Kemp, "Multimodal Execution Monitoring for Robot-Assisted Feeding,"<i>TechSAge State of the Science Conference</i>, 2017
</li></div>

<div class="pub-item"><li>
Ariel Kapusta, Yash Chitalia, <b>Daehyung Park</b>, and Charles C. Kemp. "Collaboration Between a Robotic Bed and a Mobile Manipulator May Improve Physical Assistance for People with Disabilities," <i>IEEE ROMAN workshop on </i><i><a href="http://www.cogrobotics.unina.it">Behavior, Adaptation and Learning for Assistive Robotics"</a> (BAILAR)</i>, 2016 <a href="http://pwp.gatech.edu/hrl/wp-content/uploads/sites/231/2016/07/collaboration-robotic-bed.pdf">[PDF]</a>
</li></div>

<div class="pub-item"><li>
<b>Daehyung Park</b>, Youkeun Kim, Zackory Erickson, and Charles C. Kemp. “Towards Assistive Feeding with a General-Purpose Mobile Manipulator”, <i>ICRA workshop on</i> <i>Human-Robot Interfaces for Enhanced Physical Interactions</i>, 2016 <a href="https://arxiv.org/abs/1605.07996" target="_blank">[PDF]</a>
</li></div>

<div class="pub-item"><li>
T. Bhattacharjee*, P. M. Grice*, A. Kapusta*, M. D. Killpack*, <b>D. Park</b>*, and C. C. Kemp. “A Robotic System for Reaching in Dense Clutter that Integrates Model Predictive Control, Learning, Haptic Mapping, and Planning”, <i>IROS workshop on Robots In Clutter</i>, 2014 (*- <b>authors contributed equally</b>) <a href="https://smartech.gatech.edu/handle/1853/53336" target="_blank">[PDF]</a> <a href="https://youtu.be/NhZBGYrMRPw" target="_blank">[Video]</a>
</li></div>

<div class="pub-item"><li>
<b>Daehyung Park</b>, Heiko Hoffmann, and Stefan Schaal. “Combining dynamic movement primitives and potential fields for online obstacle avoidance”, <i>Adaptive Motion of Animals and Machines (AMAM08), 2008</i> <a href="http://heikohoffmann.de/documents/daedmp.pdf">[PDF]</a>
</li></div>

</ol>

</div> -->

<!------------------- Patents --------------------->
<!-- <div class="publication">
<div class="pub-title"> Patents </div>

<ol>

<div class="pub-item"><li>
<b>D. Park</b>, K. Lee, C. An, and Y. Hong. “Teaching and playback method based on control of redundancy resolution for robot and computer-readable medium controlling the same.” US Patent 12 923 650, Apr. 21, 2011. <a href="https://scienceon.kisti.re.kr/srch/selectPORSrchPatent.do?cn=USP2013108560122&dbt=USPA" target="_blank">[PDF]</a>
</li></div>

<div class="pub-item"><li>
K. Lee, Y. Hong, C. An, and <b>D. Park</b>. “Motor control apparatus and motor control method thereof.” US Patent 13 009 961, Jan. 20, 2011. <a href="https://scienceon.kisti.re.kr/srch/selectPORSrchPatent.do?cn=USP2008087408315">[PDF]</a>
</li></div>

<div class="pub-item"><li>
K. Lee, Y. Hong, C. An, and D. Park. “모터 제어장치 및 모터 제어 방법(MOTOR CONTROL APPARATUS AND CONTROL METHOD THE SAME),” KR Patent App. 1,020,100,006,682, Aug. 2, 2011
</li></div>

<div class="pub-item"><li>
D. Park, K. Lee, C. An, and Y. Hong. “여유자유도 제어를 이용한 로봇의 교시 및 재현 방법 (TEACHING AND PLAYBACK METHOD USING REDUNDANCY RESOLUTION CONTROL FOR MANIPULATOR),” KR Patent App. 1,020,090,099,003, Apr. 22, 2011
</li></div>

</ol>

</div>  -->
{% endcomment %}
