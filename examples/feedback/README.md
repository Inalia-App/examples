# Closing a workshop with feedback

Compare two ways to invite feedback: a full-screen QR code and a closing message with the same code alongside it. Both use the connected talk’s feedback link.

[Feedback in the Slidev examples guide](https://inalia.app/docs/slidev/examples#feedback)

## Prepare

In [Inalia](https://inalia.app), create a talk, enable **Feedback** and use the built-in form rather than an external redirect. Choose **Run** and make sure demo mode is off so submissions are saved.

Run from the repository root with Node.js 24 and pnpm:

```sh
pnpm install
pnpm --filter feedback connect
pnpm --filter feedback dev
```

Sign in, select the talk and open Slidev on localhost.

## Choose a closing slide

- **Slide 2** sets `layout: inalia-feedback` for a dedicated invitation.
- **Slide 3** places `<InaliaFeedback />` in the right column of Slidev’s `two-cols` layout. Edit the left column in [slides.md](./slides.md) to add your own closing message.

Scan either code on a phone, send a reaction and a short comment, then confirm both in the talk’s feedback results. Unlike live emoji reactions, these are saved for later review.

**Keep the talk running until everyone has submitted.** Choosing **Finish** closes the built-in form.
