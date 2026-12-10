---
layout: page
title: Labs
description: Cybersecurity labs and challenges completed by Shawn Michael Sudaria.
permalink: /labs/
---

{% assign labs = site.data.labs.labs | sort: 'completed' | reverse %}
{% for lab in labs %}
## {% if lab.url != empty %}[{{ lab.title }}]({{ lab.url }}){% else %}{{ lab.title }}{% endif %}

**{{ lab.platform }}** | {{ lab.area | join: ", " }} | {{ lab.completed | date: "%B %d, %Y" }} | {{ lab.descriptions }}

{% endfor %}
