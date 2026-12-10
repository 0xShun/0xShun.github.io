---
layout: page
title: Projects
description: Cybersecurity, IoT, and data science projects by Shawn Michael Sudaria.
permalink: /projects/
---

{% assign projects = site.projects | sort: 'date' | reverse %}
{% for project in projects %}
## [{{ project.title }}]({{ project.repo_url }})

{{ project.description }}

{% if project.category.first %}**Category:** {{ project.category | join: ", " }}{% else %}**Category:** {{ project.category }}{% endif %}

**Technologies:** {{ project.technologies | join: ", " }}

{% endfor %}
