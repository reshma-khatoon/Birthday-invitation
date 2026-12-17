(() => {
  const link = document.querySelector("[data-page-turn]");
  const currentPage = document.querySelector(".page");
  const fade = link.dataset.turnStyle === "fade";
  const destination = link instanceof HTMLAnchorElement
    ? link.href
    : new URL(link.dataset.destination, window.location.href).href;
  let active = false;
  let ready = false;
  let failed = false;
  let turning = false;
  let previewFrame;
  let transitionTimer;

  const navigate = () => window.location.assign(destination);

  function performTurn() {
    if (!active || !ready || turning) return;
    turning = true;
    window.clearTimeout(transitionTimer);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.documentElement.classList.add("is-turning-page");
      transitionTimer = window.setTimeout(navigate, 1200);
    }));
  }

  function preparePreview() {
    if (previewFrame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (fade) document.documentElement.classList.add("is-fading-page");
    previewFrame = document.createElement("iframe");
    previewFrame.className = "page-turn-frame";
    previewFrame.title = "Invitation preview";
    previewFrame.setAttribute("aria-hidden", "true");
    previewFrame.tabIndex = -1;
    previewFrame.inert = true;
    const previewUrl = new URL(destination);
    previewUrl.searchParams.set("preview", fade ? "fade" : "1");
    previewFrame.src = previewUrl.href;

    previewFrame.addEventListener("error", () => {
      failed = true;
      if (active) navigate();
    }, { once: true });
    previewFrame.addEventListener("load", () => {
      ready = true;
      performTurn();
    }, { once: true });
    previewFrame.addEventListener("transitionend", (transition) => {
      if (transition.target !== previewFrame || transition.propertyName !== (fade ? "opacity" : "transform")) return;
      window.clearTimeout(transitionTimer);
      navigate();
    });
    document.body.appendChild(previewFrame);
  }

  function startTurn() {
    if (active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      navigate();
      return;
    }

    active = true;
    link.classList.add("is-activating");
    link.setAttribute("aria-busy", "true");
    currentPage.inert = true;
    document.documentElement.classList.add("is-preparing-turn");
    preparePreview();
    if (failed) {
      navigate();
      return;
    }
    transitionTimer = window.setTimeout(navigate, 4000);
    performTurn();
  }

  link.addEventListener("page-turn-prepare", preparePreview);
  link.addEventListener("page-turn", startTurn);
  link.addEventListener("click", (event) => {
    if (!(link instanceof HTMLAnchorElement) || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches && !active) return;
    event.preventDefault();
    startTurn();
  });

  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    window.clearTimeout(transitionTimer);
    previewFrame?.remove();
    previewFrame = undefined;
    document.documentElement.classList.remove("is-turning-page", "is-preparing-turn", "is-fading-page");
    currentPage.inert = false;
    link.classList.remove("is-activating");
    link.removeAttribute("aria-busy");
    active = false;
    ready = false;
    failed = false;
    turning = false;
  });
})();
