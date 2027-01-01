# Aanalog website | Current State

[Project memory](PROJECT_MEMORY.md)

At d3bb590 the press section includes the Korean AaronFilm photo test. The preceding change added Google Play badges for AaronFilm and Aaron8mm. Verify mobile wrapping, both storefront destinations and press links when changing those sections.

Foxcatcher™ Beta 0.25.25 adds a signed update helper. Publish the notarized package, latest.json and foxcatcherbeta/index.html together. Older versions need one manual upgrade. Explain idle installation, the Preferences switch, manual fallback and both helper removal paths. Keep the quiet high-risk disclosure. The January 1, 2027 [privacy notice](../privacy/index.html#foxcatcher) links from the beta download page. It distinguishes required activity research with no scheduled deletion from optional reporting and feedback scheduled for deletion after 30 days. Compare changes against the app’s PATTERN-SYNC.md, ACCOUNTS.md and feedback retention configuration. Keep the installer agreement unchanged unless updating the signed app too.

Chrome verified both page widths, the privacy anchor and the uninstall link at 320, 390 and 1280 pixels. Recheck the live HTML after publication. Compare the live installer with the feed digest and run both app updater tests with --live.

## AaronFilm store links

The named routes added in ec58ceb now support both mobile platforms so Android visitors can reach Google Play. The root keeps its original destination. See [routing and checks](ARCHITECTURE.md#aaronfilm-links). Local Chrome tests on the QA and creator pages covered simulated iPhone, Android and Instagram user agents, desktop and unknown devices, disabled scripts, fixed campaign parameters and fallback layouts at 320, 390 and 1280 pixels. Store reporting depends on actual acquisitions and reporting thresholds. Android revenue attribution remains unverified.

The shared website collector rejected the campaign paths. The dedicated AaronFilm counter replaces the integration in 620e929. See [campaign analytics](ARCHITECTURE.md#campaign-analytics). Local Chrome checks covered both campaigns, blocked reporting, no JavaScript, source classification and the chooser. Test submissions reached the separate QA totals on the private report. Anonymous report access requires sign-in. Verify the same QA increments on the live domain after publication. Store purchase attribution is separate.
