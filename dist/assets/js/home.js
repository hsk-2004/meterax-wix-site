/* Home: hero schematic (DrawSVG + MotionPath) and pinned horizontal industries (ScrollTrigger). */
(() => {
  if (!window.gsap || !window.ScrollTrigger) return;
  const mm = gsap.matchMedia();
  const EASE = "power3.out";

  const run = () => {
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      /* hero */
      const tl = gsap.timeline({ defaults: { ease: EASE }, delay: 0.1 });
      tl.to("[data-hero]", { onStart: () => document.querySelectorAll("[data-hero]").forEach((e) => e.classList.add("is-revealed")), opacity: 1, y: 0, duration: 0.8, stagger: 0.09, clearProps: "transform" }, 0.15);
      const draws = gsap.utils.toArray("[data-schematic] [data-draw]");
      if (draws.length) {
        tl.fromTo(draws, { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.3, ease: "power2.inOut", stagger: { amount: 0.9 } }, 0.35);
        tl.fromTo("[data-tags] text", { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.12 }, 1.5);
        const drop = document.querySelector("[data-drop]");
        if (drop && document.querySelector("#dropath")) {
          gsap.set(drop, { opacity: 0 });
          const flow = gsap.timeline({ repeat: -1, repeatDelay: 0.5, delay: 2.1 });
          flow
            .set(drop, { opacity: 1 })
            .to(drop, { duration: 3.4, ease: "power1.inOut", motionPath: { path: "#dropath", align: "#dropath", alignOrigin: [0.5, 0.5] } })
            .to(drop, { opacity: 0, duration: 0.3 }, "-=0.3");
        }
      }
    });

    /* industries: pinned horizontal scroll on large screens, vertical list otherwise */
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const sec = document.querySelector("[data-ind]");
      const track = document.querySelector("[data-ind-track]");
      if (!sec || !track) return;
      sec.classList.add("ind--pinned");
      const pad = () => parseFloat(getComputedStyle(track.closest(".wrap")).paddingRight) || 0;
      const dist = () => Math.max(0, track.getBoundingClientRect().left - (window.__indX || 0) + track.scrollWidth - (window.innerWidth - pad()));
      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: { trigger: sec, start: "top top+=0", end: () => "+=" + dist(), pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true },
      });
      return () => sec.classList.remove("ind--pinned");
    });
  };

  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(run);
})();
