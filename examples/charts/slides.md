---
title: Choosing a poll chart
addons:
  - slidev-addon-inalia
---

# Choosing a poll chart

Twenty people chose one workshop. Compare the same votes twice, then see what changes when people can pick several topics.

---

<Inalia
  question="Which workshop should we run first?"
  type="single_select"
  chart="bar"
  :data="[
    { label: 'Accessibility', count: 9, color: '#2563eb' },
    { label: 'Testing', count: 8, color: '#db2777' },
    { label: 'Performance', count: 3, color: '#0d9488' },
  ]"
/>

<!-- Bars make the one-vote gap between Accessibility and Testing easy to compare. -->

---

<Inalia
  question="Which workshop should we run first?"
  type="single_select"
  chart="donut"
  :data="[
    { label: 'Accessibility', count: 9, color: '#2563eb' },
    { label: 'Testing', count: 8, color: '#db2777' },
    { label: 'Performance', count: 3, color: '#0d9488' },
  ]"
/>

<!-- Nine of twenty is 45%. The largest slice is still less than half the votes. -->

---

<Inalia
  question="Which workshops would you attend? Pick any."
  type="multiple_select"
  chart="bar"
  :data="[
    { label: 'Accessibility', count: 14, color: '#2563eb' },
    { label: 'Testing', count: 13, color: '#db2777' },
    { label: 'Performance', count: 8, color: '#0d9488' },
  ]"
/>

<!-- Twenty people made 35 selections. These counts are not mutually exclusive. -->
