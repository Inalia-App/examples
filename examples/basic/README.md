# Live poll

Create a talk with a poll in [Inalia](https://inalia.app). After running `pnpm install` at the repository root, run these commands from `examples/basic`:

```sh
pnpm connect
pnpm dev
```

`pnpm connect` runs `inalia talk select`. Sign in through your browser and choose the talk. The CLI writes the talk number to `.env`; OAuth credentials stay outside the deck. To switch talks, stop Slidev, reconnect and restart it.

Open the localhost URL on the presenting machine. The second slide shows question **1**. For a different poll, use the number from its **Slidev** output in [`slides.md`](./slides.md).

Choose **Run** in Inalia, scan the poll’s QR code on another device and submit an answer. The results should update on screen.

Browser sign-in works only on the local development server. To share results afterward, use the [static example](../static). See [Inalia’s setup guide](https://inalia.app/docs/slidev/getting-started) for permissions and troubleshooting.
