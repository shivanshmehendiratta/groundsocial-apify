# TikTok Scraper: Profile Videos & Search

Scrape TikTok videos from profiles and keyword searches. Each row is one video in TikTok's own JSON: caption, play, like, comment, share and save counts, music, hashtags, author and author stats, cover and video URLs, plus a clean `url` to the video.

## What you can use it for

- Track creators and competitors: what they post and how it performs
- Find viral videos for a keyword and study the formats that work
- Build influencer lists with author follower and engagement numbers
- Pull data for dashboards, spreadsheets and AI agents

## Input

| Field | What it does |
|---|---|
| Profiles | Usernames (with or without @) or profile URLs |
| Search queries | Keywords to search videos for |
| Max videos per profile or query | Stops each profile and each query after this many videos |
| Profile sort | Latest, most popular or oldest first |

## Output (shortened)

```json
{
  "inputProfile": "khaby.lame",
  "id": "6950627842518568197",
  "url": "https://www.tiktok.com/@khaby.lame/video/6950627842518568197",
  "desc": "Ig:@khaby00",
  "createTime": 1618319160,
  "stats": { "playCount": 283000000, "diggCount": 38300000, "commentCount": 373200, "shareCount": 604200, "collectCount": 492800 },
  "author": { "uniqueId": "khaby.lame", "nickname": "Khabane lame", "...": "..." },
  "music": { "title": "...", "authorName": "..." }
}
```

Need what people say in those videos? Pass the URLs to the TikTok Transcript Scraper.

## Pricing

You pay per result (one row in the dataset). Failed lookups aren't billed, and the run stops on its own when it reaches the max charge you set.

## Need it in code instead?

This actor runs on [Groundsocial](https://groundsocial.dev), a social data API with 600+ endpoints across 80+ platforms (Reddit, X, TikTok, Instagram, YouTube, LinkedIn, Threads, the Meta Ad Library and more). Use it directly over REST, the [MCP server](https://groundsocial.dev/docs) for Claude, Cursor and other agents, the TypeScript SDK or the CLI. New accounts get 100 free credits.

## Is it legal?

It reads only public data, the same a logged-out visitor sees. It doesn't log in to any account. Personal data is protected by laws like GDPR, so only collect it for a legitimate reason and check with a lawyer if you're unsure.

## Questions or a missing field?

Open an issue on the **Issues** tab or email hello@groundsocial.dev. I usually answer the same day.
