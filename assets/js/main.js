/* ==========================================================
   JM PRIME — Shared site behaviour
   Header, footer, marquee, mobile nav, reveal animations,
   image fallbacks, projects, services, homepage and contact form.
   ========================================================== */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Escape user/data text before inserting it into HTML */
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function initials(text) {
  return String(text)
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0] || "")
    .join("")
    .toUpperCase();
}

function currentPage() {
  return location.pathname.split("/").pop() || "index.html";
}

/* Missing images fall back to a palette placeholder with initials */
document.addEventListener(
  "error",
  (event) => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement)) return;
    const media = img.closest(".media");
    if (media) media.classList.add("is-placeholder");
    img.remove();
  },
  true
);

/* ---------- Shared chrome ---------- */

function renderMarquee() {
  const host = $("#marquee");
  if (!host) return;
  const group = () =>
    `<div class="marquee__group">${SITE.marquee
      .map((item) => `<span>${esc(item)}</span><span class="marquee__dot">✦</span>`)
      .join("")}</div>`;
  host.innerHTML = `<div class="marquee__track" aria-hidden="true">${group()}${group()}</div>`;
}

function renderHeader() {
  const host = $("#site-header");
  if (!host) return;
  const page = currentPage();

  host.innerHTML = `
    <div class="container nav">
      <a class="logo" href="index.html" aria-label="${esc(SITE.brand)} home">
        <span class="logo__mark" aria-hidden="true">JM</span>
        <span class="logo__text">${esc(SITE.brand)}</span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
        <span class="visually-hidden">Toggle menu</span>
        <span class="bars" aria-hidden="true"></span>
      </button>
      <nav id="primary-nav" class="primary-nav" aria-label="Primary">
        <ul>
          ${NAV.map((item) => {
            const active = item.href === page;
            return `<li><a href="${item.href}" class="${active ? "is-active" : ""}"${active ? ' aria-current="page"' : ""}>${esc(item.label)}</a></li>`;
          }).join("")}
        </ul>
      </nav>
    </div>`;
}

function renderFooter() {
  const host = $("#site-footer");
  if (!host) return;

  const featuredLinks = PRODUCTS.filter((p) => p.published && p.featured).slice(0, 4);

  host.innerHTML = `
    <div class="container footer-grid">
      <div class="footer-brand">
        <a class="logo" href="index.html">
          <span class="logo__mark" aria-hidden="true">JM</span>
          <span class="logo__text">${esc(SITE.brand)}</span>
        </a>
        <p>${esc(SITE.description)}</p>
      </div>

      <nav aria-label="Footer navigation">
        <h2 class="footer-title">Navigate</h2>
        <ul class="link-list">
          ${NAV.map((n) => `<li><a href="${n.href}">${esc(n.label)}</a></li>`).join("")}
        </ul>
      </nav>

      <nav aria-label="Product links">
        <h2 class="footer-title">Products</h2>
        <ul class="link-list">
          ${featuredLinks
            .map((p) => `<li><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.title)}</a></li>`)
            .join("")}
          <li><a href="products.html">All products</a></li>
        </ul>
      </nav>

      <div>
        <h2 class="footer-title">Contact</h2>
        <ul class="link-list">
          <li><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></li>
          ${SITE.social
            .map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`)
            .join("")}
        </ul>
      </div>
    </div>

    <div class="container footer-bottom">
      <p>© ${SITE.year} ${esc(SITE.brand)}. All rights reserved.</p>
      <div class="footer-legal">
        <a href="#privacy">Privacy Policy</a>
        <a href="#terms">Terms</a>
      </div>
    </div>`;
}

/* Elements with data-bind="brand|tagline|description|email|year" */
function applyBindings() {
  $$("[data-bind]").forEach((node) => {
    switch (node.dataset.bind) {
      case "brand": node.textContent = SITE.brand; break;
      case "tagline": node.textContent = SITE.tagline; break;
      case "description": node.textContent = SITE.description; break;
      case "year": node.textContent = SITE.year; break;
      case "email":
        node.textContent = SITE.email;
        if (node.tagName === "A") node.href = `mailto:${SITE.email}`;
        break;
    }
  });
}

/* Elements with data-social render the social link list */
function renderSocial() {
  $$("[data-social]").forEach((host) => {
    host.innerHTML = SITE.social
      .map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`)
      .join("");
  });
}

