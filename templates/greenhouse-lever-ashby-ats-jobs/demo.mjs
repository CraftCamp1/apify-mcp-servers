#!/usr/bin/env node
/**
 * Zero-auth live demo: extract open jobs directly from public Greenhouse, Lever, and Ashby APIs.
 * Requires Node.js >= 20 and zero external dependencies.
 *
 * Usage:
 *   node templates/greenhouse-lever-ashby-ats-jobs/demo.mjs
 *   node templates/greenhouse-lever-ashby-ats-jobs/demo.mjs --query engineer --remote --limit 5
 *   node templates/greenhouse-lever-ashby-ats-jobs/demo.mjs --greenhouse airbnb --ashby linear --lever spotify
 */

const args = process.argv.slice(2);
const getFlag = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--') ? args[idx + 1] : fallback;
};
const hasFlag = (name) => args.includes(`--${name}`);

const greenhouseBoard = getFlag('greenhouse', 'stripe');
const ashbyBoard = getFlag('ashby', 'linear');
const leverBoard = getFlag('lever', '');
const query = getFlag('query', '').toLowerCase();
const remoteOnly = hasFlag('remote');
const limit = Math.max(1, Math.min(50, Number(getFlag('limit', '5')) || 5));

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { Accept: 'application/json', 'User-Agent': 'apify-mcp-servers-starter/1.0' },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${url}`);
  }
  return res.json();
}

async function fetchGreenhouse(board) {
  const data = await fetchJson(`https://boards-api.greenhouse.io/v1/boards/${encodeURIComponent(board)}/jobs`);
  return (data.jobs || []).map((job) => {
    const location = job.location?.name || '';
    return {
      provider: 'greenhouse',
      company: board,
      id: String(job.id),
      title: job.title || '',
      location,
      isRemote: /remote/i.test(location),
      updatedAt: job.updated_at || null,
      url: job.absolute_url || '',
    };
  });
}

async function fetchAshby(board) {
  const data = await fetchJson(`https://api.ashbyhq.com/posting-api/job-board/${encodeURIComponent(board)}`);
  return (data.jobs || []).map((job) => {
    const location = job.location || '';
    return {
      provider: 'ashby',
      company: board,
      id: String(job.id || job.jobUrl || ''),
      title: job.title || '',
      location,
      isRemote: Boolean(job.isRemote) || /remote/i.test(location),
      updatedAt: job.publishedAt || null,
      url: job.jobUrl || job.applyUrl || '',
    };
  });
}

async function fetchLever(board) {
  const data = await fetchJson(`https://api.lever.co/v0/postings/${encodeURIComponent(board)}?mode=json`);
  return (Array.isArray(data) ? data : []).map((job) => {
    const location = job.categories?.location || '';
    return {
      provider: 'lever',
      company: board,
      id: String(job.id || ''),
      title: job.text || '',
      location,
      isRemote: job.workplaceType === 'remote' || /remote/i.test(location),
      updatedAt: job.createdAt ? new Date(job.createdAt).toISOString() : null,
      url: job.hostedUrl || '',
    };
  });
}

async function main() {
  const sources = [];
  if (greenhouseBoard) sources.push(['greenhouse', greenhouseBoard, () => fetchGreenhouse(greenhouseBoard)]);
  if (ashbyBoard) sources.push(['ashby', ashbyBoard, () => fetchAshby(ashbyBoard)]);
  if (leverBoard) sources.push(['lever', leverBoard, () => fetchLever(leverBoard)]);

  const settled = await Promise.allSettled(sources.map(([, , fn]) => fn()));
  const jobs = [];
  const summary = [];

  for (let i = 0; i < sources.length; i++) {
    const [provider, board] = sources[i];
    const outcome = settled[i];
    if (outcome.status === 'fulfilled') {
      const filtered = outcome.value.filter((job) => {
        if (remoteOnly && !job.isRemote) return false;
        if (query && !`${job.title} ${job.location}`.toLowerCase().includes(query)) return false;
        return true;
      });
      summary.push({ provider, board, fetched: outcome.value.length, matched: filtered.length });
      jobs.push(...filtered.slice(0, limit));
    } else {
      summary.push({ provider, board, error: outcome.reason?.message || String(outcome.reason) });
    }
  }

  console.log(
    JSON.stringify(
      {
        mode: 'zero-auth-direct-ats-demo',
        filters: { query: query || null, remoteOnly, limitPerBoard: limit },
        boards: summary,
        sampleJobs: jobs,
        scaleWithMcp: {
          endpoint: 'https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp',
          apifyStore: 'https://apify.com/salmon_chaparral/ats-career-jobs-mcp',
          tools: ['detect_company_ats', 'extract_company_jobs', 'search_jobs_across_companies'],
          whyUpgrade: 'Auto-detects ATS provider from plain domains across 7 platforms (Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Recruitee, Teamtailor) + JSON-LD career pages.',
        },
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
