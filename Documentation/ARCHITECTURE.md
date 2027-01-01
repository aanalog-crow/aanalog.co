# Aanalog website | Architecture

[Project memory](PROJECT_MEMORY.md)

Start with index.html, products/index.html and styles.css. Check support/, privacy/, terms/ and newsletter/ for related links. Inspect preview.js and site-analytics.js when changing browser behavior. Preserve CNAME and .nojekyll.

## AaronFilm links

Porkbun forwards aaronfilm.app temporarily to https://www.aanalog.co/aaronfilm with the requested path included. Keep HTTPS working at both hosts. GitHub Pages serves the route directories. The root still opens the untagged iPhone listing via HTML refresh.

Named campaign pages contain two fixed store links. The shared stores.js opens Google Play on Android and the App Store on identified iOS devices. Desktop, unknown devices and browsers blocking JavaScript see both badges. Keep the store links usable without scripts. Never interpolate visitor parameters. Preserve the Apple provider and campaign tokens and use the same campaign name for Google Play's UTM parameters and encoded install referrer. These tags support acquisition reporting. They do not establish purchase attribution.

Use /aaronfilmqa for end-to-end store checks. For production campaigns intercept outgoing requests before contacting either store. Check HTTPS, campaign names, both trailing slash variants, extra query parameters, small screens and the fallback after publishing. Unknown paths should return 404.

### Campaign analytics

The named routes use a separate AaronFilm counter on Google Apps Script. Each page sets a fixed campaign in the script tag. No other analytics SDK runs on those pages. A best-effort keepalive POST carries only the campaign, action and source category. Navigation never waits for collection. No cookies, visitor IDs, raw referring URLs, query parameters or fragments are sent by the counter.

| Action | Visit | Store handoff |
| --- | --- | --- |
| ios | Yes | App Store |
| android | Yes | Google Play |
| chooser | Yes | None |
| appleTap | No | App Store |
| playTap | No | Google Play |

The project keeps one aggregate row per campaign and UTC day. Each action has four counters in order for Instagram, YouTube, other and unknown. Sources in the report count visits only. Keep the write-only public deployment separate from the owner-only reporting deployment. Never publish the report handler on the public endpoint. Keep private report URLs and figures out of this repository.

Totals include repeated visits and may include bots. Blockers, quotas, stripped referrers or closed browsers can cause gaps. These counts cannot establish sales or unique visitors. Run `node --test tests/aaronfilm.test.cjs` from the root. Compare before/after QA totals for simulated mobile and desktop traffic. Intercept the counter and stores when testing the creator route.
