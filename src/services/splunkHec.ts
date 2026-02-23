import type { Submission } from '../types';

const HEC_ENDPOINT_PATH = '/services/collector/event';
const SOURCE = 'march-madness-2026';

function getSourcetype(tournament: 'ncaa' | 'worldcup'): string {
    return tournament === 'worldcup' ? 'worldcup_submission' : 'ncaa_submission';
}

function buildHecUrl(base: string): string {
    const normalized = base.replace(/\/$/, '');
    if (normalized.endsWith('/services/collector/event')) return normalized;
    if (normalized.endsWith('/services/collector')) return `${normalized}/event`;
    return normalized + HEC_ENDPOINT_PATH;
}

function getHecConfig(): { url: string; token: string } | null {
    const base = import.meta.env.VITE_SPLUNK_HEC_URL;
    const token = import.meta.env.VITE_SPLUNK_HEC_TOKEN;
    if (!base || typeof base !== 'string' || !token || typeof token !== 'string') {
        return null;
    }
    // In dev, use same-origin proxy to avoid CORS (Vite proxies /api/hec -> Splunk HEC)
    const url = import.meta.env.DEV ? `/api/hec${HEC_ENDPOINT_PATH}` : buildHecUrl(base);
    return { url, token };
}

/**
 * Send a bracket submission to Splunk via HTTP Event Collector (HEC).
 * Returns true if sent successfully, false if HEC is not configured or request failed.
 */
export async function sendSubmissionToSplunk(submission: Submission): Promise<{ ok: boolean; error?: string }> {
    const config = getHecConfig();
    if (!config) {
        return { ok: false, error: 'HEC not configured (missing VITE_SPLUNK_HEC_URL or VITE_SPLUNK_HEC_TOKEN)' };
    }

    const tournament = submission.tournament ?? 'ncaa';
    const payload = {
        time: submission.timestamp / 1000,
        sourcetype: getSourcetype(tournament),
        source: SOURCE,
        event: {
            submission_id: submission.id,
            tournament,
            name: submission.name,
            email: submission.email,
            timestamp: submission.timestamp,
            champion: submission.winner
                ? {
                      id: submission.winner.id,
                      name: submission.winner.name,
                      seed: submission.winner.seed,
                      region: submission.winner.region,
                  }
                : null,
            bracket: submission.bracket,
            ...(submission.groupStandings && submission.groupStandings.length > 0 && { group_standings: submission.groupStandings }),
        },
    };

    try {
        const res = await fetch(config.url, {
            method: 'POST',
            headers: {
                Authorization: `Splunk ${config.token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        if (!res.ok) {
            const text = await res.text();
            const hint =
                res.status === 404
                    ? ' Use the HEC URL (usually port 8088), e.g. https://your-splunk:8088 — not the Splunk Web URL (port 8000).'
                    : '';
            return { ok: false, error: `Splunk HEC returned ${res.status}: ${text || res.statusText}${hint}` };
        }

        const data = await res.json().catch(() => ({}));
        if (data?.acknowledged === false || (data?.code !== undefined && data.code !== 0)) {
            return { ok: false, error: data?.text ?? 'Splunk rejected the event' };
        }

        return { ok: true };
    } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        const isFailedFetch =
            message.toLowerCase().includes('failed to fetch') || message.toLowerCase().includes('networkerror');
        const hint = isFailedFetch
            ? ' (Often CORS or network: in dev the app uses a same-origin proxy—restart the dev server after setting .env.)'
            : '';
        return { ok: false, error: `Failed to send to Splunk: ${message}${hint}` };
    }
}

export function isHecConfigured(): boolean {
    return getHecConfig() !== null;
}
