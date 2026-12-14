---
title: Custom poll results
addons:
  - slidev-addon-inalia
---

# Custom poll results

Which topic should we cover next? Watch the tally change from an empty poll to a saved result.

---

<Inalia
  v-slot="{ data, isStatic }"
  question="What should we cover next?"
  type="single_select"
  chart="bar"
  :data="[
    { label: 'Routing', count: 0, color: '#2563eb' },
    { label: 'Forms', count: 0, color: '#db2777' },
    { label: 'Testing', count: 0, color: '#0d9488' },
  ]"
>
  <VoteTally :choices="data" :snapshot="isStatic" />
</Inalia>

---

<Inalia
  v-slot="{ data, isStatic }"
  question="What should we cover next?"
  type="single_select"
  chart="bar"
  :data="[
    { label: 'Routing', count: 3, color: '#2563eb' },
    { label: 'Forms', count: 5, color: '#db2777' },
    { label: 'Testing', count: 2, color: '#0d9488' },
  ]"
>
  <VoteTally :choices="data" :snapshot="isStatic" />
</Inalia>
