---
term: "8-point grid"
definition: "A spacing rule: every margin, padding and size is a multiple of 8 pixels."
example: "A card has 24px of padding, a gap of 16px between its rows and a button 40px tall. Every number is a multiple of 8, so the parts line up."
aliases: ["8pt grid"]
relatedTerms: ["design-token"]
relatedPosts: ["designing-a-reusable-editorial-system"]
sources:
  - title: "Tailwind CSS: theme variables"
    url: "https://tailwindcss.com/docs/theme"
language: "en"
---

The point of the grid is fewer decisions. With eight allowed values instead of eighty, two people who never met give two screens the same rhythm.

Small details, like the gap between an icon and its label, often need a half step of 4 pixels. Most systems name these steps with a design token, so nobody types the number.