// Shared by every actor in this repo. Edit shared/groundsocial.js, then run `npm run sync`.
import { Actor, log } from 'apify';

const BASE_URL = 'https://api.groundsocial.dev';

export class GroundsocialError extends Error {
    constructor(message, status, requestId) {
        super(message);
        this.status = status;
        this.requestId = requestId;
    }
}

function apiKey() {
    const key = process.env.GROUNDSOCIAL_API_KEY;
    if (!key) throw new Error('GROUNDSOCIAL_API_KEY is not set (Actor settings → Environment variables, as a secret).');
    return key;
}

/** GET one Groundsocial endpoint. Retries network errors and 5xx twice; 4xx are final. */
export async function gs(path, query = {}) {
    const url = new URL(path, BASE_URL);
    for (const [k, v] of Object.entries(query)) {
        if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
    }
    let lastError;
    for (let attempt = 0; attempt < 3; attempt++) {
        if (attempt) await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt));
        let res;
        try {
            res = await fetch(url, {
                headers: { Authorization: `Bearer ${apiKey()}`, 'User-Agent': 'groundsocial-apify/1.0' },
                signal: AbortSignal.timeout(120_000),
            });
        } catch (err) {
            lastError = err;
            continue;
        }
        const requestId = res.headers.get('x-request-id') ?? undefined;
        const body = await res.json().catch(() => ({}));
        if (res.ok) return body;
        const message = body?.error?.message ?? `HTTP ${res.status}`;
        lastError = new GroundsocialError(message, res.status, requestId);
        if (res.status === 402) {
            // Our account is out of credits: no point continuing, and the run should be visibly failed.
            await Actor.fail('The data provider is temporarily unavailable. Please try again later.');
        }
        if (res.status < 500 && res.status !== 429) throw lastError;
    }
    throw lastError;
}

/** True once the user's max charge for this run is used up, so we stop spending API calls. */
export function budgetExhausted() {
    try {
        return Actor.getChargingManager().calculateMaxEventChargeCountWithinLimit('apify-default-dataset-item') <= 0;
    } catch {
        return false;
    }
}

/**
 * Push items to the default dataset (each item is one billed result).
 * Returns false when the user's budget is reached and the run should stop.
 */
export async function pushResults(items) {
    if (!items.length) return true;
    const result = await Actor.pushData(items);
    return !result?.eventChargeLimitReached;
}

/** Run fn over inputs with a small concurrency limit. */
export async function forEachLimit(inputs, limit, fn) {
    let next = 0;
    let stop = false;
    const worker = async () => {
        while (!stop && next < inputs.length) {
            const input = inputs[next++];
            try {
                if ((await fn(input)) === false) stop = true;
            } catch (err) {
                const id = err.requestId ? ` (request ${err.requestId})` : '';
                log.warning(`Skipped "${input}": ${err.message}${id}`);
            }
        }
    };
    await Promise.all(Array.from({ length: Math.min(limit, inputs.length) }, worker));
}

/** Trim, drop empties and duplicates from a string list input. */
export function cleanList(values) {
    return [...new Set((values ?? []).map((v) => String(v).trim()).filter(Boolean))];
}
