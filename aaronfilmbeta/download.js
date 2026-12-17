// GitHub Pages serves the encrypted DMG. The 128-bit key travels only in
// the URL fragment. Each payload contains a 12-byte IV, ciphertext and GCM tag.
const download = document.querySelector("#download");
const save = document.querySelector("#save");
const statusText = document.querySelector("#status");
const filename = "AaronFilm-Mac-0.1.5-beta.dmg";
const fragment = /^(v2-)?([0-9a-f]{32})$/i.exec(location.hash.slice(1));
const incomplete = "Open the full beta link, including the part after the # sign.";
window.addEventListener("hashchange", () => location.reload());

if (!fragment) {
  statusText.textContent = incomplete;
} else if (!window.crypto?.subtle) {
  statusText.textContent = "Open this link in Safari on your Mac to download the beta.";
} else {
  download.hidden = false;
}

download.addEventListener("click", async () => {
  download.disabled = true;
  statusText.textContent = "Preparing your installer…";
  try {
    // Existing links derive the current key. New links carry only the current
    // key, so they cannot unlock the earlier first-launch build in Git history.
    let keyBytes = Uint8Array.from(fragment[2].match(/../g), pair => parseInt(pair, 16));
    if (!fragment[1]) {
      const digest = await crypto.subtle.digest("SHA-256", keyBytes);
      keyBytes = new Uint8Array(digest, 0, 16);
    }
    const key = await crypto.subtle.importKey("raw", keyBytes, "AES-GCM", false, ["decrypt"]);
    const response = await fetch("./" + filename + ".bin");
    if (!response.ok) throw new Error("Download unavailable");
    const data = new Uint8Array(await response.arrayBuffer());
    const dmg = await crypto.subtle.decrypt({ name: "AES-GCM", iv: data.subarray(0, 12) }, key, data.subarray(12));
    save.href = URL.createObjectURL(new Blob([dmg], { type: "application/x-apple-diskimage" }));
    save.download = filename;
    download.hidden = true;
    save.hidden = false;
    statusText.textContent = "If the download didn’t start, choose Save installer.";
    save.click();
  } catch (error) {
    download.disabled = false;
    statusText.textContent = error.name === "OperationError" ? incomplete :
      "Couldn’t download the installer. Try again or contact beta support.";
  }
});
