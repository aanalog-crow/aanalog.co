(() => {
  const form = document.querySelector("#waitlist");
  const email = document.querySelector("#email");
  const fields = form.querySelector("fieldset");
  const button = form.querySelector("button");
  const label = button.querySelector("span");
  const error = document.querySelector("#error");
  const status = document.querySelector("#next");
  const confirmation = document.querySelector("#confirmation");

  async function track(name) {
    try {
      await window.aanalogAnalytics?.track(name);
    } catch {
      // Analytics must never interfere with signup.
    }
  }

  email.addEventListener("input", function start(event) {
    if (!event.isTrusted || !email.value.trim()) return;
    email.removeEventListener("input", start);
    track("foxcatcher_waitlist_start");
  });

  if (!window.fetch || !window.AbortController || !Object.fromEntries) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (fields.disabled) return;
    const body = JSON.stringify(Object.fromEntries(new FormData(form)));
    fields.disabled = true;
    label.textContent = "Sending…";
    error.textContent = "";
    status.textContent = "Sending your request…";

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    let response;
    try {
      response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        credentials: "omit",
        referrerPolicy: "strict-origin",
        redirect: "error",
        body,
        signal: controller.signal
      });
    } catch {
      // A network error or timeout can be retried with the same form.
    } finally {
      clearTimeout(timeout);
    }

    if (response?.status === 202) {
      document.querySelector("#intro").hidden = true;
      form.hidden = true;
      form.reset();
      document.body.classList.add("signup-complete");
      confirmation.hidden = false;
      confirmation.focus();
      track("foxcatcher_waitlist_submit");
      return;
    }

    fields.disabled = false;
    label.textContent = "Try again";
    status.textContent = "";
    let retryTarget = button;
    if (response?.status === 429) {
      error.textContent = "Too many attempts. Please wait a few minutes and try again.";
    } else if (response?.status === 400 || response?.status === 422) {
      error.textContent = "Check your email address and consent, then try again.";
      retryTarget = email;
    } else {
      error.textContent = "We couldn’t confirm your request. Please try again or contact support.";
    }
    if (document.activeElement === document.body) retryTarget.focus();
  });
})();
