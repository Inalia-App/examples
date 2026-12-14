# Live poll with the Inalia Public API

Run a two-choice workshop poll and watch the vote counts change in your terminal. [poll.js](./poll.js) uses Node.js 24’s built-in `fetch` and `WebSocket`. You don’t need Slidev or an SDK.

## Set up

From the repository root, use Node.js 24 and the pinned pnpm version. Create a [Public API token](https://inalia.app/docs/public-api/getting-started#create-a-token) with **Read** and **Write** on a verified Pro account. Use a token from the same environment as the API you’re testing.

In Bash or Zsh, run the following, pasting the token when `read` waits for input. Press Enter. The token stays out of your command history.

```sh
read -rs INALIA_API_TOKEN
export INALIA_API_TOKEN
```

## Create a talk and subscribe

Choose **one** command below. Each command creates a real talk and a single-choice poll, subscribes to answers, then opens participation. The script prints a voting link and the commands to watch or finish the talk later.

**Local development:** Start Laravel, Reverb and the Inalia frontend. The `--local` flag selects `http://localhost:8000`. The script discovers the WebSocket URL and authorization endpoint from `GET /v1/realtime` before creating a talk.

```sh
pnpm --filter realtime-poll start --local
```

**Hosted Inalia:**

```sh
pnpm --filter realtime-poll start
```

For another installation, set `INALIA_API_URL` to its trusted API origin (for example, `https://api.example.com`) and omit `--local`. The script sends your token to this origin.

## Send a vote

1. Wait for `Talk …: running` in the terminal. Open the **Vote** URL in a private window. For local development, use a window on the same machine.
2. Choose **Keyboard navigation** and submit. The terminal should update without a refresh:

```text
Live: Which topic should we cover first? (Ctrl+C to finish the talk)
Votes: 0 | Keyboard navigation: 0 | Color contrast: 0
Votes: 1 | Keyboard navigation: 1 | Color contrast: 0
```

Participants only need the voting link. Never share your API token. Press **Ctrl+C** in the terminal that created the talk to finish it. Wait for `Talk …: finished` to confirm that participation is closed. Saved answers are kept.

## Pause, reopen, or finish

To change participation from another terminal, set the token there too. Replace `123` with the **talk ID** printed at creation. Run one command at a time:

```sh
pnpm --filter realtime-poll start --local --talk 123 --action disable
pnpm --filter realtime-poll start --local --talk 123 --action run
pnpm --filter realtime-poll start --local --talk 123 --action finish
```

These commands change the whole talk, not just this poll. Use `disable` to pause, `run` to reopen, and `finish` to end the session. If the script disconnects or exits unexpectedly, the talk can still be running. Use the printed finish command to close it.

## Resume and catch up

Run the printed **Watch only** command to see saved results and follow new votes without changing the talk’s status. Replace `456` with the **question ID**, not its audience number:

```sh
pnpm --filter realtime-poll start --local --question 456
```

Omit `--local` for hosted Inalia. This mode only needs **Read** permission. It works with any single-choice question. **Ctrl+C** stops watching without finishing the talk.

The script [subscribes](https://inalia.app/docs/public-api/realtime) before fetching all pages of [saved results](https://inalia.app/docs/public-api/results). It counts each answer ID once, even when the same vote arrives by both paths. It renews the subscription before the authorization expires. After a disconnect, use **Watch only** to recover missed votes. If you hit `429`, wait for the retry time printed by the script.

When you’re done, run `unset INALIA_API_TOKEN` in each terminal.
