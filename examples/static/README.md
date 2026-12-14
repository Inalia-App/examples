# Static results

After running `pnpm install` at the repository root, run `pnpm dev` from `examples/static`. No account or `.env` file is needed.

[`slides.md`](./slides.md) contains a bar chart and text responses. Each `<Inalia>` component supplies its own `:data` and omits `questionId`, so it displays a snapshot instead of collecting responses.

To publish your own results, copy the **Slidev** output from a finished talk. Review any free-text answers for personal information, then run `pnpm build` and publish `dist/` without any live credentials.

See [Publish slides with saved results](https://inalia.app/docs/slidev/publishing).
