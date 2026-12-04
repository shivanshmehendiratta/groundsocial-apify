# Instagram Posts & Reels Scraper

Scrape posts or reels from public Instagram profiles. Each row is one post or reel with its caption, like, comment and play counts, media URLs, tagged users and a direct `url`. Turn on **Include profile** to add one row per profile with bio, links, follower and following counts.

## What you can use it for

- Benchmark competitors' content and engagement
- Find a profile's best-performing reels
- Vet influencers before reaching out
- Feed posts into an LLM or a dashboard

## Input

| Field | What it does |
|---|---|
| Profiles | Usernames (with or without @) or profile URLs. Public profiles only |
| Content | Feed posts or reels |
| Max items per profile | Stops each profile after this many posts or reels |
| Include profile | Adds a profile row per username (billed as one result) |

## Output (shortened)

```json
{
  "type": "reel",
  "inputUsername": "natgeo",
  "code": "DgeKnE8NWx8",
  "url": "https://www.instagram.com/reel/DgeKnE8NWx8/",
  "like_count": 8369,
  "comment_count": 55,
  "play_count": 639324
}
```

## Pricing

You pay per result (one row in the dataset). Failed lookups aren't billed, and the run stops on its own when it reaches the max charge you set.

## Need it in code instead?

This actor runs on [Groundsocial](https://groundsocial.dev), a social data API with 600+ endpoints across 80+ platforms (Reddit, X, TikTok, Instagram, YouTube, LinkedIn, Threads, the Meta Ad Library and more). Use it directly over REST, the [MCP server](https://groundsocial.dev/docs) for Claude, Cursor and other agents, the TypeScript SDK or the CLI. New accounts get 100 free credits.

## Is it legal?

It reads only public data, the same a logged-out visitor sees. It doesn't log in to any account. Personal data is protected by laws like GDPR, so only collect it for a legitimate reason and check with a lawyer if you're unsure.

## Questions or a missing field?

Open an issue on the **Issues** tab or email hello@groundsocial.dev. I usually answer the same day.
