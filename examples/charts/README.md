# Choosing a poll chart

Compare Inalia’s bar and donut charts with the same 20 votes, then explore a multiple-select question. No account or talk is required.

From the repository root, using Node.js 24 and pnpm:

```sh
pnpm install
pnpm --filter charts dev
```

## Compare the slides

[Choosing a chart in the Slidev examples guide](https://inalia.app/docs/slidev/examples#charts)

- **Slide 2 — bar:** Accessibility leads Testing by just one vote. Compare the bar heights.
- **Slide 3 — donut:** Accessibility received 9 of 20 votes. It leads, but does not have a majority.
- **Slide 4 — multiple select:** 20 people made 35 selections. A bar for each workshop shows demand without implying the choices are mutually exclusive.

Edit `label`, `count` or `color` in [slides.md](./slides.md). Keep the first two datasets identical when comparing `chart="bar"` with `chart="donut"`. Colors stay attached to the same workshops throughout the deck.

For a live poll, choose **Chart Type** in Inalia instead of supplying snapshot data. See the [Slidev chart reference](https://inalia.app/docs/slidev/reference#charts).