function initMobileNav() {
  const header = $("#site-header");
  if (!header) return;
  const toggle = $(".nav-toggle", header);
  const nav = $("#primary-nav", header);
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => setOpen(!header.classList.contains("is-open")));
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) setOpen(false);
  });
}

/* Scroll-based reveal. Elements with [data-reveal] fade in once. */
function initReveal(root = document) {
  const items = $$("[data-reveal]:not(.is-visible)", root);
  if (!items.length) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
}

/* ---------- Page renderers ---------- */

function serviceCardHTML(service) {
  return `
    <article class="service-card" data-reveal>
      <span class="service-card__icon" aria-hidden="true">${esc(service.icon)}</span>
      <h3 class="service-card__title">${esc(service.title)}</h3>
      <p class="service-card__desc">${esc(service.description)}</p>
    </article>`;
}

function initHome() {
  const featuredHost = $("#featured-grid");
  if (featuredHost) {
    const featured = PRODUCTS.filter((p) => p.published && p.featured).slice(0, 4);
    featuredHost.innerHTML = featured.map(productCardHTML).join("");
    bindCardClicks(featuredHost);
  }

  const categoryHost = $("#category-grid");
  if (categoryHost) {
    const counts = {};
    PRODUCTS.filter((p) => p.published).forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    categoryHost.innerHTML = Object.entries(counts)
      .map(
        ([category, total]) => `
        <a class="category-card" href="products.html?category=${encodeURIComponent(category)}" data-reveal>
          <span class="category-card__count">${String(total).padStart(2, "0")}</span>
          <h3 class="category-card__title">${esc(category)}</h3>
          <span class="category-card__arrow" aria-hidden="true">→</span>
        </a>`
      )
      .join("");
  }

  const serviceHost = $("#services-grid");
  if (serviceHost) serviceHost.innerHTML = SERVICES.map(serviceCardHTML).join("");
}

function renderProjects() {
  const host = $("#projects-grid");
  if (!host) return;

  host.innerHTML = PROJECTS.filter((p) => p.published)
    .map(
      (p) => `
      <article class="project-card" data-reveal>
        <div class="media project-card__media" data-initials="${initials(p.name)}">
          <img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.name)}" loading="lazy" width="960" height="600">
        </div>
        <div class="project-card__body">
          <p class="eyebrow">${esc(p.category)}</p>
          <h3 class="project-card__title">${esc(p.name)}</h3>
          <p class="project-card__desc">${esc(p.description)}</p>
          ${
            p.url
              ? `<a class="text-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">
                   View project <span aria-hidden="true">↗</span>
                   <span class="visually-hidden">: ${esc(p.name)}</span>
                 </a>`
              : ""
          }
        </div>
      </article>`
    )
    .join("");
}

function initContactForm() {
  const form = $("#contact-form");
  if (!form) return;
  const status = $("#form-status");
  const button = $("button[type='submit']", form);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const endpoint = SITE.formEndpoint;
    if (!endpoint || endpoint.includes("your-form-id")) {
      status.textContent = "The contact form is not connected yet. Set SITE.formEndpoint in data.js.";
      return;
    }

    button.disabled = true;
    status.textContent = "Sending…";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form)
      });
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      status.textContent = "Thank you. Your message has been sent.";
    } catch (error) {
      status.textContent = `Something went wrong. Please email us at ${SITE.email}.`;
    } finally {
      button.disabled = false;
    }
  });
}

/* ---------- Boot ---------- */

document.addEventListener("DOMContentLoaded", () => {
  renderMarquee();
  renderHeader();
  renderFooter();
  applyBindings();
  renderSocial();
  initMobileNav();

  switch (document.body.dataset.page) {
    case "home": initHome(); break;
    case "products": initCatalog(); break;
    case "projects": renderProjects(); break;
    case "contact": initContactForm(); break;
  }

  initReveal();
});
