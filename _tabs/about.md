---
# the default layout is 'page'
title: About
description: Learn about Shawn Michael Sudaria's interests in cybersecurity engineering, digital forensics, and malware analysis.
icon: fas fa-info-circle
order: 4
---

# Shawn Michael Sudaria

I'm a cybersecurity professional with a focus on **malware reverse engineering**, **digital forensics and incident response (DFIR)**, **binary analysis**, and **security engineering** with an interest in applying machine learning to cybersecurity.

Recently I have been interested in Android malware, specially Trojans(which is most android malware), and I've been contemplating a miniature model or cloud hosted model for detecting mobile based malware.

## Areas of interest

- Malware analysis and reverse engineering
- Digital forensics and incident response
- Binary analysis
- Machine learning applications in cybersecurity

## Certifications

<div class="certifications-grid">
  {% assign certification_files = site.static_files | sort: "path" %}
  {% for certification in certification_files %}
    {% if certification.path contains "/certifications/" %}
      {% assign extension = certification.extname | downcase %}
      {% if extension == ".jpg" or extension == ".jpeg" or extension == ".png" or extension == ".gif" or extension == ".webp" %}
        <figure class="certification-item">
          <img src="{{ certification.path | relative_url }}" alt="{{ certification.name }} certification" loading="lazy">
        </figure>
      {% endif %}
    {% endif %}
  {% endfor %}
  <div class="certification-text">ISC2 CC</div>
</div>

## Achievements

- **Champion, HackForGov Regionals 2025:** Top individual scorer and regional champion; represented Region 8 at the national leg.
- **Champion, Byte Forward Hackathon 2025:** Team captain of Excelr8; won the Visayas leg and qualified for the national stage.
- **4th place, rSCENE Hackathon 2025:** Team captain; helped build a platform connecting local artists with venue owners.
- **Top 6, HackForGov Finals 2024:** Competed with team ACES at the national finals.
- **Finalist, Trend Micro CTF Finals 2024:** Team captain of Katipwneros.
- **2nd Runner Up, HackForGov Regionals 2024:** Team captain of PWNED and selected for a national wildcard team.
- **2nd Runner Up, HackForGov Regionals 2023:** Competed with team Hydra.

## Contact

- Email: [shawnmichaelsudaria@proton.me](mailto:shawnmichaelsudaria@proton.me)
- X: [@shun_m1cx](https://twitter.com/shun_m1cx)
- LinkedIn: [Shawn Michael Sudaria](https://www.linkedin.com/in/shawn-michael-sudaria-397a33319/)
- GitHub: [0xShun](https://github.com/0xShun)
- TryHackMe: [5hun](https://tryhackme.com/p/5hun)
