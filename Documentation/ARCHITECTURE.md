# Aanalog website | Architecture

[Project memory](PROJECT_MEMORY.md)

Start with index.html, products/index.html and styles.css. Check support/, privacy/, terms/ and newsletter/ for related links. Inspect preview.js and site-analytics.js when changing browser behavior. Preserve CNAME and .nojekyll.

## AaronFilm links

Porkbun forwards aaronfilm.app temporarily to https://www.aanalog.co/aaronfilm with the requested path included. Keep HTTPS working at both hosts. GitHub Pages serves the route directories. The root still opens the untagged iPhone listing via HTML refresh.

Named campaign pages contain two fixed store links. The shared stores.js opens Google Play on Android and the App Store on identified iOS devices. Desktop, unknown devices and browsers blocking JavaScript see both badges. Keep the store links usable without scripts. Never interpolate visitor parameters. Preserve the Apple provider and campaign tokens and use the same campaign name for Google Play's UTM parameters and encoded install referrer. These tags support acquisition reporting. They do not establish purchase attribution.

Use /aaronfilmqa for end-to-end store checks. For production campaigns intercept outgoing requests before contacting either store. Check HTTPS, campaign names, both trailing slash variants, extra query parameters, small screens and the fallback after publishing. Unknown paths should return 404.

### Campaign analytics

The shared store script loads the website SDK once. Its automatic pageview counts visits by exact path. Use the service's daily visitor estimate for that path, without adding daily estimates to infer unique people over a longer period. Referring hosts are available only when the browser supplies them. No query strings, fragments, store URLs or additional identifiers are sent by the route.

Configure the analytics service for both fixed paths, `/aaronfilm/aaronfilmqa/` and `/aaronfilm/gksieben/`, with these events. Preserve the default empty campaign field. Separate QA traffic by path.

| Event | Measure |
| --- | --- |
| `pageview` | Campaign visits, including visitors who leave the chooser |
| `aaronfilm_ios_redirect` | Automatic App Store handoffs |
| `aaronfilm_android_redirect` | Automatic Google Play handoffs |
| `aaronfilm_app_store_click` | App Store badge selections |
| `aaronfilm_google_play_click` | Google Play badge selections |

For each store add its redirects and badge selections. Keep visits separate. These are attempts, with possible reloads, bots, browser blocking or missing events. They cannot establish sales. Navigation waits at most 800 ms for analytics. Before publishing, test both badges and simulated devices on the QA route and confirm accepted events and report counts. Keep the root and other website metrics unchanged.
