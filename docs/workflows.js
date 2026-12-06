(function () {
  var WORKFLOWS = [
    {
      id: "ats-jobs",
      label: "ATS Jobs",
      title: "Scrape Live ATS Jobs (Greenhouse, Lever, Ashby, Workable)",
      subtitle: "Auto-detects company ATS boards and exports normalized open roles in JSON/CSV. $0 start, $1.50/1K jobs.",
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
    },
    {
      id: "domain-contacts",
      label: "Domain Contacts",
      title: "Enrich B2B Domains with Emails, DNS Hygiene & 70+ Tech Signals",
      subtitle: "Extract company emails, phone numbers, socials, MX/SPF/DMARC scores, and tech stack. $0 start, $2.50/1K domains.",
      slug: "domain-contact-tech-enricher",
      actorId: "ueoAuiJgX2e8HRrfR",
      consoleUrl: "https://console.apify.com/actors/ueoAuiJgX2e8HRrfR/input",
      storeUrl: "https://apify.com/salmon_chaparral/domain-contact-tech-enricher",
      badge: "Live on Apify Store",
      payload: {
        domains: ["stripe.com", "linear.app"],
        maxPagesPerDomain: 4,
        includeDns: true,
        includeTechStack: true
      }
    },
    {
      id: "pdf-markdown",
      label: "PDF to Markdown",
      title: "Convert PDF, DOCX & Webpages to Clean Markdown + RAG Chunks",
      subtitle: "Pure-Node PDF/DOCX/HTML/CSV to Markdown with overlapping RAG chunks and PDF page citations. $0 start, $0.20/1K PDF pages.",
      slug: "pdf-document-markdown-mcp",
      actorId: "opwF0UqWA5tLX55el",
      consoleUrl: "https://console.apify.com/actors/opwF0UqWA5tLX55el/input",
      storeUrl: "https://apify.com/salmon_chaparral/pdf-document-markdown-mcp",
      badge: "Wave 3 · Scheduled 2026-12-06T15:55Z",
      payload: {
        mode: "extract_documents",
        urls: [
          "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
          "https://example.com/"
        ],
        maxPages: 3,
        includeChunks: true
      }
    }
  ];

  var LANGS = [
    { id: "curl", label: "curl" },
    { id: "node", label: "Node.js" },
    { id: "python", label: "Python" }
  ];

  function buildSnippet(wf, lang) {
    var apiUrl = "https://api.apify.com/v2/acts/salmon_chaparral~" + wf.slug + "/run-sync-get-dataset-items";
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
    infoCol.appendChild(titleEl);
    infoCol.appendChild(subEl);

    var ctaGroup = document.createElement("div");
    ctaGroup.className = "wf-cta-group";

    var runLink = document.createElement("a");
    runLink.className = "btn btn-primary";
    runLink.target = "_blank";
    runLink.rel = "noopener";
    runLink.textContent = "Run in Apify Console \u2192";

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
      runLink.href = activeWf.consoleUrl;
      storeLink.href = activeWf.storeUrl;
      badgeEl.textContent = activeWf.badge;
      code.textContent = buildSnippet(activeWf, activeLang);
      mcpNote.innerHTML =
        'Prefer AI agents? Connect via Streamable HTTP MCP: <code>https://mcp.apify.com/?tools=salmon_chaparral/' +
        activeWf.slug +
        "</code>";
    }

    render();
  }

  function boot() {
    var nodes = document.querySelectorAll("[data-buyer-workflows]");
    for (var i = 0; i < nodes.length; i++) {
      initWorkflowWidget(nodes[i]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
