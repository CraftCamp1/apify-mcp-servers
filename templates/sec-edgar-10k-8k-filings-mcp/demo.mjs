#!/usr/bin/env node
/**
 * Zero-auth live demo: fetch recent SEC EDGAR 10-K, 10-Q, and 8-K filings directly
 * from data.sec.gov with zero API keys or external dependencies.
 * Requires Node.js >= 20.
 *
 * Usage:
 *   node templates/sec-edgar-10k-8k-filings-mcp/demo.mjs
 *   node templates/sec-edgar-10k-8k-filings-mcp/demo.mjs --ticker MSFT --forms 10-K,8-K --limit 5
 *   node templates/sec-edgar-10k-8k-filings-mcp/demo.mjs --cik 0000320193 --limit 5
 */

const args = process.argv.slice(2);
const getFlag = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--') ? args[idx + 1] : fallback;
};

const ticker = getFlag('ticker', 'AAPL').toUpperCase();
const explicitCik = getFlag('cik', '');
const forms = new Set(
  getFlag('forms', '10-K,10-Q,8-K')
    .split(',')
    .map((f) => f.trim().toUpperCase())
    .filter(Boolean),
);
const limit = Math.max(1, Math.min(25, Number(getFlag('limit', '6')) || 6));

// SEC EDGAR requires a descriptive User-Agent header: "OrganizationName contact@domain".
const SEC_HEADERS = {
  Accept: 'application/json',
  'Accept-Encoding': 'gzip, deflate',
  'User-Agent': process.env.SEC_USER_AGENT || 'CraftCampResearch admin@craftcamp.dev',
};

async function fetchJson(url) {
  const res = await fetch(url, { headers: SEC_HEADERS });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${url}`);
  }
  return res.json();
}

async function resolveCik(symbol) {
  if (explicitCik) {
    return explicitCik.replace(/\D/g, '').padStart(10, '0');
  }
  if (symbol === 'AAPL') return '0000320193';
  const tickers = await fetchJson('https://www.sec.gov/files/company_tickers.json');
  const match = Object.values(tickers).find((row) => String(row.ticker).toUpperCase() === symbol);
  if (!match) {
    throw new Error(`Ticker "${symbol}" not found in SEC company_tickers.json`);
  }
  return String(match.cik_str).padStart(10, '0');
}

async function main() {
  const cikPadded = await resolveCik(ticker);
  const cikNumeric = String(Number(cikPadded));
  const data = await fetchJson(`https://data.sec.gov/submissions/CIK${cikPadded}.json`);
  const recent = data.filings?.recent || {};
  const count = (recent.form || []).length;

  const filings = [];
  for (let i = 0; i < count && filings.length < limit; i++) {
    const form = String(recent.form[i] || '').toUpperCase();
    if (!forms.has(form)) continue;
    const accession = String(recent.accessionNumber[i] || '');
    const accessionNoDash = accession.replace(/-/g, '');
    const primaryDoc = recent.primaryDocument[i] || '';
    filings.push({
      form,
      filingDate: recent.filingDate[i] || null,
      reportDate: recent.reportDate[i] || null,
      accessionNumber: accession,
      primaryDocDescription: recent.primaryDocDescription[i] || null,
      documentUrl: primaryDoc
        ? `https://www.sec.gov/Archives/edgar/data/${cikNumeric}/${accessionNoDash}/${primaryDoc}`
        : null,
    });
  }

  console.log(
    JSON.stringify(
      {
        mode: 'zero-auth-live-sec-edgar-demo',
        company: {
          name: data.name || null,
          cik: cikPadded,
          tickers: data.tickers || [ticker],
          sicDescription: data.sicDescription || null,
          fiscalYearEnd: data.fiscalYearEnd || null,
        },
        formsFilter: [...forms],
        filings,
        scaleWithMcp: {
          endpoint: 'https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp',
          registryId: 'io.github.CraftCamp1/sec-edgar-filings-mcp',
          glamaConnector: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/sec-edgar-filings-mcp',
          tools: [
            'get_company_filings',
            'get_xbrl_financials',
            'get_insider_form4_trades',
            'search_formd_funding',
            'search_sec_filings_fulltext',
          ],
          whyUpgrade: 'Adds normalized XBRL revenue/EPS/FCF time series, Form 4 insider buys/sells, Form D startup raises, and EFTS full-text filing search directly inside Claude, Cursor, n8n, or LangChain.',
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
