(function () {
  var CLIENTS = [
    {
      id: "claude-desktop",
      label: "Claude Desktop",
      path: "claude_desktop_config.json",
      build: function (slug, url) {
        return JSON.stringify(
          {
            mcpServers: Object.fromEntries([
              [
                slug,
                {
                  command: "npx",
                  args: [
                    "-y",
                    "mcp-remote",
                    url,
                    "--header",
                    "Authorization: Bearer YOUR_APIFY_TOKEN",
                  ],
                },
              ],
            ]),
          },
          null,
          2
        );
      },
    },
    {
      id: "cursor",
      label: "Cursor",
      path: ".cursor/mcp.json",
      build: function (slug, url) {
        return JSON.stringify(
          {
            mcpServers: Object.fromEntries([
              [
                slug,
                {
                  url: url,
                  headers: { Authorization: "Bearer YOUR_APIFY_TOKEN" },
                },
              ],
            ]),
          },
          null,
          2
        );
      },
    },
    {
      id: "windsurf",
      label: "Windsurf",
      path: "~/.codeium/windsurf/mcp_config.json",
      build: function (slug, url) {
        return JSON.stringify(
          {
            mcpServers: Object.fromEntries([
              [
                slug,
                {
                  serverUrl: url,
                  headers: { Authorization: "Bearer YOUR_APIFY_TOKEN" },
                },
              ],
            ]),
          },
          null,
          2
        );
      },
    },
    {
      id: "vscode-copilot",
      label: "VS Code Copilot",
      path: ".vscode/mcp.json",
      build: function (slug, url) {
        return JSON.stringify(
          {
            inputs: [
              {
                id: "apify_token",
                type: "promptString",
                description: "Apify API Token",
                password: true,
              },
            ],
            servers: Object.fromEntries([
              [
                slug,
                {
                  type: "http",
                  url: url,
                  headers: { Authorization: "Bearer ${input:apify_token}" },
                },
              ],
            ]),
          },
          null,
          2
        );
      },
    },
    {
      id: "cline",
      label: "Cline",
      path: "cline_mcp_settings.json",
      build: function (slug, url) {
        return JSON.stringify(
          {
            mcpServers: Object.fromEntries([
              [
                slug,
                {
                  type: "streamableHttp",
                  url: url,
                  headers: { Authorization: "Bearer YOUR_APIFY_TOKEN" },
                },
              ],
            ]),
          },
          null,
          2
        );
      },
    },
    {
      id: "claude-code",
      label: "Claude Code",
      path: "Terminal (Claude Code CLI)",
      build: function (slug) {
        return (
          "claude mcp add --transport http " +
          slug +
          ' \\\n  "https://mcp.apify.com/?tools=salmon_chaparral/' +
          slug +
          '"'
        );
      },
    },
  ];

  function hostedMcpUrl(slug) {
    return "https://mcp.apify.com/?tools=salmon_chaparral/" + slug;
  }

  function cursorDeepLink(slug) {
    var payload = JSON.stringify({
      url: "https://mcp.apify.com/?tools=salmon_chaparral/" + slug,
    });
    var encoded = typeof btoa === "function" ? btoa(payload) : "";
    return (
      "cursor://anysphere.cursor-deeplink/mcp/install?name=" +
      encodeURIComponent(slug) +
      "&config=" +
      encodeURIComponent(encoded)
    );
  }

  function copyText(text, btn) {
    function markCopied() {
      var orig = btn.getAttribute("data-orig-label") || "Copy Config";
      btn.textContent = "Copied!";
      btn.classList.add("is-copied");
      setTimeout(function () {
        btn.textContent = orig;
        btn.classList.remove("is-copied");
      }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied, function () {
        fallbackCopy(text, markCopied);
      });
    } else {
      fallbackCopy(text, markCopied);
    }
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

  function mountWidget(root) {
    var serversRaw = root.getAttribute("data-servers");
    var fixedSlug = root.getAttribute("data-slug");
    var servers = [];
    if (serversRaw) {
      try {
        servers = JSON.parse(serversRaw);
      } catch (_) {}
    } else if (fixedSlug) {
      servers = [{ slug: fixedSlug, title: root.getAttribute("data-title") || fixedSlug }];
    }
    if (!servers.length) return;

    var activeSlug = servers[0].slug;
    var activeClient = CLIENTS[0];

    var toolbar = document.createElement("div");
    toolbar.className = "cfg-toolbar";

    var selectEl = null;
    if (servers.length > 1) {
      var selWrap = document.createElement("label");
      selWrap.className = "cfg-select-wrap";
      selWrap.innerHTML = '<span>Server</span>';
      selectEl = document.createElement("select");
      selectEl.className = "cfg-select";
      selectEl.setAttribute("aria-label", "Select MCP server");
      servers.forEach(function (srv) {
        var opt = document.createElement("option");
        opt.value = srv.slug;
        opt.textContent = srv.title + " (" + srv.slug + ")";
        selectEl.appendChild(opt);
      });
      selWrap.appendChild(selectEl);
      toolbar.appendChild(selWrap);
    }

    var freeBadge = document.createElement("div");
    freeBadge.className = "cfg-free-badge";
    freeBadge.innerHTML =
      '<strong>$0 start &middot; $5/mo free Apify credits</strong> (no credit card required) &mdash; Pay-Per-Event on returned results only. <a href="https://apify.com/salmon_chaparral" target="_blank" rel="noopener">Open Apify Store &rarr;</a>';

    var endpointBar = document.createElement("div");
    endpointBar.className = "cfg-endpoint";

    var tabList = document.createElement("div");
    tabList.className = "cfg-tabs";
    tabList.setAttribute("role", "tablist");
    tabList.setAttribute("aria-label", "MCP Client");

    var metaRow = document.createElement("div");
    metaRow.className = "cfg-meta-row";

    var pathBadge = document.createElement("span");
    pathBadge.className = "cfg-path";

    var actionGroup = document.createElement("div");
    actionGroup.className = "cfg-actions";

    var cursorLink = document.createElement("a");
    cursorLink.className = "cfg-deeplink-btn";
    cursorLink.textContent = "1-Click Install in Cursor";
    cursorLink.style.display = "none";

    var copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "cfg-copy-btn";
    copyBtn.textContent = "Copy Config";
    copyBtn.setAttribute("data-orig-label", "Copy Config");

    actionGroup.appendChild(cursorLink);
    actionGroup.appendChild(copyBtn);
    metaRow.appendChild(pathBadge);
    metaRow.appendChild(actionGroup);

    var pre = document.createElement("pre");
    pre.className = "cfg-pre";
    var code = document.createElement("code");
    pre.appendChild(code);

    var tabButtons = CLIENTS.map(function (c) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cfg-tab";
      btn.setAttribute("role", "tab");
      btn.setAttribute("data-client", c.id);
      btn.textContent = c.label;
      btn.addEventListener("click", function () {
        activeClient = c;
        render();
      });
      tabList.appendChild(btn);
      return btn;
    });

    if (selectEl) {
      selectEl.addEventListener("change", function () {
        activeSlug = selectEl.value;
        render();
      });
    }

    copyBtn.addEventListener("click", function () {
      copyText(code.textContent || "", copyBtn);
    });

    function render() {
      var url = hostedMcpUrl(activeSlug);
      endpointBar.innerHTML =
        '<span>Hosted MCP Endpoint (RUN mode &middot; OAuth 2.1 / Bearer):</span> <code>' + url + "</code>";
      pathBadge.innerHTML = "Config file: <code>" + activeClient.path + "</code>";
      code.textContent = activeClient.build(activeSlug, url);
      if (activeClient.id === "cursor") {
        cursorLink.href = cursorDeepLink(activeSlug);
        cursorLink.style.display = "inline-block";
      } else {
        cursorLink.style.display = "none";
      }
      tabButtons.forEach(function (b) {
        var isActive = b.getAttribute("data-client") === activeClient.id;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", isActive ? "true" : "false");
      });
    }

    root.innerHTML = "";
    root.appendChild(freeBadge);
    if (servers.length > 1) root.appendChild(toolbar);
    root.appendChild(endpointBar);
    root.appendChild(tabList);
    root.appendChild(metaRow);
    root.appendChild(pre);
    render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var nodes = document.querySelectorAll("[data-mcp-config-generator]");
    for (var i = 0; i < nodes.length; i++) {
      mountWidget(nodes[i]);
    }
  });
})();
