// Copyright Year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile Menu Drawer
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

function closeNav() {
  if (siteNav && siteNav.classList.contains("open")) {
    siteNav.classList.remove("open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeNav();
  });
}

// Hero Gallery Carousel
const carousel = document.getElementById("heroCarousel");
if (carousel) {
  const slides = carousel.querySelectorAll(".carousel-slide");
  const tag = document.getElementById("carouselTag");
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");
  let idx = 0;

  function showSlide(nextIdx) {
    slides[idx].classList.remove("active");
    idx = (nextIdx + slides.length) % slides.length;
    slides[idx].classList.add("active");
    if (tag) {
      const title = slides[idx].getAttribute("data-title") || "";
      tag.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")} • ${title}`;
    }
  }

  if (prevBtn) prevBtn.addEventListener("click", () => showSlide(idx - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => showSlide(idx + 1));

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReduced) {
    let timer = setInterval(() => showSlide(idx + 1), 5000);
    carousel.addEventListener("mouseenter", () => clearInterval(timer));
    carousel.addEventListener("mouseleave", () => {
      clearInterval(timer);
      timer = setInterval(() => showSlide(idx + 1), 5000);
    });
  }
}

// Reusable Tab Switcher Helper
function bindTabs(tabSelector, paneSelector, attrName) {
  const tabs = document.querySelectorAll(tabSelector);
  const panes = document.querySelectorAll(paneSelector);
  if (!tabs.length || !panes.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute(attrName);
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panes.forEach((p) => {
        p.classList.toggle("active", p.getAttribute(attrName.replace("tab", "pane")) === target);
      });
    });
  });
}

bindTabs(".plan-switch-btn", ".plan-pane", "data-plan-tab");
bindTabs(".spec-tab", ".spec-tab-pane", "data-spec-tab");

// WhatsApp Site Visit Inquiry Form
const visitForm = document.getElementById("visitForm");
if (visitForm) {
  visitForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("visitorName")?.value.trim() || "";
    const phone = document.getElementById("visitorPhone")?.value.trim() || "";
    const plan = document.getElementById("planChoice")?.value || "";
    const msg = `Hi Varun, I'm ${name} (${phone}). I'm interested in Sentamil Aura, Vengaivasal — ${plan}. Please share site visit availability.`;
    window.open(`https://wa.me/918610762557?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });
}
