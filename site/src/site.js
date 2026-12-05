// Page chrome: the narrow-screen menu.
function initMenu() {
  const button = document.getElementById("menu-button");
  const menu = document.getElementById("site-menu");
  if (!button || !menu) return;
  const setOpen = (open) => {
    button.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  };
  button.addEventListener("click", () => setOpen(button.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => {
    if (e.target instanceof Element && e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (button.getAttribute("aria-expanded") !== "true") return;
    if (e.target instanceof Node && !menu.contains(e.target) && !button.contains(e.target)) setOpen(false);
  });
  window.matchMedia("(min-width: 720px)").addEventListener("change", (m) => {
    if (m.matches) setOpen(false);
  });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initMenu);
else initMenu();
