// Offline checks. No request leaves the test.
const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const route = fs.readFileSync("aaronfilm/stores.js", "utf8");

function visit(campaign, userAgent, referrer, {blocked, prerendering} = {}) {
  const events = [], opened = [], handlers = {};
  const register = id => (name, fn) => { handlers[id + name] = fn; };
  vm.runInNewContext(route, {
    URL,
    document: {
      currentScript: {dataset: {campaign}}, referrer, prerendering,
      getElementById: id => ({href:id, addEventListener:register(id)}),
      addEventListener: register("")
    },
    location: {replace: id => opened.push(id)},
    navigator: {userAgent},
    fetch: (url, options) => {
      events.push({url,...options});
      if (blocked) throw new Error("blocked");
      return Promise.resolve();
    }
  });
  for (const event of events) {
    assert.equal(new URL(event.url).hostname, "script.google.com");
    assert.equal(event.keepalive, true);
    assert.equal(event.credentials, "omit");
    assert.equal(event.referrerPolicy, "no-referrer");
  }
  return {bodies: () => events.map(e => e.body), opened, handlers};
}

for (const name of ["aaronfilmqa", "gksieben"]) {
  test(name + " uses matching fixed campaign tags", () => {
    const html = fs.readFileSync("aaronfilm/" + name + "/index.html", "utf8");
    for (const tag of ['data-campaign="' + name + '"', 'ct=' + name + '&amp;',
      'utm_campaign=' + name + '&amp;', 'utm_campaign%3D' + name + '"']) {
      assert.ok(html.includes(tag), tag);
    }
    assert.ok(!html.includes("analytics-sdk"));
  });
  test(name + " sends one mobile event even if tracking fails", () => {
    const ios = visit(name, "iPhone", "https://l.instagram.com/private?q=hidden", {blocked:true});
    assert.deepEqual(ios.bodies(), [name + "|ios|instagram"]);
    assert.deepEqual(ios.opened, ["app-store"]);
    const android = visit(name, "Android", "https://youtu.be/video");
    assert.deepEqual(android.bodies(), [name + "|android|youtube"]);
    assert.deepEqual(android.opened, ["google-play"]);
  });
  test(name + " separates visits and taps", () => {
    const page = visit(name, "desktop", "https://instagram.com.example.org/");
    page.handlers["app-storeclick"]({button:0, defaultPrevented:true});
    page.handlers["google-playauxclick"]({button:2});
    page.handlers["app-storeclick"]({button:0});
    page.handlers["google-playauxclick"]({button:1});
    assert.deepEqual(page.bodies(), ["chooser","appleTap","playTap"].map(a=>name+"|"+a+"|other"));
  });
}
test("no prerender traffic or unrecognized campaign names", () => {
  const page = visit("aaronfilmqa", "iPhone", "", {prerendering:true});
  assert.deepEqual(page.bodies(), []);
  page.handlers.prerenderingchange();
  assert.deepEqual(page.bodies(), ["aaronfilmqa|ios|unknown"]);
  assert.deepEqual(visit("other", "iPhone", "").bodies(), []);
});
