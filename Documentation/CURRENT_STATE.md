# Aanalog website | Current State

[Project memory](PROJECT_MEMORY.md)

At d3bb590 the press section includes the Korean AaronFilm photo test. The preceding change added Google Play badges for AaronFilm and Aaron8mm. Verify mobile wrapping, both storefront destinations and press links when changing those sections.

Foxcatcher™ Beta 0.25.24 explains the single in-app agreement, the two optional settings selected for new testers and the removal of the weekly chart. Keep the quiet high-risk disclosure. The January 1, 2027 [privacy notice](../privacy/index.html#foxcatcher) links from the beta download page. It distinguishes required activity research with no scheduled deletion from optional reporting and feedback scheduled for deletion after 30 days. Compare changes against the app’s PATTERN-SYNC.md, ACCOUNTS.md and feedback retention configuration. Keep the installer agreement unchanged unless updating the signed app too.

Chrome verified both page widths, the privacy anchor and the uninstall link at 320, 390 and 1280 pixels. Recheck the live HTML after publication. This change leaves the package and update feed unchanged.

## AaronFilm store links

The named routes added in ec58ceb now support both mobile platforms so Android visitors can reach Google Play. The root keeps its original destination. See [routing and checks](ARCHITECTURE.md#aaronfilm-links). Local Chrome tests on the QA and creator pages covered simulated iPhone, Android and Instagram user agents, desktop and unknown devices, disabled scripts, fixed campaign parameters and fallback layouts at 320, 390 and 1280 pixels. Store reporting depends on actual acquisitions and reporting thresholds. Android revenue attribution remains unverified.

Campaign analytics work starts from ed1c6b1 to measure visits and store handoffs independently of store reporting. The QA pageview returned HTTP 400 (invalid fields) from the live collector. Server configuration and readback of totals are outstanding. See [campaign analytics](ARCHITECTURE.md#campaign-analytics) before enabling collection. Local tests with a substitute SDK checked 16 routing and event cases and six failure cases covering blocked, unresponsive and rejected tracking.
