(() => {
  const apple = document.getElementById("app-store");
  const google = document.getElementById("google-play");
  const agent = navigator.userAgent;
  const android = /Android/i.test(agent) || navigator.userAgentData?.platform === "Android";
  const ios = /iPhone|iPad|iPod/i.test(agent);
  const campaign = document.currentScript.dataset.campaign;
  const endpoint = "https://script.google.com/macros/s/AKfycbyMP-p64vmXvukfuj9VXLf17Kd90p3esJxJaw6UmHJ9Sam4tYSI0WQlGPivS9OMUFW7/exec";

  function source() {
    if (!document.referrer) return "unknown";
    const host = new URL(document.referrer).hostname;
    if (/(^|\.)instagram\.com$/.test(host)) return "instagram";
    if (/(^|\.)(youtube\.com|youtu\.be)$/.test(host)) return "youtube";
    return "other";
  }

  // One initial action per visit. A badge tap is a handoff, never another visit.
  // No cookies, visitor IDs, raw referrers, location parameters or store URLs.
  function count(action) {
    try {
      if (campaign !== "gksieben" && campaign !== "aaronfilmqa") return;
      fetch(endpoint, {
        method: "POST", mode: "no-cors", keepalive: true, credentials: "omit",
        referrerPolicy: "no-referrer",
        body: [campaign, action, source()].join("|")
      }).catch(() => {});
    } catch {
      // A blocked counter or unsupported browser must not delay navigation.
    }
  }

  function route() {
    if (android || ios) {
      count(android ? "android" : "ios");
      location.replace(android ? google.href : apple.href);
      return;
    }
    count("chooser");
    function observe(link, action) {
      link.addEventListener("click", e => {
        if (!e.defaultPrevented && e.button === 0) count(action);
      });
      link.addEventListener("auxclick", e => {
        if (!e.defaultPrevented && e.button === 1) count(action);
      });
    }
    observe(apple, "appleTap");
    observe(google, "playTap");
  }

  if (document.prerendering) {
    document.addEventListener("prerenderingchange", route, { once: true });
  } else {
    route();
  }
})();
