import { createProductDetailStore } from "/js/wix/product-detail-store.js";
import { esc } from "/js/site.js?v=1796118179";

var root = document.getElementById("pd");
var slug = new URLSearchParams(location.search).get("slug") || "";
var store = createProductDetailStore({ slug: slug });
var picked = 0;
var titled = false;

root.addEventListener("click", function (e) {
  var b = e.target.closest("button");
  if (!b || b.disabled) return;
  if (b.dataset.option) store.selectOption(b.dataset.option, b.dataset.choice);
  else if (b.dataset.step) store.setQuantity(store.getState().quantity + Number(b.dataset.step));
  else if (b.dataset.thumb) { picked = Number(b.dataset.thumb); render(store.getState()); }
  else if ("add" in b.dataset) store.add().catch(function () {});
});

function render(s) {
  if (!s.product) {
    root.innerHTML = s.notFound
      ? '<div class="state">This product is not available. <a href="/shop.html">Browse all products</a></div>'
      : '<div class="state">Loading…</div>';
    return;
  }
  var p = s.product;
  if (!titled) {
    titled = true;
    document.title = p.name + " | Meterax";
    var text = (p.descriptionHtml || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    var md = document.querySelector('meta[name="description"]');
    if (md && text) md.setAttribute("content", text.slice(0, 155));
  }
  var gallery = p.gallery || [];
  var main = s.imageUrl || gallery[picked] || gallery[0] || "";
  var crumbs = (p.breadcrumbs || []).length
    ? p.breadcrumbs.map(function (b) { return esc(b.name); }).join(" / ")
    : '<a href="/index.html">Home</a> / <a href="/shop.html">Shop</a> / ' + esc(p.name);

  var html = '<div><div class="pd-main">' + (main ? '<img src="' + esc(main) + '" alt="' + esc(p.name) + '">' : "") + "</div>";
  if (gallery.length > 1) html += '<div class="thumbs">' + gallery.map(function (g, i) {
    return '<button type="button" data-thumb="' + i + '" class="' + (g === main ? "on" : "") + '" aria-label="Image ' + (i + 1) + '"><img src="' + esc(g) + '" alt=""></button>';
  }).join("") + "</div>";
  html += "</div><div>";
  html += '<div class="crumbs">' + crumbs + "</div>";
  (p.ribbons || []).forEach(function (r) { html += '<span class="ribbon" style="position:static;display:inline-block;margin-bottom:10px">' + esc(r) + "</span> "; });
  html += "<h1 style=\"font-size:2.1rem\">" + esc(p.name) + "</h1>";
  html += '<div class="price">' + esc(s.price) + (s.compareAtPrice ? " <s>" + esc(s.compareAtPrice) + "</s>" : "") + "</div>";
  if (s.pricePerUnit) html += '<p class="note">' + esc(s.pricePerUnit) + "</p>";
  if (p.descriptionHtml) html += '<div class="desc">' + p.descriptionHtml + "</div>";

  s.optionGroups.forEach(function (g) {
    html += "<fieldset><legend>" + esc(g.name) + '</legend><div class="chips">';
    g.choices.forEach(function (c) {
      html += '<button type="button" class="chip" data-option="' + esc(g.id) + '" data-choice="' + esc(c.choiceId) + '" aria-pressed="' + c.selected + '"' + (!c.inStock || !c.exists ? " disabled" : "") + ">" +
        (g.isColor && c.colorCode ? '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:' + esc(c.colorCode) + ';margin-right:6px;vertical-align:-1px"></span>' : "") + esc(c.name) + "</button>";
    });
    html += "</div></fieldset>";
  });

  html += '<div class="buy"><div class="stepper"><button type="button" data-step="-1" aria-label="Decrease"' + (s.quantity <= 1 ? " disabled" : "") + '>−</button><span>' + s.quantity + '</span><button type="button" data-step="1" aria-label="Increase"' + (s.quantity >= s.maxQuantity ? " disabled" : "") + ">+</button></div>";
  html += '<button type="button" class="btn btn-primary" data-add' + (s.canAdd && !s.adding ? "" : " disabled") + ">" + (s.adding ? "Adding…" : s.isPreorder ? "Pre-order" : "Add to cart") + "</button>";
  html += '<a class="btn btn-outline" href="/contact.html?product=' + encodeURIComponent(p.name) + '">Request a quote</a></div>';
  if (s.blockedReason && !s.canAdd) html += '<p class="note">' + esc(s.blockedReason) + "</p>";
  if (s.isPreorder && s.preorderMessage) html += '<p class="note">' + esc(s.preorderMessage) + "</p>";
  if (s.remaining != null && s.remaining <= 5) html += '<p class="note">Only ' + s.remaining + " left in stock.</p>";
  if (s.error) html += '<p class="err" role="alert">' + esc(s.error) + "</p>";
  (p.infoSections || []).forEach(function (sec) {
    html += '<details class="acc"><summary>' + esc(sec.title) + "</summary><div class=\"desc\" style=\"padding-bottom:18px\">" + sec.html + "</div></details>";
  });
  html += '<p class="note" style="margin-top:20px">Need help with sizing, certification or bulk pricing? Our engineers respond within one business day.</p>';
  html += "</div>";
  root.innerHTML = html;
}
store.subscribe(render);
render(store.getState());
store.start();
