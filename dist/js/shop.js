import { createShopStore, SORTS } from "/js/wix/shop-store.js";
import { fetchCategoryBySlug } from "/js/wix/catalog.js";
import { addLine, subscribeCart, getCartState } from "/js/wix/cart-store.js";
import { esc } from "/js/site.js?v=1796118179";

var grid = document.getElementById("grid");
var chips = document.getElementById("cats");
var countEl = document.getElementById("count");
var sortEl = document.getElementById("sort");
var searchEl = document.getElementById("search");
var moreEl = document.getElementById("more");

async function init() {
  var slug = new URLSearchParams(location.search).get("category");
  var initialCategoryId = null;
  if (slug) {
    var cat = await fetchCategoryBySlug(slug).catch(function () { return null; });
    if (cat) initialCategoryId = cat.id;
  }
  var shop = createShopStore({ initialCategoryId: initialCategoryId });

  Object.keys(SORTS).forEach(function (k) { sortEl.add(new Option(SORTS[k].label, k)); });
  sortEl.addEventListener("change", function () { shop.setSort(sortEl.value); });
  var t;
  searchEl.addEventListener("input", function () {
    clearTimeout(t);
    t = setTimeout(function () { shop.setFilters({ search: searchEl.value.trim() }); }, 300);
  });
  moreEl.addEventListener("click", function () { shop.loadMore(); });
  chips.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-cat]");
    if (b) shop.setActiveCategoryId(b.dataset.cat || null);
  });
  grid.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-add]");
    if (!b) return;
    addLine(b.dataset.add, b.dataset.variant || null, 1).catch(function () {});
  });
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-retry]")) shop.retry();
    if (e.target.closest("[data-clear]")) { searchEl.value = ""; shop.clearFilters(); }
  });

  function tile(p) {
    var pending = getCartState().pendingProductId === p.id;
    var price = p.fromPrice ? "From " + esc(p.price)
      : p.price !== p.maxPrice ? esc(p.price) + " – " + esc(p.maxPrice)
      : esc(p.price) + (p.compareAtPrice ? " <s>" + esc(p.compareAtPrice) + "</s>" : "");
    var href = "/product.html?slug=" + encodeURIComponent(p.slug);
    var action;
    if (p.quickAddable) action = '<button class="btn btn-primary" type="button" data-add="' + esc(p.id) + '" data-variant="' + esc(p.minPriceVariantId || "") + '"' + (pending ? " disabled" : "") + ">" + (pending ? "Adding…" : "Add to cart") + "</button>";
    else if (p.availability === "OUT_OF_STOCK") action = '<a class="btn btn-outline" href="' + href + '">' + (p.preorder ? "Pre-order" : "Sold out") + "</a>";
    else action = '<a class="btn btn-primary" href="' + href + '">Choose options</a>';
    return '<article class="tile"><a class="ph" href="' + href + '">' +
      (p.imageUrl ? '<img loading="lazy" src="' + esc(p.imageUrl) + '" alt="' + esc(p.name) + '">' : "") +
      (p.ribbons || []).map(function (r) { return '<span class="ribbon">' + esc(r) + "</span>"; }).join("") +
      '</a><div class="info"><h3><a href="' + href + '">' + esc(p.name) + "</a></h3>" +
      '<div class="price">' + price + "</div>" +
      (p.discountNames || []).map(function (d) { return '<div class="note">' + esc(d) + "</div>"; }).join("") +
      (p.optionsSummary ? '<div class="note">' + esc(p.optionsSummary) + "</div>" : "") +
      '<div class="actions">' + action + '<a class="btn btn-outline" href="/contact.html?product=' + encodeURIComponent(p.name) + '">Enquire</a></div></div></article>';
  }

  function render(s) {
    chips.innerHTML = '<button type="button" class="chip" data-cat="" aria-pressed="' + (!s.activeCategoryId) + '">All</button>' +
      s.categories.filter(function (c) { return c.name !== "All Products"; }).map(function (c) {
        return '<button type="button" class="chip" data-cat="' + esc(c.id) + '" aria-pressed="' + (s.activeCategoryId === c.id) + '">' + esc(c.name) + "</button>";
      }).join("");
    sortEl.value = s.sort;
    countEl.textContent = s.total == null ? "" : s.total + (s.total === 1 ? " product" : " products");
    moreEl.hidden = !s.hasMore;
    moreEl.disabled = s.loadingMore;
    moreEl.textContent = s.loadingMore ? "Loading…" : "Load more";
    grid.classList.toggle("dim", !!(s.loading && s.products));
    if (s.error && !s.products) { grid.innerHTML = '<div class="state" style="grid-column:1/-1">We couldn’t load the products. <button class="btn btn-outline" data-retry type="button">Try again</button></div>'; return; }
    if (!s.products) { grid.innerHTML = '<div class="state" style="grid-column:1/-1">Loading products…</div>'; return; }
    if (!s.products.length) {
      grid.innerHTML = '<div class="state" style="grid-column:1/-1">' + (s.hasActiveFilters ? 'No products match. <button class="btn btn-outline" data-clear type="button">Clear filters</button>' : "No products yet.") + "</div>";
      return;
    }
    grid.innerHTML = s.products.map(tile).join("");
  }
  shop.subscribe(render);
  subscribeCart(function () { render(shop.getState()); });
  render(shop.getState());
  shop.start();
}
init();
