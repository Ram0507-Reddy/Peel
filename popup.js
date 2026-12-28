const CATEGORY_ORDER = [
  "Framework",
  "UI / CSS",
  "Library",
  "Auth",
  "Database / BaaS",
  "Payments",
  "CMS / Platform",
  "Server / Runtime",
  "Hosting / CDN",
  "Analytics / Monitoring",
  "Search / AI / Realtime",
  "Chat / Support",
  "Fonts / Media",
  "Other"
];

// Runs inside the page's MAIN world so window globals are visible.
function inspectPage() {
  const found = [];
  const add = (name, category, version = null, source = "global") => {
    if (!name) return;
    found.push({
      name,
      category,
      version: version ? String(version).trim() : null,
      source
    });
  };

  const w = window;
  const doc = document;

  // --- Frameworks ---
  if (w.React?.version) add("React", "Framework", w.React.version);
  else if (doc.querySelector("[data-reactroot], #__next, #root")) {
    const reactFiber = Array.from(doc.querySelectorAll("*"))
      .slice(0, 40)
      .some((el) => Object.keys(el).some((k) => k.startsWith("__react")));
    if (reactFiber) add("React", "Framework", null, "dom");
  }
  if (w.ReactDOM?.version) add("React DOM", "Framework", w.ReactDOM.version);

  if (w.__NEXT_DATA__ || doc.getElementById("__next")) {
    add("Next.js", "Framework", w.next?.version || null, w.__NEXT_DATA__ ? "global" : "dom");
  }
  if (w.__NUXT__ || w.$nuxt) {
    add("Nuxt.js", "Framework", w.__NUXT__?.config?.app?.version || null);
  }
  if (w.Vue?.version || w.__VUE__) {
    add("Vue.js", "Framework", w.Vue?.version || null);
  }
  const ngEl = doc.querySelector("[ng-version]");
  if (ngEl) add("Angular", "Framework", ngEl.getAttribute("ng-version"), "dom");
  else if (w.angular?.version?.full) add("AngularJS", "Framework", w.angular.version.full);

  if (w.__svelte || doc.querySelector("[class*='svelte-']")) {
    add("Svelte", "Framework", null, w.__svelte ? "global" : "dom");
  }
  if (w.Alpine?.version) add("Alpine.js", "Framework", w.Alpine.version);
  else if (w.Alpine) add("Alpine.js", "Framework", null);
  if (w.Ember?.VERSION) add("Ember.js", "Framework", w.Ember.VERSION);
  if (w.Backbone?.VERSION) add("Backbone.js", "Framework", w.Backbone.VERSION);
  if (w.___gatsby) add("Gatsby", "Framework", null);
  if (w.__remixContext) add("Remix", "Framework", null);
  if (w.Astro || doc.querySelector("astro-island")) add("Astro", "Framework", null, "dom");
  if (w.htmx?.version) add("htmx", "Framework", w.htmx.version);
  if (w.Turbo) add("Hotwire Turbo", "Framework", null);
  if (w.Stimulus) add("Hotwire Stimulus", "Framework", null);
  if (w.__qwik__ || doc.querySelector("[q\\:container]")) add("Qwik", "Framework", null, "dom");
  if (w.__solid__) add("SolidJS", "Framework", null);
  if (w.Polymer?.version) add("Polymer", "Framework", w.Polymer.version);

  // --- Libraries & UI ---
  if (w.jQuery?.fn?.jquery) add("jQuery", "Library", w.jQuery.fn.jquery);
  if (w.jQuery?.ui?.version) add("jQuery UI", "UI / CSS", w.jQuery.ui.version);
  if (w._?.VERSION && typeof w._.template === "function") {
    add(w._.forEach && w._.debounce ? "Lodash" : "Underscore.js", "Library", w._.VERSION);
  }
  if (w.moment?.version) add("Moment.js", "Library", w.moment.version);
  if (w.dayjs) add("Day.js", "Library", null);
  if (w.d3?.version) add("D3.js", "Library", w.d3.version);
  if (w.THREE?.REVISION) add("Three.js", "Library", `r${w.THREE.REVISION}`);
  if (w.gsap?.version) add("GSAP", "Library", w.gsap.version);
  if (w.Chart?.version) add("Chart.js", "Library", w.Chart.version);
  if (w.echarts?.version) add("Apache ECharts", "Library", w.echarts.version);
  if (w.Highcharts?.version) add("Highcharts", "Library", w.Highcharts.version);
  if (w.axios?.VERSION) add("Axios", "Library", w.axios.VERSION);
  if (w.Swiper) add("Swiper", "UI / CSS", w.Swiper.version || null);
  if (w.bootstrap?.Tooltip?.VERSION) add("Bootstrap", "UI / CSS", w.bootstrap.Tooltip.VERSION);
  else if (doc.querySelector("link[href*='bootstrap'], script[src*='bootstrap']")) {
    add("Bootstrap", "UI / CSS", null, "asset");
  }
  if (w.tailwind || Array.from(doc.querySelectorAll("style")).some((s) => s.textContent?.includes("--tw-"))) {
    add("Tailwind CSS", "UI / CSS", null, w.tailwind ? "global" : "css");
  }
  if (w.Modernizr?._version) add("Modernizr", "Library", w.Modernizr._version);
  if (w.Zepto) add("Zepto", "Library", null);
  if (w.Handlebars?.VERSION) add("Handlebars", "Library", w.Handlebars.VERSION);
  if (w.Lottie || w.bodymovin) add("Lottie", "Library", null);
  if (w.socket || w.io?.version) add("Socket.IO", "Search / AI / Realtime", w.io?.version || null);

  // --- Auth / BaaS / Payments via globals ---
  if (w.Clerk) add("Clerk", "Auth", w.Clerk.version || null);
  if (w.auth0 || w.Auth0) add("Auth0", "Auth", null);
  if (w.firebase?.SDK_VERSION) add("Firebase", "Database / BaaS", w.firebase.SDK_VERSION);
  if (w.supabase) add("Supabase", "Database / BaaS", null);
  if (w.Stripe) add("Stripe", "Payments", null);
  if (w.Razorpay) add("Razorpay", "Payments", null);
  if (w.paypal) add("PayPal", "Payments", null);
  if (w.Paddle) add("Paddle", "Payments", null);

  // --- CMS / Platforms ---
  if (w.Shopify?.theme) add("Shopify", "CMS / Platform", w.Shopify.theme?.schema_version || null);
  if (w.Webflow) add("Webflow", "CMS / Platform", null);
  if (w.wixBiSession || doc.querySelector("meta[name='generator'][content*='Wix']")) {
    add("Wix", "CMS / Platform", null);
  }
  if (doc.querySelector("link[href*='wp-content'], script[src*='wp-includes']")) {
    add("WordPress", "CMS / Platform", null, "dom");
  }
  if (w.Drupal) add("Drupal", "CMS / Platform", w.Drupal.settings?.version || null);
  if (w.Squarespace || w.Static?.SQUARESPACE_CONTEXT) add("Squarespace", "CMS / Platform", null);
  if (doc.querySelector("meta[name='generator'][content*='Ghost']")) add("Ghost", "CMS / Platform", null, "meta");
  if (doc.querySelector("meta[name='generator'][content*='Framer']")) add("Framer", "CMS / Platform", null, "meta");

  // --- Modern browser-native security & agentic surfaces (passive) ---
  if (navigator.modelContext || doc.querySelector("form[toolname], [tool-description]")) {
    add("WebMCP (experimental / draft)", "Other", null, "dom");
  }
  if (w.IdentityCredential || navigator.credentials?.get && w.FedCM) {
    add("FedCM", "Auth", null);
  }
  if (w.PublicKeyCredential) {
    add("WebAuthn / Passkeys", "Auth", null);
  }
  const customEls = Array.from(doc.querySelectorAll("*")).filter((el) => el.tagName.includes("-"));
  const openShadows = customEls.filter((el) => el.shadowRoot).length;
  if (customEls.length && openShadows) {
    add(`Shadow DOM (${openShadows} open)`, "UI / CSS", null, "dom");
  }

  // --- Analytics / Monitoring / Chat ---
  if (w.dataLayer || w.google_tag_manager) add("Google Tag Manager", "Analytics / Monitoring", null);
  if (w.gtag || w.ga) add("Google Analytics", "Analytics / Monitoring", null);
  if (w.fbq) add("Meta Pixel", "Analytics / Monitoring", w.fbq.version || null);
  if (w.hj) add("Hotjar", "Analytics / Monitoring", null);
  if (w.posthog) add("PostHog", "Analytics / Monitoring", w.posthog.LIB_VERSION || null);
  if (w.mixpanel) add("Mixpanel", "Analytics / Monitoring", w.mixpanel._?.version || null);
  if (w.amplitude) add("Amplitude", "Analytics / Monitoring", null);
  if (w.analytics?.VERSION) add("Segment", "Analytics / Monitoring", w.analytics.VERSION);
  if (w.Sentry) add("Sentry", "Analytics / Monitoring", w.Sentry.SDK_VERSION || null);
  if (w.DD_RUM || w.DD_LOGS) add("Datadog RUM", "Analytics / Monitoring", null);
  if (w.Intercom) add("Intercom", "Chat / Support", null);
  if (w.zE || w.Zendesk) add("Zendesk", "Chat / Support", null);
  if (w.$crisp) add("Crisp", "Chat / Support", null);
  if (w.drift) add("Drift", "Chat / Support", null);

  // --- Meta generator tags ---
  for (const meta of doc.querySelectorAll("meta[name='generator'], meta[name='Generator']")) {
    const content = (meta.getAttribute("content") || "").trim();
    if (!content) continue;
    const m = content.match(/^([A-Za-z][A-Za-z0-9.\s-]+?)\s+v?(\d+(?:\.\d+)+)/);
    if (m) add(m[1].trim(), "CMS / Platform", m[2], "meta");
    else add(content, "CMS / Platform", null, "meta");
  }

  // --- Versioned script / stylesheet URLs ---
  const urlPatterns = [
    [/react(?:-dom)?[@/.-](\d+\.\d+\.\d+)/i, "React", "Framework"],
    [/vue[@/.-](\d+\.\d+\.\d+)/i, "Vue.js", "Framework"],
    [/angular[@/.-](\d+\.\d+\.\d+)/i, "Angular", "Framework"],
    [/jquery[@/.-](\d+\.\d+\.\d+)/i, "jQuery", "Library"],
    [/bootstrap[@/.-](\d+\.\d+\.\d+)/i, "Bootstrap", "UI / CSS"],
    [/tailwindcss[@/.-](\d+\.\d+\.\d+)/i, "Tailwind CSS", "UI / CSS"],
    [/lodash[@/.-](\d+\.\d+\.\d+)/i, "Lodash", "Library"],
    [/moment[@/.-](\d+\.\d+\.\d+)/i, "Moment.js", "Library"],
    [/d3[@/.-](\d+\.\d+\.\d+)/i, "D3.js", "Library"],
    [/three[@/.-](\d+\.\d+\.\d+)/i, "Three.js", "Library"],
    [/gsap[@/.-](\d+\.\d+\.\d+)/i, "GSAP", "Library"],
    [/chart\.?js[@/.-](\d+\.\d+\.\d+)/i, "Chart.js", "Library"],
    [/wp-includes\/.*\?ver=([\d.]+)/i, "WordPress", "CMS / Platform"],
    [/axios[@/.-](\d+\.\d+\.\d+)/i, "Axios", "Library"],
    [/alpinejs[@/.-](\d+\.\d+\.\d+)/i, "Alpine.js", "Framework"],
    [/htmx\.org[@/.-](\d+\.\d+\.\d+)/i, "htmx", "Framework"],
    [/swiper[@/.-](\d+\.\d+\.\d+)/i, "Swiper", "UI / CSS"],
    [/socket\.io[@/.-](\d+\.\d+\.\d+)/i, "Socket.IO", "Search / AI / Realtime"]
  ];
  const assetUrls = [
    ...Array.from(doc.scripts).map((s) => s.src),
    ...Array.from(doc.querySelectorAll("link[rel='stylesheet']")).map((l) => l.href)
  ].filter(Boolean);

  for (const url of assetUrls) {
    for (const [re, name, category] of urlPatterns) {
      const m = url.match(re);
      if (m) add(name, category, m[1], "asset");
    }
  }

  return found;
}

const DOMAIN_RULES = [
  // Auth
  [/\.auth0\.com$/i, "Auth0", "Auth"],
  [/\.clerk\.(com|accounts\.dev|services)$/i, "Clerk", "Auth"],
  [/\.okta\.com$|\.oktacdn\.com$/i, "Okta", "Auth"],
  [/\.cognito-idp\./i, "AWS Cognito", "Auth"],
  [/\.kinde\.com$/i, "Kinde", "Auth"],
  [/\.workos\.com$/i, "WorkOS", "Auth"],
  [/\.stytch\.com$/i, "Stytch", "Auth"],
  [/identitytoolkit\.googleapis\.com$/i, "Firebase Auth", "Auth"],
  // Database / BaaS
  [/\.supabase\.(co|in|net)$/i, "Supabase", "Database / BaaS"],
  [/firestore\.googleapis\.com$|\.firebaseio\.com$/i, "Firebase Firestore / RTDB", "Database / BaaS"],
  [/\.convex\.cloud$/i, "Convex", "Database / BaaS"],
  [/\.appwrite\.io$/i, "Appwrite", "Database / BaaS"],
  [/\.upstash\.io$/i, "Upstash Redis", "Database / BaaS"],
  [/data\.mongodb-api\.com$/i, "MongoDB Atlas", "Database / BaaS"],
  [/\.neon\.tech$/i, "Neon Postgres", "Database / BaaS"],
  // Payments
  [/\.stripe\.(com|network)$/i, "Stripe", "Payments"],
  [/\.razorpay\.com$/i, "Razorpay", "Payments"],
  [/\.paypal\.com$|\.paypalobjects\.com$/i, "PayPal", "Payments"],
  [/\.paddle\.com$/i, "Paddle", "Payments"],
  [/\.lemonsqueezy\.com$/i, "Lemon Squeezy", "Payments"],
  // Analytics / Monitoring
  [/googletagmanager\.com$/i, "Google Tag Manager", "Analytics / Monitoring"],
  [/google-analytics\.com$/i, "Google Analytics", "Analytics / Monitoring"],
  [/cdn\.segment\.(com|io)$|api\.segment\.io$/i, "Segment", "Analytics / Monitoring"],
  [/\.mixpanel\.com$/i, "Mixpanel", "Analytics / Monitoring"],
  [/\.amplitude\.com$/i, "Amplitude", "Analytics / Monitoring"],
  [/\.posthog\.com$/i, "PostHog", "Analytics / Monitoring"],
  [/\.hotjar\.com$/i, "Hotjar", "Analytics / Monitoring"],
  [/\.clarity\.ms$/i, "Microsoft Clarity", "Analytics / Monitoring"],
  [/\.sentry\.io$/i, "Sentry", "Analytics / Monitoring"],
  [/datadoghq\.com$/i, "Datadog", "Analytics / Monitoring"],
  [/\.logrocket\.(com|io)$/i, "LogRocket", "Analytics / Monitoring"],
  [/plausible\.io$/i, "Plausible Analytics", "Analytics / Monitoring"],
  // Search / AI / Realtime
  [/\.algolia\.net$|\.algolianet\.com$/i, "Algolia", "Search / AI / Realtime"],
  [/\.pusher\.com$/i, "Pusher", "Search / AI / Realtime"],
  [/\.ably\.io$/i, "Ably", "Search / AI / Realtime"],
  [/\.livekit\.cloud$/i, "LiveKit", "Search / AI / Realtime"],
  [/api\.openai\.com$/i, "OpenAI API", "Search / AI / Realtime"],
  [/api\.anthropic\.com$/i, "Anthropic API", "Search / AI / Realtime"],
  [/generativelanguage\.googleapis\.com$/i, "Google Gemini API", "Search / AI / Realtime"],
  [/api\.cohere\.(ai|com)$/i, "Cohere API", "Search / AI / Realtime"],
  [/api-inference\.huggingface\.co$|\.huggingface\.co$/i, "Hugging Face", "Search / AI / Realtime"],
  [/api\.groq\.com$/i, "Groq API", "Search / AI / Realtime"],
  [/api\.replicate\.com$/i, "Replicate API", "Search / AI / Realtime"],
  [/api\.together\.xyz$/i, "Together AI", "Search / AI / Realtime"],
  [/api\.smith\.langchain\.com$/i, "LangChain / LangSmith", "Search / AI / Realtime"],
  // Chat / Support
  [/\.intercom(cdn)?\.(io|com)$/i, "Intercom", "Chat / Support"],
  [/\.zdassets\.com$|\.zendesk\.com$/i, "Zendesk", "Chat / Support"],
  [/\.crisp\.chat$/i, "Crisp", "Chat / Support"],
  [/\.driftt\.com$/i, "Drift", "Chat / Support"],
  [/\.hs-scripts\.com$|\.hubspot\.com$/i, "HubSpot", "Chat / Support"],
  // CMS / Headless
  [/\.sanity\.io$/i, "Sanity", "CMS / Platform"],
  [/\.ctfassets\.net$|\.contentful\.com$/i, "Contentful", "CMS / Platform"],
  [/\.prismic\.io$/i, "Prismic", "CMS / Platform"],
  [/\.shopify\.com$|\.shopifycdn\.com$/i, "Shopify", "CMS / Platform"],
  [/\.website-files\.com$/i, "Webflow", "CMS / Platform"],
  // Fonts / Media
  [/fonts\.googleapis\.com$|fonts\.gstatic\.com$/i, "Google Fonts", "Fonts / Media"],
  [/use\.typekit\.net$/i, "Adobe Fonts", "Fonts / Media"],
  [/res\.cloudinary\.com$/i, "Cloudinary", "Fonts / Media"],
  [/\.imgix\.net$/i, "imgix", "Fonts / Media"],
  [/\.mux\.com$/i, "Mux Video", "Fonts / Media"],
  // Hosting / CDN
  [/\.cloudfront\.net$/i, "AWS CloudFront", "Hosting / CDN"],
  [/\.amazonaws\.com$/i, "AWS", "Hosting / CDN"],
  [/\.vercel-scripts\.com$|\.vercel-insights\.com$/i, "Vercel", "Hosting / CDN"],
  [/\.cloudflareinsights\.com$|\.challenges\.cloudflare\.com$/i, "Cloudflare", "Hosting / CDN"]
];

