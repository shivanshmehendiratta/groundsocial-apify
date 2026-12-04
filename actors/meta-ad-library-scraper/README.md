# Meta Ad Library Scraper (Facebook & Instagram Ads)

Scrape the [Meta Ad Library](https://www.facebook.com/ads/library/) by keyword or by advertiser. Each row is one ad: copy, creatives (images, videos, carousels), CTA, landing page, start and end dates, the platforms it runs on (Facebook, Instagram, Messenger, Audience Network), and a link back to the ad in the library.

## What you can use it for

- Spy on competitors' live ads and how long they've been running (long-running ads are usually the winners)
- Collect ad copy and hooks for a niche to brief your own creatives
- Find advertisers in a market for lead generation
- Monitor a brand's new ads every day on a schedule

## Input

| Field | What it does |
|---|---|
| Search queries | Keywords to search ads for |
| Advertiser Pages | Facebook Page URLs, IDs or vanity names; returns that advertiser's ads |
| Country | Two-letter country the ads reached (US, GB, DE), or ALL |
| Status | Active, inactive or all |
| Media type | All, image, video, meme, image and meme, or no media |
| Sort | Impressions, relevance by month or longest running |
| Delivered on or after / before | Date range |
| Max ads per query or Page | Stops each query and each Page after this many ads |

## Output (shortened)

```json
{
  "inputSearchQuery": "notion",
  "ad_archive_id": "1553062086378086",
  "adLibraryUrl": "https://www.facebook.com/ads/library/?id=1553062086378086",
  "page_name": "The Rundown",
  "is_active": true,
  "start_date": 1779433200,
  "publisher_platform": ["FACEBOOK", "INSTAGRAM"],
  "snapshot": { "body": { "text": "..." }, "cta_text": "Learn more", "link_url": "...", "images": [], "videos": [] }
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
