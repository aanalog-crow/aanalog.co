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

  const check = document.querySelector("#signup-check");
  const question = document.querySelector("#question");
  const answer = document.querySelector("#answer");
  let ticket;
  let receipt;
  async function refresh() {
    receipt = undefined;
    try {
      const response = await fetch(form.action + "/token", {
        credentials: "omit", referrerPolicy: "strict-origin", redirect: "error", cache: "no-store"
      });
      if (response.status === 200) receipt = (await response.json()).signup_token;
    } catch (_) { /* A missing form receipt triggers a first-party check. */ }
  }
  function clearCheck() {
    ticket = undefined;
    check.hidden = true;
    answer.required = false;
    answer.disabled = true;
    answer.value = "";
  }
  refresh();
  form.addEventListener("input", (event) => {
    if (ticket && event.target !== answer) {
      clearCheck();
      label.textContent = "Join the waitlist";
      status.textContent = "";
      refresh();
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (fields.disabled) return;
    const body = JSON.stringify(ticket
      ? {check: ticket, answer: answer.value}
      : {...Object.fromEntries(new FormData(form)), signup_token: receipt});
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
      if (form.elements.platform.value !== "mac") {
        confirmation.querySelector("#sent-title em").textContent = "safer computer.";
      }
      form.reset();
      document.body.classList.add("signup-complete");
      confirmation.hidden = false;
      confirmation.focus();
      track("foxcatcher_waitlist_submit");
      return;
    }

    fields.disabled = false;
    if (response?.status === 409) {
      const step = await response.json().catch(() => null);
      if (typeof step?.check === "string" && typeof step?.question === "string") {
        ticket = step.check;
        question.textContent = step.question;
        check.hidden = false;
        answer.disabled = false;
        answer.required = true;
        answer.value = "";
        label.textContent = "Verify and join";
        status.textContent = "This check expires in five minutes.";
        answer.focus();
        return;
      }
    }
    label.textContent = "Try again";
    status.textContent = "";
    let retryTarget = button;
    if (response?.status === 429) {
      error.textContent = "Too many attempts. Please wait a few minutes and try again.";
    } else if (ticket && response?.status === 400) {
      clearCheck();
      refresh();
      error.textContent = "That check expired. Submit again to continue.";
    } else if (response?.status === 400 || response?.status === 422) {
      error.textContent = "Check your email address and consent, then try again.";
      retryTarget = email;
    } else {
      error.textContent = "We couldn’t confirm your request. Please try again or contact support.";
    }
    if (document.activeElement === document.body) retryTarget.focus();
  });
})();
