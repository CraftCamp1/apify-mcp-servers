#!/usr/bin/env node
/**
 * Zero-auth live demo: verify a public Shopify storefront, detect common apps/pixels,
 * and extract live product catalog pricing/availability from /products.json.
 * Requires Node.js >= 20 and zero external dependencies.
 *
 * Usage:
 *   node templates/shopify-store-intel/demo.mjs
 *   node templates/shopify-store-intel/demo.mjs --store allbirds.com --limit 5
 *   node templates/shopify-store-intel/demo.mjs --store deathwishcoffee.com --limit 10
 */

const args = process.argv.slice(2);
const getFlag = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--') ? args[idx + 1] : fallback;
};

const rawStore = getFlag('store', 'allbirds.com');
const limit = Math.max(1, Math.min(50, Number(getFlag('limit', '5')) || 5));

const APP_SIGNATURES = [
  ['Klaviyo', /klaviyo/i],
  ['Gorgias', /gorgias/i],
  ['Yotpo', /yotpo/i],
  ['Judge.me', /judge\.me|jdgm/i],
  ['Okendo', /okendo/i],
  ['Recharge', /rechargepayments|rechargecdn/i],
  ['Attentive', /attn\.tv|attentivemobile/i],
  ['Postscript', /postscript\.io/i],
  ['Loox', /loox\.io/i],
  ['Smile.io', /smile\.io/i],
  ['Loop Returns', /loopreturns/i],
  ['Afterpay / Clearpay', /afterpay|clearpay/i],
  ['Klarna', /klarna/i],
  ['Shop Pay', /shop\.app|shopify-accelerated-checkout|shop_pay/i],
  ['Meta Pixel', /connect\.facebook\.net|fbq\(/i],
  ['Google Tag Manager / GA4', /googletagmanager\.com|gtag\(/i],
  ['TikTok Pixel', /analytics\.tiktok\.com/i],
];

function normalizeOrigin(input) {
  const withScheme = /^https?:\/\//i.test(input) ? input : `https://${input}`;
  const url = new URL(withScheme);
  return url.origin;
}

async function fetchWithTimeout(url, accept = '*/*', timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        Accept: accept,
        'User-Agent': 'apify-mcp-servers-starter/1.0',
      },
    });
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const origin = normalizeOrigin(rawStore);
  const [homeRes, productsRes] = await Promise.all([
    fetchWithTimeout(origin, 'text/html,application/xhtml+xml'),
    fetchWithTimeout(`${origin}/products.json?limit=${limit}`, 'application/json'),
  ]);

  if (!homeRes.ok) {
    throw new Error(`Homepage HTTP ${homeRes.status} from ${origin}`);
  }

  const html = await homeRes.text();
  const poweredBy = homeRes.headers.get('x-powered-by') || '';
  const shopIdHeader = homeRes.headers.get('x-shopid') || homeRes.headers.get('x-sorting-hat-shopid') || null;
  const isShopify = Boolean(
    shopIdHeader ||
      /cdn\.shopify\.com|Shopify\.shop|Shopify\.theme/i.test(html) ||
      /shopify/i.test(poweredBy),
  );

  const detectedApps = APP_SIGNATURES.filter(([, pattern]) => pattern.test(html)).map(([name]) => name);
  const currencyMatch = html.match(/["']currency["']\s*:\s*["']([A-Z]{3})["']/);
  const themeMatch = html.match(/Shopify\.theme\s*=\s*\{[^}]*?"name"\s*:\s*"([^"]+)"/);

  let products = [];
  let productsError = null;
  if (productsRes.ok) {
    const payload = await productsRes.json();
    products = (payload.products || []).slice(0, limit).map((p) => {
      const variants = Array.isArray(p.variants) ? p.variants : [];
      const prices = variants.map((v) => Number(v.price)).filter((n) => Number.isFinite(n));
      return {
        id: String(p.id),
        title: p.title || '',
        handle: p.handle || '',
        vendor: p.vendor || null,
        productType: p.product_type || null,
        variantCount: variants.length,
        inStockVariants: variants.filter((v) => v.available).length,
        minPrice: prices.length ? Math.min(...prices) : null,
        maxPrice: prices.length ? Math.max(...prices) : null,
        url: `${origin}/products/${p.handle}`,
      };
    });
  } else {
    productsError = `HTTP ${productsRes.status} from /products.json`;
  }

  console.log(
    JSON.stringify(
      {
        mode: 'zero-auth-direct-shopify-demo',
        storeUrl: origin,
        finalUrl: homeRes.url,
        isShopify,
        shopId: shopIdHeader,
        currency: currencyMatch ? currencyMatch[1] : null,
        theme: themeMatch ? themeMatch[1] : null,
        detectedAppsCount: detectedApps.length,
        detectedApps,
        sampleProductsCount: products.length,
        sampleProducts: products,
        productsError,
        scaleWithMcp: {
          endpoint: 'https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel',
          apifyStore: 'https://apify.com/salmon_chaparral/shopify-store-intel',
          tools: ['profile_shopify_store', 'detect_shopify_apps', 'extract_shopify_products'],
          whyUpgrade:
            'Detects 120+ Shopify apps & pixels, paginates up to 2,500 products with /collections.json + /sitemap.xml catalog analytics, and extracts store emails, phones, and social profiles.',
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
