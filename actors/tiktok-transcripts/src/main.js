import { Actor, log } from 'apify';
import { budgetExhausted, cleanList, forEachLimit, gs, pushResults } from './groundsocial.js';

/** WEBVTT → plain text (one line per cue, duplicates from overlapping cues dropped). */
function vttToText(vtt = '') {
    const lines = [];
    for (const block of vtt.split(/\n\n+/)) {
        const cue = block
            .split('\n')
            .filter((l) => l && !l.includes('-->') && l !== 'WEBVTT' && !/^\d+$/.test(l))
            .join(' ')
            .trim();
        if (cue && cue !== lines[lines.length - 1]) lines.push(cue);
    }
    return lines.join(' ');
}

await Actor.init();
const input = (await Actor.getInput()) ?? {};
const videos = cleanList(input.videos);
const language = input.language?.trim() || undefined;
const includeWebvtt = input.includeWebvtt ?? false;
if (!videos.length) throw new Error('Add at least one TikTok video URL or ID.');

let done = 0;
await forEachLimit(videos, 5, async (video) => {
    if (budgetExhausted()) return false;
    const t = await gs(`/v1/tiktok/videos/${encodeURIComponent(video)}/transcript`, { language });
    done++;
    return pushResults([
        {
            input: video,
            videoId: t.itemId,
            language: t.language,
            source: t.source,
            text: vttToText(t.webvtt),
            ...(includeWebvtt ? { webvtt: t.webvtt } : {}),
        },
    ]);
});
log.info(`Got ${done} of ${videos.length} transcripts.`);
await Actor.exit();
