import { fetchProducts } from "/js/wix/catalog.js";
import { esc } from "/js/site.js";

var el = document.getElementById("featured");
fetchProducts({ limit: 3 }).then(function (list) {
  if (!list.length) { el.innerHTML = '<div class="state" style="grid-column:1/-1">Products coming soon.</div>'; return; }
  el.innerHTML = list.map(function (p) {
    var href = "/product.html?slug=" + encodeURIComponent(p.slug);
    var price = p.fromPrice ? "From " + esc(p.price) : p.price !== p.maxPrice ? esc(p.price) + " – " + esc(p.maxPrice) : esc(p.price);
    return '<article class="tile"><a class="ph" href="' + href + '">' +
      (p.imageUrl ? '<img loading="lazy" src="' + esc(p.imageUrl) + '" alt="' + esc(p.name) + '">' : "") +
      '</a><div class="info"><h3><a href="' + href + '">' + esc(p.name) + '</a></h3><div class="price">' + price +
      '</div><div class="actions"><a class="btn btn-outline" href="' + href + '">View details</a></div></div></article>';
  }).join("");
}).catch(function () {
  el.innerHTML = '<div class="state" style="grid-column:1/-1"><a href="/shop.html">Browse our products</a></div>';
});
