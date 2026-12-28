# peel

> Peeling back the layers of a page (DOM, headers, storage, JS bundles, EXIF, TLS) without touching the server.

A fast, lightweight, zero-dependency **Manifest V3** Chrome extension — **4 code files + icons**, **no build step**, and **no always-on content scripts**.

---

## Quick Start

1. Open `chrome://extensions` in Chrome.
2. Enable **Developer mode** (top right).
3. Click **Load unpacked** and select this `peel/` folder.
4. Visit any `http://` or `https://` website (refresh once if it was already open so response headers, IP, and network domains are captured).
5. Click the **peel** icon in the toolbar.

---

## Architecture

| File / Folder | Role |
| :--- | :--- |
| `manifest.json` | MV3 manifest (`activeTab`, `scripting`, `webRequest`, `tabs`, `cookies`, `declarativeNetRequest`, `storage`, `debugger`, `<all_urls>`). |
| `background.js` | Service worker that passively caches main-frame HTTP response headers, server IP (`details.ip`), and up to 200 outbound network domains per tab. Cleans up on tab close. |
| `popup.html` | High-contrast light/dark widget UI (`#EBEBE6` canvas, `#0A0A0A` rounded header, crisp white cards, `#F03E22` coral-red accent) with live filter, count badge, header actions (`EXIF`, `AI`, `Seed`, `Report`, `JSON`), and 9 tabs. |
| `popup.js` | All detection, auditing, passive parsing, CDP TLS inspection, pure-JS ZIP creation, EXIF parsing, JWT decoding, encoding/decoding, `declarativeNetRequest` header rules, session snapshots, baseline JSON diffing, FIRST EPSS enrichment, and SHA-384 Markdown report generation. |
| `icons/` | Custom lemon logo PNG icons (`icon16.png`, `icon48.png`, `icon128.png`). |

---

## Header Actions

- **`↗` (Pop Out)** — Detaches **peel** into a draggable, resizable floating window pinned to the active tab so you can inspect side-by-side.
- **`EXIF: OFF / ON`** — Opt-in hover inspector injected only when toggled on. Hovering over any `<img>` fetches only the first **128 KB** (`Range: bytes=0-131071`), parses JPEG EXIF (`APP1` / TIFF IFD0, ExifIFD, GPSIFD) in pure JS, and shows camera make/model, software, timestamp, and decimal GPS coordinates in a floating tooltip.
- **`AI`** (*Compact AI Context*) — Copies a token-lean Markdown brief (strips `Fonts / Media`) containing **Stack + Versions**, **WAF/CDN**, **Missing/Weak Headers & Cookies**, **Exposed Files / Source Maps**, **postMessage Findings**, **API Endpoints**, **SPA Routes**, **Potential Secrets**, **Legacy Crypto**, **LLM Surface**, and **OSV CVEs**.
- **`Seed`** (*Playwright / API Test-Seed JSON*) — Copies a structured JSON skeleton (`baseURL`, `routes`, `apiEndpoints`, `queryParams`, `authCookies`, `expectedSecurityHeaders`, `missingHeaders`) for automated smoke tests.
- **`Report`** — Downloads `<host>-report.md` containing every collected section (stack, infra, `dns`, `tls`, `audit`, `exposure`, `cves`/`epss`, `recon`, cookies, storage, `qa`, `routeLog`) plus a **Crypto-Readiness Badge** and a Web Crypto **SHA-384** integrity digest.
- **`JSON`** — Copies the full structured scan payload (`host`, `infra` incl. `dns`, `tls`, `qa`, `routeLog`, `wafs`, `stack`, `recon`, `audit`, `cves` incl. `epss`) to the clipboard. Note: baseline `diff` runs interactively inside **Tools**.

---

## Tabs & Features

