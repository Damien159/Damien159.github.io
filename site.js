// Menü, Abschnittsanzeige, Einblenden, Projekte, Detailfenster
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("nav-toggle");
  const panel = document.getElementById("main-nav");

  // ---- Menü auf dem Handy ----
  if (toggle && panel) {
    const setOpen = (open) => {
      panel.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    };

    toggle.addEventListener("click", () => setOpen(!panel.classList.contains("nav-open")));
    panel.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && panel.classList.contains("nav-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (!panel.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
    });
  }

  // ---- Aktiver Abschnitt in Menü und Abschnittsanzeige ----
  const links = document.querySelectorAll('.nav-panel nav a[href^="#"], .rail a[href^="#"]');
  const sections = Array.from(new Set(Array.from(links).map((a) => a.getAttribute("href"))))
    .map((id) => document.querySelector(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const setActive = (id) => {
      links.forEach((link) => {
        const active = link.getAttribute("href") === "#" + id;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };

    const spy = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => spy.observe(section));
  }

  // ---- Sanftes Einblenden ----
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }
  // ---- Projekte: beim Scrollen horizontal ----
  const projects = document.querySelector(".projects");
  const track = projects && projects.querySelector(".projects-track");
  const meter = projects && projects.querySelector(".projects-meter");

  if (projects && track) {
    const cards = Array.from(track.children);
    const query = window.matchMedia("(max-width: 900px), (prefers-reduced-motion: reduce)");
    let travel = 0;
    let ticking = false;

    const measure = () => {
      if (query.matches) {
        projects.style.height = "";
        track.style.transform = "";
        cards.forEach((card) => (card.style.opacity = ""));
        return;
      }
      const pin = projects.querySelector(".projects-pin");
      const pad = parseFloat(getComputedStyle(track).paddingLeft);
      travel = Math.max(0, track.scrollWidth - window.innerWidth + pad);
      projects.style.height = pin.offsetHeight + travel + "px";
      update();
    };

    const update = () => {
      ticking = false;
      if (query.matches) return;
      const start = projects.offsetTop;
      const progress = travel > 0 ? Math.min(1, Math.max(0, (window.scrollY - start) / travel)) : 0;
      track.style.transform = "translate3d(" + -progress * travel + "px,0,0)";

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const fade = Math.min(1, Math.max(0.25, (window.innerWidth - rect.left) / (window.innerWidth * 0.35)));
        card.style.opacity = String(fade);
      });

      if (meter) {
        const index = Math.min(cards.length, Math.floor(progress * cards.length) + 1);
        const count = meter.querySelector(".count");
        if (count) count.textContent = String(index).padStart(2, "0") + " / " + String(cards.length).padStart(2, "0");
        const bar = meter.querySelector(".bar");
        if (bar) bar.style.setProperty("--p", String(progress));
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    query.addEventListener("change", measure);
    window.addEventListener("load", measure);
    measure();
  }

  // ---- Detailfenster ----
  document.querySelectorAll("[data-dialog]").forEach((button) => {
    button.addEventListener("click", () => {
      const dialog = document.getElementById(button.dataset.dialog);
      if (dialog && typeof dialog.showModal === "function") dialog.showModal();
    });
  });

  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog || event.target.closest("[data-close]")) dialog.close();
    });
  });
});
