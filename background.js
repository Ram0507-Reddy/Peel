// Cache main-frame response headers and third-party request hostnames per tab
// without issuing extra network requests.
const tabHeaders = new Map();
const tabDomains = new Map();
const tabIps = new Map();
const tabFailed = new Map();
const MAX_DOMAINS = 200; // ponytail: cap per-tab domain set to bound memory
const MAX_FAILED = 30;

const INTERESTING_HEADERS = new Set([
  "server",
  "x-powered-by",
  "x-generator",
  "x-aspnet-version",
  "x-aspnetmvc-version",
  "x-drupal-cache",
  "x-drupal-dynamic-cache",
  "x-shopify-stage",
  "x-shopid",
  "x-vercel-id",
  "x-vercel-cache",
  "x-nf-request-id",
  "x-github-request-id",
  "x-amz-cf-id",
  "x-amz-cf-pop",
  "x-cache",
  "x-runtime",
  "x-wix-request-id",
  "x-wp-total",
  "x-nextjs-cache",
  "x-nextjs-matched-path",
  "x-nuxt-cache",
  "x-turbo-charged-by",
  "x-render-origin-server",
  "x-railway-edge",
  "x-envoy-upstream-service-time",
  "x-served-by",
  "x-timer",
  "x-fastly-request-id",
  "x-akamai-transformed",
  "x-sucuri-id",
  "x-litespeed-cache",
  "x-varnish",
  "x-django-request-id",
  "x-rails-cache",
  "cf-ray",
  "via",
  "fly-request-id",
  "alt-svc",
  "set-cookie",
  "content-security-policy",
  "strict-transport-security",
  "x-content-type-options",
  "x-frame-options",
  "referrer-policy",
  "permissions-policy",
  "access-control-allow-origin",
  "cross-origin-opener-policy",
  "cross-origin-embedder-policy",
  "reporting-endpoints",
  "report-to"
]);

chrome.webRequest.onHeadersReceived.addListener(
  (details) => {
    if (details.type !== "main_frame" || details.tabId < 0) return;
    const headers = {};
    for (const h of details.responseHeaders || []) {
      const k = h.name.toLowerCase();
      if (!INTERESTING_HEADERS.has(k)) continue;
      if (k === "set-cookie") {
        headers[k] = headers[k] ? `${headers[k]}\n${h.value || ""}` : (h.value || "");
      } else {
        headers[k] = h.value || "";
      }
    }
    tabHeaders.set(details.tabId, headers);
    tabDomains.set(details.tabId, new Set());
  },
  { urls: ["<all_urls>"], types: ["main_frame"] },
  ["responseHeaders"]
);

chrome.webRequest.onCompleted.addListener(
  (details) => {
    if (details.tabId < 0) return;
    if (details.type === "main_frame" && details.ip) {
      tabIps.set(details.tabId, details.ip);
    }
    if (details.statusCode >= 400) {
      const list = tabFailed.get(details.tabId) || [];
      if (list.length < MAX_FAILED) {
        list.push({ status: details.statusCode, url: details.url, type: details.type });
        tabFailed.set(details.tabId, list);
      }
    }
    let set = tabDomains.get(details.tabId);
    if (!set) {
      set = new Set();
      tabDomains.set(details.tabId, set);
    }
    if (set.size >= MAX_DOMAINS) return;
    try {
      set.add(new URL(details.url).hostname.toLowerCase());
    } catch {
      // ignore malformed URLs
    }
  },
  { urls: ["<all_urls>"] }
);

chrome.tabs.onRemoved.addListener((tabId) => {
  tabHeaders.delete(tabId);
  tabDomains.delete(tabId);
  tabIps.delete(tabId);
  tabFailed.delete(tabId);
});

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type === "GET_TAB_DATA") {
    sendResponse({
      headers: tabHeaders.get(msg.tabId) || {},
      domains: Array.from(tabDomains.get(msg.tabId) || []),
      ip: tabIps.get(msg.tabId) || null,
      failed: tabFailed.get(msg.tabId) || []
    });
  }
});
