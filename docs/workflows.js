(function () {
  var WORKFLOWS = [
    {
      id: "seo-llms-audit",
      label: "SEO & llms.txt",
      title: "Audit Technical SEO, llms.txt & AI Crawler Access (GPTBot, ClaudeBot)",
      subtitle: "Audit page SEO scores, XML sitemaps, robots.txt AI crawler policies, and llms.txt readiness. $0 start, $4.00/1K pages.",
      benchmark: "Verified 2026-12-07 (25 AI/dev domains, 8.3s): 20/25 valid /llms.txt, 10/25 valid /llms-full.txt, 2/25 HTML soft-404 on /llms-full.txt, 1/25 blocks GPTBot/ClaudeBot (figma.com).",
      slug: "seo-llms-auditor",
      actorId: "W564ZQxxanExzD14D",
      consoleUrl: "https://console.apify.com/actors/W564ZQxxanExzD14D/input",
      storeUrl: "https://apify.com/salmon_chaparral/seo-llms-auditor",
      badge: "Verified Benchmark · 8.3s / 25 sites",
      payload: {
        startUrls: ["https://supabase.com", "https://stripe.com", "https://figma.com"],
        maxPages: 5,
        includeAiReadiness: true,
        discoverFromSitemap: true
      }
    },
    {
      id: "prediction-markets",
      label: "Polymarket & Kalshi",
      title: "Live Polymarket & Kalshi Odds, Volume Leaders & L2 Orderbooks",
      subtitle: "Normalized YES/NO probabilities, 24h volume, bid/ask spreads, and L2 depth with zero exchange API keys. $0 start, $1.00/1K markets.",
      benchmark: "Verified 2026-12-07 (120 live markets, 2.0s): Polymarket top 24h $5.06M (Satoshi BTC 2026, 4.45% YES, 20 bps L2); Kalshi Speaker HJEF 99.55% YES ($1.71M total, 10 bps L2).",
      slug: "prediction-markets-mcp",
      actorId: "SrOg1wbukRC3KGGaz",
      consoleUrl: "https://console.apify.com/actors/SrOg1wbukRC3KGGaz/input",
      storeUrl: "https://apify.com/salmon_chaparral/prediction-markets-mcp",
      badge: "Verified Benchmark · 2.0s / 120 markets",
      payload: {
        mode: "markets",
        venues: ["polymarket", "kalshi"],
        query: "Fed",
        maxMarketsPerVenue: 15
      }
    },
    {
      id: "domain-contacts",
      label: "Domain Contacts",
      title: "Enrich B2B Domains with Emails, DNS Hygiene & 70+ Tech Signals",
      subtitle: "Extract company emails, phone numbers, socials, MX/SPF/DMARC scores, and tech stack. $0 start, $2.50/1K domains.",
      benchmark: "Verified 2026-12-07 (10 dev-tool domains, 4.0s): 10/10 HTTP 200, 10/10 SPF+DMARC (7 reject, 3 quarantine, avg 97.7/100), 34 tech detections, 96 social links.",
      slug: "domain-contact-tech-enricher",
      actorId: "ueoAuiJgX2e8HRrfR",
      consoleUrl: "https://console.apify.com/actors/ueoAuiJgX2e8HRrfR/input",
      storeUrl: "https://apify.com/salmon_chaparral/domain-contact-tech-enricher",
      badge: "Verified Benchmark · 4.0s / 10 domains",
      payload: {
        domains: ["stripe.com", "linear.app", "supabase.com"],
        maxPagesPerDomain: 3,
        includeDns: true,
        includeTechStack: true
      }
    },
    {
      id: "ats-jobs",
      label: "ATS Jobs",
      title: "Scrape Live ATS Jobs (Greenhouse, Lever, Ashby, Workable)",
      subtitle: "Auto-detects company ATS boards and exports normalized open roles in JSON/CSV. $0 start, $1.50/1K jobs.",
      benchmark: "",
      slug: "ats-career-jobs-mcp",
      actorId: "aD85ep1wmsQuhOzfv",
      consoleUrl: "https://console.apify.com/actors/aD85ep1wmsQuhOzfv/input",
      storeUrl: "https://apify.com/salmon_chaparral/ats-career-jobs-mcp",
      badge: "Live on Apify Store",
      payload: {
        targets: ["https://jobs.ashbyhq.com/linear", "https://boards.greenhouse.io/figma"],
        maxJobsPerCompany: 10,
        maxTotalJobs: 25,
        includeDescription: false
      }
    },
    {
      id: "shopify-leads",
      label: "Shopify Leads",
      title: "Extract Shopify Store Leads, Contacts, Products & 130+ Apps",
      subtitle: "Pull store emails, social links, installed apps/pixels, and catalog pricing in one run. $0 start, $0.50/1K products.",
      benchmark: "",
      slug: "shopify-store-intel",
      actorId: "BQjxwAVGyzqRGfzzz",
      consoleUrl: "https://console.apify.com/actors/BQjxwAVGyzqRGfzzz/input",
      storeUrl: "https://apify.com/salmon_chaparral/shopify-store-intel",
      badge: "Live on Apify Store",
      payload: {
        storeUrls: ["https://www.allbirds.com", "https://www.deathwishcoffee.com"],
        outputMode: "store_profiles",
        includeContacts: true,
        includeCatalogAnalytics: true
      }
    }
  ];

  var LANGS = [
    { id: "curl", label: "curl" },
    { id: "apify", label: "apify call" },
    { id: "mcp", label: "MCP Config" },
    { id: "node", label: "Node.js" },
    { id: "python", label: "Python" }
  ];

  function buildSnippet(wf, lang) {
    var apiUrl = "https://api.apify.com/v2/acts/salmon_chaparral~" + wf.slug + "/run-sync-get-dataset-items";
    var mcpUrl = "https://mcp.apify.com/?tools=salmon_chaparral/" + wf.slug;
    var jsonPretty = JSON.stringify(wf.payload, null, 2);
    var jsonCompact = JSON.stringify(wf.payload);

    if (lang === "curl") {
      return [
        "curl -sS -X POST \\",
        '  "' + apiUrl + '" \\',
        '  -H "Authorization: Bearer $APIFY_TOKEN" \\',
        '  -H "Content-Type: application/json" \\',
        "  -d '" + jsonCompact + "'"
      ].join("\n");
    }

    if (lang === "apify") {
      return [
        "apify call salmon_chaparral/" + wf.slug + " --silent --output-dataset \\",
        "  --input='" + jsonCompact + "'"
      ].join("\n");
    }

    if (lang === "mcp") {
      var cfg = {};
      cfg[wf.slug] = {
        url: mcpUrl,
        headers: { Authorization: "Bearer YOUR_APIFY_TOKEN" }
      };
      return [
        "# Claude Code (OAuth 2.1)",
        'claude mcp add --transport http ' + wf.slug + ' "' + mcpUrl + '"',
        "",
        "# Cursor / Windsurf / Cline JSON (.cursor/mcp.json)",
        JSON.stringify({ mcpServers: cfg }, null, 2)
      ].join("\n");
    }

    if (lang === "node") {
      return [
        'const res = await fetch("' + apiUrl + '", {',
        '  method: "POST",',
        "  headers: {",
        '    Authorization: `Bearer ${process.env.APIFY_TOKEN}`,',
        '    "Content-Type": "application/json",',
        "  },",
        "  body: JSON.stringify(" + jsonPretty.split("\n").join("\n  ") + "),",
        "});",
        "const items = await res.json();",
        "console.log(items.length, items[0]);"
      ].join("\n");
    }

    var pyPayload = jsonPretty
      .replace(/\btrue\b/g, "True")
      .replace(/\bfalse\b/g, "False")
      .replace(/\bnull\b/g, "None");

    return [
      "import os, requests",
      "",
      "resp = requests.post(",
      '    "' + apiUrl + '",',
      '    headers={"Authorization": f"Bearer {os.environ[\'APIFY_TOKEN\']}"},',
      "    json=" + pyPayload.split("\n").join("\n    ") + ",",
      "    timeout=120,",
      ")",
      "resp.raise_for_status()",
      "items = resp.json()",
      "print(len(items), items[0])"
    ].join("\n");
  }

  function initWorkflowWidget(root) {
    var activeWf = WORKFLOWS[0];
    var activeLang = "curl";

    root.innerHTML = "";

    var wfTabs = document.createElement("div");
    wfTabs.className = "wf-tabs";
    wfTabs.setAttribute("role", "tablist");
    wfTabs.setAttribute("aria-label", "Buyer scraper workflows");

    var wfButtons = WORKFLOWS.map(function (wf) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cfg-tab";
      btn.textContent = wf.label;
      btn.setAttribute("role", "tab");
      btn.addEventListener("click", function () {
        activeWf = wf;
        render();
      });
      wfTabs.appendChild(btn);
      return { wf: wf, btn: btn };
    });

    var headerRow = document.createElement("div");
    headerRow.className = "wf-header";

    var infoCol = document.createElement("div");
    var titleEl = document.createElement("h3");
    titleEl.className = "wf-title";
    var subEl = document.createElement("p");
    subEl.className = "note";
    var benchEl = document.createElement("p");
    benchEl.className = "wf-bench-line";
    infoCol.appendChild(titleEl);
    infoCol.appendChild(subEl);
    infoCol.appendChild(benchEl);

    var ctaGroup = document.createElement("div");
    ctaGroup.className = "wf-cta-group";

    var runLink = document.createElement("a");
    runLink.className = "btn btn-primary";
    runLink.target = "_blank";
    runLink.rel = "noopener";
    runLink.textContent = "Try free on Apify ($5/mo credit) \u2192";

    var storeLink = document.createElement("a");
    storeLink.className = "btn btn-secondary";
    storeLink.target = "_blank";
    storeLink.rel = "noopener";
    storeLink.textContent = "View Store Page";

    ctaGroup.appendChild(runLink);
    ctaGroup.appendChild(storeLink);
    headerRow.appendChild(infoCol);
    headerRow.appendChild(ctaGroup);

    var toolbar = document.createElement("div");
    toolbar.className = "cfg-meta-row";

    var langTabs = document.createElement("div");
    langTabs.className = "cfg-tabs";
    langTabs.setAttribute("role", "tablist");
    langTabs.setAttribute("aria-label", "Code example language");

    var langButtons = LANGS.map(function (l) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cfg-tab";
      btn.textContent = l.label;
      btn.setAttribute("role", "tab");
      btn.addEventListener("click", function () {
        activeLang = l.id;
        render();
      });
      langTabs.appendChild(btn);
      return { id: l.id, btn: btn };
    });

    var actionsRight = document.createElement("div");
    actionsRight.className = "cfg-actions";

    var badgeEl = document.createElement("span");
    badgeEl.className = "wf-badge";

    var copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "cfg-copy-btn";
    copyBtn.textContent = "Copy Snippet";

    actionsRight.appendChild(badgeEl);
    actionsRight.appendChild(copyBtn);
    toolbar.appendChild(langTabs);
    toolbar.appendChild(actionsRight);

    var pre = document.createElement("pre");
    pre.className = "cfg-pre";
    var code = document.createElement("code");
    pre.appendChild(code);

    var mcpNote = document.createElement("p");
    mcpNote.className = "note";

    root.appendChild(wfTabs);
    root.appendChild(headerRow);
    root.appendChild(toolbar);
    root.appendChild(pre);
    root.appendChild(mcpNote);

    var resetTimer = null;
    copyBtn.addEventListener("click", function () {
      var text = code.textContent || "";
      function onDone() {
        copyBtn.textContent = "Copied!";
        copyBtn.classList.add("is-copied");
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(function () {
          copyBtn.textContent = "Copy Snippet";
          copyBtn.classList.remove("is-copied");
        }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(onDone).catch(onDone);
      } else {
        onDone();
      }
    });

    function render() {
      wfButtons.forEach(function (item) {
        var on = item.wf.id === activeWf.id;
        item.btn.classList.toggle("active", on);
        item.btn.setAttribute("aria-selected", on ? "true" : "false");
      });
      langButtons.forEach(function (item) {
        var on = item.id === activeLang;
        item.btn.classList.toggle("active", on);
        item.btn.setAttribute("aria-selected", on ? "true" : "false");
      });
      titleEl.textContent = activeWf.title;
      subEl.textContent = activeWf.subtitle;
      if (activeWf.benchmark) {
        benchEl.textContent = activeWf.benchmark;
        benchEl.style.display = "block";
      } else {
        benchEl.textContent = "";
        benchEl.style.display = "none";
      }
      runLink.href = activeWf.consoleUrl;
      storeLink.href = activeWf.storeUrl;
      badgeEl.textContent = activeWf.badge;
      code.textContent = buildSnippet(activeWf, activeLang);
      mcpNote.innerHTML =
        'Streamable HTTP MCP endpoint: <code>https://mcp.apify.com/?tools=salmon_chaparral/' +
        activeWf.slug +
        "</code>";
    }

    render();
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {}
    document.body.removeChild(ta);
    done();
  }

  function initCopyButtons() {
    var buttons = document.querySelectorAll("[data-copy-target]");
    for (var i = 0; i < buttons.length; i++) {
      (function (btn) {
        var targetId = btn.getAttribute("data-copy-target");
        var defaultLabel = btn.textContent || "Copy";
        var resetTimer = null;
        btn.addEventListener("click", function () {
          var el = targetId ? document.getElementById(targetId) : null;
          var text = el ? (el.textContent || "") : "";
          if (!text) return;
          function onDone() {
            btn.textContent = "Copied!";
            btn.classList.add("is-copied");
            if (resetTimer) clearTimeout(resetTimer);
            resetTimer = setTimeout(function () {
              btn.textContent = defaultLabel;
              btn.classList.remove("is-copied");
            }, 1800);
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(onDone, function () {
              fallbackCopy(text, onDone);
            });
          } else {
            fallbackCopy(text, onDone);
          }
        });
      })(buttons[i]);
    }
  }

  function boot() {
    var nodes = document.querySelectorAll("[data-buyer-workflows]");
    for (var i = 0; i < nodes.length; i++) {
      initWorkflowWidget(nodes[i]);
    }
    initCopyButtons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
