// ZENVYRO storefront interactions
const WHATSAPP_NUMBER = "916367313589";
const RAZORPAY_PAYMENT_LINK = "https://rzp.io/rzp/1zPbbqi2";
const products = [
  {
    id: 1,
    name: "ZENVYRO Pro Smart Business Manager",
    category: "templates",
    tag: "13-sheet business management toolkit",
    price: 499,
    desc: "A practical Excel business management system for shop owners, retailers, wholesalers, freelancers and online sellers.",
    art: "PRO BUSINESS MANAGER",
    tone: "tone-lilac",
    details: [
      "Dashboard and business settings",
      "Invoice and quotation calculators",
      "Product, stock and low-stock tracking",
      "Customer and supplier records",
      "Sales, payments, purchases and expenses",
      "Profit calculator and monthly report",
      "Hindi + English user guide"
    ]
  }
];
const cart = [];
const productGrid = document.getElementById("productGrid");
const cartOverlay = document.getElementById("cartOverlay");
const money = value => "₹" + Number(value).toLocaleString("en-IN");
const cartCount = () => cart.reduce((sum, item) => sum + item.qty, 0);
const cartTotal = () => cart.reduce((sum, item) => sum + item.price * item.qty, 0);

function toast(message) {
  const node = document.getElementById("toast");
  node.textContent = message;
  node.classList.add("show");
  window.setTimeout(() => node.classList.remove("show"), 2400);
}
function renderProducts(filter = "all") {
  const visible = products.filter(product => filter === "all" || product.category === filter);
  productGrid.innerHTML = visible.map(product => `
    <article class="product-card">
      <div class="product-art ${product.tone}" aria-hidden="true"><span>${product.art}</span></div>
      <div class="product-info">
        <div class="product-tag">${product.tag}</div>
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
        <ul class="product-features">${product.details.map(detail => `<li>${detail}</li>`).join("")}</ul>
        <div class="product-bottom">
          <span class="price">${money(product.price)}</span>
          <button class="add-button" type="button" data-add="${product.id}">+ Add to cart</button>
        </div>
      </div>
    </article>`).join("");
}
function renderCart() {
  document.getElementById("cartCount").textContent = cartCount();
  document.getElementById("cartTotal").textContent = money(cartTotal());
  document.getElementById("cartItems").innerHTML = cart.length ? cart.map(item => `
    <div class="cart-line">
      <span>${item.name} × ${item.qty}</span>
      <span>${money(item.price * item.qty)}
        <button type="button" data-decrease="${item.id}" aria-label="Decrease ${item.name} quantity">−</button>
        <button type="button" data-increase="${item.id}" aria-label="Increase ${item.name} quantity">+</button>
        <button type="button" data-remove="${item.id}">Remove</button>
      </span>
    </div>`).join("") : '<p class="empty-cart">Your cart is waiting for something useful.</p>';
  const checkout = document.getElementById("checkoutButton");
  checkout.textContent = cart.length === 1 && cart[0].qty === 1 ? "Pay ₹499 with Razorpay" : "Send order on WhatsApp";
  checkout.disabled = cart.length === 0;
  checkout.style.opacity = cart.length === 0 ? ".55" : "1";
}
productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const product = products.find(item => item.id === Number(button.dataset.add));
  if (!product) return;
  const existing = cart.find(item => item.id === product.id);
  existing ? existing.qty++ : cart.push({ ...product, qty: 1 });
  renderCart();
  toast("Added to your cart");
});
document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-increase], [data-decrease], [data-remove]");
  if (!button) return;
  const id = Number(button.dataset.increase || button.dataset.decrease || button.dataset.remove);
  const index = cart.findIndex(item => item.id === id);
  if (index < 0) return;
  if (button.hasAttribute("data-increase")) cart[index].qty++;
  if (button.hasAttribute("data-decrease")) cart[index].qty--;
  if (button.hasAttribute("data-remove") || cart[index].qty <= 0) cart.splice(index, 1);
  renderCart();
});
document.getElementById("openCart").addEventListener("click", () => {
  cartOverlay.classList.add("open");
  document.getElementById("closeCart").focus();
});
function closeCart() {
  cartOverlay.classList.remove("open");
  document.getElementById("openCart").focus();
}
document.getElementById("closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", event => {
  if (event.target === cartOverlay) closeCart();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && cartOverlay.classList.contains("open")) closeCart();
});
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) return;
  if (cart.length === 1 && cart[0].qty === 1 && cart[0].price === 499) {
    window.open(RAZORPAY_PAYMENT_LINK, "_blank", "noopener,noreferrer");
    return;
  }
  const lines = cart.map(item => `${item.name} × ${item.qty} — ${money(item.price * item.qty)}`);
  const message = [
    "Hello ZENVYRO, I would like to place this order:",
    ...lines,
    `Total: ${money(cartTotal())}`,
    "Please confirm availability and payment instructions."
  ].join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});
document.getElementById("menuToggle").addEventListener("click", () => {
  const nav = document.getElementById("mainNav");
  const isOpen = nav.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");
    document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
  });
});
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
