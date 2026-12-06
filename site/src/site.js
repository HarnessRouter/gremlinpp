// Page chrome shared by every page: the navbar (dropdowns and the narrow-screen menu) and the home page carousel.
const DESKTOP = window.matchMedia("(min-width: 992px)");

function initNav() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  const dropdowns = [...document.querySelectorAll(".nav-dropdown")];

  const setMenu = (open) => {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  };
  const setDropdown = (dd, open) => {
    const button = dd.querySelector(".dropdown-toggle");
    button.setAttribute("aria-expanded", String(open));
    dd.classList.toggle("is-open", open);
  };
  const closeDropdowns = (except) => {
    for (const dd of dropdowns) if (dd !== except) setDropdown(dd, false);
  };

  toggle?.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));

  for (const dd of dropdowns) {
    const button = dd.querySelector(".dropdown-toggle");
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") !== "true";
      if (DESKTOP.matches) closeDropdowns(dd);
      setDropdown(dd, open);
      if (open && DESKTOP.matches) dd.querySelector(".dropdown-item")?.focus({ preventScroll: true });
    });
    dd.addEventListener("keydown", (e) => {
      const items = [...dd.querySelectorAll(".dropdown-item")];
      const i = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown" && dd.classList.contains("is-open")) {
        e.preventDefault();
        items[(i + 1) % items.length]?.focus();
      } else if (e.key === "ArrowUp" && dd.classList.contains("is-open")) {
        e.preventDefault();
        items[(i - 1 + items.length) % items.length]?.focus();
      }
    });
  }

  document.addEventListener("click", (e) => {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    if (DESKTOP.matches && !target.closest(".nav-dropdown")) closeDropdowns();
    if (target.closest(".dropdown-item, .nav-menu a.nav-link")) {
      closeDropdowns();
      setMenu(false);
    }
    if (!DESKTOP.matches && menu?.classList.contains("is-open") && !target.closest(".navbar")) setMenu(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const open = dropdowns.find((dd) => dd.classList.contains("is-open"));
    if (open) {
      setDropdown(open, false);
      open.querySelector(".dropdown-toggle").focus();
    } else if (menu?.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  DESKTOP.addEventListener("change", () => {
    setMenu(false);
    closeDropdowns();
  });
}

// The carousel: one traversal at a time, chosen with the numbered buttons or the arrow keys. It never moves on its
// own. Without JavaScript every slide is shown, one under the other.
function initCarousel() {
  for (const root of document.querySelectorAll(".carousel")) {
    const slides = [...root.querySelectorAll(".carousel-item")];
    const dots = [...root.querySelectorAll(".carousel-indicators button")];
    if (!slides.length) continue;
    let current = Math.max(0, slides.findIndex((s) => s.classList.contains("is-active")));

    const show = (index, focusDot) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => {
        const on = i === current;
        s.classList.toggle("is-active", on);
        if (on) s.removeAttribute("inert");
        else s.setAttribute("inert", "");
      });
      dots.forEach((d, i) => {
        if (i === current) d.setAttribute("aria-current", "true");
        else d.removeAttribute("aria-current");
      });
      if (focusDot) dots[current]?.focus();
    };

    dots.forEach((d, i) => d.addEventListener("click", () => show(i, false)));
    root.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") show(current + 1, true);
      else if (e.key === "ArrowLeft") show(current - 1, true);
      else return;
      e.preventDefault();
    });
    root.classList.add("is-ready");
    show(current, false);
  }
}

function init() {
  initNav();
  initCarousel();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
