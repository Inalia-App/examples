# Rehearse a live poll

Practice the audience flow without saving test votes. Demo mode is a setting on the talk, not a local slide setting. Use a separate rehearsal talk, not one with a live audience.

[Demo mode in the Slidev examples guide](https://inalia.app/docs/slidev/examples#demo-mode)

## Prepare

Create a talk in [Inalia](https://inalia.app) with a single-select poll: “Can you read this slide from your seat?” with choices “Yes” and “Not yet”. If it is not question 1, update `:questionId` in [slides.md](./slides.md).

From the repository root with Node.js 24 and pnpm:

```sh
pnpm install
pnpm --filter demo-mode connect
pnpm --filter demo-mode dev
```

Sign in with **Read** and **Present** permissions and select the rehearsal talk. Open Slidev on localhost, choose **Run** in Inalia and note the current saved answer count.

## Rehearse and reset

1. In Slidev’s navigation controls, choose **Enter Demo Mode** (debug icon). Wait for the reload and confirm the **Debug mode enabled** badge before submitting anything.
2. Scan the live poll on slide 2 with a phone and send a practice vote. Refresh the talk workspace and check that the saved count is unchanged. Earlier answers are not erased.
3. Choose **Exit Demo Mode**, wait for the reload and verify that the badge disappears. Closing Slidev alone leaves demo mode enabled.

If the control fails with a read-only session, run `npx inalia auth login` and approve presenting access, then restart Slidev. See the [demo mode reference](https://inalia.app/docs/slidev/reference#demo-mode).
