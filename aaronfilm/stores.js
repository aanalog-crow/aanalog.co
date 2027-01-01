// Leave both store links available when the device or in-app browser is unclear.
const agent = navigator.userAgent;
if (/Android/i.test(agent) || navigator.userAgentData?.platform === "Android") {
  location.replace(document.getElementById("google-play").href);
} else if (/iPhone|iPad|iPod/i.test(agent)) {
  location.replace(document.getElementById("app-store").href);
}
