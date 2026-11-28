import {
  subscribeCart, getCartState, setCartOpen, updateLineQuantity, removeCartLine, goToCheckout
} from "/js/wix/cart-store.js";

export function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// mobile menu
var menuBtn = document.querySelector(".menu-btn");
var nav = document.querySelector(".nav");
if (menuBtn) menuBtn.addEventListener("click", function () {
  var open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
});

// cart drawer
var drawerHost = document.createElement("div");
drawerHost.innerHTML =
  '<div class="backdrop" hidden><aside class="drawer" role="dialog" aria-modal="true" aria-label="Your cart" tabindex="-1">' +
  '<header><h3>Your cart</h3><button class="x" type="button" aria-label="Close cart">×</button></header>' +
  '<div class="lines"></div><footer></footer></aside></div>';
document.body.appendChild(drawerHost);
var backdrop = drawerHost.querySelector(".backdrop");
var drawer = drawerHost.querySelector(".drawer");
var linesEl = drawerHost.querySelector(".lines");
var footEl = drawerHost.querySelector("footer");
var lastFocus = null;
var wasOpen = false;

document.querySelectorAll(".cart-btn").forEach(function (b) {
  b.addEventListener("click", function () { setCartOpen(true); });
});
backdrop.addEventListener("click", function (e) {
  if (e.target === backdrop || e.target.closest(".x")) setCartOpen(false);
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && getCartState().open) setCartOpen(false);
});
drawer.addEventListener("click", function (e) {
  var b = e.target.closest("button");
  if (!b || b.disabled) return;
  if (b.dataset.line && b.dataset.qty) updateLineQuantity(b.dataset.line, Number(b.dataset.qty));
  else if (b.dataset.remove) removeCartLine(b.dataset.remove);
  else if ("checkout" in b.dataset) goToCheckout();
});

subscribeCart(function (s) {
  var n = s.cart ? s.cart.itemCount : 0;
  document.querySelectorAll(".cart-count").forEach(function (el) { el.textContent = n ? String(n) : ""; });

  backdrop.hidden = !s.open;
  document.body.classList.toggle("locked", !!s.open);
  if (s.open && !wasOpen) { lastFocus = document.activeElement; drawer.focus(); }
  if (!s.open && wasOpen && lastFocus) lastFocus.focus();
  wasOpen = !!s.open;

  var c = s.cart;
  var dis = s.busy ? " disabled" : "";
  if (!c || !c.lines.length) {
    linesEl.innerHTML = '<p class="note" style="padding:24px 0">Your cart is empty.</p>' + (s.error ? '<p class="err">' + esc(s.error) + "</p>" : "");
    footEl.innerHTML = '<a class="btn btn-outline" href="/shop.html" style="width:100%;justify-content:center">Browse products</a>';
    return;
  }
  linesEl.innerHTML = c.lines.map(function (l) {
    var max = l.availableQuantity;
    return '<div class="line">' +
      (l.imageUrl ? '<img src="' + esc(l.imageUrl) + '" alt="">' : '<div></div>') +
      '<div><div class="nm">' + esc(l.productName) + "</div>" +
      (l.descriptionLines || []).map(function (d) { return '<div class="note">' + esc(d) + "</div>"; }).join("") +
      (l.status && l.status !== "IN_STOCK" ? '<div class="err">This item is currently unavailable.</div>' : "") +
      '<div class="mini"><button type="button" aria-label="Decrease" data-line="' + esc(l.lineItemId) + '" data-qty="' + (l.quantity - 1) + '"' + (l.quantity <= 1 ? " disabled" : dis) + ">−</button>" +
      "<span>" + l.quantity + "</span>" +
      '<button type="button" aria-label="Increase" data-line="' + esc(l.lineItemId) + '" data-qty="' + (l.quantity + 1) + '"' + (max != null && l.quantity >= max ? " disabled" : dis) + ">+</button></div>" +
      '<button type="button" class="rm" data-remove="' + esc(l.lineItemId) + '"' + dis + ">Remove</button></div>" +
      '<div class="price">' + esc(l.linePrice) + "</div></div>";
  }).join("") + (s.error ? '<p class="err">' + esc(s.error) + "</p>" : "");
  footEl.innerHTML =
    '<div class="tot"><span>Subtotal</span><span>' + esc(c.subtotal) + "</span></div>" +
    '<p class="note">Shipping' + (c.pricesIncludeTax || (c.taxes && c.taxes.length) ? "" : " and taxes") + " calculated at checkout.</p>" +
    '<button class="btn btn-primary" type="button" data-checkout' + dis + ">Checkout</button>";
});
