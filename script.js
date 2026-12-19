// ZENVYRO starter store. Replace demo products and contact settings before launch.
const products = [
  {id:1,name:"Business Invoice Template",category:"templates",tag:"Editable template",price:199,desc:"A clean invoice layout for freelancers and small businesses.",art:"INVOICE",tone:"tone-lilac"},
  {id:2,name:"Local SEO Starter Checklist",category:"seo",tag:"SEO resource",price:149,desc:"A practical checklist for improving local search foundations.",art:"SEO",tone:"tone-green"},
  {id:3,name:"Creator Content Planner",category:"templates",tag:"Planning template",price:249,desc:"Plan content ideas, publishing dates and weekly priorities.",art:"PLAN",tone:"tone-peach"},
  {id:4,name:"Website Launch Guide",category:"guides",tag:"PDF guide",price:299,desc:"A step-by-step guide to preparing a small business website.",art:"WEB",tone:"tone-blue"},
  {id:5,name:"Keyword Research Worksheet",category:"seo",tag:"SEO worksheet",price:199,desc:"Organise search terms and map them to useful website pages.",art:"KEY",tone:"tone-yellow"},
  {id:6,name:"Freelancer Proposal Template",category:"templates",tag:"Editable template",price:199,desc:"Structure project scope, deliverables and client expectations.",art:"PRO",tone:"tone-pink"}
];
const cart = [];
const productGrid = document.getElementById("productGrid");
const cartOverlay = document.getElementById("cartOverlay");
const money = n => "₹" + n.toLocaleString("en-IN");
function renderProducts(filter="all"){
  productGrid.innerHTML = products.filter(p=>filter==="all"||p.category===filter).map(p=>`
    <article class="product-card"><div class="product-art ${p.tone}"><span>${p.art}</span></div>
    <div class="product-info"><div class="product-tag">${p.tag}</div><h3>${p.name}</h3><p>${p.desc}</p>
    <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-button" data-add="${p.id}">+ Add to cart</button></div></div></article>`).join("");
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
  // Add a real WhatsApp number here after the owner confirms it.
  toast("Cart is working. Add your order contact before publishing.");
};
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter)}));
document.getElementById("menuToggle").onclick=()=>document.getElementById("mainNav").classList.toggle("open");
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
