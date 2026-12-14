# Custom poll results

Use the default scoped slot of `<Inalia>` to replace its chart and legend while keeping the question heading and, for live questions, the participation link.

Run from the repository root with Node.js 24 and pnpm. The sample uses snapshots and needs no account.

```sh
pnpm install
pnpm --filter custom-rendering dev
```

## How it works

[Custom rendering in the Slidev examples guide](https://inalia.app/docs/slidev/examples#custom-rendering)

[slides.md](./slides.md) passes `data` and `isStatic` from the slot to [VoteTally.vue](./components/VoteTally.vue). Slidev discovers the component in `components/` automatically.

- Slide 2 shows the empty state instead of dividing by zero.
- Slide 3 shows 10 votes: Routing 30%, Forms 50% and Testing 20%. Change a count and watch the computed total and progress bars update.

Use a **single-select** question with distinct labels. Text answers have a different shape, and multiple-select counts measure selections rather than voters.

## Reuse in a live deck

Copy `VoteTally.vue` to the `components/` directory of a [connected deck](../basic). Replace `1` with your question number:

```vue
<Inalia v-slot="{ data, isStatic }" :questionId="1">
  <VoteTally :choices="data" :snapshot="isStatic" />
</Inalia>
```

Omit the snapshot props so the add-on supplies live choices.
