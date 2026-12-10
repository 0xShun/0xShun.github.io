---
title: Labs
description: A record of completed cybersecurity labs and challenges.
icon: fas fa-flask
order: 5
full_width: true
additional_js:
  - /assets/js/labs.js
---

{% assign completed_labs = site.data.labs.labs | sort: "completed" | reverse %}

<section class="labs-listing" aria-label="Completed labs">
  <p class="labs-count">{{ completed_labs.size }} completed {% if completed_labs.size == 1 %}lab{% else %}labs{% endif %}</p>

  {% if completed_labs.size > 0 %}
    <div class="labs-table-scroll" tabindex="0" role="region" aria-label="Completed labs table">
      <table class="labs-table">
        <thead>
          <tr>
            <th scope="col">Lab title</th>
            <th scope="col">Area</th>
            <th scope="col">Platform</th>
            <th scope="col">URL</th>
            <th scope="col">Description</th>
            <th scope="col">Date completed</th>
          </tr>
        </thead>
        <tbody>
          {% for lab in completed_labs %}
            <tr>
              <td data-label="Lab title" class="labs-title">{{ lab.title | escape }}</td>
              <td data-label="Area">
                {% if lab.area and lab.area.size > 0 %}
                  {% for area in lab.area %}
                    <span class="lab-tag lab-tag-area">{{ area | escape }}</span>
                  {% endfor %}
                {% else %}
                  <span class="labs-unavailable">—</span>
                {% endif %}
              </td>
              <td data-label="Platform">
                {% if lab.platform and lab.platform != empty %}
                  <span class="lab-tag lab-tag-platform">{{ lab.platform | escape }}</span>
                {% else %}
                  <span class="labs-unavailable">—</span>
                {% endif %}
              </td>
              <td data-label="URL">
                {% if lab.url and lab.url != empty %}
                  <a class="labs-link" href="{{ lab.url | escape }}" target="_blank" rel="noopener noreferrer">Open lab <span aria-hidden="true">↗</span></a>
                {% else %}
                  <span class="labs-unavailable">—</span>
                {% endif %}
              </td>
              {% assign lab_description = lab.description | strip %}
              {% if lab_description == empty %}
                {% assign lab_description = "No Description Available" %}
              {% endif %}
              <td data-label="Description">
                <button class="lab-description-button" type="button" aria-haspopup="dialog" aria-controls="lab-description-dialog" data-lab-description='{{ lab_description | jsonify | escape }}'>Open description</button>
              </td>
              <td data-label="Date completed" class="labs-date">
                {% if lab.completed and lab.completed != empty %}
                  <time datetime="{{ lab.completed | date: '%Y-%m-%d' }}">{{ lab.completed | date: "%B %-d, %Y" }}</time>
                {% else %}
                  <span class="labs-unavailable">—</span>
                {% endif %}
              </td>
            </tr>
          {% endfor %}
        </tbody>
      </table>
    </div>
  {% else %}
    <p class="labs-empty">No labs added yet. Add your first entry to <code>_data/labs.yml</code>.</p>
  {% endif %}
</section>

<dialog id="lab-description-dialog" class="lab-description-dialog" aria-labelledby="lab-description-title">
  <div class="lab-description-dialog-content">
    <div class="lab-description-dialog-header">
      <h2 id="lab-description-title">Lab description</h2>
      <button class="lab-description-close" type="button" aria-label="Close description">×</button>
    </div>
    <p id="lab-description-text" class="lab-description-text"></p>
  </div>
</dialog>
