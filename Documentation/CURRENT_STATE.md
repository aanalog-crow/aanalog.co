# Aanalog website | Current State

[Project memory](PROJECT_MEMORY.md)

At d3bb590 the press section includes the Korean AaronFilm photo test. The preceding change added Google Play badges for AaronFilm and Aaron8mm. Verify mobile wrapping, both storefront destinations and press links when changing those sections.

Foxcatcher™ Beta 0.25.23 describes quiet monitoring on the download page and in What’s new. All live findings, including high risk, remain available in Activity without interrupting testers. Keep the disclosure visible while this behavior is active. Verify the page, feed, signed download and updater after deployment.

## AaronFilm App Store links

Starting from 59074cc, the static pages under /aaronfilm/ give the short domain distinct destinations for the regular listing and two campaign links. The registrar can preserve paths but does not map paths to different destinations. See [routing and checks](ARCHITECTURE.md#aaronfilm-links). Local checks covered the fixed destinations, extra query parameters, trailing slashes, missing paths and the fallback at 320, 390 and 1280 pixels. Apple reports attribution separately from link navigation.
