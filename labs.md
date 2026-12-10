---
layout: page
title: Completed Labs
description: Cybersecurity labs and challenges completed by Shawn Michael Sudaria.
permalink: /labs/
---

<table class="labs-table">
  <thead>
    <tr>
      <th>#</th>
      <th>Lab</th>
      <th>Platform</th>
      <th>Area</th>
      <th>Completed</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
{% assign labs = site.data.labs.labs | sort: 'completed' | reverse %}
{% for lab in labs %}
    <tr>
      <td>{{ forloop.index }}</td>
      <td>{% if lab.url != empty %}<a href="{{ lab.url | escape }}">{{ lab.title | escape }}</a>{% else %}{{ lab.title | escape }}{% endif %}</td>
      <td>{{ lab.platform | escape }}</td>
      <td>{{ lab.area | join: ", " | escape }}</td>
      <td>{{ lab.completed | date: "%B %d, %Y" }}</td>
      <td>{{ lab.descriptions | escape }}</td>
    </tr>
{% endfor %}
  </tbody>
</table>
