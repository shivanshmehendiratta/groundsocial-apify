# TikTok Transcript Scraper

Turn TikTok videos into text. Paste video URLs or IDs and get the spoken words of each video as plain text, with the caption language and whether it came from TikTok's speech recognition. Turn on **Include WEBVTT** to also get the caption file with timestamps.

## What you can use it for

- Study what top creators in a niche actually say: hooks, scripts and calls to action
- Feed TikToks into an LLM for summaries, sentiment or content ideas
- Make videos searchable for social listening and brand monitoring
- Turn your own TikToks into blog posts or captions

## Input

| Field | What it does |
|---|---|
| Videos | TikTok video URLs (`www.tiktok.com/@user/video/<id>`) or video IDs |
| Language | Caption language code (eng-US, spa-ES...). Empty = the default track |
| Include WEBVTT | Adds the raw WEBVTT caption file with timestamps |

## Output

```json
{
  "videoId": "7565242204508130573",
  "language": "eng-US",
  "source": "ASR",
  "text": "These are my top 5 n a n automations that I'm using in my business right now. Alright, so No. 1 on the list is ..."
}
```

Videos with no speech have no transcript and are skipped (not billed). To find videos first, use the TikTok Scraper actor in this collection.

## Pricing

You pay per result (one row in the dataset). Failed lookups aren't billed, and the run stops on its own when it reaches the max charge you set.

## Need it in code instead?

This actor runs on [Groundsocial](https://groundsocial.dev), a social data API with 600+ endpoints across 80+ platforms (Reddit, X, TikTok, Instagram, YouTube, LinkedIn, Threads, the Meta Ad Library and more). Use it directly over REST, the [MCP server](https://groundsocial.dev/docs) for Claude, Cursor and other agents, the TypeScript SDK or the CLI. New accounts get 100 free credits.

## Is it legal?

It reads only public data, the same a logged-out visitor sees. It doesn't log in to any account. Personal data is protected by laws like GDPR, so only collect it for a legitimate reason and check with a lawyer if you're unsure.

## Questions or a missing field?

Open an issue on the **Issues** tab or email hello@groundsocial.dev. I usually answer the same day.
