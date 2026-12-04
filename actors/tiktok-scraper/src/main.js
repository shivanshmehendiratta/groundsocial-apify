import { Actor, log } from 'apify';
import { budgetExhausted, cleanList, forEachLimit, gs, pushResults } from './groundsocial.js';

await Actor.init();
const input = (await Actor.getInput()) ?? {};
const profiles = cleanList(input.profiles);
const searchQueries = cleanList(input.searchQueries);
const maxItems = Math.max(1, input.maxItems ?? 30);
const sort = input.sort ?? 'latest';
if (!profiles.length && !searchQueries.length) throw new Error('Add a profile or a search query.');

/** Walk a cursor-paged TikTok list until maxItems, the end, or the user's budget. */
async function walk(path, query, label, extra) {
    let cursor;
    let count = 0;
    while (count < maxItems) {
        if (budgetExhausted()) return false;
        const page = await gs(path, { ...query, cursor });
        const items = (page.itemList ?? []).slice(0, maxItems - count);
        if (!items.length) break;
        count += items.length;
        if (!(await pushResults(items.map((v) => ({ ...extra, ...v, url: `https://www.tiktok.com/@${v.author?.uniqueId}/video/${v.id}` }))))) return false;
        if (!page.hasMore || !page.cursor || String(page.cursor) === String(cursor)) break;
        cursor = page.cursor;
    }
    log.info(`${label}: ${count} videos`);
    return true;
}

await forEachLimit(profiles, 3, (profile) =>
    walk(`/v1/tiktok/users/${encodeURIComponent(profile.replace(/^@/, ''))}/videos`, { sort }, `@${profile.replace(/^@/, "")}`, { inputProfile: profile }),
);
await forEachLimit(searchQueries, 3, (q) => walk('/v1/tiktok/search/videos', { q }, `"${q}"`, { inputSearchQuery: q }));
await Actor.exit();
