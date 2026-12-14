// Let the native controls handle playback if autoplay is unavailable.
const preview = document.querySelector("video.film-screen");
if (preview && "IntersectionObserver" in window) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let resume = !reducedMotion.matches && !navigator.connection?.saveData;

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      if (resume && !reducedMotion.matches && preview.muted) {
        preview.play().catch(() => {});
      }
    } else if (!preview.paused) {
      resume = true;
      preview.pause();
    }
  });

  // Respect a visitor who pauses the movie instead of restarting on scroll.
  preview.addEventListener("play", () => { resume = false; });
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) preview.pause();
  });
  observer.observe(preview);
}
