(() => {
  const apple = document.getElementById("app-store");
  const google = document.getElementById("google-play");
  const agent = navigator.userAgent;
  const android = /Android/i.test(agent) || navigator.userAgentData?.platform === "Android";
  const ios = /iPhone|iPad|iPod/i.test(agent);

  // The SDK records one pageview per load. The fixed page path identifies the campaign.
  // Load it independently so blocked analytics cannot strand a visitor.
  const ready = new Promise(resolve => {
    const sdk = document.createElement("script");
    sdk.src = "/analytics-sdk.js?v=2";
    sdk.onload = () => resolve(window.aanalogAnalytics);
    sdk.onerror = () => resolve();
    document.head.append(sdk);
  });

  async function record(event) {
    const analytics = await ready;
    if (analytics) await Promise.all([analytics.pageview, analytics.track(event)]);
  }

  let leaving = false;
  async function forward(link, event, automatic) {
    if (leaving) return;
    leaving = true;
    let timer;
    const timeout = new Promise(resolve => { timer = setTimeout(resolve, 800); });
    try {
      await Promise.race([record(event), timeout]);
    } catch {
      // Send visitors on even if the SDK fails.
    } finally {
      clearTimeout(timer);
      leaving = false;
    }
    if (automatic) location.replace(link.href);
    else location.assign(link.href);
  }

  if (android || ios) {
    forward(android ? google : apple, android ? "aaronfilm_android_redirect" : "aaronfilm_ios_redirect", true);
    return;
  }

  // Keep ordinary link behavior for new tabs, downloads and middle clicks.
  function observe(link, event) {
    function activate(e) {
      if (e.defaultPrevented || e.button > 1) return;
      if (e.button === 1 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        record(event).catch(() => {});
        return;
      }
      e.preventDefault();
      forward(link, event, false);
    }
    link.addEventListener("click", activate);
    link.addEventListener("auxclick", activate);
  }
  observe(apple, "aaronfilm_app_store_click");
  observe(google, "aaronfilm_google_play_click");
})();
