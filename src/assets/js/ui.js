/* Navigation drawer, accordion, WhatsApp FAB, image-ready states. No dependencies. */
(() => {
  const M = (window.Meterax = window.Meterax || {});
  const cfg = window.METERAX || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Enquiry delivery: posts the form to FormSubmit, which emails it to cfg.email (the client's inbox). */
  M.sendEnquiry = async (subject, fields) => {
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(cfg.email)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: subject, _template: "table", _captcha: "false", ...fields }),
      });
      const data = await res.json().catch(() => ({}));
      return res.ok && String(data.success) !== "false";
    } catch (e) { return false; }
  };

  M.waLink = (text) => `https://wa.me/${cfg.wa}?text=${encodeURIComponent(text)}`;

  /* WhatsApp floating button */
  const wa = $("[data-wa]");
  const waBtn = wa && $(".wa__btn", wa);
  M.setWaText = (text) => { if (waBtn) waBtn.href = M.waLink(text); };
  if (wa) {
    M.setWaText(wa.dataset.waText || cfg.defaultText);
    setTimeout(() => wa.classList.add("is-in"), 450);
  }

  /* Header: solid background once scrolled (hide/show handled in motion.js) */
  const header = $("[data-header]");
  const solid = () => header && header.classList.toggle("is-solid", window.scrollY > 8);
  solid();
  addEventListener("scroll", solid, { passive: true });

  /* Mobile drawer */
  const btn = $("[data-menu]");
  const drawer = $("[data-drawer]");
  const setMenu = (open) => {
    if (!btn || !drawer) return;
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (header) header.classList.toggle("is-solid", open || window.scrollY > 8);
    M.menuOpen = open;
  };
  if (btn) {
    btn.addEventListener("click", () => setMenu(btn.getAttribute("aria-expanded") !== "true"));
    addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
    $$("a", drawer).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    matchMedia("(min-width:1080px)").addEventListener("change", (e) => e.matches && setMenu(false));
  }

  /* Accordion (single open) */
  $$("[data-acc]").forEach((acc) => {
    const btns = $$(".acc__btn", acc);
    btns.forEach((b) =>
      b.addEventListener("click", () => {
        const open = b.getAttribute("aria-expanded") === "true";
        btns.forEach((x) => { x.setAttribute("aria-expanded", "false"); x.closest(".acc__item").classList.remove("is-open"); });
        b.setAttribute("aria-expanded", String(!open));
        b.closest(".acc__item").classList.toggle("is-open", !open);
      })
    );
  });

  /* Product images: shimmer until loaded */
  $$(".tile__media, .ph").forEach((m) => {
    const img = $("img", m);
    if (!img) return;
    const done = () => { img.classList.add("is-loaded"); m.classList.add("is-ready"); };
    img.complete && img.naturalWidth ? done() : (img.addEventListener("load", done), img.addEventListener("error", done));
  });
})();