function parseNetworkDomains(domains) {
  const out = [];
  for (const host of domains) {
    for (const [re, name, category] of DOMAIN_RULES) {
      if (re.test(host)) out.push({ name, category, version: null, source: "network" });
    }
  }
  return out;
}

const COOKIE_RULES = [
  [/^PHPSESSID$/i, "PHP", "Server / Runtime"],
  [/^JSESSIONID$/i, "Java / Servlet", "Server / Runtime"],
  [/^connect\.sid$/i, "Express.js", "Framework"],
  [/^ASP\.NET_SessionId$/i, "ASP.NET", "Server / Runtime"],
  [/^csrftoken$|^sessionid$/i, "Django (likely)", "Framework"],
  [/^laravel_session$/i, "Laravel", "Framework"],
  [/^_rails_|^_session_id$/i, "Ruby on Rails (likely)", "Framework"],
  [/^__Host-next-auth|^next-auth\.session-token$/i, "NextAuth.js", "Auth"],
  [/^__session$|^__clerk_/i, "Clerk", "Auth"],
  [/^sb-.*-auth-token$/i, "Supabase Auth", "Auth"],
  [/^_shopify_/i, "Shopify", "CMS / Platform"],
  [/^wp-settings-|^wordpress_/i, "WordPress", "CMS / Platform"],
  [/^_ga$|^_gid$/i, "Google Analytics", "Analytics / Monitoring"],
  [/^_fbp$/i, "Meta Pixel", "Analytics / Monitoring"],
  [/^ph_.*_posthog$/i, "PostHog", "Analytics / Monitoring"],
  [/^cf_clearance$|^__cf_bm$/i, "Cloudflare", "Hosting / CDN"]
];

function parseCookies(cookieNames) {
  const out = [];
  for (const cookieName of cookieNames) {
    for (const [re, name, category] of COOKIE_RULES) {
      if (re.test(cookieName)) out.push({ name, category, version: null, source: "cookie" });
    }
  }
  return out;
}

function parseHeaders(headers) {
  const out = [];
  const add = (name, category, version = null) =>
    out.push({ name, category, version: version ? String(version).trim() : null, source: "header" });

  const parseToken = (val) => {
    const m = val.match(/^([A-Za-z][A-Za-z0-9._\s-]+?)(?:\/v?(\d+(?:\.\d+)*))?(?:\s|$|\()/);
    return m ? { name: m[1].trim(), version: m[2] || null } : { name: val.trim(), version: null };
  };

  if (headers.server) {
    const { name, version } = parseToken(headers.server);
    if (/cloudflare|vercel|netlify/i.test(name)) add(name, "Hosting / CDN", version);
    else add(name, "Server / Runtime", version);
  }
  if (headers["x-powered-by"]) {
    const { name, version } = parseToken(headers["x-powered-by"]);
    add(name, "Server / Runtime", version);
  }
  if (headers["x-generator"]) {
    const { name, version } = parseToken(headers["x-generator"]);
    add(name, "CMS / Platform", version);
  }
  if (headers["x-aspnet-version"]) add("ASP.NET", "Server / Runtime", headers["x-aspnet-version"]);
  if (headers["x-aspnetmvc-version"]) add("ASP.NET MVC", "Framework", headers["x-aspnetmvc-version"]);
  if (headers["cf-ray"]) add("Cloudflare", "Hosting / CDN");
  if (headers["x-vercel-id"] || headers["x-vercel-cache"]) add("Vercel", "Hosting / CDN");
  if (headers["x-nf-request-id"]) add("Netlify", "Hosting / CDN");
  if (headers["x-amz-cf-id"] || headers["x-amz-cf-pop"]) add("AWS CloudFront", "Hosting / CDN");
  if (headers["x-fastly-request-id"]) add("Fastly", "Hosting / CDN");
  if (headers["x-akamai-transformed"]) add("Akamai", "Hosting / CDN");
  if (headers["x-sucuri-id"]) add("Sucuri", "Hosting / CDN");
  if (headers["x-litespeed-cache"]) add("LiteSpeed", "Server / Runtime");
  if (headers["x-varnish"]) add("Varnish", "Hosting / CDN");
  if (headers["x-github-request-id"]) add("GitHub Pages", "Hosting / CDN");
  if (headers["x-drupal-cache"] || headers["x-drupal-dynamic-cache"]) add("Drupal", "CMS / Platform");
  if (headers["x-shopify-stage"] || headers["x-shopid"]) add("Shopify", "CMS / Platform");
  if (headers["x-wix-request-id"]) add("Wix", "CMS / Platform");
  if (headers["x-nextjs-cache"] || headers["x-nextjs-matched-path"]) add("Next.js", "Framework");
  if (headers["x-nuxt-cache"]) add("Nuxt.js", "Framework");
  if (headers["x-railway-edge"]) add("Railway", "Hosting / CDN");
  if (headers["fly-request-id"]) add("Fly.io", "Hosting / CDN");
  if (headers["x-render-origin-server"]) add("Render", "Hosting / CDN");
  if (headers["x-turbo-charged-by"]) add(headers["x-turbo-charged-by"], "Server / Runtime");
  if (headers.via && /cloudfront/i.test(headers.via)) add("AWS CloudFront", "Hosting / CDN");
  if (headers.via && /varnish/i.test(headers.via)) add("Varnish", "Hosting / CDN");
  if (headers["set-cookie"]) {
    const names = headers["set-cookie"]
      .split("\n")
      .map((line) => line.split("=")[0]?.trim())
      .filter(Boolean);
    out.push(...parseCookies(names));
  }

  return out;
}

// Merge duplicates, preferring entries that actually found a version number.
function dedupe(items) {
  const map = new Map();
  for (const item of items) {
    const key = item.name.toLowerCase();
    const prev = map.get(key);
    if (!prev || (!prev.version && item.version)) {
      map.set(key, item);
    }
  }
  return Array.from(map.values());
}

const WAF_NAMES = ["Cloudflare", "Akamai", "Fastly", "Sucuri", "AWS CloudFront"];

const NPM_MAP = {
  "react": "react",
  "react dom": "react-dom",
  "next.js": "next",
  "nuxt.js": "nuxt",
  "vue.js": "vue",
  "angular": "@angular/core",
  "angularjs": "angular",
  "jquery": "jquery",
  "jquery ui": "jquery-ui",
  "lodash": "lodash",
  "underscore.js": "underscore",
  "moment.js": "moment",
  "d3.js": "d3",
  "gsap": "gsap",
  "chart.js": "chart.js",
  "axios": "axios",
  "bootstrap": "bootstrap",
  "handlebars": "handlebars",
  "alpine.js": "alpinejs",
  "htmx": "htmx.org",
  "swiper": "swiper",
  "socket.io": "socket.io-client",
  "firebase": "firebase",
  "echarts": "echarts",
  "apache echarts": "echarts",
  "highcharts": "highcharts",
  "ember.js": "ember-source",
  "backbone.js": "backbone"
};

function auditHeadersAndCookies(headers, cookies, isHttps) {
  const issues = [];
  const add = (title, severity, detail) => issues.push({ title, severity, detail });

  if (!headers["content-security-policy"]) {
    add("Missing Content-Security-Policy", "high", "Helps prevent XSS and unauthorized script injection.");
  }
  if (isHttps && !headers["strict-transport-security"]) {
    add("Missing Strict-Transport-Security (HSTS)", "medium", "Browsers may allow downgraded HTTP connections.");
  }
  if (!headers["x-content-type-options"]) {
    add("Missing X-Content-Type-Options", "medium", "Set to `nosniff` to prevent MIME-type sniffing.");
  }
  if (!headers["x-frame-options"] && !/frame-ancestors/i.test(headers["content-security-policy"] || "")) {
    add("Missing clickjacking protection", "medium", "No X-Frame-Options or CSP frame-ancestors directive.");
  }
  if (!headers["referrer-policy"]) {
    add("Missing Referrer-Policy", "medium", "Full URLs may leak in Referer headers.");
  }
  if (!headers["permissions-policy"]) {
    add("Missing Permissions-Policy", "medium", "Browser features (camera, mic, geolocation) aren't restricted.");
  }
  if ((headers["access-control-allow-origin"] || "").trim() === "*") {
    add("Wildcard CORS (Access-Control-Allow-Origin: *)", "medium", "Allows any origin to read this response.");
  }

  const csp = headers["content-security-policy"] || "";
  if (csp && !/require-trusted-types-for\s+'script'/i.test(csp)) {
    add("CSP missing require-trusted-types-for 'script'", "medium", "Trusted Types helps block DOM XSS sinks.");
  }
  if (headers["report-to"] && !headers["reporting-endpoints"]) {
    add("Deprecated Report-To header", "medium", "Migrate to Reporting API v1 (Reporting-Endpoints).");
  }
  if (!headers["cross-origin-opener-policy"]) {
    add("Missing Cross-Origin-Opener-Policy (COOP)", "medium", "Helps isolate browsing context against cross-origin leaks.");
  }
  if (!headers["cross-origin-embedder-policy"]) {
    add("Missing Cross-Origin-Embedder-Policy (COEP)", "medium", "Required for full cross-origin isolation.");
  }

  const sessionRe = /sess|token|auth|sid|jwt|csrf/i;
  for (const c of cookies || []) {
    if (!sessionRe.test(c.name)) continue;
    const missing = [];
    if (isHttps && !c.secure) missing.push("Secure");
    if (!c.httpOnly && !/csrf/i.test(c.name)) missing.push("HttpOnly");
    if (!c.sameSite || c.sameSite === "unspecified" || c.sameSite === "no_restriction") {
      missing.push("SameSite");
    }
    if (missing.length) {
      add(`Cookie "${c.name}" missing ${missing.join(", ")}`, "high", "Auth/session cookies should be protected against theft and CSRF.");
    }
  }

  return issues;
}

async function fetchCves(items) {
  const targets = items
    .filter((t) => t.version && /^\d+\.\d+/.test(t.version) && !/placeholder/i.test(t.version) && NPM_MAP[t.name.toLowerCase()])
    .map((t) => ({ name: t.name, pkg: NPM_MAP[t.name.toLowerCase()], version: t.version }));

  if (!targets.length) return [];

  const settled = await Promise.allSettled(
    targets.map(async (t) => {
      const res = await fetch("https://api.osv.dev/v1/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ package: { ecosystem: "npm", name: t.pkg }, version: t.version })
      });
      if (!res.ok) return [];
      const data = await res.json();
      return (data.vulns || []).slice(0, 8).map((v) => {
        const cve = (v.aliases || []).find((a) => a.startsWith("CVE-")) || v.id;
        return {
          tech: t.name,
          version: t.version,
          id: cve,
          summary: v.summary || "Known vulnerability reported in OSV.",
          url: `https://osv.dev/vulnerability/${encodeURIComponent(v.id)}`
        };
      });
    })
  );

  const vulns = settled.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
  const cveIds = [...new Set(vulns.map((v) => v.id).filter((id) => id.startsWith("CVE-")))];
  if (cveIds.length) {
    try {
      const res = await fetch(`https://api.first.org/data/v1/epss?cve=${encodeURIComponent(cveIds.join(","))}`);
      if (res.ok) {
        const data = await res.json();
        const scores = new Map((data.data || []).map((d) => [d.cve, Number(d.epss)]));
        for (const v of vulns) {
          if (scores.has(v.id)) v.epss = scores.get(v.id);
        }
      }
    } catch {
      // offline-safe: skip EPSS if unreachable
    }
  }
  return vulns.sort((a, b) => (b.epss ?? -1) - (a.epss ?? -1));
}

function renderStack(content, items, wafs, query) {
  const q = query.trim().toLowerCase();
  const visible = q
    ? items.filter((t) => t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q))
    : items;
  document.getElementById("count").textContent = String(visible.length);

  content.innerHTML = "";
  if (wafs.length) {
    const banner = document.createElement("div");
    banner.className = "banner";
    banner.textContent = `WAF / CDN detected (${wafs.join(", ")}). Origin server banners and backend versions may be masked or rewritten.`;
    content.appendChild(banner);
  }

  if (!visible.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = q ? "No matches for filter." : "No technologies detected on this page.";
    content.appendChild(empty);
    return;
  }

  const grouped = new Map();
  for (const cat of CATEGORY_ORDER) grouped.set(cat, []);
  for (const item of visible) {
    const cat = grouped.has(item.category) ? item.category : "Other";
    grouped.get(cat).push(item);
  }

  for (const [cat, list] of grouped) {
    if (!list.length) continue;
    const section = document.createElement("div");
    section.className = "group";

    const label = document.createElement("div");
    label.className = "group-label";
    label.textContent = cat;
    section.appendChild(label);

    for (const tech of list.sort((a, b) => a.name.localeCompare(b.name))) {
      const row = document.createElement("div");
      row.className = "item";

      const left = document.createElement("div");
      const name = document.createElement("span");
      name.className = "name";
      name.textContent = tech.name;
      const src = document.createElement("span");
      src.className = "src";
      src.textContent = tech.source;
      left.append(name, src);

      const ver = document.createElement("span");
      ver.className = tech.version ? "ver" : "ver unknown";
      ver.textContent = tech.version || "detected";

      row.append(left, ver);
      section.appendChild(row);
    }
    content.appendChild(section);
  }

  const note = document.createElement("div");
  note.className = "note";
  note.textContent =
    "Detected from globals, assets, meta tags, HTTP headers, cookies, and network domains.";
  content.appendChild(note);
}

