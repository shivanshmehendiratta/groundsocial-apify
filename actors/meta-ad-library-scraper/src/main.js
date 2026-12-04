import { Actor, log } from 'apify';
import { budgetExhausted, cleanList, forEachLimit, gs, pushResults } from './groundsocial.js';

await Actor.init();
const input = (await Actor.getInput()) ?? {};
const searchQueries = cleanList(input.searchQueries);
const pages = cleanList(input.advertiserPages);
const maxItems = Math.max(1, input.maxItems ?? 50);
const filters = {
    country: input.country || 'ALL',
    status: input.status ?? 'active',
    media_type: input.mediaType ?? 'all',
    sort_by: input.sortBy ?? 'total_impressions',
    start_date: input.startDate || undefined,
    end_date: input.endDate || undefined,
};
if (!searchQueries.length && !pages.length) throw new Error('Add a search query or an advertiser Page.');

async function walk(path, query, label, extra) {
    let after;
    let count = 0;
    while (count < maxItems) {
        if (budgetExhausted()) return false;
        const page = await gs(path, { ...filters, ...query, after });
        const ads = (page.ads ?? []).slice(0, maxItems - count);
        if (!ads.length) break;
        count += ads.length;
        const rows = ads.map((ad) => ({
            ...extra,
            ...ad,
            adLibraryUrl: `https://www.facebook.com/ads/library/?id=${ad.ad_archive_id}`,
        }));
        if (!(await pushResults(rows))) return false;
        if (!page.page_info?.has_next_page || !page.page_info?.end_cursor) break;
        after = page.page_info.end_cursor;
    }
    log.info(`${label}: ${count} ads`);
    return true;
}

await forEachLimit(searchQueries, 3, (q) => walk('/v1/facebook/ads/search', { q }, `"${q}"`, { inputSearchQuery: q }));
await forEachLimit(pages, 3, (page) => walk('/v1/facebook/ads/company', { page }, page, { inputAdvertiserPage: page }));
await Actor.exit();
