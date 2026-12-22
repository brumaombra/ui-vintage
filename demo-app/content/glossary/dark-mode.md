---
term: "Dark mode"
definition: "A second set of colors for the same interface, light text on dark surfaces."
example: "A page follows the system setting with prefers-color-scheme, and the reader can still pick the other theme from a menu."
aliases: ["dark theme"]
relatedTerms: ["design-token"]
relatedPosts: ["dark-mode-is-a-second-design"]
sources:
  - title: "MDN: prefers-color-scheme"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme"
language: "en"
---

Dark mode is not the light theme inverted. Shadows disappear on a dark surface, so raised parts need a lighter background instead, and saturated colors have to calm down.

It stays manageable when every color is a design token: the theme changes the values once, and the components don't know.