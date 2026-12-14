---
addons:
  - slidev-addon-inalia
---

# Workshop recap

Here’s what our audience shared during the workshop.

---

<Inalia
  question="How often do you use Slidev?"
  type="single_select"
  chart="bar"
  :data="[
    { label: 'First time', count: 8, color: '#2563eb' },
    { label: 'Sometimes', count: 5, color: '#9333ea' },
    { label: 'Every week', count: 2, color: '#0d9488' },
  ]"
/>

---

<Inalia
  question="What would you like to try next?"
  type="text"
  :data="['Run a live poll', 'Collect anonymous feedback', 'Share a recap with my team']"
/>
