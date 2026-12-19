// ZENVYRO starter store. Replace demo products and contact settings before launch.
const WHATSAPP_NUMBER = "916367313589"; // +91 India country code
const RAZORPAY_PAYMENT_LINK = "https://rzp.io/rzp/Xhf5Xw9"; // ₹299 payment link for one Starter Kit
const products = [
  {
    id: 1, name: "Small Business Starter Kit", category: "templates",
    tag: "Excel business toolkit", price: 299,
    desc: "Invoice, quotation, stock manager, daily sales and expense tracker, plus a PDF user guide.",
    art: "STARTER KIT", tone: "tone-lilac",
    details: [
      "Invoice template with automatic line totals",
      "Quotation template with automatic totals",
      "Stock manager with current-stock calculation",
      "Daily sales and payment tracker",
      "Expense tracker with category dropdowns",
      "PDF user guide"
    ]
  }
];
const cart = [];
const productGrid = document.getElementById("productGrid");
const cartOverlay = document.getElementById("cartOverlay");
const money = n => "₹" + n.toLocaleString("en-IN");
function renderProducts(filter="all"){
  const visible = products.filter(p=>filter==="all"||p.category===filter);
  productGrid.innerHTML = visible.map(p=>`
    <article class="product-card">
      <div class="product-art ${p.tone}"><span>${p.art}</span></div>
      <div class="product-info">
        <div class="product-tag">${p.tag}</div>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <ul class="product-features">${p.details.map(item=>`<li>${item}</li>`).join("")}</ul>
        <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-button" data-add="${p.id}">+ Add to cart</button></div>
      </div>
    </article>`).join("");
}
function renderCart(){
  document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
  document.getElementById("cartTotal").textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0));
  document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><span>${x.name} × ${x.qty}</span><span>${money(x.price*x.qty)} <button data-remove="${x.id}">Remove</button></span></div>`).join(""):'<p class="empty-cart">Your cart is waiting for something useful.</p>';
}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
productGrid.addEventListener("click",e=>{const id=Number(e.target.dataset.add);if(!id)return;const p=products.find(x=>x.id===id);const found=cart.find(x=>x.id===id);found?found.qty++:cart.push({...p,qty:1});renderCart();toast("Added to your cart")});
document.getElementById("cartItems").addEventListener("click",e=>{const id=Number(e.target.dataset.remove);if(!id)return;const i=cart.findIndex(x=>x.id===id);if(i>=0)cart.splice(i,1);renderCart()});
document.getElementById("openCart").onclick=()=>cartOverlay.classList.add("open");
document.getElementById("closeCart").onclick=()=>cartOverlay.classList.remove("open");
cartOverlay.addEventListener("click",e=>{if(e.target===cartOverlay)cartOverlay.classList.remove("open")});
document.getElementById("checkoutButton").onclick=()=>{
  if(!cart.length){toast("Your cart is empty");return}
  const total = cart.reduce((s,x)=>s+x.price*x.qty,0);
  if(cart.length !== 1 || cart[0].qty !== 1 || total !== 299){
    toast("This Razorpay link is for one Starter Kit (₹299). Adjust your cart to one kit.");
    return;
  }
  window.open(RAZORPAY_PAYMENT_LINK, "_blank", "noopener,noreferrer");
};
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter)}));
document.getElementById("menuToggle").onclick=()=>document.getElementById("mainNav").classList.toggle("open");
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
