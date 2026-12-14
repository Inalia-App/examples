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

Choose **one** command below. Each run without `--question` creates a real talk and a single-choice poll. The script prints the talk title and a command to resume without creating another talk.

**Local development:** Start Laravel, Reverb and the Inalia frontend on `localhost` ports `8000`, `8080` and `3000`. Set `INALIA_REVERB_KEY` to the frontend’s `NUXT_PUBLIC_REVERB_KEY` (the public key, **not** the server secret).

```sh
export INALIA_REVERB_KEY='your-local-public-key'
pnpm --filter realtime-poll start --local
```

**Hosted Inalia:**

```sh
pnpm --filter realtime-poll start
```

## Send a vote

1. Wait for `Live:` in the terminal. Open the workspace URL printed by the script and select the new **Realtime workshop** talk.
2. Turn off demo mode and choose **Run**. Open the question and copy its audience link into a private window. For local development, use a window on the same machine.
3. Choose **Keyboard navigation** and submit. The terminal should update without a refresh:

```text
Live: Which topic should we cover first? (Ctrl+C to stop)
Votes: 0 | Keyboard navigation: 0 | Color contrast: 0
Votes: 1 | Keyboard navigation: 1 | Color contrast: 0
```

The script sends the talk and poll through the Public API. Starting the talk and submitting a participant’s answer happen in Inalia, not through the presenter token. Demo votes aren’t saved or streamed.

## Resume and catch up

Press **Ctrl+C** to disconnect. Submit another answer while the script is stopped, then run the printed **Resume** command. For example, replace `456` with the question’s API ID, not its audience number:

```sh
pnpm --filter realtime-poll start --local --question 456
```

Omit `--local` for hosted Inalia. This mode only needs **Read** permission. It works with an existing single-choice question too.

The script [subscribes](https://inalia.app/docs/public-api/realtime) before fetching all pages of [saved results](https://inalia.app/docs/public-api/results). It counts each answer ID once, even when the same vote arrives by both paths. It renews the subscription every four minutes. After a disconnect, use **Resume** to recover missed votes. If you hit `429`, wait for the retry time printed by the script.

When you’re done, choose **Finish** in Inalia and run `unset INALIA_API_TOKEN`. Stopping the script doesn’t end the talk or delete saved answers.
