# Aanalog website | Architecture

[Project memory](PROJECT_MEMORY.md)

Start with index.html, products/index.html and styles.css. Check support/, privacy/, terms/ and newsletter/ for related links. Inspect preview.js and site-analytics.js when changing browser behavior. Preserve CNAME and .nojekyll.

## AaronFilm links

Porkbun forwards aaronfilm.app temporarily to https://www.aanalog.co/aaronfilm with the requested path included. Keep HTTPS working at both hosts. GitHub Pages serves the route directories. The root still opens the untagged iPhone listing via HTML refresh.

Named campaign pages contain two fixed store links. The shared stores.js opens Google Play on Android and the App Store on identified iOS devices. Desktop, unknown devices and browsers blocking JavaScript see both badges. Keep the store links usable without scripts. Never interpolate visitor parameters. Preserve the Apple provider and campaign tokens and use the same campaign name for Google Play's UTM parameters and encoded install referrer. These tags support acquisition reporting. They do not establish purchase attribution.

Use /aaronfilmqa for end-to-end store checks. For production campaigns intercept outgoing requests before contacting either store. Check HTTPS, campaign names, both trailing slash variants, extra query parameters, small screens and the fallback after publishing. Unknown paths should return 404.