### 1. **Stack** (Tech Stack, Versions & Browser-Native Surfaces)
Combines **7 signal sources** and deduplicates results (preferring entries with exact versions):
- **`global`** — `window` objects in the page's `MAIN` world (frameworks, libraries, auth, BaaS, payments, analytics, chat).
- **`dom` / `css`** — DOM markers (`ng-version`, `astro-island`, `q:container`, React fibers, Tailwind `--tw-` vars), **`WebMCP (experimental / draft)`**, **`FedCM`**, **`WebAuthn / Passkeys`**, and **`Shadow DOM (N open)`**.
- **`meta`** — `<meta name="generator">` tags with version extraction.
- **`asset`** — Versioned script/stylesheet URLs.
- **`header`** — Main-frame HTTP response headers (`Server`, `X-Powered-By`, `CF-Ray`, `X-Vercel-Id`, `X-Fastly-Request-Id`, `X-Akamai-Transformed`, `X-Railway-Edge`, `Fly-Request-Id`, etc.).
- **`network`** — Outbound hostnames for **Auth**, **Database / BaaS**, **Payments**, **Analytics / Monitoring**, **AI / LLM** (OpenAI, Anthropic, Google Gemini, Cohere, Hugging Face, Groq, Replicate, Together AI, LangChain/LangSmith), **CMS / Headless**, **Chat / Support**, **Fonts / Media**, and **Hosting / CDN**.
- **`cookie`** — Backend framework/service cookie fingerprints (`PHPSESSID`, `JSESSIONID`, `connect.sid`, `ASP.NET_SessionId`, `csrftoken`, `laravel_session`, `next-auth`, `Clerk`, `Supabase Auth`, `WordPress`, `Shopify`, `Cloudflare`).
- **WAF / Banner-Masking Warning** — Banner displayed when `Cloudflare`, `Akamai`, `Fastly`, `Sucuri`, or `AWS CloudFront` is detected.

### 2. **Infra** (IP, Hosting, DNS Security & TLS/Certificate)
- **IP Address** — Captured from `webRequest.onCompleted` (`details.ip`), falling back to `dns.google` DoH.
- **Hosting / ISP, ASN & Location** — Free `ipwho.is` lookup (no API key required).
- **DNS Security & Mail Records** — Free `dns.google` DoH lookups for **`SPF`**, **`DMARC`**, **`CAA`**, and **`MX`** (missing SPF/DMARC/CAA highlighted in coral-red).
- **Active Port & Server Banner** — Shows current port (`443 (HTTPS)` / `80 (HTTP)` or custom) and raw `Server` header.
- **`Inspect TLS` (Opt-in CDP)** — Attaches `chrome.debugger` (`1.3`) only on click, reloads with `ignoreCache: true`, captures `response.securityDetails`, and immediately detaches. Displays **Protocol** (e.g. `TLS 1.3` / `QUIC`), **Key Exchange** (highlights post-quantum groups like `X25519MLKEM768`), **Cipher** (e.g. `AES_256_GCM`), **Issuer**, **Subject**, and **Valid Until**.

### 3. **Assets** (Passive JS/DOM Parser, Auditors, Crawler, CT & ZIP)
- **Potential Secrets / Keys** — Masked previews (`AWS`, `Google`, `Stripe`, `GitHub`, `Slack`, `OpenAI`, `Anthropic`, `Hugging Face`, `Groq`, `JWT`) filtered with **Shannon entropy ≥ 3.2**.
- **Crypto Hygiene / Legacy Crypto** — Flags `MD5`, `SHA-1`, `DES`/`3DES`, `RC4`, `Math.random()` near security variable names, literal `iv: new Uint8Array([`, and `crypto.subtle.importKey("raw", ...)`.
- **LLM / AI Surface Checks** — Flags unsanitized LLM-to-DOM sinks (`dangerouslySetInnerHTML`, `innerHTML`, `v-html`, `eval`, `new Function`), leaked `systemPrompt` / `inputSchema`, MCP/SSE endpoints (`/mcp`, `/sse`, `/v1/messages`, `text/event-stream`), `wss://` WebSockets, and `new EventSource(`.
- **`postMessage` Auditor** — Scans `addEventListener("message", ...)` / `.onmessage =` for missing `.origin` checks, weak substring checks (`.includes`/`.indexOf`/`.endsWith`), `window.origin` comparisons, and dangerous sinks.
- **HTML Comments (Dev Leaks)** — Flags `<!-- ... -->` comments mentioning `TODO`, `FIXME`, `HACK`, `API`, `key`, `secret`, `token`, `password`, `internal`, `admin`, `staging`, or `debug`.
- **SPA Routes, API Endpoints, Subdomains, Parameters, External Domains & Hyperlinks** — Deduplicated and alphabetically sorted.
- **`Crawl Site`** — Opt-in same-origin BFS crawl (max 15 pages, depth 2) **plus** passive **Certificate Transparency (`crt.sh`)** subdomain lookup.
- **`Download JS (.zip)`** — Zero-dependency pure-JS ZIP builder (STORE + CRC32).

### 4. **Cookies** (Manager & Import/Export)
- View, search, **+ Add**, **Edit**, **Del**, **Protect / Unlock**, **Export JSON**, **Export Netscape**, and **Import** (JSON or Netscape format).

