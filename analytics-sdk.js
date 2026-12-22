/* Aggregate event counts only; configure dimensions with the protected operator CLI. */
(function () {
  "use strict";
  const apiBase = "https://events.aanalog.co"; // Public build-time HTTPS origin; empty keeps local same-origin behavior.
  const script = document.currentScript;
  if (!script) return;
  function quiet() { return Promise.resolve(); }
  try {
    const subtle = typeof crypto !== "undefined" && crypto && crypto.subtle;
    if (!subtle || typeof crypto.getRandomValues !== "function") {
      // No WebCrypto (not a secure context): events are never sent readable, so not at all.
      window.aanalogAnalytics = Object.freeze({track: quiet});
      return;
    }
    const endpoint = new URL("/events", apiBase || script.src).href;
    const keyEndpoint = new URL("/events/key", apiBase || script.src).href;
    const campaign = script.dataset.campaign || "";
    const KEY_AGE = 50000; // Keys live 60-120 s on the server; refetch after 50 s.
    let referrer = "";
    try { referrer = document.referrer ? new URL(document.referrer).hostname : ""; } catch (_) {}
    let current = null, pending = null; // current: {raw, kid, key, at}

    function toB64url(bytes) {
      let text = "";
      for (let i = 0; i < bytes.length; i++) text += String.fromCharCode(bytes[i]);
      return btoa(text).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    }
    function fromB64url(value) {
      const text = atob(value.replace(/-/g, "+").replace(/_/g, "/"));
      const bytes = new Uint8Array(text.length);
      for (let i = 0; i < text.length; i++) bytes[i] = text.charCodeAt(i);
      return bytes;
    }

    // One key request at a time; any failure leaves no key (and then nothing is sent).
    function fetchKey() {
      if (!pending) {
        pending = fetch(keyEndpoint, {
          method: "GET", credentials: "omit", cache: "no-store", referrerPolicy: "strict-origin"
        }).then(function (response) {
          return response && response.ok ? response.json() : null;
        }).then(function (data) {
          if (!data || typeof data.key !== "string" || data.key.length > 64 ||
              typeof data.kid !== "number" || data.kid !== Math.floor(data.kid)) return null;
          return subtle.importKey("raw", fromB64url(data.key), {name: "AES-GCM"}, false, ["encrypt"])
            .then(function (key) { current = {raw: data.key, kid: data.kid, key: key, at: Date.now()}; });
        }).catch(function () { current = null; }).then(function () { pending = null; });
      }
      return pending;
    }

    function freshKey(force) {
      if (!force && current && Date.now() - current.at < KEY_AGE) return Promise.resolve(current);
      if (force) current = null;
      return fetchKey().then(function () { return current; });
    }

    function send(event, k) {
      const plain = {event: event, path: location.pathname, campaign: campaign, referrer: referrer};
      const iv = crypto.getRandomValues(new Uint8Array(12)); // fresh for every event
      return subtle.encrypt({name: "AES-GCM", iv: iv}, k.key, new TextEncoder().encode(JSON.stringify(plain)))
        .then(function (sealed) {
          return fetch(endpoint, {
            method: "POST", credentials: "omit", referrerPolicy: "strict-origin",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({v: 1, kid: k.kid, iv: toB64url(iv), ct: toB64url(new Uint8Array(sealed))}),
            keepalive: true
          });
        });
    }

    function track(event) {
      try {
        return freshKey(false).then(function (first) {
          if (!first) return;
          return send(event, first).then(function (response) {
            if (response && response.status === 400) {
              // Refused (a stale key looks like any invalid event): one retry, new key.
              return freshKey(true).then(function (second) {
                if (second && second.raw !== first.raw) return send(event, second);
              });
            }
          });
        }).catch(function () { /* Analytics failure never blocks the page. */ });
      } catch (_) {
        return quiet();
      }
    }
    // Redirect pages can wait briefly for this automatic pageview without sending another.
    window.aanalogAnalytics = Object.freeze({track, pageview: track("pageview")});
  } catch (_) { /* Analytics failure never blocks the page. */ }
}());
