# Aanalog website | Current State

[Project memory](PROJECT_MEMORY.md)

At d3bb590 the press section includes the Korean AaronFilm photo test. The preceding change added Google Play badges for AaronFilm and Aaron8mm. Verify mobile wrapping, both storefront destinations and press links when changing those sections.

Foxcatcher™ Beta 0.25.24 explains the single in-app agreement, the two optional settings selected for new testers and the removal of the weekly chart. Keep the quiet high-risk disclosure. The privacy page still needs review for Mac beta data handling before wider invitations. Verify the live page, feed, download and automatic update after deployment.

## AaronFilm App Store links

Starting from 59074cc, the static pages under /aaronfilm/ give the short domain distinct destinations for the regular listing and two campaign links. The registrar can preserve paths but does not map paths to different destinations. See [routing and checks](ARCHITECTURE.md#aaronfilm-links). Local checks covered the fixed destinations, extra query parameters, trailing slashes, missing paths and the fallback at 320, 390 and 1280 pixels. Apple reports attribution separately from link navigation.