const SENSITIVE_PATHS = [
  { path: "/.git/HEAD", label: "Exposed Git metadata (.git/HEAD)", check: (t) => /^ref:\s*refs\//i.test(t.trim()) },
  { path: "/.svn/entries", label: "Exposed SVN metadata (.svn/entries)", check: (t, ct) => !/text\/html/i.test(ct) && t.trim().length > 0 && t.length < 4096 },
  { path: "/.hg/requires", label: "Exposed Mercurial metadata (.hg/requires)", check: (t, ct) => !/text\/html/i.test(ct) && /revlog|store/i.test(t) },
  { path: "/.DS_Store", label: "Exposed macOS .DS_Store file", check: (t, ct) => !/text\/html/i.test(ct) && t.includes("Bud1") },
  { path: "/.env", label: "Exposed environment file (.env)", check: (t, ct) => !/text\/html/i.test(ct) && /^[A-Z][A-Z0-9_]+=/m.test(t) },
  { path: "/.htaccess", label: "Exposed Apache .htaccess file", check: (t, ct) => !/text\/html/i.test(ct) && /Rewrite|Order|Deny|Options/i.test(t) },
  { path: "/robots.txt", label: "robots.txt present", severity: "info", check: (t) => /User-agent:/i.test(t) },
  { path: "/sitemap.xml", label: "sitemap.xml present", severity: "info", check: (t) => /<urlset|<sitemapindex/i.test(t) },
  { path: "/humans.txt", label: "humans.txt present", severity: "info", check: (t, ct) => !/text\/html/i.test(ct) && t.trim().length > 0 },
  { path: "/security.txt", label: "security.txt present", severity: "pass", check: (t) => /Contact:/i.test(t) },
  { path: "/.well-known/security.txt", label: ".well-known/security.txt present", severity: "pass", check: (t) => /Contact:/i.test(t) }
];

async function checkSensitiveFiles(origin, sameOriginScripts = []) {
  const fileResults = await Promise.allSettled(
    SENSITIVE_PATHS.map(async (item) => {
      const res = await fetch(`${origin}${item.path}`, { cache: "no-store" });
      if (!res.ok) return null;
      const ct = res.headers.get("content-type") || "";
      const text = (await res.text()).slice(0, 4096);
      if (!item.check(text, ct)) return null;
      const severity = item.severity || "high";
      const detail =
        severity === "high"
          ? `Server returned 200 OK with matching signature at ${item.path}. Restrict access in your web server or CDN config. (Contents not stored.)`
          : `Found at ${item.path} (200 OK).`;
      return { title: item.label, severity, detail };
    })
  );

  // Lightweight HEAD check for exposed .js.map source maps (no body downloaded).
  const mapResults = await Promise.allSettled(
    sameOriginScripts.slice(0, 8).map(async (scriptUrl) => {
      const mapUrl = `${scriptUrl.split("?")[0]}.map`;
      const res = await fetch(mapUrl, { method: "HEAD", cache: "no-store" });
      if (!res.ok) return null;
      const ct = res.headers.get("content-type") || "";
      if (/text\/html/i.test(ct)) return null;
      const name = new URL(mapUrl).pathname.split("/").pop() || mapUrl;
      return {
        title: `Exposed source map (${name})`,
        severity: "medium",
        detail: `HEAD returned ${res.status} at ${new URL(mapUrl).pathname}. Disable source maps in production builds.`
      };
    })
  );

  // Check response CORS + credentials posture (note: Chrome forbids custom Origin headers from fetch).
  const corsFindings = [];
  try {
    const corsRes = await fetch(origin, { method: "GET", cache: "no-store" });
    const acao = (corsRes.headers.get("access-control-allow-origin") || "").trim();
    const acac = (corsRes.headers.get("access-control-allow-credentials") || "").trim().toLowerCase();
    if (acao && acao !== "*" && acac === "true") {
      corsFindings.push({
        title: `CORS allows credentials for ${acao}`,
        severity: "medium",
        detail: "Verify the server validates Origin against a strict allowlist rather than reflecting arbitrary origins."
      });
    } else if (acao === "*" && acac === "true") {
      corsFindings.push({
        title: "Invalid CORS: wildcard * with Allow-Credentials: true",
        severity: "high",
        detail: "Remove wildcard or disable credentials."
      });
    }
  } catch {
    // ignore
  }

  return [
    ...fileResults.flatMap((r) => (r.status === "fulfilled" && r.value ? [r.value] : [])),
    ...mapResults.flatMap((r) => (r.status === "fulfilled" && r.value ? [r.value] : [])),
    ...corsFindings
  ];
}

function renderAudit(content, issues, exposureIssues, exposureState, onRunExposure) {
  content.innerHTML = "";

  const bar = document.createElement("div");
  bar.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;";
  const hint = document.createElement("span");
  hint.style.cssText = "font-size:11px;color:var(--muted);";
  hint.textContent =
    exposureState === "running"
      ? "Checking sensitive files..."
      : exposureState === "done"
        ? `Exposure check: ${exposureIssues.filter((i) => i.severity === "high").length} issue(s)`
        : "Opt-in check: .git, .svn, .hg, .DS_Store, .env";
  const btn = document.createElement("button");
  btn.textContent = exposureState === "running" ? "Checking..." : "Check Files";
  btn.disabled = exposureState === "running";
  btn.addEventListener("click", onRunExposure);
  bar.append(hint, btn);
  content.appendChild(bar);

  const all = [...exposureIssues, ...issues];
  if (!all.length) {
    const ok = document.createElement("div");
    ok.className = "audit-item pass";
    ok.innerHTML = `<div class="audit-title"><span>No common header/cookie issues found</span><span class="sev pass">pass</span></div>`;
    content.appendChild(ok);
    return;
  }
  for (const issue of all) {
    const card = document.createElement("div");
    card.className = `audit-item ${issue.severity}`;
    const title = document.createElement("div");
    title.className = "audit-title";
    const t = document.createElement("span");
    t.textContent = issue.title;
    const sev = document.createElement("span");
    sev.className = `sev ${issue.severity}`;
    sev.textContent = issue.severity;
    title.append(t, sev);

    const desc = document.createElement("div");
    desc.className = "audit-desc";
    desc.textContent = issue.detail;

    card.append(title, desc);
    content.appendChild(card);
  }
}

async function fetchInfra(hostname, cachedIp) {
  let ip = cachedIp;
  if (!ip) {
    try {
      const dnsRes = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(hostname)}&type=A`);
      if (dnsRes.ok) {
        const dns = await dnsRes.json();
        ip = (dns.Answer || []).find((a) => a.type === 1)?.data || null;
      }
    } catch {
      // ignore DNS lookup errors
    }
  }
  if (!ip) return null;

  try {
    const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`);
    if (!res.ok) return { ip };
    const data = await res.json();
    if (!data.success) return { ip };
    return {
      ip: data.ip || ip,
      org: data.connection?.org || data.connection?.isp || null,
      asn: data.connection?.asn ? `AS${data.connection.asn}` : null,
      location: [data.city, data.country].filter(Boolean).join(", ") || null
    };
  } catch {
    return { ip };
  }
}

