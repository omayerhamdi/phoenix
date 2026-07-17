/* Phoenix Cinema — homepage interactions */
(() => {
  "use strict";

  /* ---------- sticky header ---------- */
  const header = document.getElementById("siteHeader");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile nav ---------- */
  const toggle = document.getElementById("navToggle");
  const drawer = document.getElementById("mobileNav");
  const scrim = document.getElementById("navScrim");

  const setNav = (open) => {
    toggle.classList.toggle("open", open);
    drawer.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
    scrim.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  };

  toggle.addEventListener("click", () =>
    setNav(!drawer.classList.contains("open"))
  );
  scrim.addEventListener("click", () => setNav(false));
  drawer.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => setNav(false))
  );
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setNav(false);
  });

  /* ---------- poster carousel ---------- */
  const rail = document.getElementById("posterRail");
  const step = () => {
    const card = rail.querySelector(".poster-card");
    if (!card) return 260;
    const gap = parseFloat(getComputedStyle(rail).gap) || 24;
    return card.getBoundingClientRect().width + gap;
  };
  document.getElementById("carPrev").addEventListener("click", () =>
    rail.scrollBy({ left: -step() * 2, behavior: "smooth" })
  );
  document.getElementById("carNext").addEventListener("click", () =>
    rail.scrollBy({ left: step() * 2, behavior: "smooth" })
  );

  /* ---------- scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
