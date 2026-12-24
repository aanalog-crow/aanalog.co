# Aanalog Website

Static website for Aanalog, LLC, published with GitHub Pages.

## Pages

- Home: `/`
- Support: `/support/`
- Privacy: `/privacy/`
- Terms: `/terms/`
- Foxcatcher™ Terms of Service: `/foxcatcher/terms/`. Keep the dated `div#agreement` identical to `foxcatcher-next/mac/installer/resources/Terms.html` in the app repository.
- Newsletter: `/newsletter/` redirects to The World Is a First Draft signup page on beehiiv.
  Open Graph metadata and a locally hosted portrait provide rich link previews in Messages and other sharing apps.

## Product titles

Use **Foxcatcher™** (one ™ directly after the name) in visible product titles,
headings, browser titles, and social preview titles. Check the rendered page and
its metadata. Keep prose, consent text, URLs, filenames, and identifiers unchanged.

## Deployment

GitHub Pages serves the `main` branch from the repository root.

Keep only the current Foxcatcher™ Beta installer in `foxcatcherbeta/`. For each
release, remove the previous package in the same commit that adds the new one
and updates the download link and `latest.json`. Verify the published download
and in-app update after deployment.
