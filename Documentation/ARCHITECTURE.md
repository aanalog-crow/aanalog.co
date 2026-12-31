# Aanalog website | Architecture

[Project memory](PROJECT_MEMORY.md)

Start with index.html, products/index.html and styles.css. Check support/, privacy/, terms/ and newsletter/ for related links. Inspect preview.js and site-analytics.js when changing browser behavior. Preserve CNAME and .nojekyll.

## AaronFilm links

Porkbun should temporarily forward aaronfilm.app to https://www.aanalog.co/aaronfilm with the requested path included. Keep HTTPS working at both hosts. GitHub Pages serves the route directories. Each page uses an immediate HTML refresh and a matching App Store link for browsers that block refreshes. No scripts run on these pages.

The root opens the untagged iPhone listing. Named routes use fixed App Store Connect URLs. Never interpolate visitor parameters or derive campaign credit from the referring browser. Use /aaronfilmqa for end-to-end checks. Inspect the HTML for other routes without following their refreshes. Check the HTTPS response, each destination and the trailing slash variants after publishing. Unknown paths should return 404.
