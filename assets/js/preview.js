// Hover previews for popup links (see layouts/_markup/render-link.html).
// Each a[data-preview] carries its preview's HTML, built by Hugo, in that attribute.
// Only devices with a real hover pointer get previews; on touch screens this
// script does nothing, and the link opens the page like any other link.
(() => {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const links = document.querySelectorAll("a[data-preview]");
  if (!links.length) return;

  const OPEN_DELAY = 150; // ms of hovering before a preview opens
  const CLOSE_DELAY = 200; // ms to move the pointer from the link into the popup
  const GAP = 8; // px between the link and the popup
  const EDGE = 16; // px the popup keeps from the window's edges

  const popup = document.createElement("div");
  popup.className = "preview-popup";
  popup.hidden = true;
  document.body.append(popup);

  let current = null;
  let openTimer;
  let closeTimer;

  function open(link) {
    clearTimeout(closeTimer);
    if (current === link) return;
    current = link;
    popup.innerHTML = link.dataset.preview;
    popup.hidden = false;
    // CSS caps the summary's height; fade it out only if that cuts it off
    const summary = popup.querySelector(".prose");
    summary?.classList.toggle("is-clipped", summary.scrollHeight > summary.clientHeight);
    place(link);
  }

  function close() {
    clearTimeout(openTimer);
    popup.hidden = true;
    current = null;
  }

  // Below the link, left edges aligned; above it if there is no room below.
  function place(link) {
    // A link that wraps onto two lines has one box per line; use the first.
    const anchor = link.getClientRects()[0] ?? link.getBoundingClientRect();
    const { width, height } = popup.getBoundingClientRect();
    const left = Math.max(EDGE, Math.min(anchor.left, innerWidth - width - EDGE));
    let top = anchor.bottom + GAP;
    if (top + height > innerHeight - EDGE && anchor.top - GAP - height >= EDGE) {
      top = anchor.top - GAP - height;
    }
    popup.style.left = `${left + scrollX}px`;
    popup.style.top = `${top + scrollY}px`;
  }

  function openSoon(link) {
    clearTimeout(closeTimer);
    clearTimeout(openTimer);
    openTimer = setTimeout(() => open(link), OPEN_DELAY);
  }

  function closeSoon() {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    closeTimer = setTimeout(close, CLOSE_DELAY);
  }

  for (const link of links) {
    link.addEventListener("pointerenter", () => openSoon(link));
    link.addEventListener("pointerleave", closeSoon);
    link.addEventListener("focus", () => open(link));
    link.addEventListener("blur", closeSoon);
  }

  // Keep the popup open while the pointer or focus is inside it
  popup.addEventListener("pointerenter", () => clearTimeout(closeTimer));
  popup.addEventListener("pointerleave", closeSoon);
  popup.addEventListener("focusin", () => clearTimeout(closeTimer));
  popup.addEventListener("focusout", closeSoon);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
  addEventListener("resize", close);
})();