async function fetchDnsSecurity(hostname) {
  const base = getBaseDomain(hostname);
  const query = async (name, type) => {
    try {
      const r = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(name)}&type=${type}`);
      if (!r.ok) return [];
      const j = await r.json();
      return (j.Answer || []).map((a) => String(a.data || "").replace(/^"|"$/g, ""));
    } catch {
      return [];
    }
  };
  const [mx, txt, dmarc, caa] = await Promise.all([
    query(base, "MX"),
    query(base, "TXT"),
    query(`_dmarc.${base}`, "TXT"),
    query(base, "CAA")
  ]);
  const spf = txt.find((t) => /^v=spf1\b/i.test(t)) || null;
  const dmarcRec = dmarc.find((t) => /^v=dmarc1\b/i.test(t)) || null;
  return { base, mx: mx.slice(0, 3), spf, dmarc: dmarcRec, caa: caa.slice(0, 3) };
}

function scanHtmlComments(html) {
  const hits = new Set();
  const re = /<!--([\s\S]{4,240}?)-->/g;
  const interesting = /\b(todo|fixme|hack|bug|api|key|secret|token|password|internal|admin|staging|debug|endpoint)\b/i;
  let m;
  while ((m = re.exec(html || "")) !== null) {
    const body = m[1].replace(/\s+/g, " ").trim();
    if (interesting.test(body)) hits.add(body.slice(0, 140));
  }
  return Array.from(hits).slice(0, 20);
}

async function fetchCtSubdomains(hostname) {
  const base = getBaseDomain(hostname);
  const res = await fetch(`https://crt.sh/?q=${encodeURIComponent(`%.${base}`)}&output=json`);
  if (!res.ok) return [];
  const data = await res.json();
  const set = new Set();
  for (const row of data || []) {
    for (const name of String(row.name_value || "").split("\n")) {
      const n = name.trim().toLowerCase().replace(/^\*\./, "");
      if (n.endsWith(base)) set.add(n);
    }
  }
  return Array.from(set).sort().slice(0, 100);
}

async function inspectTlsViaCdp(tabId) {
  const target = { tabId };
  await chrome.debugger.attach(target, "1.3");
  try {
    await chrome.debugger.sendCommand(target, "Network.enable");
    const details = await new Promise((resolve) => {
      const timer = setTimeout(() => {
        chrome.debugger.onEvent.removeListener(onEvent);
        resolve(null);
      }, 10000);
      const onEvent = (src, method, params) => {
        if (src.tabId !== tabId || method !== "Network.responseReceived") return;
        const sec = params.response?.securityDetails;
        if (!sec) return;
        clearTimeout(timer);
        chrome.debugger.onEvent.removeListener(onEvent);
        resolve(sec);
      };
      chrome.debugger.onEvent.addListener(onEvent);
      chrome.debugger.sendCommand(target, "Page.reload", { ignoreCache: true }).catch(() => {});
    });
    return details;
  } finally {
    await chrome.debugger.detach(target).catch(() => {});
  }
}

function renderInfra(content, infra, headers, port, loading, tlsInfo, tlsState, onInspectTls) {
  content.innerHTML = "";
  if (loading) {
    content.innerHTML = `<div class="empty">Looking up IP & hosting provider...</div>`;
    return;
  }

  const rows = [
    ["IP Address", infra?.ip || "unavailable"],
    ["Hosting / ISP", infra?.org || "unknown"],
    ["ASN", infra?.asn || "unknown"],
    ["Location", infra?.location || "unknown"],
    ["Active Port", port || "443 / 80"],
    ["Server Banner", headers.server || "stripped / hidden"]
  ];

  for (const [label, value] of rows) {
    const row = document.createElement("div");
    row.className = "item";
    const left = document.createElement("span");
    left.className = "name";
    left.textContent = label;
    const right = document.createElement("span");
    right.className = "ver unknown";
    right.textContent = value;
    row.append(left, right);
    content.appendChild(row);
  }

  const dnsRows = [
    ["SPF", infra?.dns?.spf ? "present" : "missing"],
    ["DMARC", infra?.dns?.dmarc ? "present" : "missing"],
    ["CAA", infra?.dns?.caa?.length ? `${infra.dns.caa.length} record(s)` : "missing"],
    ["MX", infra?.dns?.mx?.length ? `${infra.dns.mx.length} record(s)` : "none"]
  ];
  for (const [label, value] of dnsRows) {
    const row = document.createElement("div");
    row.className = "item";
    const left = document.createElement("span");
    left.className = "name";
    left.textContent = label;
    const right = document.createElement("span");
    right.className = value === "missing" ? "ver" : "ver unknown";
    right.textContent = value;
    row.append(left, right);
    content.appendChild(row);
  }

  const tlsGroup = document.createElement("div");
  tlsGroup.className = "group";
  tlsGroup.style.marginTop = "12px";
  const tlsHead = document.createElement("div");
  tlsHead.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:6px;";
  const tlsLabel = document.createElement("div");
  tlsLabel.className = "group-label";
  tlsLabel.style.margin = "0";
  tlsLabel.textContent = "TLS / Certificate (CDP)";
  const tlsBtn = document.createElement("button");
  tlsBtn.textContent = tlsState === "running" ? "Inspecting..." : "Inspect TLS";
  tlsBtn.disabled = tlsState === "running";
  tlsBtn.addEventListener("click", onInspectTls);
  tlsHead.append(tlsLabel, tlsBtn);
  tlsGroup.appendChild(tlsHead);

  if (tlsState === "done" && tlsInfo) {
    const tlsRows = [
      ["Protocol", tlsInfo.protocol || "unknown"],
      ["Key Exchange", tlsInfo.keyExchangeGroup || tlsInfo.keyExchange || "unknown"],
      ["Cipher", tlsInfo.cipher || "unknown"],
      ["Issuer", tlsInfo.issuer || "unknown"],
      ["Subject", tlsInfo.subjectName || "unknown"],
      ["Valid Until", tlsInfo.validTo ? new Date(tlsInfo.validTo * 1000).toISOString().slice(0, 10) : "unknown"]
    ];
    for (const [k, v] of tlsRows) {
      const r = document.createElement("div");
      r.className = "item";
      const l = document.createElement("span");
      l.className = "name";
      l.textContent = k;
      const val = document.createElement("span");
      val.className = k === "Protocol" || /MLKEM/i.test(v) ? "ver" : "ver unknown";
      val.textContent = v;
      r.append(l, val);
      tlsGroup.appendChild(r);
    }
  } else if (tlsState === "error") {
    const msg = document.createElement("div");
    msg.className = "audit-desc";
    msg.textContent = tlsInfo?.error || "Could not capture TLS details (close DevTools if open, or ensure HTTPS).";
    tlsGroup.appendChild(msg);
  } else if (tlsState === "idle") {
    const msg = document.createElement("div");
    msg.className = "audit-desc";
    msg.textContent = "Click Inspect TLS to read exact protocol, PQC key exchange, cipher & cert (briefly reloads tab and detaches).";
    tlsGroup.appendChild(msg);
  }
  content.appendChild(tlsGroup);

  const note = document.createElement("div");
  note.className = "note";
  note.textContent =
    "Open port scanning and arbitrary service enumeration are blocked by Chrome (no raw sockets). For authorized targets, use nmap from a terminal.";
  content.appendChild(note);
}

// Collect inline script text, script URLs, and HTML for passive asset extraction.
function collectPageAssets() {
  const scripts = Array.from(document.scripts);
  const scriptUrls = [...new Set(scripts.map((s) => s.src).filter((u) => /^https?:/.test(u)))];
  const inlineScripts = scripts.filter((s) => !s.src).map((s) => s.textContent || "").join("\n");
  const links = Array.from(document.querySelectorAll("a[href], form[action]"))
    .map((el) => el.getAttribute("href") || el.getAttribute("action") || "")
    .filter(Boolean);
  const origin = location.origin;
  const missingSri = [];
  for (const el of document.querySelectorAll("script[src], link[rel='stylesheet'][href]")) {
    const raw = el.getAttribute("src") || el.getAttribute("href") || "";
    try {
      const u = new URL(raw, origin);
      if (/^https?:$/.test(u.protocol) && u.origin !== origin && !el.getAttribute("integrity")) {
        missingSri.push(u.href);
      }
    } catch {
      // ignore
    }
  }
  return {
    scriptUrls,
    inlineScripts,
    links,
    missingSri: [...new Set(missingSri)].slice(0, 20),
    html: document.documentElement.outerHTML.slice(0, 300000)
  };
}

function getBaseDomain(hostname) {
  const parts = hostname.split(".");
  return parts.length > 2 ? parts.slice(-2).join(".") : hostname;
}

const SECRET_PATTERNS = [
  ["AWS Access Key", /\bAKIA[0-9A-Z]{16}\b/g],
  ["Google API Key", /\bAIza[0-9A-Za-z\-_]{35}\b/g],
  ["Stripe Key", /\b(?:sk|pk)_(?:live|test)_[0-9A-Za-z]{20,}\b/g],
  ["GitHub Token", /\bgh[pousr]_[0-9A-Za-z]{36}\b/g],
  ["Slack Token", /\bxox[baprs]-[0-9A-Za-z\-]{10,}\b/g],
  ["OpenAI Key", /\bsk-(?:proj-)?[0-9A-Za-z\-_]{32,}\b/g],
  ["Anthropic Key", /\bsk-ant-[0-9A-Za-z\-_]{24,}\b/g],
  ["Hugging Face Token", /\bhf_[0-9A-Za-z]{24,}\b/g],
  ["Groq API Key", /\bgsk_[0-9A-Za-z]{24,}\b/g],
  ["JWT Token", /\beyJ[A-Za-z0-9\-_]{10,}\.eyJ[A-Za-z0-9\-_]{10,}\.[A-Za-z0-9\-_]{10,}\b/g]
];

// Lightweight Shannon entropy check to cut low-entropy secret false positives.
function shannonEntropy(str) {
  if (!str) return 0;
  const freq = {};
  for (const ch of str) freq[ch] = (freq[ch] || 0) + 1;
  let h = 0;
  for (const k in freq) {
    const p = freq[k] / str.length;
    h -= p * Math.log2(p);
  }
  return h;
}

function extractArtifacts(blobs, hostname, rawLinks = [], pageOrigin = "") {
  const endpoints = new Set();
  const subdomains = new Set();
  const params = new Set();
  const secrets = new Set();
  const hyperlinks = new Set();
  const externalDomains = new Set();
  const baseDomain = getBaseDomain(hostname);
  const subRe = new RegExp(`\\b([a-z0-9][a-z0-9.-]*\\.${baseDomain.replace(/\./g, "\\.")})\\b`, "gi");
  const pathRe = /["'`](\/(?:api|v[0-9]+|graphql|rest|auth|oauth|admin|internal|webhook)[a-zA-Z0-9_\-./{}:?&=%]*)["'`]/g;
  const paramRe = /[?&]([a-zA-Z_][a-zA-Z0-9_\-]{1,32})=/g;

  for (const href of rawLinks) {
    try {
      const resolved = new URL(href, pageOrigin);
      if (!/^https?:$/.test(resolved.protocol)) continue;
      hyperlinks.add(resolved.href);
      if (resolved.hostname.toLowerCase() !== hostname.toLowerCase()) {
        externalDomains.add(resolved.hostname.toLowerCase());
      }
    } catch {
      // ignore invalid URLs
    }
  }

  for (const text of blobs) {
    if (!text) continue;
    for (const m of text.matchAll(pathRe)) endpoints.add(m[1]);
    for (const m of text.matchAll(subRe)) subdomains.add(m[1].toLowerCase());
    for (const m of text.matchAll(paramRe)) params.add(m[1]);
    for (const [label, re] of SECRET_PATTERNS) {
      for (const m of text.matchAll(re)) {
        const val = m[0];
        if (shannonEntropy(val) < 3.2) continue; // skip placeholder/repeated strings
        secrets.add(`${label}: ${val.slice(0, 10)}...${val.slice(-4)}`);
      }
    }
  }

  return {
    endpoints: Array.from(endpoints).sort().slice(0, 60),
    subdomains: Array.from(subdomains).sort().slice(0, 40),
    params: Array.from(params).sort().slice(0, 50),
    secrets: Array.from(secrets).sort().slice(0, 30),
    externalDomains: Array.from(externalDomains).sort(),
    hyperlinks: Array.from(hyperlinks).sort()
  };
}

// Minimal pure-JS ZIP (STORE method) with CRC32 so we need zero dependencies.
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[i] = c >>> 0;
  }
  return t;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function buildZip(files) {
  const enc = new TextEncoder();
  const parts = [];
  const central = [];
  let offset = 0;

  for (const file of files) {
    const nameBytes = enc.encode(file.name);
    const data = enc.encode(file.content);
    const crc = crc32(data);

    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(8, 0, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, nameBytes.length, true);
    parts.push(new Uint8Array(local.buffer), nameBytes, data);

    const cd = new DataView(new ArrayBuffer(46));
    cd.setUint32(0, 0x02014b50, true);
    cd.setUint16(4, 20, true);
    cd.setUint16(6, 20, true);
    cd.setUint32(16, crc, true);
    cd.setUint32(20, data.length, true);
    cd.setUint32(24, data.length, true);
    cd.setUint16(28, nameBytes.length, true);
    cd.setUint32(42, offset, true);
    central.push(new Uint8Array(cd.buffer), nameBytes);

    offset += 30 + nameBytes.length + data.length;
  }

  const cdSize = central.reduce((s, a) => s + a.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, cdSize, true);
  end.setUint32(16, offset, true);

  return new Blob([...parts, ...central, new Uint8Array(end.buffer)], { type: "application/zip" });
}

function extractSpaRoutes(blobs) {
  const routes = new Set();
  const routeRe = /(?:path|to|route|href|pathname)\s*[:=]\s*["'`](\/[a-zA-Z0-9_\-/:*.\[\]]*)["'`]|(?:navigate|router\.push|history\.pushState)\s*\(\s*(?:[^,]*,\s*[^,]*,\s*)?["'`](\/[a-zA-Z0-9_\-/:*.\[\]]*)["'`]/g;
  for (const text of blobs) {
    if (!text) continue;
    for (const m of text.matchAll(routeRe)) {
      const r = m[1] || m[2];
      if (!r || r.length > 100 || /\.(?:js|css|png|jpg|jpeg|svg|webp|woff2?|ico|map)$/i.test(r)) continue;
      routes.add(r);
    }
  }
  return Array.from(routes).sort().slice(0, 80);
}

// Same-origin opt-in BFS crawl (capped for safety & popup responsiveness).
async function crawlSameOrigin(startUrl, maxPages = 15, maxDepth = 2) {
  const origin = new URL(startUrl).origin;
  const visited = new Set([startUrl]);
  const queue = [{ url: startUrl, depth: 0 }];
  const foundLinks = new Set();
  const blobs = [];

  while (queue.length && visited.size <= maxPages) {
    const { url, depth } = queue.shift();
    try {
      const res = await fetch(url);
      if (!res.ok) continue;
      const ct = res.headers.get("content-type") || "";
      if (!/text\/html/i.test(ct)) continue;
      const html = await res.text();
      blobs.push(html.slice(0, 200000));

      const doc = new DOMParser().parseFromString(html, "text/html");
      for (const el of doc.querySelectorAll("a[href]")) {
        const raw = el.getAttribute("href");
        if (!raw) continue;
        try {
          const resolved = new URL(raw, url);
          if (!/^https?:$/.test(resolved.protocol)) continue;
          resolved.hash = "";
          foundLinks.add(resolved.href);
          if (
            depth < maxDepth &&
            resolved.origin === origin &&
            !visited.has(resolved.href) &&
            visited.size < maxPages
          ) {
            visited.add(resolved.href);
            queue.push({ url: resolved.href, depth: depth + 1 });
          }
        } catch {
          // ignore malformed URLs
        }
      }
    } catch {
      // ignore fetch errors
    }
  }

  return { pagesVisited: visited.size, links: Array.from(foundLinks), blobs };
}

const LEGACY_CRYPTO_PATTERNS = [
  ["Legacy hash: MD5", /\b(?:CryptoJS\.MD5|md5\s*\(|createHash\(\s*["'`]md5["'`]\))/gi],
  ["Legacy hash: SHA-1", /\b(?:CryptoJS\.SHA1|sha1\s*\(|["'`]SHA-1["'`]|createHash\(\s*["'`]sha1["'`]\))/gi],
  ["Legacy cipher: DES / 3DES", /\b(?:CryptoJS\.(?:Triple)?DES|DES-CBC|des-ede3)/gi],
  ["Legacy cipher: RC4", /\b(?:CryptoJS\.RC4|createCipheriv\(\s*["'`]rc4["'`]\))/gi],
  ["Weak RNG: Math.random() in security context", /\b(?:token|nonce|otp|csrf|session)[a-zA-Z0-9_]*\s*[:=][^;\n]{0,80}Math\.random\s*\(/gi],
  ["Static/literal IV in Web Crypto", /\biv\s*:\s*new\s+Uint8Array\s*\(\s*\[/gi],
  ["Raw key import in Web Crypto", /crypto\.subtle\.importKey\s*\(\s*["'`]raw["'`]/gi]
];

function scanLegacyCrypto(blobs) {
  const hits = new Set();
  for (const text of blobs) {
    if (!text) continue;
    for (const [label, re] of LEGACY_CRYPTO_PATTERNS) {
      if (re.test(text)) hits.add(label);
      re.lastIndex = 0;
    }
  }
  return Array.from(hits).sort();
}

const LLM_SURFACE_PATTERNS = [
  ["LLM output sink (dangerouslySetInnerHTML)", /dangerouslySetInnerHTML[^;\n]{0,120}(?:chat|message|completion|assistant|reply|llm|markdown)/gi],
  ["LLM output sink (innerHTML)", /\.innerHTML\s*=\s*[^;\n]{0,100}(?:chat|message|completion|assistant|reply|llm)/gi],
  ["LLM output sink (v-html)", /v-html\s*=\s*["'][^"']*(?:chat|message|completion|assistant|reply|llm)/gi],
  ["Dynamic code exec near LLM var", /\b(?:eval|new\s+Function)\s*\([^)\n]{0,100}(?:chat|message|completion|assistant|llm|prompt)/gi],
  ["Client-side system prompt", /\b(?:systemPrompt|system_prompt)\s*[:=]\s*["'`][^"'`]{12,}/gi],
  ["LLM tool/function schema in bundle", /\binputSchema\s*:\s*\{[^}]{0,120}type\s*:\s*["'`]object["'`]/gi],
  ["MCP-over-HTTP / SSE endpoint", /["'`](\/(?:mcp|sse|v1\/messages)(?:\/[a-zA-Z0-9_\-]*)?)["'`]|text\/event-stream/gi],
  ["WebSocket endpoint (wss://)", /\bwss:\/\/[a-zA-Z0-9.\-/:_]+/gi],
  ["Server-Sent Events (EventSource)", /\bnew\s+EventSource\s*\(/g]
];

function scanLlmSurface(blobs) {
  const hits = new Set();
  for (const text of blobs) {
    if (!text) continue;
    for (const [label, re] of LLM_SURFACE_PATTERNS) {
      if (re.test(text)) hits.add(label);
      re.lastIndex = 0;
    }
  }
  return Array.from(hits).sort();
}

function scanPostMessage(blobs) {
  const hits = new Set();
  const re = /(?:addEventListener\s*\(\s*["'`]message["'`]|\.onmessage\s*=)/g;
  for (const text of blobs) {
    if (!text) continue;
    let m;
    while ((m = re.exec(text)) !== null) {
      const snippet = text.slice(m.index, m.index + 500);
      if (!/\.origin\b/.test(snippet)) {
        hits.add("postMessage handler missing .origin check");
      } else {
        if (/\.origin\.(?:includes|indexOf|endsWith)\s*\(/.test(snippet)) {
          hits.add("Weak postMessage origin check (.includes/.indexOf/.endsWith)");
        }
        if (/\.origin\s*===?\s*(?:window|self|top)\.origin/.test(snippet)) {
          hits.add("postMessage compares against window.origin (sandbox null-origin risk)");
        }
      }
      if (/(?:\.innerHTML\s*=|\beval\s*\(|new\s+Function\s*\(|location\.href\s*=)/.test(snippet)) {
        hits.add("postMessage handler flows into dangerous sink (innerHTML/eval/location.href)");
      }
    }
    re.lastIndex = 0;
  }
  return Array.from(hits).sort();
}

function renderRecon(content, recon, jsFiles, host, loading, crawlState, onCrawl) {
  content.innerHTML = "";
  if (loading) {
    content.innerHTML = `<div class="empty">Parsing HTML, DOM & loaded JS files...</div>`;
    return;
  }

  const bar = document.createElement("div");
  bar.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:6px;";
  const info = document.createElement("span");
  info.style.cssText = "font-size:11px;color:var(--muted);";
  info.textContent =
    crawlState === "running"
      ? "Crawling site..."
      : `${jsFiles.length} JS file(s)`;
  const actions = document.createElement("div");
  actions.style.cssText = "display:flex;gap:6px;";
  const crawlBtn = document.createElement("button");
  crawlBtn.textContent = crawlState === "running" ? "Crawling..." : "Crawl Site";
  crawlBtn.disabled = crawlState === "running";
  crawlBtn.addEventListener("click", onCrawl);
  const dlBtn = document.createElement("button");
  dlBtn.textContent = "Download JS (.zip)";
  dlBtn.disabled = !jsFiles.length;
  dlBtn.addEventListener("click", () => {
    const blob = buildZip(jsFiles);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${host.replace(/[^a-z0-9.-]/gi, "_")}-js.zip`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  actions.append(crawlBtn, dlBtn);
  bar.append(info, actions);
  content.appendChild(bar);

  const sections = [
    ["Potential Secrets / Keys", recon.secrets, "high"],
    ["Crypto Hygiene / Legacy Crypto", recon.cryptoIssues || [], "high"],
    ["LLM / AI Surface Checks", recon.llmIssues || [], "high"],
    ["postMessage Auditor", recon.postMessageIssues || [], "high"],
    ["HTML Comments (Dev Leaks)", recon.htmlComments || [], ""],
    ["CT Subdomains (crt.sh)", recon.ctSubdomains || [], ""],
    ["SPA Routes (from JS)", recon.spaRoutes || [], ""],
    ["API Endpoints / Paths", recon.endpoints, ""],
    ["Subdomains", recon.subdomains, ""],
    ["Parameters", recon.params, ""],
    ["External Domains", recon.externalDomains || [], ""],
    ["Hyperlinks", (recon.hyperlinks || []).slice(0, 100), ""]
  ];

  let any = false;
  for (const [label, list, cls] of sections) {
    if (!list.length) continue;
    any = true;
    const group = document.createElement("div");
    group.className = "group";
    const gl = document.createElement("div");
    gl.className = "group-label";
    gl.textContent = `${label} (${list.length})`;
    group.appendChild(gl);
    for (const val of list) {
      const card = document.createElement("div");
      card.className = cls ? `audit-item ${cls}` : "item";
      card.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:6px;word-break:break-all;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;";
      const txt = document.createElement("span");
      txt.style.cssText = "min-width:0;overflow-wrap:anywhere;flex:1;";
      txt.textContent = val;
      card.appendChild(txt);
      if (label === "Potential Secrets / Keys") {
        const cp = document.createElement("button");
        cp.textContent = "Copy";
        cp.style.flexShrink = "0";
        cp.addEventListener("click", async () => {
          await navigator.clipboard.writeText(val);
          cp.textContent = "OK";
          setTimeout(() => (cp.textContent = "Copy"), 1000);
        });
        card.appendChild(cp);
      }
      group.appendChild(card);
    }
    content.appendChild(group);
  }

  if (!any) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "No hidden paths, subdomains, params, or secrets spotted.";
    content.appendChild(empty);
  }
}

function cookiesToNetscape(list) {
  const lines = ["# Netscape HTTP Cookie File"];
  for (const c of list) {
    const includeSub = c.domain?.startsWith(".") ? "TRUE" : "FALSE";
    const secure = c.secure ? "TRUE" : "FALSE";
    const exp = c.expirationDate ? Math.floor(c.expirationDate) : 0;
    lines.push([c.domain || "", includeSub, c.path || "/", secure, exp, c.name, c.value].join("\t"));
  }
  return lines.join("\n");
}

function parseNetscapeCookies(text) {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => l.split("\t"))
    .filter((p) => p.length >= 7)
    .map(([domain, , path, secure, exp, name, value]) => ({
      domain,
      path: path || "/",
      secure: secure === "TRUE",
      expirationDate: Number(exp) || undefined,
      name,
      value
    }));
}

function renderCookies(content, cookies, tabUrl, query, protectedSet, refreshCookies) {
  content.innerHTML = "";

  const bar = document.createElement("div");
  bar.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;";
  const addBtn = document.createElement("button");
  addBtn.textContent = "+ Add";
  addBtn.addEventListener("click", async () => {
    const name = prompt("Cookie name:");
    if (!name) return;
    const value = prompt("Cookie value:", "") ?? "";
    await chrome.cookies.set({ url: tabUrl, name: name.trim(), value, path: "/" });
    await refreshCookies();
  });
  const expJson = document.createElement("button");
  expJson.textContent = "Export JSON";
  expJson.addEventListener("click", () => navigator.clipboard.writeText(JSON.stringify(cookies, null, 2)));
  const expNs = document.createElement("button");
  expNs.textContent = "Export Netscape";
  expNs.addEventListener("click", () => navigator.clipboard.writeText(cookiesToNetscape(cookies)));
  const impBtn = document.createElement("button");
  impBtn.textContent = "Import";
  impBtn.addEventListener("click", async () => {
    const raw = prompt("Paste JSON array or Netscape cookie text:");
    if (!raw?.trim()) return;
    let list = [];
    try {
      list = raw.trim().startsWith("[") ? JSON.parse(raw) : parseNetscapeCookies(raw);
    } catch {
      alert("Invalid JSON or Netscape format.");
      return;
    }
    for (const c of list) {
      if (!c?.name) continue;
      await chrome.cookies.set({
        url: tabUrl,
        name: c.name,
        value: String(c.value ?? ""),
        path: c.path || "/",
        secure: Boolean(c.secure),
        httpOnly: Boolean(c.httpOnly),
        expirationDate: c.expirationDate
      });
    }
    await refreshCookies();
  });
  bar.append(addBtn, expJson, expNs, impBtn);
  content.appendChild(bar);

  const q = query.trim().toLowerCase();
  const visible = q
    ? cookies.filter((c) => c.name.toLowerCase().includes(q) || String(c.value).toLowerCase().includes(q))
    : cookies;

  if (!visible.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = q ? "No cookies match filter." : "No cookies for this tab.";
    content.appendChild(empty);
    return;
  }

  for (const c of visible.sort((a, b) => a.name.localeCompare(b.name))) {
    const isProtected = protectedSet.has(c.name);
    const card = document.createElement("div");
    card.className = "audit-item" + (isProtected ? " pass" : "");

    const head = document.createElement("div");
    head.className = "audit-title";
    const name = document.createElement("span");
    name.textContent = `${isProtected ? "🔒 " : ""}${c.name}`;
    const btns = document.createElement("div");
    btns.style.cssText = "display:flex;gap:4px;";

    const copyC = document.createElement("button");
    copyC.textContent = "Copy";
    copyC.addEventListener("click", async () => {
      await navigator.clipboard.writeText(`${c.name}=${c.value}`);
      copyC.textContent = "OK";
      setTimeout(() => (copyC.textContent = "Copy"), 1000);
    });

    const lockBtn = document.createElement("button");
    lockBtn.textContent = isProtected ? "Unlock" : "Protect";
    lockBtn.addEventListener("click", () => {
      if (isProtected) protectedSet.delete(c.name);
      else protectedSet.add(c.name);
      refreshCookies();
    });

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.disabled = isProtected;
    editBtn.addEventListener("click", async () => {
      const val = prompt(`New value for "${c.name}":`, c.value);
      if (val === null) return;
      await chrome.cookies.set({
        url: tabUrl,
        name: c.name,
        value: val,
        path: c.path || "/",
        secure: c.secure,
        httpOnly: c.httpOnly,
        expirationDate: c.expirationDate
      });
      await refreshCookies();
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "Del";
    delBtn.disabled = isProtected;
    delBtn.addEventListener("click", async () => {
      await chrome.cookies.remove({ url: tabUrl, name: c.name });
      await refreshCookies();
    });

    btns.append(copyC, lockBtn, editBtn, delBtn);
    head.append(name, btns);

    const val = document.createElement("div");
    val.className = "audit-desc";
    val.style.cssText = "word-break:break-all;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;";
    val.textContent = `${c.value.slice(0, 120)}${c.value.length > 120 ? "…" : ""}`;

    card.append(head, val);
    content.appendChild(card);
  }
}

async function readPageStorage(tabId) {
  try {
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId },
      func: async () => {
        const dump = (st) => {
          const out = [];
          for (let i = 0; i < st.length; i++) {
            const k = st.key(i);
            out.push([k, st.getItem(k) ?? ""]);
          }
          return out.sort((a, b) => a[0].localeCompare(b[0]));
        };
        let idb = [];
        try {
          if (indexedDB?.databases) {
            const dbs = await indexedDB.databases();
            idb = dbs.map((d) => ({ name: d.name || "(unnamed)", version: d.version }));
          }
        } catch {
          // ignore IDB errors
        }
        return { localStorage: dump(localStorage), sessionStorage: dump(sessionStorage), indexedDB: idb };
      }
    });
    return result || { localStorage: [], sessionStorage: [], indexedDB: [] };
  } catch {
    return { localStorage: [], sessionStorage: [], indexedDB: [] };
  }
}

async function mutateWebStorage(tabId, area, action, key, value) {
  await chrome.scripting.executeScript({
    target: { tabId },
    args: [area, action, key, value],
    func: (areaName, op, k, v) => {
      const st = areaName === "session" ? sessionStorage : localStorage;
      if (op === "set") st.setItem(k, v);
      else if (op === "del") st.removeItem(k);
    }
  });
}

function renderStorage(content, storage, tabId, tabUrl, host, cookies, refreshStorage, refreshCookies) {
  content.innerHTML = "";
  const jwtRe = /\beyJ[A-Za-z0-9\-_]{10,}\.eyJ[A-Za-z0-9\-_]{10,}\.[A-Za-z0-9\-_]{10,}\b/;

  // --- Session Snapshots (cookies + localStorage + sessionStorage) ---
  const snapGroup = document.createElement("div");
  snapGroup.className = "group";
  const snapHead = document.createElement("div");
  snapHead.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:6px;";
  const snapLabel = document.createElement("div");
  snapLabel.className = "group-label";
  snapLabel.style.margin = "0";
  snapLabel.textContent = "Session Snapshots";
  const saveSnapBtn = document.createElement("button");
  saveSnapBtn.textContent = "+ Save";
  const expSnapBtn = document.createElement("button");
  expSnapBtn.textContent = "Export";
  const impSnapBtn = document.createElement("button");
  impSnapBtn.textContent = "Import";
  const snapKey = `peel_snaps_${host}`;
  const snapList = document.createElement("div");

  expSnapBtn.addEventListener("click", async () => {
    const data = await chrome.storage.local.get(snapKey);
    await navigator.clipboard.writeText(JSON.stringify(data[snapKey] || [], null, 2));
    expSnapBtn.textContent = "Copied!";
    setTimeout(() => (expSnapBtn.textContent = "Export"), 1200);
  });

  impSnapBtn.addEventListener("click", async () => {
    const raw = prompt("Paste exported snapshots JSON array:");
    if (!raw?.trim()) return;
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) throw new Error("Not an array");
      const data = await chrome.storage.local.get(snapKey);
      const merged = [...(data[snapKey] || []), ...parsed.filter((s) => s?.name && Array.isArray(s.cookies))];
      await chrome.storage.local.set({ [snapKey]: merged });
      renderSnaps();
    } catch {
      alert("Invalid snapshots JSON.");
    }
  });

  const renderSnaps = async () => {
    const data = await chrome.storage.local.get(snapKey);
    const snaps = data[snapKey] || [];
    snapList.innerHTML = "";
    if (!snaps.length) {
      const empty = document.createElement("div");
      empty.className = "audit-desc";
      empty.textContent = "No snapshots saved for this host.";
      snapList.appendChild(empty);
      return;
    }
    for (let i = 0; i < snaps.length; i++) {
      const s = snaps[i];
      const card = document.createElement("div");
      card.className = "item";
      const left = document.createElement("div");
      const name = document.createElement("div");
      name.className = "name";
      name.textContent = s.name;
      const meta = document.createElement("div");
      meta.className = "audit-desc";
      meta.textContent = `${s.cookies.length}c · ${s.localStorage.length}ls · ${s.sessionStorage.length}ss`;
      left.append(name, meta);

      const btns = document.createElement("div");
      btns.style.cssText = "display:flex;gap:4px;";
      const restoreBtn = document.createElement("button");
      restoreBtn.textContent = "Load";
      restoreBtn.addEventListener("click", async () => {
        for (const c of s.cookies) {
          await chrome.cookies.set({
            url: tabUrl,
            name: c.name,
            value: String(c.value ?? ""),
            path: c.path || "/",
            secure: Boolean(c.secure),
            httpOnly: Boolean(c.httpOnly),
            expirationDate: c.expirationDate
          });
        }
        await chrome.scripting.executeScript({
          target: { tabId },
          args: [s.localStorage, s.sessionStorage],
          func: (ls, ss) => {
            localStorage.clear();
            for (const [k, v] of ls) localStorage.setItem(k, v);
            sessionStorage.clear();
            for (const [k, v] of ss) sessionStorage.setItem(k, v);
          }
        });
        await refreshCookies();
        await refreshStorage();
      });
      const delBtn = document.createElement("button");
      delBtn.textContent = "Del";
      delBtn.addEventListener("click", async () => {
        snaps.splice(i, 1);
        await chrome.storage.local.set({ [snapKey]: snaps });
        renderSnaps();
      });
      btns.append(restoreBtn, delBtn);
      card.append(left, btns);
      snapList.appendChild(card);
    }
  };

  saveSnapBtn.addEventListener("click", async () => {
    const name = prompt("Snapshot name (e.g. Admin, User B):");
    if (!name?.trim()) return;
    const data = await chrome.storage.local.get(snapKey);
    const snaps = data[snapKey] || [];
    snaps.push({
      name: name.trim(),
      savedAt: new Date().toISOString(),
      cookies: cookies.map((c) => ({
        name: c.name, value: c.value, path: c.path, secure: c.secure,
        httpOnly: c.httpOnly, expirationDate: c.expirationDate
      })),
      localStorage: storage.localStorage,
      sessionStorage: storage.sessionStorage
    });
    await chrome.storage.local.set({ [snapKey]: snaps });
    renderSnaps();
  });

  const snapBtns = document.createElement("div");
  snapBtns.style.cssText = "display:flex;gap:4px;";
  snapBtns.append(saveSnapBtn, expSnapBtn, impSnapBtn);
  snapHead.append(snapLabel, snapBtns);
  snapGroup.append(snapHead, snapList);
  content.appendChild(snapGroup);
  renderSnaps();

  const renderArea = (title, areaKey, entries) => {
    const group = document.createElement("div");
    group.className = "group";
    const head = document.createElement("div");
    head.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;";
    const gl = document.createElement("div");
    gl.className = "group-label";
    gl.style.margin = "0";
    gl.textContent = `${title} (${entries.length})`;
    const addBtn = document.createElement("button");
    addBtn.textContent = "+ Add";
    addBtn.addEventListener("click", async () => {
      const k = prompt(`New ${title} key:`);
      if (!k) return;
      const v = prompt(`Value for "${k}":`, "") ?? "";
      await mutateWebStorage(tabId, areaKey, "set", k, v);
      await refreshStorage();
    });
    head.append(gl, addBtn);
    group.appendChild(head);

    if (!entries.length) {
      const empty = document.createElement("div");
      empty.className = "audit-desc";
      empty.textContent = "Empty";
      group.appendChild(empty);
    } else {
      for (const [k, v] of entries) {
        const isJwt = jwtRe.test(v);
        const card = document.createElement("div");
        card.className = isJwt ? "audit-item high" : "audit-item";

        const row = document.createElement("div");
        row.className = "audit-title";
        const name = document.createElement("span");
        name.textContent = `${isJwt ? "JWT · " : ""}${k}`;
        const btns = document.createElement("div");
        btns.style.cssText = "display:flex;gap:4px;";
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", async () => {
          const nv = prompt(`Edit "${k}":`, v);
          if (nv === null) return;
          await mutateWebStorage(tabId, areaKey, "set", k, nv);
          await refreshStorage();
        });
        const delBtn = document.createElement("button");
        delBtn.textContent = "Del";
        delBtn.addEventListener("click", async () => {
          await mutateWebStorage(tabId, areaKey, "del", k, "");
          await refreshStorage();
        });
        btns.append(editBtn, delBtn);
        row.append(name, btns);

        const desc = document.createElement("div");
        desc.className = "audit-desc";
        desc.style.cssText = "word-break:break-all;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;";
        desc.textContent = `${v.slice(0, 140)}${v.length > 140 ? "…" : ""}`;
        card.append(row, desc);
        group.appendChild(card);
      }
    }
    content.appendChild(group);
  };

  renderArea("localStorage", "local", storage.localStorage);
  renderArea("sessionStorage", "session", storage.sessionStorage);

  const idbGroup = document.createElement("div");
  idbGroup.className = "group";
  const idbLabel = document.createElement("div");
  idbLabel.className = "group-label";
  idbLabel.textContent = `IndexedDB (${storage.indexedDB.length})`;
  idbGroup.appendChild(idbLabel);
  if (!storage.indexedDB.length) {
    const empty = document.createElement("div");
    empty.className = "audit-desc";
    empty.textContent = "No databases detected.";
    idbGroup.appendChild(empty);
  } else {
    for (const db of storage.indexedDB) {
      const row = document.createElement("div");
      row.className = "item";
      const left = document.createElement("span");
      left.className = "name";
      left.textContent = db.name;
      const right = document.createElement("span");
      right.className = "ver unknown";
      right.textContent = `v${db.version}`;
      row.append(left, right);
      idbGroup.appendChild(row);
    }
  }
  content.appendChild(idbGroup);
}

function buildMarkdownReport({ host, url, activePort, infra, tls, qa, routeLog, wafs, stack, audit, exposure, cves, recon, cookies, storage }) {
  const lines = [
    `# peel Report: ${host}`,
    `- **URL:** ${url}`,
    `- **Generated:** ${new Date().toISOString()}`,
    `- **Active Port:** ${activePort}`,
    wafs.length ? `- **WAF / CDN Warning:** ${wafs.join(", ")} detected (origin banners may be masked)` : "",
    "",
    "## Infrastructure",
    `- **IP:** ${infra?.ip || "unavailable"}`,
    `- **Hosting / ISP:** ${infra?.org || "unknown"}`,
    `- **ASN:** ${infra?.asn || "unknown"}`,
    `- **Location:** ${infra?.location || "unknown"}`,
    "",
    `## Tech Stack (${stack.length})`,
    ...(stack.length
      ? stack.map((t) => `- **${t.name}** — ${t.version || "detected"} _(${t.category}, ${t.source})_`)
      : ["- None detected."]),
    "",
    `## Security Audit & Exposure (${audit.length + exposure.length})`,
    ...(audit.length + exposure.length
      ? [...exposure, ...audit].map((i) => `- **[${i.severity.toUpperCase()}]** ${i.title} — ${i.detail}`)
      : ["- No common issues found."]),
    "",
    `## Known CVEs / Advisories (${cves.length})`,
    ...(cves.length
      ? cves.map((c) => `- **${c.id}** (${c.tech} ${c.version}) — ${c.summary} — ${c.url}`)
      : ["- None found for detected npm versions."]),
    "",
    "## Crypto-Readiness Badge",
    recon.cryptoIssues?.length
      ? `- **Status:** Needs Review (${recon.cryptoIssues.length} legacy pattern(s) detected)`
      : "- **Status:** Clean (no legacy client-side crypto patterns detected)",
    ...(recon.cryptoIssues?.length ? recon.cryptoIssues.map((c) => `- \`${c}\``) : []),
    "",
    "## Passive Assets & Recon",
    `### Potential Secrets / Keys (${recon.secrets?.length || 0})`,
    ...(recon.secrets?.length ? recon.secrets.map((s) => `- \`${s}\``) : ["- None."]),
    `### SPA Routes (${recon.spaRoutes?.length || 0})`,
    ...(recon.spaRoutes?.length ? recon.spaRoutes.map((r) => `- \`${r}\``) : ["- None."]),
    `### API Endpoints / Paths (${recon.endpoints?.length || 0})`,
    ...(recon.endpoints?.length ? recon.endpoints.map((e) => `- \`${e}\``) : ["- None."]),
    `### Subdomains (${recon.subdomains?.length || 0})`,
    ...(recon.subdomains?.length ? recon.subdomains.map((s) => `- ${s}`) : ["- None."]),
    `### Parameters (${recon.params?.length || 0})`,
    ...(recon.params?.length ? recon.params.map((p) => `- \`${p}\``) : ["- None."]),
    `### External Domains (${recon.externalDomains?.length || 0})`,
    ...(recon.externalDomains?.length ? recon.externalDomains.map((d) => `- ${d}`) : ["- None."]),
    `### Hyperlinks (${recon.hyperlinks?.length || 0})`,
    ...(recon.hyperlinks?.length ? recon.hyperlinks.map((h) => `- ${h}`) : ["- None."]),
    "",
    `## Cookies (${cookies.length})`,
    ...(cookies.length
      ? cookies.map((c) => `- **${c.name}** (Secure: ${c.secure}, HttpOnly: ${c.httpOnly}, SameSite: ${c.sameSite || "unspecified"})`)
      : ["- None."]),
    "",
    "## Web Storage",
    `- **localStorage keys (${storage.localStorage.length}):** ${storage.localStorage.map(([k]) => k).join(", ") || "none"}`,
    `- **sessionStorage keys (${storage.sessionStorage.length}):** ${storage.sessionStorage.map(([k]) => k).join(", ") || "none"}`,
    `- **IndexedDB (${storage.indexedDB.length}):** ${storage.indexedDB.map((d) => `${d.name} (v${d.version})`).join(", ") || "none"}`,
    ...(tls?.protocol
      ? ["", "## TLS / Certificate (CDP)", `- **Protocol:** ${tls.protocol}`, `- **Key Exchange:** ${tls.keyExchangeGroup || tls.keyExchange || "unknown"}`, `- **Cipher:** ${tls.cipher || "unknown"}`, `- **Issuer:** ${tls.issuer || "unknown"}`, `- **Valid Until:** ${tls.validTo ? new Date(tls.validTo * 1000).toISOString().slice(0, 10) : "unknown"}`]
      : []),
    ...(qa?.perf
      ? ["", "## QA Summary", `- **TTFB:** ${qa.perf.ttfb} ms | **DCL:** ${qa.perf.dcl} ms | **Load:** ${qa.perf.load} ms`, `- **Failed Requests:** ${qa.failed?.length || 0} | **Broken Assets:** ${qa.broken?.length || 0}`, ...(routeLog?.length ? [`- **SPA Route Log (${routeLog.length}):** ${routeLog.map((r) => r.path).join(" → ")}`] : [])]
      : [])
  ];
  return lines.filter((l) => l !== undefined).join("\n");
}

async function runQaChecks(tabId, failedReqs) {
  const [{ result: snap }] = await chrome.scripting.executeScript({
    target: { tabId },
    func: () => {
      const nav = performance.getEntriesByType("navigation")[0];
      const fcp = performance.getEntriesByName("first-contentful-paint")[0];
      const perf = nav
        ? {
            ttfb: Math.round(nav.responseStart),
            dcl: Math.round(nav.domContentLoadedEventEnd),
            load: Math.round(nav.loadEventEnd),
            fcp: fcp ? Math.round(fcp.startTime) : null,
            kb: nav.transferSize ? Math.round(nav.transferSize / 1024) : null
          }
        : null;

      const imgsNoAlt = Array.from(document.querySelectorAll("img")).filter((i) => !i.hasAttribute("alt")).length;
      const unlabeledInputs = Array.from(document.querySelectorAll("input, select, textarea")).filter((el) => {
        if (el.type === "hidden") return false;
        const id = el.id;
        return !el.getAttribute("aria-label") && !el.getAttribute("placeholder") && !(id && document.querySelector(`label[for="${CSS.escape(id)}"]`));
      }).length;
      const emptyBtns = Array.from(document.querySelectorAll("button")).filter(
        (b) => !b.textContent.trim() && !b.getAttribute("aria-label") && !b.getAttribute("title")
      ).length;
      const noLang = !document.documentElement.getAttribute("lang");
      const idCounts = {};
      for (const el of document.querySelectorAll("[id]")) {
        if (el.id) idCounts[el.id] = (idCounts[el.id] || 0) + 1;
      }
      const dupIds = Object.values(idCounts).filter((c) => c > 1).length;

      const assetUrls = [
        ...Array.from(document.querySelectorAll("a[href]")).map((a) => a.href),
        ...Array.from(document.querySelectorAll("img[src]")).map((i) => i.currentSrc || i.src)
      ].filter((u) => /^https?:/.test(u));

      const forms = Array.from(document.forms);
      const httpForms = forms.filter((f) => /^http:/i.test(f.action || "")).length;
      const postNoCsrf = forms.filter((f) => {
        if ((f.method || "").toLowerCase() !== "post") return false;
        return !Array.from(f.elements).some((e) => /csrf|xsrf|token|_token/i.test(e.name || ""));
      }).length;
      const pwNoAuto = Array.from(document.querySelectorAll('input[type="password"]')).filter(
        (i) => !i.getAttribute("autocomplete")
      ).length;

      const noViewport = !document.querySelector('meta[name="viewport"]');
      const noOgTitle = !document.querySelector('meta[property="og:title"]');
      const noOgImage = !document.querySelector('meta[property="og:image"]');
      const noCanonical = !document.querySelector('link[rel="canonical"]');
      const oversizedImgs = Array.from(document.querySelectorAll("img")).filter(
        (i) => i.clientWidth > 0 && i.naturalWidth > i.clientWidth * 2
      ).length;

      return {
        perf,
        a11y: { imgsNoAlt, unlabeledInputs, emptyBtns, noLang, dupIds },
        forms: { httpForms, postNoCsrf, pwNoAuto },
        meta: { noViewport, noOgTitle, noOgImage, noCanonical, oversizedImgs },
        sampleUrls: [...new Set(assetUrls)].slice(0, 15)
      };
    }
  });

  const broken = [];
  const checks = await Promise.allSettled(
    (snap?.sampleUrls || []).map(async (u) => {
      const r = await fetch(u, { method: "HEAD", cache: "no-store" });
      if (r.status >= 400) broken.push({ status: r.status, url: u });
    })
  );
  void checks;

  return {
    perf: snap?.perf || null,
    a11y: snap?.a11y || null,
    forms: snap?.forms || null,
    meta: snap?.meta || null,
    broken,
    failed: failedReqs || []
  };
}

function toggleSpaRouteWatcher() {
  if (window.__peelRouteWatchOn) {
    window.__peelRouteWatchOn = false;
    return { on: false, log: window.__peelRouteLog || [] };
  }
  window.__peelRouteWatchOn = true;
  window.__peelRouteLog = window.__peelRouteLog || [];
  const record = () => {
    const path = location.pathname + location.search + location.hash;
    const prev = window.__peelRouteLog[window.__peelRouteLog.length - 1];
    if (prev && prev.path === path) return;
    window.__peelRouteLog.push({ path, time: new Date().toISOString().slice(11, 19) });
    if (window.__peelRouteLog.length > 30) window.__peelRouteLog.shift();
  };
  if (!window.__peelRoutePatched) {
    window.__peelRoutePatched = true;
    const wrap = (fn) => function (...args) {
      const res = fn.apply(this, args);
      if (window.__peelRouteWatchOn) record();
      return res;
    };
    history.pushState = wrap(history.pushState);
    history.replaceState = wrap(history.replaceState);
    window.addEventListener("popstate", () => window.__peelRouteWatchOn && record());
    window.addEventListener("hashchange", () => window.__peelRouteWatchOn && record());
  }
  record();
  return { on: true, log: window.__peelRouteLog };
}

function renderQa(content, qaData, qaState, onRunQa, routeWatch, onToggleRouteWatch) {
  content.innerHTML = "";
  const bar = document.createElement("div");
  bar.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:6px;flex-wrap:wrap;";
  const hint = document.createElement("span");
  hint.style.cssText = "font-size:11px;color:var(--muted);";
  hint.textContent = qaState === "running" ? "Running QA checks..." : "Opt-in perf, a11y, forms, SEO & routes";
  const btns = document.createElement("div");
  btns.style.cssText = "display:flex;gap:4px;";
  const watchBtn = document.createElement("button");
  watchBtn.textContent = routeWatch?.on ? "Routes: ON" : "Watch Routes";
  watchBtn.addEventListener("click", onToggleRouteWatch);
  const btn = document.createElement("button");
  btn.textContent = qaState === "running" ? "Running..." : "Run QA Check";
  btn.disabled = qaState === "running";
  btn.addEventListener("click", onRunQa);
  const qaDlBtn = document.createElement("button");
  qaDlBtn.textContent = "QA Report";
  qaDlBtn.disabled = !qaData;
  qaDlBtn.addEventListener("click", () => {
    const lines = [
      `# peel QA Report`,
      `- **Generated:** ${new Date().toISOString()}`,
      "",
      "## Load Timing",
      qaData.perf
        ? `- TTFB: ${qaData.perf.ttfb} ms | DCL: ${qaData.perf.dcl} ms | Load: ${qaData.perf.load} ms | FCP: ${qaData.perf.fcp ?? "n/a"} ms | Transfer: ${qaData.perf.kb ?? "cached"} KB`
        : "- Unavailable",
      "",
      "## Accessibility (a11y)",
      qaData.a11y
        ? `- Images missing alt: ${qaData.a11y.imgsNoAlt}\n- Unlabeled inputs: ${qaData.a11y.unlabeledInputs}\n- Empty buttons: ${qaData.a11y.emptyBtns}\n- Missing <html lang>: ${qaData.a11y.noLang ? "YES" : "NO"}\n- Duplicate IDs: ${qaData.a11y.dupIds}`
        : "- Unavailable",
      "",
      "## Form & Input Hygiene",
      qaData.forms
        ? `- HTTP form actions: ${qaData.forms.httpForms}\n- POST forms missing CSRF field: ${qaData.forms.postNoCsrf}\n- Password inputs missing autocomplete: ${qaData.forms.pwNoAuto}`
        : "- Unavailable",
      "",
      "## Mobile / SEO / Media",
      qaData.meta
        ? `- Viewport missing: ${qaData.meta.noViewport}\n- og:title missing: ${qaData.meta.noOgTitle}\n- og:image missing: ${qaData.meta.noOgImage}\n- Canonical missing: ${qaData.meta.noCanonical}\n- Oversized images (>2x): ${qaData.meta.oversizedImgs}`
        : "- Unavailable",
      "",
      `## Failed Requests / Broken Assets (${(qaData.failed?.length || 0) + (qaData.broken?.length || 0)})`,
      ...[...(qaData.failed || []), ...(qaData.broken || [])].map((i) => `- [${i.status}] ${i.url}`),
      ...(routeWatch?.log?.length ? ["", "## SPA Route Log", ...routeWatch.log.map((r) => `- ${r.time} — ${r.path}`)] : [])
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `peel-qa-report.md`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  btns.append(watchBtn, btn, qaDlBtn);
  bar.append(hint, btns);
  content.appendChild(bar);

  if (routeWatch?.log?.length) {
    const rg = document.createElement("div");
    rg.className = "group";
    rg.innerHTML = `<div class="group-label">SPA Route Log (${routeWatch.log.length})</div>`;
    for (const r of routeWatch.log.slice().reverse().slice(0, 15)) {
      const row = document.createElement("div");
      row.className = "item";
      row.innerHTML = `<span class="name" style="word-break:break-all;">${r.path}</span><span class="ver unknown">${r.time}</span>`;
      rg.appendChild(row);
    }
    content.appendChild(rg);
  }

  if (!qaData) return;

  if (qaData.perf) {
    const g = document.createElement("div");
    g.className = "group";
    g.innerHTML = `<div class="group-label">Load Timing</div>`;
    for (const [k, v] of [
      ["TTFB", `${qaData.perf.ttfb} ms`],
      ["DOMContentLoaded", `${qaData.perf.dcl} ms`],
      ["Load", `${qaData.perf.load} ms`],
      ["FCP", qaData.perf.fcp !== null ? `${qaData.perf.fcp} ms` : "n/a"],
      ["Transfer Size", qaData.perf.kb !== null ? `${qaData.perf.kb} KB` : "cached"]
    ]) {
      const r = document.createElement("div");
      r.className = "item";
      r.innerHTML = `<span class="name">${k}</span><span class="ver unknown">${v}</span>`;
      g.appendChild(r);
    }
    content.appendChild(g);
  }

  if (qaData.a11y) {
    const g = document.createElement("div");
    g.className = "group";
    g.innerHTML = `<div class="group-label">Accessibility (a11y)</div>`;
    for (const [k, count] of [
      ["Images missing alt", qaData.a11y.imgsNoAlt],
      ["Unlabeled inputs", qaData.a11y.unlabeledInputs],
      ["Empty buttons", qaData.a11y.emptyBtns],
      ["Missing <html lang>", qaData.a11y.noLang ? 1 : 0],
      ["Duplicate IDs", qaData.a11y.dupIds]
    ]) {
      const r = document.createElement("div");
      r.className = "item";
      r.innerHTML = `<span class="name">${k}</span><span class="ver ${count ? "" : "unknown"}">${count || "OK"}</span>`;
      g.appendChild(r);
    }
    content.appendChild(g);
  }

  if (qaData.forms) {
    const g = document.createElement("div");
    g.className = "group";
    g.innerHTML = `<div class="group-label">Form & Input Hygiene</div>`;
    for (const [k, count] of [
      ["Forms submitting over HTTP", qaData.forms.httpForms],
      ["POST forms without CSRF field", qaData.forms.postNoCsrf],
      ["Password inputs missing autocomplete", qaData.forms.pwNoAuto]
    ]) {
      const r = document.createElement("div");
      r.className = "item";
      r.innerHTML = `<span class="name">${k}</span><span class="ver ${count ? "" : "unknown"}">${count || "OK"}</span>`;
      g.appendChild(r);
    }
    content.appendChild(g);
  }

  if (qaData.meta) {
    const g = document.createElement("div");
    g.className = "group";
    g.innerHTML = `<div class="group-label">Mobile / SEO / Media</div>`;
    for (const [k, bad] of [
      ["Viewport meta", qaData.meta.noViewport ? "missing" : "OK"],
      ["og:title", qaData.meta.noOgTitle ? "missing" : "OK"],
      ["og:image", qaData.meta.noOgImage ? "missing" : "OK"],
      ["Canonical link", qaData.meta.noCanonical ? "missing" : "OK"],
      ["Oversized images (>2x)", qaData.meta.oversizedImgs || "OK"]
    ]) {
      const isBad = bad !== "OK";
      const r = document.createElement("div");
      r.className = "item";
      r.innerHTML = `<span class="name">${k}</span><span class="ver ${isBad ? "" : "unknown"}">${bad}</span>`;
      g.appendChild(r);
    }
    content.appendChild(g);
  }

  const netIssues = [...qaData.failed, ...qaData.broken];
  const ng = document.createElement("div");
  ng.className = "group";
  ng.innerHTML = `<div class="group-label">Failed Requests / Broken Assets (${netIssues.length})</div>`;
  if (!netIssues.length) {
    const ok = document.createElement("div");
    ok.className = "audit-desc";
    ok.textContent = "No 4xx/5xx responses or broken sampled links/images.";
    ng.appendChild(ok);
  } else {
    for (const item of netIssues.slice(0, 20)) {
      const card = document.createElement("div");
      card.className = "audit-item high";
      const d = document.createElement("div");
      d.className = "audit-desc";
      d.style.wordBreak = "break-all";
      d.textContent = `[${item.status}] ${item.url}`;
      card.appendChild(d);
      ng.appendChild(card);
    }
  }
  content.appendChild(ng);
}

function renderTools(content, hostname, currentSnapshot) {
  content.innerHTML = "";
  const taStyle =
    "width:100%;min-height:58px;background:var(--card);color:var(--text);" +
    "border:1px solid var(--border);border-radius:6px;padding:6px 8px;" +
    "font:11px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;resize:vertical;";

  // --- JWT Decoder (read-only) ---
  const jwtGroup = document.createElement("div");
  jwtGroup.className = "group";
  const jwtLabel = document.createElement("div");
  jwtLabel.className = "group-label";
  jwtLabel.textContent = "JWT Decoder (Read-Only)";
  const jwtIn = document.createElement("textarea");
  jwtIn.placeholder = "Paste a JWT (eyJ...)";
  jwtIn.style.cssText = taStyle;
  const jwtOut = document.createElement("div");
  jwtOut.className = "audit-desc";
  jwtOut.style.cssText = "margin-top:6px;white-space:pre-wrap;word-break:break-all;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;";

  const b64url = (s) => {
    const pad = s.replace(/-/g, "+").replace(/_/g, "/");
    return decodeURIComponent(escape(atob(pad + "=".repeat((4 - (pad.length % 4)) % 4))));
  };

  jwtIn.addEventListener("input", () => {
    const token = jwtIn.value.trim();
    if (!token) {
      jwtOut.textContent = "";
      return;
    }
    const parts = token.split(".");
    if (parts.length < 2) {
      jwtOut.textContent = "Invalid JWT format (expected 3 dot-separated parts).";
      return;
    }
    try {
      const header = JSON.parse(b64url(parts[0]));
      const payload = JSON.parse(b64url(parts[1]));
      const lines = [
        `Header:\n${JSON.stringify(header, null, 2)}`,
        `\nPayload:\n${JSON.stringify(payload, null, 2)}`
      ];
      if (payload.iat) lines.push(`\niat: ${new Date(payload.iat * 1000).toISOString()}`);
      if (payload.exp) {
        const expDate = new Date(payload.exp * 1000);
        const expired = expDate.getTime() < Date.now();
        lines.push(`exp: ${expDate.toISOString()} (${expired ? "EXPIRED" : "VALID"})`);
      }
      jwtOut.textContent = lines.join("\n");
    } catch {
      jwtOut.textContent = "Could not decode JWT header/payload.";
    }
  });
  jwtGroup.append(jwtLabel, jwtIn, jwtOut);
  content.appendChild(jwtGroup);

  // --- Encoder / Decoder ---
  const encGroup = document.createElement("div");
  encGroup.className = "group";
  const encLabel = document.createElement("div");
  encLabel.className = "group-label";
  encLabel.textContent = "Encoder / Decoder";
  const encIn = document.createElement("textarea");
  encIn.placeholder = "Input text...";
  encIn.style.cssText = taStyle;
  const encOut = document.createElement("textarea");
  encOut.placeholder = "Output...";
  encOut.readOnly = true;
  encOut.style.cssText = `${taStyle}margin-top:6px;`;

  const row = document.createElement("div");
  row.style.cssText = "display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;";
  const run = (label, fn) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.addEventListener("click", () => {
      try {
        encOut.value = fn(encIn.value);
      } catch (err) {
        encOut.value = `Error: ${err.message}`;
      }
    });
    row.appendChild(b);
  };
  run("B64 Enc", (v) => btoa(unescape(encodeURIComponent(v))));
  run("B64 Dec", (v) => decodeURIComponent(escape(atob(v.trim()))));
  run("URL Enc", (v) => encodeURIComponent(v));
  run("URL Dec", (v) => decodeURIComponent(v));
  run("Hex Enc", (v) => Array.from(new TextEncoder().encode(v)).map((b) => b.toString(16).padStart(2, "0")).join(""));
  run("Hex Dec", (v) => {
    const clean = v.replace(/\s+/g, "");
    const bytes = new Uint8Array((clean.match(/.{1,2}/g) || []).map((h) => parseInt(h, 16)));
    return new TextDecoder().decode(bytes);
  });
  run("HTML Enc", (v) => v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])));
  run("HTML Dec", (v) => {
    const el = document.createElement("textarea");
    el.innerHTML = v;
    return el.value;
  });

  encGroup.append(encLabel, encIn, row, encOut);
  content.appendChild(encGroup);

  // --- Domain-Scoped Header Modifier (declarativeNetRequest) ---
  const dnrGroup = document.createElement("div");
  dnrGroup.className = "group";
  const dnrLabel = document.createElement("div");
  dnrLabel.className = "group-label";
  dnrLabel.textContent = `Custom Request Header (${hostname})`;
  const hName = document.createElement("input");
  hName.className = "filter";
  hName.style.marginTop = "0";
  hName.placeholder = "Header name (e.g. X-Test-Env)";
  const hVal = document.createElement("input");
  hVal.className = "filter";
  hVal.placeholder = "Header value";
  const dnrBtns = document.createElement("div");
  dnrBtns.style.cssText = "display:flex;gap:5px;margin-top:6px;";
  const setRuleBtn = document.createElement("button");
  setRuleBtn.textContent = "Set Rule";
  const clearRuleBtn = document.createElement("button");
  clearRuleBtn.textContent = "Clear Rules";
  const dnrStatus = document.createElement("div");
  dnrStatus.className = "audit-desc";
  dnrStatus.style.marginTop = "4px";

  const RULE_ID = 1001;
  setRuleBtn.addEventListener("click", async () => {
    const header = hName.value.trim();
    const value = hVal.value;
    if (!header) {
      dnrStatus.textContent = "Enter a header name first.";
      return;
    }
    try {
      await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: [RULE_ID],
        addRules: [{
          id: RULE_ID,
          priority: 1,
          action: {
            type: "modifyHeaders",
            requestHeaders: [{ header, operation: "set", value }]
          },
          condition: {
            requestDomains: [hostname],
            resourceTypes: ["main_frame", "sub_frame", "xmlhttprequest", "script", "other"]
          }
        }]
      });
      dnrStatus.textContent = `Active: "${header}" set for ${hostname} only.`;
    } catch (err) {
      dnrStatus.textContent = `Error: ${err.message}`;
    }
  });
  clearRuleBtn.addEventListener("click", async () => {
    await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: [RULE_ID] });
    dnrStatus.textContent = "Cleared custom header rule.";
  });
  dnrBtns.append(setRuleBtn, clearRuleBtn);
  dnrGroup.append(dnrLabel, hName, hVal, dnrBtns, dnrStatus);
  content.appendChild(dnrGroup);

  // --- Evidence Diffing (Compare to Baseline JSON) ---
  const diffGroup = document.createElement("div");
  diffGroup.className = "group";
  const diffLabel = document.createElement("div");
  diffLabel.className = "group-label";
  diffLabel.textContent = "Compare to Baseline (JSON)";
  const fileIn = document.createElement("input");
  fileIn.type = "file";
  fileIn.accept = ".json,application/json";
  fileIn.style.cssText = "font-size:11px;width:100%;margin-bottom:6px;";
  const diffOut = document.createElement("div");
  diffOut.className = "audit-desc";
  diffOut.style.cssText = "white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;";

  const diffList = (label, prevArr, curArr) => {
    const prev = new Set(prevArr || []);
    const cur = new Set(curArr || []);
    const added = [...cur].filter((x) => !prev.has(x));
    const removed = [...prev].filter((x) => !cur.has(x));
    if (!added.length && !removed.length) return "";
    const out = [`\n[${label}]`];
    for (const a of added) out.push(`+ ${a}`);
    for (const r of removed) out.push(`- ${r}`);
    return out.join("\n");
  };

  fileIn.addEventListener("change", async () => {
    const file = fileIn.files?.[0];
    if (!file) return;
    try {
      const base = JSON.parse(await file.text());
      const sections = [
        diffList("Stack", (base.stack || []).map((t) => `${t.name}@${t.version || "?"}`), (currentSnapshot.stack || []).map((t) => `${t.name}@${t.version || "?"}`)),
        diffList("External Domains", base.recon?.externalDomains, currentSnapshot.recon?.externalDomains),
        diffList("API Endpoints", base.recon?.endpoints, currentSnapshot.recon?.endpoints),
        diffList("SPA Routes", base.recon?.spaRoutes, currentSnapshot.recon?.spaRoutes),
        diffList("Audit Issues", (base.audit || []).map((i) => i.title), (currentSnapshot.audit || []).map((i) => i.title)),
        diffList("CVEs", (base.cves || []).map((c) => `${c.id} (${c.tech}@${c.version})`), (currentSnapshot.cves || []).map((c) => `${c.id} (${c.tech}@${c.version})`))
      ].filter(Boolean);
      diffOut.textContent = sections.length ? sections.join("\n") : "No differences from baseline.";
    } catch {
      diffOut.textContent = "Invalid baseline JSON file.";
    }
  });
  diffGroup.append(diffLabel, fileIn, diffOut);
  content.appendChild(diffGroup);
}

function renderCves(content, cves, unverified, loading) {
  content.innerHTML = "";
  if (loading) {
    content.innerHTML = `<div class="empty">Checking OSV.dev advisories...</div>`;
    return;
  }
  if (!cves.length && !unverified.length) {
    content.innerHTML = `<div class="empty">No known CVEs found for detected npm package versions (advisory check only).</div>`;
    return;
  }
  for (const c of cves) {
    const card = document.createElement("div");
    card.className = "audit-item high";
    const title = document.createElement("div");
    title.className = "audit-title";
    const link = document.createElement("a");
    link.className = "cve-link";
    link.href = c.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `${c.id} (${c.tech} ${c.version})`;
    title.appendChild(link);
    if (typeof c.epss === "number") {
      const badge = document.createElement("span");
      badge.className = "sev";
      badge.textContent = `EPSS ${(c.epss * 100).toFixed(1)}%`;
      title.appendChild(badge);
    }

    const desc = document.createElement("div");
    desc.className = "audit-desc";
    desc.textContent = c.summary;

    card.append(title, desc);
    content.appendChild(card);
  }
  if (unverified.length) {
    const card = document.createElement("div");
    card.className = "audit-item";
    const title = document.createElement("div");
    title.className = "audit-title";
    const t = document.createElement("span");
    t.textContent = `Unverified versions (${unverified.length})`;
    const sev = document.createElement("span");
    sev.className = "sev";
    sev.textContent = "unverified";
    title.append(t, sev);
    const desc = document.createElement("div");
    desc.className = "audit-desc";
    desc.textContent = `Bundling hid version numbers for: ${unverified.join(", ")}. OSV.dev could not verify these — do not assume 0 CVEs.`;
    card.append(title, desc);
    content.appendChild(card);
  }
}

// Self-contained EXIF hover inspector injected into the active tab on toggle.
function toggleExifHoverInspector() {
  if (window.__stackSnifferExifOn) {
    window.__stackSnifferExifOn = false;
    window.__stackSnifferExifCleanup?.();
    return false;
  }
  window.__stackSnifferExifOn = true;

  const cache = new Map();
  const tip = document.createElement("div");
  tip.style.cssText =
    "position:fixed;z-index:2147483647;pointer-events:none;display:none;max-width:280px;" +
    "background:#0f1115;color:#e6e9ef;border:1px solid #262b36;border-radius:8px;" +
    "padding:8px 10px;font:11px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;" +
    "box-shadow:0 8px 24px rgba(0,0,0,.45);white-space:pre-line;";
  document.documentElement.appendChild(tip);

  const readAscii = (dv, off, len) => {
    let s = "";
    for (let i = 0; i < len && off + i < dv.byteLength; i++) {
      const c = dv.getUint8(off + i);
      if (c === 0) break;
      s += String.fromCharCode(c);
    }
    return s.trim();
  };

  const readRational = (dv, off, le) => {
    if (off + 8 > dv.byteLength) return 0;
    const n = dv.getUint32(off, le);
    const d = dv.getUint32(off + 4, le);
    return d ? n / d : 0;
  };

  const parseIfd = (dv, tiff, ifdOff, le) => {
    const out = {};
    if (tiff + ifdOff + 2 > dv.byteLength) return out;
    const count = dv.getUint16(tiff + ifdOff, le);
    for (let i = 0; i < count; i++) {
      const e = tiff + ifdOff + 2 + i * 12;
      if (e + 12 > dv.byteLength) break;
      const tag = dv.getUint16(e, le);
      const type = dv.getUint16(e + 2, le);
      const num = dv.getUint32(e + 4, le);
      const valOff = dv.getUint32(e + 8, le);
      if (type === 2) {
        const ptr = num <= 4 ? e + 8 : tiff + valOff;
        out[tag] = readAscii(dv, ptr, num);
      } else if (type === 4 && num === 1) {
        out[tag] = valOff;
      } else if (type === 5 && num === 3) {
        const base = tiff + valOff;
        out[tag] = [
          readRational(dv, base, le),
          readRational(dv, base + 8, le),
          readRational(dv, base + 16, le)
        ];
      }
    }
    return out;
  };

  const dmsToDec = (dms, ref) => {
    if (!Array.isArray(dms)) return null;
    const val = dms[0] + dms[1] / 60 + dms[2] / 3600;
    return ref === "S" || ref === "W" ? -val : val;
  };

  const parseExif = (buf) => {
    const dv = new DataView(buf);
    if (dv.byteLength < 4 || dv.getUint16(0) !== 0xffd8) return null;
    let off = 2;
    while (off + 4 < dv.byteLength) {
      const marker = dv.getUint16(off);
      const size = dv.getUint16(off + 2);
      if (marker === 0xffe1 && readAscii(dv, off + 4, 4) === "Exif") {
        const tiff = off + 10;
        const le = dv.getUint16(tiff) === 0x4949;
        const ifd0 = parseIfd(dv, tiff, dv.getUint32(tiff + 4, le), le);
        const exif = ifd0[0x8769] ? parseIfd(dv, tiff, ifd0[0x8769], le) : {};
        const gps = ifd0[0x8825] ? parseIfd(dv, tiff, ifd0[0x8825], le) : {};
        const lat = dmsToDec(gps[2], gps[1]);
        const lon = dmsToDec(gps[4], gps[3]);
        const lines = [];
        const cam = [ifd0[0x010f], ifd0[0x0110]].filter(Boolean).join(" ");
        if (cam) lines.push(`Camera: ${cam}`);
        if (ifd0[0x0131]) lines.push(`Software: ${ifd0[0x0131]}`);
        const dt = exif[0x9003] || ifd0[0x0132];
        if (dt) lines.push(`Date: ${dt}`);
        if (lat !== null && lon !== null) lines.push(`GPS: ${lat.toFixed(5)}, ${lon.toFixed(5)}`);
        return lines.length ? lines.join("\n") : null;
      }
      if (size < 2) break;
      off += 2 + size;
    }
    return null;
  };

  const fetchExif = async (src) => {
    if (cache.has(src)) return cache.get(src);
    try {
      const res = await fetch(src, { headers: { Range: "bytes=0-131071" } });
      const buf = await res.arrayBuffer();
      const text = parseExif(buf) || "No EXIF metadata";
      cache.set(src, text);
      return text;
    } catch {
      return "Unable to read (CORS blocked)";
    }
  };

  const onMove = (e) => {
    tip.style.left = `${Math.min(e.clientX + 14, window.innerWidth - 295)}px`;
    tip.style.top = `${Math.min(e.clientY + 14, window.innerHeight - 120)}px`;
  };
  const onOver = async (e) => {
    const img = e.target?.closest?.("img[src]");
    if (!img) return;
    tip.textContent = "Reading EXIF...";
    tip.style.display = "block";
    onMove(e);
    tip.textContent = await fetchExif(img.currentSrc || img.src);
  };
  const onOut = (e) => {
    if (e.target?.closest?.("img[src]")) tip.style.display = "none";
  };

  document.addEventListener("mouseover", onOver);
  document.addEventListener("mousemove", onMove);
  document.addEventListener("mouseout", onOut);

  window.__stackSnifferExifCleanup = () => {
    document.removeEventListener("mouseover", onOver);
    document.removeEventListener("mousemove", onMove);
    document.removeEventListener("mouseout", onOut);
    tip.remove();
  };
  return true;
}

(async () => {
  const params = new URLSearchParams(location.search);
  const pinnedTabId = Number(params.get("tabId"));
  const pinnedUrl = params.get("url");
  let tab;
  if (pinnedTabId && pinnedUrl) {
    tab = { id: pinnedTabId, url: pinnedUrl };
    document.body.style.width = "100%";
    document.body.style.maxHeight = "none";
    document.getElementById("popBtn").style.display = "none";
  } else {
    [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    document.getElementById("popBtn").addEventListener("click", () => {
      if (!tab?.id || !tab?.url) return;
      chrome.windows.create({
        url: chrome.runtime.getURL(`popup.html?tabId=${tab.id}&url=${encodeURIComponent(tab.url)}`),
        type: "popup",
        width: 440,
        height: 680
      });
      window.close();
    });
  }
  if (!tab?.url || !/^https?:/.test(tab.url)) {
    document.getElementById("host").textContent = "Unsupported page";
    document.getElementById("content").innerHTML =
      `<div class="empty">Open a normal http(s) website to scan its stack.</div>`;
    return;
  }

  const url = new URL(tab.url);
  const host = url.host;
  document.getElementById("host").textContent = host;
  const tabData = (await chrome.runtime.sendMessage({ type: "GET_TAB_DATA", tabId: tab.id })) || {};
  const headers = tabData.headers || {};

  let pageItems = [];
  try {
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      world: "MAIN",
      func: inspectPage
    });
    pageItems = result || [];
  } catch {
    // Page may block scripting (e.g. Chrome Web Store)
  }

  let cookies = [];
  try {
    cookies = await chrome.cookies.getAll({ url: tab.url });
  } catch {
    // ignore cookie errors
  }

  const results = dedupe([
    ...pageItems,
    ...parseHeaders(headers),
    ...parseNetworkDomains(tabData.domains || []),
    ...parseCookies(cookies.map((c) => c.name))
  ]);

  const wafs = results.filter((t) => WAF_NAMES.includes(t.name)).map((t) => t.name);
  const auditIssues = auditHeadersAndCookies(headers, cookies, url.protocol === "https:");
  document.getElementById("auditCount").textContent = auditIssues.length ? `(${auditIssues.length})` : "";

  let cves = [];
  let cvesLoading = true;
  const unverifiedPkgs = results
    .filter((t) => (!t.version || !/^\d+\.\d+/.test(t.version)) && NPM_MAP[t.name.toLowerCase()])
    .map((t) => t.name);
  let sameOriginScripts = [];
  let infra = null;
  let infraLoading = true;
  let tlsInfo = null;
  let tlsState = "idle";
  let recon = { endpoints: [], subdomains: [], params: [], secrets: [], spaRoutes: [], externalDomains: [], hyperlinks: [] };
  let reconBlobs = [];
  let reconLinks = [];
  let jsFiles = [];
  let reconLoading = true;
  let crawlState = "idle";
  let exposureIssues = [];
  let exposureState = "idle";
  let qaData = null;
  let qaState = "idle";
  let routeWatch = { on: false, log: [] };
  let storageData = { localStorage: [], sessionStorage: [], indexedDB: [] };
  const protectedCookies = new Set();
  const activePort = url.port || (url.protocol === "https:" ? "443 (HTTPS)" : "80 (HTTP)");
  let activeTab = "stack";
  const content = document.getElementById("content");
  const filterInput = document.getElementById("filter");

  const refreshStorage = async () => {
    storageData = await readPageStorage(tab.id);
    if (activeTab === "storage") draw();
  };

  const refreshCookies = async () => {
    try {
      cookies = await chrome.cookies.getAll({ url: tab.url });
    } catch {
      // ignore
    }
    if (activeTab === "cookies") draw();
  };

  const runCrawl = async () => {
    crawlState = "running";
    draw();
  refreshStorage();
    const crawled = await crawlSameOrigin(tab.url, 15, 2);
    reconBlobs.push(...crawled.blobs);
    reconLinks.push(...crawled.links);
    const ctSubs = await fetchCtSubdomains(url.hostname).catch(() => []);
    recon = {
      ...extractArtifacts(reconBlobs, url.hostname, reconLinks, url.origin),
      spaRoutes: extractSpaRoutes(reconBlobs),
      cryptoIssues: scanLegacyCrypto(reconBlobs),
      llmIssues: scanLlmSurface(reconBlobs),
      postMessageIssues: scanPostMessage(reconBlobs),
      htmlComments: scanHtmlComments(reconBlobs[0] || ""),
      ctSubdomains: ctSubs
    };
    crawlState = "done";
    if (activeTab === "recon") draw();
  };

  const runExposureCheck = async () => {
    exposureState = "running";
    draw();
  refreshStorage();
    exposureIssues = await checkSensitiveFiles(url.origin, sameOriginScripts);
    exposureState = "done";
    const highCount = exposureIssues.filter((i) => i.severity === "high").length;
    const total = auditIssues.length + highCount;
    document.getElementById("auditCount").textContent = total ? `(${total})` : "";
    if (activeTab === "audit") draw();
  };

  const toggleRouteWatch = async () => {
    try {
      const [{ result }] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        world: "MAIN",
        func: toggleSpaRouteWatcher
      });
      if (result) routeWatch = result;
    } catch {
      // ignore
    }
    if (activeTab === "qa") draw();
  };

  const runQa = async () => {
    qaState = "running";
    draw();
    try {
      qaData = await runQaChecks(tab.id, tabData.failed || []);
    } catch {
      qaData = { perf: null, a11y: null, broken: [], failed: tabData.failed || [] };
    }
    qaState = "done";
    if (activeTab === "qa") draw();
  };

  const runInspectTls = async () => {
    tlsState = "running";
    draw();
    try {
      const sec = await inspectTlsViaCdp(tab.id);
      if (sec) {
        tlsInfo = sec;
        tlsState = "done";
      } else {
        tlsInfo = { error: "No TLS securityDetails received (timed out or cached response)." };
        tlsState = "error";
      }
    } catch (err) {
      tlsInfo = { error: `Debugger error: ${err.message}` };
      tlsState = "error";
    }
    if (activeTab === "infra") draw();
  };

  const draw = () => {
    filterInput.style.display = activeTab === "stack" || activeTab === "cookies" ? "block" : "none";
    filterInput.placeholder = activeTab === "cookies" ? "Filter cookies..." : "Filter technologies...";
    if (activeTab === "stack") renderStack(content, results, wafs, filterInput.value);
    else if (activeTab === "infra") renderInfra(content, infra, headers, activePort, infraLoading, tlsInfo, tlsState, runInspectTls);
    else if (activeTab === "recon") renderRecon(content, recon, jsFiles, host, reconLoading, crawlState, runCrawl);
    else if (activeTab === "cookies") renderCookies(content, cookies, tab.url, filterInput.value, protectedCookies, refreshCookies);
    else if (activeTab === "storage") renderStorage(content, storageData, tab.id, tab.url, host, cookies, refreshStorage, refreshCookies);
    else if (activeTab === "tools") renderTools(content, url.hostname, { stack: results, recon, audit: auditIssues, cves });
    else if (activeTab === "qa") renderQa(content, qaData, qaState, runQa, routeWatch, toggleRouteWatch);
    else if (activeTab === "audit") renderAudit(content, auditIssues, exposureIssues, exposureState, runExposureCheck);
    else renderCves(content, cves, unverifiedPkgs, cvesLoading);
  };

  draw();
  refreshStorage();

  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeTab = btn.dataset.tab;
      draw();
  refreshStorage();
    });
  });

  filterInput.addEventListener("input", draw);

  document.getElementById("aiBtn").addEventListener("click", async (e) => {
    const stackLine = results
      .filter((t) => t.category !== "Fonts / Media")
      .map((t) => (t.version ? `${t.name}@${t.version}` : t.name))
      .join(", ");
    const md = [
      `# peel AI Context: ${host}`,
      `Stack: ${stackLine || "none"}`,
      wafs.length ? `WAF/CDN: ${wafs.join(", ")}` : "",
      auditIssues.length ? `Missing/Weak Headers & Cookies: ${auditIssues.map((a) => a.title).join("; ")}` : "Audit: clean",
      exposureIssues.length ? `Exposed Files / Source Maps: ${exposureIssues.map((a) => a.title).join("; ")}` : "",
      recon.postMessageIssues?.length ? `postMessage Findings: ${recon.postMessageIssues.join("; ")}` : "",
      recon.endpoints?.length ? `API Endpoints: ${recon.endpoints.slice(0, 20).join(", ")}` : "",
      recon.spaRoutes?.length ? `SPA Routes: ${recon.spaRoutes.slice(0, 20).join(", ")}` : "",
      recon.secrets?.length ? `Potential Secrets: ${recon.secrets.join("; ")}` : "",
      recon.cryptoIssues?.length ? `Legacy Crypto: ${recon.cryptoIssues.join("; ")}` : "",
      recon.llmIssues?.length ? `LLM Surface: ${recon.llmIssues.join("; ")}` : "",
      cves.length ? `CVEs: ${cves.map((c) => `${c.id}(${c.tech}@${c.version})`).join(", ")}` : ""
    ].filter(Boolean).join("\n");
    await navigator.clipboard.writeText(md);
    e.target.textContent = "Copied!";
    setTimeout(() => (e.target.textContent = "AI"), 1200);
  });

  document.getElementById("seedBtn").addEventListener("click", async (e) => {
    const seed = {
      baseURL: url.origin,
      generatedBy: "peel",
      routes: recon.spaRoutes || [],
      apiEndpoints: recon.endpoints || [],
      queryParams: recon.params || [],
      authCookies: cookies.filter((c) => /sess|token|auth|sid|jwt|csrf/i.test(c.name)).map((c) => c.name),
      expectedSecurityHeaders: [
        "content-security-policy",
        "strict-transport-security",
        "x-content-type-options",
        "x-frame-options",
        "referrer-policy",
        "permissions-policy"
      ],
      missingHeaders: auditIssues.map((i) => i.title)
    };
    await navigator.clipboard.writeText(JSON.stringify(seed, null, 2));
    e.target.textContent = "Copied!";
    setTimeout(() => (e.target.textContent = "Seed"), 1200);
  });

  document.getElementById("reportBtn").addEventListener("click", async () => {
    const md = buildMarkdownReport({
      host,
      url: tab.url,
      activePort,
      infra,
      tls: tlsState === "done" ? tlsInfo : null,
      qa: qaData,
      routeLog: routeWatch.log,
      wafs,
      stack: results,
      audit: auditIssues,
      exposure: exposureIssues,
      cves,
      recon,
      cookies,
      storage: storageData
    });
    const hashBuf = await crypto.subtle.digest("SHA-384", new TextEncoder().encode(md));
    const sha384 = Array.from(new Uint8Array(hashBuf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    const signedMd = `${md}\n\n---\n- **Report SHA-384:** \`${sha384}\`\n`;
    const blob = new Blob([signedMd], { type: "text/markdown;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${host.replace(/[^a-z0-9.-]/gi, "_")}-report.md`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });

  document.getElementById("copyBtn").addEventListener("click", async (e) => {
    await navigator.clipboard.writeText(
      JSON.stringify({ host, infra, tls: tlsState === "done" ? tlsInfo : null, qa: qaData, routeLog: routeWatch.log, wafs, stack: results, recon, audit: auditIssues, cves }, null, 2)
    );
    e.target.textContent = "Copied!";
    setTimeout(() => (e.target.textContent = "Copy JSON"), 1200);
  });

  const exifBtn = document.getElementById("exifBtn");
  const syncExifBtn = (on) => {
    exifBtn.textContent = on ? "EXIF: ON" : "EXIF: OFF";
    exifBtn.style.borderColor = on ? "var(--accent)" : "";
    exifBtn.style.color = on ? "var(--accent)" : "";
  };
  try {
    const [{ result: active }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => Boolean(window.__stackSnifferExifOn)
    });
    syncExifBtn(active);
  } catch {
    // ignore
  }
  exifBtn.addEventListener("click", async () => {
    try {
      const [{ result: nowOn }] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: toggleExifHoverInspector
      });
      syncExifBtn(nowOn);
    } catch {
      exifBtn.textContent = "Blocked";
    }
  });

  fetchInfra(url.hostname, tabData.ip).then(async (data) => {
    const dns = await fetchDnsSecurity(url.hostname);
    infra = { ...(data || {}), dns };
    infraLoading = false;
    if (activeTab === "infra") draw();
  });

  // Self-contained EXIF hover inspector injected into the active tab on toggle.
function toggleExifHoverInspector() {
  if (window.__stackSnifferExifOn) {
    window.__stackSnifferExifOn = false;
    window.__stackSnifferExifCleanup?.();
    return false;
  }
  window.__stackSnifferExifOn = true;

  const cache = new Map();
  const tip = document.createElement("div");
  tip.style.cssText =
    "position:fixed;z-index:2147483647;pointer-events:none;display:none;max-width:280px;" +
    "background:#0f1115;color:#e6e9ef;border:1px solid #262b36;border-radius:8px;" +
    "padding:8px 10px;font:11px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;" +
    "box-shadow:0 8px 24px rgba(0,0,0,.45);white-space:pre-line;";
  document.documentElement.appendChild(tip);

  const readAscii = (dv, off, len) => {
    let s = "";
    for (let i = 0; i < len && off + i < dv.byteLength; i++) {
      const c = dv.getUint8(off + i);
      if (c === 0) break;
      s += String.fromCharCode(c);
    }
    return s.trim();
  };

  const readRational = (dv, off, le) => {
    if (off + 8 > dv.byteLength) return 0;
    const n = dv.getUint32(off, le);
    const d = dv.getUint32(off + 4, le);
    return d ? n / d : 0;
  };

  const parseIfd = (dv, tiff, ifdOff, le) => {
    const out = {};
    if (tiff + ifdOff + 2 > dv.byteLength) return out;
    const count = dv.getUint16(tiff + ifdOff, le);
    for (let i = 0; i < count; i++) {
      const e = tiff + ifdOff + 2 + i * 12;
      if (e + 12 > dv.byteLength) break;
      const tag = dv.getUint16(e, le);
      const type = dv.getUint16(e + 2, le);
      const num = dv.getUint32(e + 4, le);
      const valOff = dv.getUint32(e + 8, le);
      if (type === 2) {
        const ptr = num <= 4 ? e + 8 : tiff + valOff;
        out[tag] = readAscii(dv, ptr, num);
      } else if (type === 4 && num === 1) {
        out[tag] = valOff;
      } else if (type === 5 && num === 3) {
        const base = tiff + valOff;
        out[tag] = [
          readRational(dv, base, le),
          readRational(dv, base + 8, le),
          readRational(dv, base + 16, le)
        ];
      }
    }
    return out;
  };

  const dmsToDec = (dms, ref) => {
    if (!Array.isArray(dms)) return null;
    const val = dms[0] + dms[1] / 60 + dms[2] / 3600;
    return ref === "S" || ref === "W" ? -val : val;
  };

  const parseExif = (buf) => {
    const dv = new DataView(buf);
    if (dv.byteLength < 4 || dv.getUint16(0) !== 0xffd8) return null;
    let off = 2;
    while (off + 4 < dv.byteLength) {
      const marker = dv.getUint16(off);
      const size = dv.getUint16(off + 2);
      if (marker === 0xffe1 && readAscii(dv, off + 4, 4) === "Exif") {
        const tiff = off + 10;
        const le = dv.getUint16(tiff) === 0x4949;
        const ifd0 = parseIfd(dv, tiff, dv.getUint32(tiff + 4, le), le);
        const exif = ifd0[0x8769] ? parseIfd(dv, tiff, ifd0[0x8769], le) : {};
        const gps = ifd0[0x8825] ? parseIfd(dv, tiff, ifd0[0x8825], le) : {};
        const lat = dmsToDec(gps[2], gps[1]);
        const lon = dmsToDec(gps[4], gps[3]);
        const lines = [];
        const cam = [ifd0[0x010f], ifd0[0x0110]].filter(Boolean).join(" ");
        if (cam) lines.push(`Camera: ${cam}`);
        if (ifd0[0x0131]) lines.push(`Software: ${ifd0[0x0131]}`);
        const dt = exif[0x9003] || ifd0[0x0132];
        if (dt) lines.push(`Date: ${dt}`);
        if (lat !== null && lon !== null) lines.push(`GPS: ${lat.toFixed(5)}, ${lon.toFixed(5)}`);
        return lines.length ? lines.join("\n") : null;
      }
      if (size < 2) break;
      off += 2 + size;
    }
    return null;
  };

  const fetchExif = async (src) => {
    if (cache.has(src)) return cache.get(src);
    try {
      const res = await fetch(src, { headers: { Range: "bytes=0-131071" } });
      const buf = await res.arrayBuffer();
      const text = parseExif(buf) || "No EXIF metadata";
      cache.set(src, text);
      return text;
    } catch {
      return "Unable to read (CORS blocked)";
    }
  };

  const onMove = (e) => {
    tip.style.left = `${Math.min(e.clientX + 14, window.innerWidth - 295)}px`;
    tip.style.top = `${Math.min(e.clientY + 14, window.innerHeight - 120)}px`;
  };
  const onOver = async (e) => {
    const img = e.target?.closest?.("img[src]");
    if (!img) return;
    tip.textContent = "Reading EXIF...";
    tip.style.display = "block";
    onMove(e);
    tip.textContent = await fetchExif(img.currentSrc || img.src);
  };
  const onOut = (e) => {
    if (e.target?.closest?.("img[src]")) tip.style.display = "none";
  };

  document.addEventListener("mouseover", onOver);
  document.addEventListener("mousemove", onMove);
  document.addEventListener("mouseout", onOut);

  window.__stackSnifferExifCleanup = () => {
    document.removeEventListener("mouseover", onOver);
    document.removeEventListener("mousemove", onMove);
    document.removeEventListener("mouseout", onOut);
    tip.remove();
  };
  return true;
}

(async () => {
    try {
      const [{ result: assets }] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        world: "MAIN",
        func: collectPageAssets
      });
      const blobs = [assets?.html || "", assets?.inlineScripts || "", ...(assets?.links || [])];
      if (assets?.inlineScripts?.trim()) {
        jsFiles.push({ name: "inline-scripts.js", content: assets.inlineScripts });
      }
      sameOriginScripts = (assets?.scriptUrls || []).filter((u) => {
        try { return new URL(u).origin === url.origin; } catch { return false; }
      });
      if (assets?.missingSri?.length) {
        auditIssues.push({
          title: `Missing SRI on ${assets.missingSri.length} external script/stylesheet(s)`,
          severity: "medium",
          detail: `Cross-origin resources lack integrity="sha384-..." attribute (e.g. ${assets.missingSri[0]}).`
        });
        document.getElementById("auditCount").textContent = `(${auditIssues.length})`;
      }
      const urlsToFetch = (assets?.scriptUrls || []).slice(0, 25); // ponytail: cap script fetches to keep popup fast
      const fetched = await Promise.allSettled(
        urlsToFetch.map(async (u, idx) => {
          const res = await fetch(u);
          if (!res.ok) return null;
          const text = await res.text();
          if (text.length > 1500000) return null; // skip >1.5MB bundles
          const rawName = new URL(u).pathname.split("/").pop() || `script-${idx}.js`;
          const name = `${idx}-${rawName.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
          return { name: name.endsWith(".js") ? name : `${name}.js`, content: text };
        })
      );
      for (const r of fetched) {
        if (r.status === "fulfilled" && r.value) {
          jsFiles.push(r.value);
          blobs.push(r.value.content);
        }
      }
      reconBlobs = blobs;
      reconLinks = assets?.links || [];
      recon = {
        ...extractArtifacts(reconBlobs, url.hostname, reconLinks, url.origin),
        spaRoutes: extractSpaRoutes(reconBlobs),
        cryptoIssues: scanLegacyCrypto(reconBlobs),
        llmIssues: scanLlmSurface(reconBlobs),
        postMessageIssues: scanPostMessage(reconBlobs),
        htmlComments: scanHtmlComments(assets?.html || "")
      };
    } catch {
      // Page may block scripting
    }
    reconLoading = false;
    if (activeTab === "recon") draw();
  })();

  cves = await fetchCves(results);
  cvesLoading = false;
  document.getElementById("cveCount").textContent = cves.length ? `(${cves.length})` : "";
  if (activeTab === "cves") draw();
})();
