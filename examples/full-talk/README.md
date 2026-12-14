# The state of JavaScript in this room

Present a nine-slide talk with a join screen, three live polls, a testing example, audience Q&A and feedback. Presenter notes in [slides.md](./slides.md) cue each interaction.

[Full talk in the Slidev examples guide](https://inalia.app/docs/slidev/examples#full-talk)

## Prepare the talk

Create a talk in [Inalia](https://inalia.app) and add these questions in order:

| Number | Type | Prompt | Choices |
| --- | --- | --- | --- |
| 1 | Single select | Which framework did you use most recently? | Vue, React, Svelte, Other |
| 2 | Multiple select | Which testing tools have you used? | Vitest, Jest, Playwright, Cypress |
| 3 | Text | What makes testing hard on your team? | Free text |

If the numbers differ, use each poll’s **Slidev** output to update `:questionId` in the deck. Enable **Feedback**. For the full experience, enable **Live Reactions** and **Audience Questions** (Pro). Otherwise, invite a show of hands and take questions aloud.

## Present

From the repository root, using Node.js 24 and pnpm:

```sh
pnpm install
pnpm --filter full-talk connect
pnpm --filter full-talk dev
```

Sign in, select your talk and open Slidev on localhost. Choose **Run** in Inalia and keep demo mode off for real participation.

1. Scan the overview QR code on slide 2 from a phone. Keep that page open.
2. Answer the three polls and check that results update on the presenting screen.
3. Advance once on slide 6 to reveal the browser test. Try sending a reaction.
4. On slide 7, highlight a submitted question from the Dashboard, then clear it.
5. Keep the talk running while people scan the feedback code on slide 8. Choose **Finish** only after collecting feedback.

The live connection requires the local development server. For sharing, replace live slides with [saved results](https://inalia.app/docs/slidev/publishing).
