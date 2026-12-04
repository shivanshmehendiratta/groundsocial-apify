import { Actor, log } from 'apify';
import { budgetExhausted, cleanList, forEachLimit, gs, pushResults } from './groundsocial.js';

await Actor.init();
const input = (await Actor.getInput()) ?? {};
const usernames = cleanList(input.usernames);
const contentType = input.contentType === 'reels' ? 'reels' : 'posts';
const maxItems = Math.max(1, input.maxItems ?? 24);
const includeProfile = input.includeProfile ?? false;
if (!usernames.length) throw new Error('Add at least one Instagram username or profile URL.');

await forEachLimit(usernames, 3, async (username) => {
    const handle = encodeURIComponent(username.replace(/^@/, ''));
    if (includeProfile) {
        if (budgetExhausted()) return false;
        const { user } = await gs(`/v1/instagram/users/${handle}`, { trim: 'true' });
        if (!(await pushResults([{ type: 'profile', inputUsername: username, ...user }]))) return false;
    }
    let cursor;
    let count = 0;
    while (count < maxItems) {
        if (budgetExhausted()) return false;
        const page = await gs(`/v1/instagram/users/${handle}/${contentType}`, { cursor });
        const items = (page.items ?? []).slice(0, maxItems - count);
        if (!items.length) break;
        count += items.length;
        const rows = items.map((p) => ({
            type: contentType === 'reels' ? 'reel' : 'post',
            inputUsername: username,
            ...p,
            url: p.url ?? `https://www.instagram.com/${contentType === 'reels' ? 'reel' : 'p'}/${p.code}/`,
        }));
        if (!(await pushResults(rows))) return false;
        if (!page.more_available || !page.next_cursor) break;
        cursor = page.next_cursor;
    }
    log.info(`@${username}: ${count} ${contentType}`);
    return true;
});
await Actor.exit();
