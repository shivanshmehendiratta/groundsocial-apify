# Groundsocial actors for Apify

Five [Apify](https://apify.com) actors built on the [Groundsocial](https://groundsocial.dev) API:

| Folder | Store name | Endpoint(s) |
|---|---|---|
| [`actors/youtube-transcripts`](actors/youtube-transcripts) | YouTube Transcript Scraper | `youtube.video.transcript` |
| [`actors/tiktok-transcripts`](actors/tiktok-transcripts) | TikTok Transcript Scraper | `tiktok.video.transcript` |
| [`actors/tiktok-scraper`](actors/tiktok-scraper) | TikTok Scraper: Profile Videos & Search | `tiktok.user.videos`, `tiktok.search.videos` |
| [`actors/instagram-scraper`](actors/instagram-scraper) | Instagram Posts & Reels Scraper | `instagram.user.posts`, `instagram.user.reels`, `instagram.user.get` |
| [`actors/meta-ad-library-scraper`](actors/meta-ad-library-scraper) | Meta Ad Library Scraper | `facebook.ads.search`, `facebook.ads.company` |

Each actor is self-contained in its folder (Apify builds it from there) and is billed pay-per-result with Apify's
built-in `apify-default-dataset-item` event: one dataset row = one result. The actors stop calling the API once the
user's max charge is reached, and failed lookups push nothing, so they're never billed.

## Layout

- `shared/groundsocial.js`: the API client, retry, budget check and concurrency helper. Edit it here, then
  `npm run sync` copies it into every actor's `src/`.
- `scripts/gen-actor-config.py` (`npm run gen`): writes each actor's `.actor/actor.json`, `.actor/input_schema.json`,
  `package.json` and `Dockerfile` from one table.
- `scripts/smoke.mjs` (`npm run smoke`): runs every actor locally against the live API with a small input.

## Run locally

```sh
npm install
GROUNDSOCIAL_API_KEY=gs_live_... npm run smoke                  # all actors
GROUNDSOCIAL_API_KEY=gs_live_... npm run smoke tiktok-scraper   # one actor
```

## Deploy

Each actor reads `GROUNDSOCIAL_API_KEY` from its environment (set it as a **secret** environment variable in the
actor's settings, or `apify secrets add groundsocialApiKey gs_live_...` before `apify push`).

From the Apify console: Actors → Develop new → Link Git repository → this repo, branch `main`, folder
`actors/<folder>`. Or with the CLI: `cd actors/<folder> && apify push`.

## License

MIT
