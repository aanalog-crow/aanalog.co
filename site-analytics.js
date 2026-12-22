(() => {
  // Only fixed event names go to the SDK, never link destinations or form values.
  const actions = [
    ['a.download[download][href$=".pkg"]', "foxcatcher_beta_download_click"],
    ['button#download', "aaronfilm_beta_download_click"],
    ['a.more-link[href$="#aaron8mm"]', "aaron8mm_explore_click"],
    ['a.more-link[href$="#aaronfilm"]', "aaronfilm_explore_click"],
    ['a.more-link[href$="#aaroncam"]', "aaroncam_explore_click"],
    ['a[href^="https://apps.apple.com/app/aaron8mm/"]', "aaron8mm_app_store_click"],
    ['a[href^="https://apps.apple.com/app/aaronfilm/"]', "aaronfilm_app_store_click"],
    ['a[href^="https://apps.apple.com/app/aaroncam/"]', "aaroncam_app_store_click"],
    ['#press a[href^="https://"]', "press_article_click"],
    ['a[href^="https://www.instagram.com/"]', "instagram_click"],
    ['a[href="mailto:support@aanalog.co"], a[href^="mailto:support@aanalog.co?"]', "support_email_click"]
  ];

  document.addEventListener("click", async (event) => {
    if (!(event.target instanceof Element)) return;
    const action = actions.find(([selector]) => event.target.closest(selector));
    if (!action) return;
    try {
      await window.aanalogAnalytics?.track(action[1]);
    } catch {
      // Navigation must still work if analytics fails.
    }
  });
})();
