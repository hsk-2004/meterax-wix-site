/* Global GSAP motion: reveals, SplitText headings, nav hide/show, scroll progress, CTA rings.
   Premium/Corporate archetype: one ease, no overshoot, stagger budget < 0.5s. */
(() => {
  const root = document.documentElement;
  const fail = () => root.classList.remove("js-motion");
  if (!window.gsap || !window.ScrollTrigger) return fail();

  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin, Flip, ScrollToPlugin);
  const EASE = "power3.out";
  const mm = gsap.matchMedia();

  /* failsafe: never leave content hidden */
  const safety = setTimeout(fail, 6000);

  const start = () => {
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      clearTimeout(safety);

      /* headings: line-mask reveal. autoSplit re-splits on resize / font load */
      gsap.utils.toArray("[data-split]").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          linesClass: "ln",
          onSplit(self) {
            gsap.set(el, { visibility: "visible" });
            return gsap.from(self.lines, {
              yPercent: 105,
              duration: 0.9,
              ease: EASE,
              stagger: { each: 0.08, amount: 0.3 },
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            });
          },
        });
      });

      /* generic reveals */
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 92%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { onStart: () => els.forEach((e) => e.classList.add("is-revealed")), opacity: 1, y: 0, duration: 0.7, ease: EASE, stagger: 0.08, overwrite: true, clearProps: "transform" }),
      });
      gsap.utils.toArray("[data-stagger]").forEach((group) => {
        const kids = [...group.children];
        ScrollTrigger.create({
          trigger: group,
          start: "top 88%",
          once: true,
          onEnter: () =>
            gsap.to(kids, { onStart: () => kids.forEach((e) => e.classList.add("is-revealed")), opacity: 1, y: 0, duration: 0.7, ease: EASE, stagger: { amount: Math.min(0.45, kids.length * 0.08) }, clearProps: "transform" }),
        });
      });

      /* scroll progress line */
      const bar = document.querySelector(".progress");
      if (bar) gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      /* header hides on scroll down, returns on scroll up */
      const header = document.querySelector("[data-header]");
      if (header) {
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const menuOpen = window.Meterax && window.Meterax.menuOpen;
            const hide = self.direction === 1 && self.scroll() > 260 && !menuOpen && !header.contains(document.activeElement);
            header.classList.toggle("is-hidden", hide);
          },
        });
      }

      /* CTA rings: draw on enter, slow parallax drift */
      const rings = gsap.utils.toArray(".cta__rings circle");
      if (rings.length) {
        gsap.fromTo(rings, { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.6, ease: "power2.out", stagger: 0.15, scrollTrigger: { trigger: ".cta", start: "top 80%", once: true } });
        gsap.fromTo(".cta__rings", { yPercent: -42 }, { yPercent: -58, ease: "none", scrollTrigger: { trigger: ".cta", start: "top bottom", end: "bottom top", scrub: true } });
      }

      /* photography: wipe reveal, settle, and slow parallax */
      gsap.utils.toArray("[data-ph]").forEach((el) => {
        const img = el.querySelector("img");
        gsap.to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power3.inOut", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
        if (!img) return;
        gsap.from(img, { scale: 1.18, duration: 1.7, ease: EASE, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
        gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });

      /* ticker: runs on its own, scroll speed pushes it (and reverses it when scrolling up) */
      gsap.utils.toArray("[data-marquee]").forEach((m) => {
        const track = m.querySelector(".marquee__track");
        track.style.animation = "none";
        const tw = gsap.to(track, { xPercent: -50, ease: "none", duration: 46, repeat: -1 });
        ScrollTrigger.create({
          trigger: m, start: "top bottom", end: "bottom top",
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 420, 4);
            tw.timeScale(self.direction * boost);
            gsap.to(tw, { timeScale: 1, duration: 1.1, ease: "power2.out", overwrite: true });
          },
        });
      });

      /* in-page anchors */
      document.querySelectorAll('a[href^="#"]').forEach((a) =>
        a.addEventListener("click", (e) => {
          const t = document.querySelector(a.getAttribute("href"));
          if (!t) return;
          e.preventDefault();
          gsap.to(window, { duration: 0.9, ease: "power3.inOut", scrollTo: { y: t, offsetY: 88 } });
        })
      );
    });

    /* systems card stack: earlier cards settle back as the next one covers them */
    mm.add("(min-width: 980px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray("[data-stack]");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.to(card, { scale: 0.95, ease: "none", scrollTrigger: { trigger: next, start: "top bottom-=12%", end: "top top+=130", scrub: true } });
      });
    });

    /* reduced motion: everything visible, no scroll-linked effects */
    mm.add("(prefers-reduced-motion: reduce)", () => {
      clearTimeout(safety);
      root.classList.remove("js-motion");
    });
  };

  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
})();
