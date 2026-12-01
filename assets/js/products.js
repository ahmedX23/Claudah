/* ==========================================================
   Product rendering, catalog filtering and search.
   Requires: data.js, main.js (helpers: esc, initials, initReveal)
   ========================================================== */

const ALL_CATEGORIES = "All";

/* Returns the HTML for one product card. Used on the homepage
   (featured) and on the products page (full catalog). */
function productCardHTML(p) {
  const cardClass = p.featured ? "product-card is-featured" : "product-card";
  const url = esc(p.url);
  const title = esc(p.title);

  return `
    <article class="${cardClass}" data-url="${url}" data-reveal>
      <a class="media product-card__media" href="${url}" target="_blank" rel="noopener noreferrer"
         aria-label="Open ${title}" data-initials="${initials(p.title)}">
        <img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.title)}" loading="lazy" width="800" height="600">
        ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}
      </a>
      <div class="product-card__body">
        <p class="eyebrow">${esc(p.category)}</p>
        <h3 class="product-card__title">${title}</h3>
        <p class="product-card__desc">${esc(p.description)}</p>
        <div class="product-card__foot">
          ${p.price ? `<span class="price">${esc(p.price)}</span>` : "<span></span>"}
          <a class="btn btn--accent" href="${url}" target="_blank" rel="noopener noreferrer">
            Buy Now <span aria-hidden="true">→</span>
            <span class="visually-hidden">: ${title}</span>
          </a>
        </div>
      </div>
    </article>`;
}

/* Whole card is clickable. Clicks on real links/buttons are left alone. */
function bindCardClicks(container) {
  container.addEventListener("click", (event) => {
    if (event.target.closest("a, button")) return;
    const card = event.target.closest(".product-card");
    if (card && card.dataset.url) {
      window.open(card.dataset.url, "_blank", "noopener,noreferrer");
    }
  });
}

/* Catalog page: category filter, search, featured sorting, empty state. */
function initCatalog() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const filters = document.getElementById("category-filters");
  const search = document.getElementById("product-search");
  const empty = document.getElementById("empty-state");
  const reset = document.getElementById("reset-search");
  const count = document.getElementById("result-count");

  const published = PRODUCTS.filter((p) => p.published);
  const categories = [ALL_CATEGORIES, ...new Set(published.map((p) => p.category))];

  // Allow links such as products.html?category=Courses
  const requested = new URLSearchParams(location.search).get("category");
  let activeCategory = categories.includes(requested) ? requested : ALL_CATEGORIES;

  filters.innerHTML = categories
    .map((c) => `<button type="button" class="chip" data-cat="${esc(c)}">${esc(c)}</button>`)
    .join("");

  function render() {
    const query = search.value.trim().toLowerCase();

    const list = published
      .filter((p) => activeCategory === ALL_CATEGORIES || p.category === activeCategory)
      .filter((p) =>
        !query || [p.title, p.description, p.category].join(" ").toLowerCase().includes(query)
      )
      // Featured products float to the top; Array.sort is stable so order is kept otherwise
      .sort((a, b) => Number(b.featured) - Number(a.featured));

    grid.innerHTML = list.map(productCardHTML).join("");
    empty.hidden = list.length > 0;
    count.textContent = `Showing ${list.length} ${list.length === 1 ? "product" : "products"}`;

    filters.querySelectorAll(".chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.cat === activeCategory));
    });

    initReveal(grid);
  }

  filters.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    activeCategory = chip.dataset.cat;
    render();
  });

  search.addEventListener("input", render);

  reset.addEventListener("click", () => {
    search.value = "";
    activeCategory = ALL_CATEGORIES;
    render();
    search.focus();
  });

  bindCardClicks(grid);
  render();
}
