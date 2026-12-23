// The store's WhatsApp Community invite link. Paste it between the quotes,
// e.g. "https://chat.whatsapp.com/...". While it is empty, every "Join on
// WhatsApp" section on the site stays hidden.
const WHATSAPP_INVITE = "";

// Give the fixed header a shadow once the page scrolls, so it reads as a
// layer above the content instead of a flat band welded to the hero.
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  if (!header) return;

  let ticking = false;
  function update() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }, { passive: true });

  update();
});

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("primary-menu");
  const year = document.querySelector("[data-current-year]");

  if (year) year.textContent = String(new Date().getFullYear());

  if (!toggle || !menu) return;

  function setMenu(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", () => {
    setMenu(!menu.classList.contains("open"));
  });

  menu.addEventListener("click", event => {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenu(false);
  });
});

// Autoplay the in-store bakery video only when the visitor has not asked for
// reduced motion. The markup ships with controls and no autoplay attribute, so
// without JS the poster shows and playback stays under the visitor's control.
document.addEventListener("DOMContentLoaded", () => {
  const video = document.querySelector("video[data-autoplay-unless-reduced]");
  if (!video) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  function apply() {
    if (reduced.matches) {
      video.loop = false;
      video.pause();
    } else if (video.paused && !video.dataset.userPaused) {
      video.play().catch(() => {});
    }
  }

  video.addEventListener("pause", () => {
    video.dataset.userPaused = "true";
  });
  video.addEventListener("play", () => {
    delete video.dataset.userPaused;
  });

  apply();
  reduced.addEventListener("change", apply);
});

// Show the WhatsApp sections once there is a real invite link.
document.addEventListener("DOMContentLoaded", () => {
  if (!/^https:\/\/(chat\.whatsapp\.com|(www\.)?whatsapp\.com\/channel)\/\w+/.test(WHATSAPP_INVITE)) return;

  document.querySelectorAll("[data-whatsapp]").forEach(section => {
    section.querySelectorAll("[data-whatsapp-link]").forEach(link => { link.href = WHATSAPP_INVITE; });
    section.hidden = false;
  });
});

// Seasonal content takes itself down: data-show-until="YYYY-MM-DD" is the last
// day it shows.
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-show-until]").forEach(element => {
    if (new Date() > new Date(`${element.dataset.showUntil}T23:59:59`)) element.hidden = true;
  });
});

// Count taps on Call, Directions and WhatsApp links in Google Analytics, so the
// store can see what brings customers in. Only the tap is counted.
document.addEventListener("click", event => {
  const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
  if (!link || typeof window.gtag !== "function") return;

  const href = link.href;
  if (href.startsWith("tel:")) window.gtag("event", "call_click");
  else if (href.startsWith("https://www.google.com/maps/dir/")) window.gtag("event", "directions_click");
  else if (link.hasAttribute("data-whatsapp-link")) window.gtag("event", "whatsapp_click");
});
