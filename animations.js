// Öffnet/schließt das mobile Dropdown-Menü (Nav + Socials) über den 3-Punkte-Button.
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("nav-toggle");
  const panel = document.getElementById("main-nav");

  if (!toggle || !panel) return;

  const closeMenu = () => {
    panel.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Menü öffnen");
  };

  toggle.addEventListener("click", () => {
    const isOpen = panel.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Menü schließen" : "Menü öffnen");
  });

  panel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && panel.classList.contains("nav-open")) {
      closeMenu();
      toggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    const clickedInside = panel.contains(event.target) || toggle.contains(event.target);
    if (!clickedInside) closeMenu();
  });
});