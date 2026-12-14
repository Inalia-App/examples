# Audience Q&A

Let the audience ask questions, vote and see which one you are answering. Unlike a poll, the presenter does not create any questions in advance.

[Audience questions in the Slidev examples guide](https://inalia.app/docs/slidev/examples#audience-questions)

## Set up

Create a talk in [Inalia](https://inalia.app) with **Audience Questions** enabled (Pro). Turn demo mode **off**: it prevents voting and highlighting. From the repository root with Node.js 24 and pnpm:

```sh
pnpm install
pnpm --filter audience-questions connect
pnpm --filter audience-questions dev
```

Sign in, select your talk and open Slidev on localhost. Choose **Run** and open the talk’s **Dashboard** on a private presenter screen.

## Test the handoff

1. Scan slide 2 on a phone. Open Audience Questions and submit “How did you handle customer support on Fridays?”
2. From another browser session, vote for the question and check its vote count in the Dashboard.
3. Advance to slide 4. Review the text before choosing **Highlight**. The question should appear over the slide.
4. Choose **Clear highlight** and confirm the overlay disappears before advancing.

[slides.md](./slides.md) uses `inalia-overview` for entry and leaves space on slide 4. The add-on supplies the highlight overlay globally; no poll ID or extra component is required. Hiding emoji on that slide does not disable Q&A.
