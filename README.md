# Inalia Examples

Try [Inalia](https://inalia.app) with Slidev. Use Node.js 24 LTS and the pnpm version pinned in `package.json`.

```sh
corepack enable
pnpm install
```

- [Static results](./examples/static): run `pnpm --filter static dev` to explore a bar chart and text responses without an account.
- [Live poll](./examples/basic): create a talk with a poll, then run `pnpm --filter basic connect` and `pnpm --filter basic dev` to receive answers in real time.

## More examples

- [Full talk](./examples/full-talk) — lead a nine-slide session from audience sign-in through polls, Q&A and feedback.
- [Charts](./examples/charts) — compare bar and donut charts with the same votes, then explore multiple selections.
- [Custom rendering](./examples/custom-rendering) — use a Vue slot to show vote counts and percentages instead of the default chart.
- [Audience Q&A](./examples/audience-questions) — collect questions, vote and highlight one on screen (Pro).
- [Live reactions](./examples/live-reactions) — limit emoji reactions and hide them on selected slides (Pro).
- [Feedback](./examples/feedback) — invite feedback with a full-screen QR code or a two-column closing slide.
- [Demo mode](./examples/demo-mode) — rehearse a poll without saving practice votes and reset the talk afterward.
- [Publishing](./examples/publishing) — replace a live poll with a snapshot and preview the public build.

Run `pnpm lint` to check the workspace and `pnpm -r run build` to build all decks.

## Contributing

Contributions are welcome! Feel free to submit a pull request or open an issue.

## License

Published under the [MIT](./LICENSE) license.
