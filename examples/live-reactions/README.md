# Live reactions

Show emoji reactions during discussion and hide them on a reading slide. Reactions are temporary, not saved feedback.

Create a talk in [Inalia](https://inalia.app), enable **Live Reactions** (Pro) and choose **Run**. Use **Customize** if you want to change the audience’s emoji choices.

From the repository root with Node.js 24 and pnpm:

```sh
pnpm install
pnpm --filter live-reactions connect
pnpm --filter live-reactions dev
```

Sign in, select the running talk, open Slidev on localhost and scan slide 2 with a phone.

## Try the three states

[Live reactions in the Slidev examples guide](https://inalia.app/docs/slidev/examples#live-reactions)

| Slide | Setting in [slides.md](./slides.md) | What to check |
| --- | --- | --- |
| 3 | Root `inalia.emoji.limit: 6` | Send a reaction. Up to six are visible at once, each for three seconds. |
| 4 | Slide `inalia.emoji: false` | Send another. Nothing appears on the slide. Wait three seconds before moving on. |
| 5 | Slide `inalia.emoji: true` | New reactions appear again under the same limit. |

The add-on already mounts an overlay. A slide override changes visibility, not audience access. Hidden reactions can reappear if you advance before they expire. To stop submissions, disable **Live Reactions** in the talk workspace.
