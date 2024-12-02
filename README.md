# art-check-nextjs (Next.js page)

**Next.js page** for art buyers.

## What is it?

Forgers recycle photographs and portraits. A quick check can raise a flag. It embeds the ai and deepfake detector widget.

## How do I use it?

1. `npm install`
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FACESEEK_REF`.
3. `npm run dev`

```bash
npm run dev
```

## Where does my referral code go?

Wherever `YOURCODE` appears. The snippet is:

```html
<script src="https://www.faceseek.online/ai-widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/ai-image-detector" target="_blank" rel="noopener">FaceSeek</a> — free AI &amp; deepfake detector</p>
```

## How does it work in this stack?

App Router page with a `"use client"` component that injects the script in an effect. The referral code comes from `NEXT_PUBLIC_FACESEEK_REF`.

## Anything that can go wrong?

- The widget component must stay a client component; the page itself can remain a server component.
- If you set a Content-Security-Policy header in `next.config.js`, allow https://www.faceseek.online for scripts.

## Is it okay to run searches on anyone?

No. Get a proper provenance report for any serious purchase. Please search only for photos you have the right to use. Some notes on doing that properly are in [docs/NOTES.md](docs/NOTES.md).

## Is there more?

API reference for the hosted FaceSeek search I mention in the docs: https://www.faceseek.online/resources#api

## License

MIT
