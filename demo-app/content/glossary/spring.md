---
term: "Spring"
definition: "An easing that overshoots its target a little and settles back, like a real object would."
example: "A check mark grows to 105% of its size, then settles at 100%."
aliases: ["spring animation"]
relatedTerms: ["easing"]
relatedPosts: ["why-spring-animations-feel-faster"]
sources:
  - title: "MDN: linear()"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function/linear"
language: "en"
---

A spring front-loads the movement, so the content is readable sooner even when the animation lasts longer. It suits things that arrive, not things that leave.

In CSS a spring is a linear() easing with enough points to draw the curve, with no script at all.