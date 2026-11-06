---
layout: single
title: "Blog"
permalink: /blogs/
classes: wide
---

A collection of my published articles — development setup, tooling, and learning notes. **{{ site.posts | size }} posts so far.**

{% for post in site.posts %}
### [{{ post.title }}]({{ post.url }})

*{{ post.date | date: "%B %-d, %Y" }}*{% for tag in post.tags %} · `{{ tag }}`{% endfor %}

{{ post.excerpt }}

[Read more →]({{ post.url }})

---

{% endfor %}
