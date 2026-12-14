# Publish a finished talk

This is the public copy of a workshop deck. It has a saved result, a written takeaway and a resource link instead of live participation screens. No account is needed to preview it.

From the repository root with Node.js 24 and pnpm:

```sh
pnpm install
pnpm --filter publishing dev
```

[Publishing in the Slidev examples guide](https://inalia.app/docs/slidev/examples#publishing)

## Convert a private deck

1. Keep the talk running while collecting feedback. Choose **Finish** in Inalia when collection is complete.
2. Work in a separate public copy. Finishing does not rewrite a live slide like this one:

   ```vue
   <Inalia :questionId="1" />
   ```

3. Open the finished question’s **Slidev** output and replace the whole live component with the generated snapshot. See slide 2 of [slides.md](./slides.md) for the result: the prompt, type, chart and counts are embedded without `questionId`.
4. Replace connected overview and feedback screens with ordinary slides. Review text responses, speaker notes and links for private information. Update any written totals to match the snapshot.
5. Remove live credentials and talk settings from the public copy, shell and deployment environment. Leave `VITE_INALIA_ALLOW_PUBLIC_TOKEN` unset. A gitignored `.env` is not a publishing safeguard.

## Build and verify

```sh
pnpm --filter publishing build
pnpm dlx serve -s examples/publishing/dist -l tcp://127.0.0.1:4173
```

Open the preview URL in a private window. Slide 2 should show the 11/6/3 split without a voting link or speaker login. Check the final resource link. Publish only the freshly built `examples/publishing/dist/` directory, then add its public URL to the talk’s **Deck URL** field.

See [Publish slides with saved results](https://inalia.app/docs/slidev/publishing) for the full checklist.