### 5. **Storage** (Session Snapshots, Web Storage & IndexedDB)
- **Session Snapshots** — Named `{ cookies, localStorage, sessionStorage }` profiles stored per host in `chrome.storage.local` with 1-click **+ Save**, **Load**, **Del**, **Export**, and **Import** (JSON array).
- **`localStorage` & `sessionStorage`** — View, **+ Add**, **Edit**, **Del** with automatic **JWT** highlighting.
- **`IndexedDB`** — Lists databases and versions (`indexedDB.databases()`).

### 6. **Tools** (Utilities)
- **JWT Decoder (Read-Only)** — Decodes header/payload JSON with `iat`/`exp` timestamps and `VALID` / `EXPIRED` status.
- **Encoder / Decoder** — **Base64**, **URL**, **Hex**, and **HTML entity**.
- **Custom Request Header (`declarativeNetRequest`)** — Set/clear a zero-latency request header scoped strictly to `requestDomains: [hostname]`.
- **Compare to Baseline (JSON)** — Load a previous **peel** JSON export to see `+` added and `-` removed **Stack**, **External Domains**, **API Endpoints**, **SPA Routes**, **Audit Issues**, and **CVEs**.

### 7. **QA** (Opt-In Testing Suite)
Nothing runs until you click **`Run QA Check`** or **`Watch Routes`**:
- **Load Timing** — `TTFB`, `DOMContentLoaded`, `Load`, `FCP`, and transfer size (KB).
- **Accessibility (a11y)** — Images missing `alt`, unlabeled inputs, empty buttons, missing `<html lang>`, duplicate IDs.
- **Form & Input Hygiene** — Forms submitting over `http:`, `POST` forms without a CSRF-like field, password inputs missing `autocomplete`.
- **Mobile / SEO / Media** — `viewport` meta, `og:title`, `og:image`, `canonical` link, and oversized images (`>2x` rendered width).
- **Failed Requests / Broken Assets** — Passively captured `4xx`/`5xx` responses (capped at 30/tab) plus `HEAD` checks on up to 15 unique links/images.
- **SPA Route Watcher (`Watch Routes`)** — Hooks `pushState`, `replaceState`, `popstate`, and `hashchange` in the `MAIN` world (only when toggled on) to log up to 30 timestamped route transitions.
- **`QA Report`** — Downloads `peel-qa-report.md` documenting Load Timing, a11y, Form Hygiene, Mobile/SEO/Media, every `4xx`/`5xx` or broken asset URL, and the SPA Route Log.

### 8. **Audit** (Headers, Cookies, SRI, Source Maps, CORS & Exposure Check)
- Checks `CSP`, `HSTS`, `X-Content-Type-Options`, `X-Frame-Options` / `frame-ancestors`, `Referrer-Policy`, `Permissions-Policy`, wildcard CORS, **Trusted Types** (`require-trusted-types-for 'script'`), deprecated `Report-To` vs `Reporting-Endpoints`, **COOP**, and **COEP**.
- **Third-Party Script Integrity (SRI)** — Flags cross-origin `<script src>` / `<link rel="stylesheet">` missing `integrity`.
- Flags session/auth/CSRF cookies missing `Secure`, `HttpOnly`, or `SameSite`.
- **`Check Files`** (opt-in, current origin only) — Content-signature checks for `/.git/HEAD`, `/.svn/entries`, `/.hg/requires`, `/.DS_Store`, `/.env`, `/.htaccess`, `/robots.txt`, `/sitemap.xml`, `/humans.txt`, `/security.txt`, and `/.well-known/security.txt`, plus lightweight `HEAD` **`.js.map` source map checks** on up to 8 same-origin scripts.

### 9. **CVEs** (OSV.dev + FIRST EPSS)
- Queries **OSV.dev** for detected npm packages with exact versions.
- Enriches `CVE-*` IDs with live **FIRST EPSS** exploit-probability scores (sorted highest first).
- Tags unversioned/bundled npm packages as **`unverified`** so testers never mistake "version unreadable" for "0 CVEs".

---

## Performance & Design Limits

- **No build step, no external dependencies, no always-on content scripts.**
- `MAX_DOMAINS = 200` per tab in `background.js`.
- Fetches at most **25 JS files** per scan (skips bundles > 1.5 MB).
- Same-origin crawl capped at **15 pages / depth 2**.
- Source map `HEAD` check capped at **8 same-origin scripts**.
- EXIF hover fetches at most **128 KB** per image via HTTP `Range`.

## Known Browser Limitations

- **Open port scanning & arbitrary service enumeration** are blocked by Chrome (no raw sockets).
- **Hidden backend languages, frameworks, and databases** cannot be detected if the server strips headers and doesn't talk to the database from the client.
- **Out-of-band (OOB) callback servers** and **high-speed fuzzing** cannot run inside a sandboxed browser extension.
