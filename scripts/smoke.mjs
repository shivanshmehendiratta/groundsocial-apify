// Runs every actor locally against the live API with a small input.
// GROUNDSOCIAL_API_KEY must be set. Usage: npm run smoke [actor-folder...]
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const inputs = {
    'youtube-transcripts': { videos: ['https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://youtu.be/jNQXAC9IVRw'], includeSegments: true },
    'tiktok-transcripts': { videos: ['7565242204508130573'] },
    'tiktok-scraper': { profiles: ['@khaby.lame'], searchQueries: ['n8n automation'], maxItems: 40, sort: 'popular' },
    'instagram-scraper': { usernames: ['natgeo'], contentType: 'reels', maxItems: 15, includeProfile: true },
    'meta-ad-library-scraper': { searchQueries: ['notion'], advertiserPages: ['notionhq'], country: 'US', maxItems: 35 },
};
const only = process.argv.slice(2);
let failed = 0;
for (const [actor, input] of Object.entries(inputs)) {
    if (only.length && !only.includes(actor)) continue;
    const storage = mkdtempSync(join(tmpdir(), `gs-apify-${actor}-`));
    mkdirSync(join(storage, 'key_value_stores/default'), { recursive: true });
    writeFileSync(join(storage, 'key_value_stores/default/INPUT.json'), JSON.stringify(input));
    try {
        execFileSync('node', [join(root, 'actors', actor, 'src/main.js')], {
            env: { ...process.env, CRAWLEE_STORAGE_DIR: storage, APIFY_LOCAL_STORAGE_DIR: storage },
            stdio: ['ignore', 'inherit', 'inherit'],
            timeout: 280_000,
        });
        const dir = join(storage, 'datasets/default');
        const files = readdirSync(dir).filter((f) => f.endsWith('.json') && f !== '__metadata__.json');
        const first = JSON.parse(readFileSync(join(dir, files.sort()[0]), 'utf8'));
        console.log(`OK ${actor}: ${files.length} items; keys: ${Object.keys(first).slice(0, 12).join(', ')}`);
    } catch (err) {
        failed++;
        console.log(`FAIL ${actor}: ${err.message}`);
    }
}
process.exit(failed ? 1 : 0);
