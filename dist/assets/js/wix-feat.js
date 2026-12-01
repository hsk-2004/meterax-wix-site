// Keeps the home page product tiles in step with the Wix store: name, price and link
// come from the catalogue; the tile's own photo and layout stay as designed.
import { fetchProducts } from "/js/wix/catalog.js";

const tiles = document.querySelectorAll(".feat .tile[data-slug]");
if (tiles.length) {
  fetchProducts({ limit: 100 }).then((list) => {
    const bySlug = new Map(list.map((p) => [p.slug, p]));
    tiles.forEach((t) => {
      const p = bySlug.get(t.dataset.slug);
      if (!p) return;
      const a = t.querySelector("h3 a");
      if (a) { a.textContent = p.name; a.href = "/product.html?slug=" + encodeURIComponent(p.slug); }
      const price = t.querySelector(".tile__price");
      if (price) price.textContent = p.fromPrice ? "From " + p.price : p.price !== p.maxPrice ? p.price + " – " + p.maxPrice : p.price;
    });
    const count = document.querySelector(".feat-foot .muted");
    if (count && list.length) count.textContent = list.length + " products in the catalogue";
  }).catch(() => {});
}
