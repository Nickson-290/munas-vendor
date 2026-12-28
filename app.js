const products = [
  {id:1,name:"Golden Glow Hoops",category:"Jewellery",price:8500,image:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=700&q=80",tag:"BESTSELLER"},
  {id:2,name:"The Sweetheart Gift Box",category:"Gift Sets",price:18500,image:"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=80",tag:"GIFT PICK"},
  {id:3,name:"Everyday Lip Gloss",category:"Beauty",price:4500,image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80"},
  {id:4,name:"Classic Timepiece",category:"Everyday",price:22000,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80"},
  {id:5,name:"Golden Layered Chain",category:"Jewellery",price:12500,image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80"},
  {id:6,name:"Mini Vanity Mirror",category:"Beauty",price:6500,image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80"},
  {id:7,name:"Soft Glam Gift Set",category:"Gift Sets",price:24500,image:"https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=700&q=80",tag:"LOVELY GIFT"},
  {id:8,name:"Chic Everyday Shades",category:"Everyday",price:9500,image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80"},
  {id:9,name:"Pearl Charm Bracelet",category:"Jewellery",price:7800,image:"https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=80"},
  {id:10,name:"Pocket Beauty Treats",category:"Beauty",price:5500,image:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=80"},
  {id:11,name:"Sweet Surprise Bundle",category:"Gift Sets",price:16500,image:"https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=700&q=80"},
  {id:12,name:"Pretty Pocket Fan",category:"Everyday",price:11000,image:"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=700&q=80"}
];
let activeCategory = "All";
let bag = [];
const money = amount => new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(amount);
const grid = document.getElementById("productGrid");
const bagDrawer = document.getElementById("bagDrawer");
const backdrop = document.getElementById("drawerBackdrop");
const toast = document.getElementById("toast");
let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400)}
function renderProducts(){
  const term = document.getElementById("productSearch").value.trim().toLowerCase();
  const shown = products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(`${p.name} ${p.category}`.toLowerCase().includes(term)));
  grid.innerHTML = shown.length ? shown.map(p=>`<article class="product-card"><div class="product-photo"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag||"MUNA PICK"}</span><button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><span class="product-category">SAMPLE</span></div></div></article>`).join("") : '<p class="no-results">No little luxuries found. Try another search.</p>';
}
function renderBag(){
  const count=bag.reduce((sum,item)=>sum+item.quantity,0);
  document.getElementById("bagCount").textContent=count;
  document.getElementById("drawerCount").textContent=`(${count})`;
  document.getElementById("bagTotal").textContent=money(bag.reduce((sum,item)=>sum+item.price*item.quantity,0));
  document.getElementById("bagItems").innerHTML=bag.length?bag.map(item=>`<div class="bag-row"><img src="${item.image}" alt=""><div><h4>${item.name}</h4><p>${money(item.price)}</p><div class="quantity"><button data-qty="${item.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button data-qty="${item.id}" data-change="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${item.id}">Remove</button></div>`).join(""):'<p class="empty-bag">Your bag is waiting for something lovely.</p>';
}
function openBag(){bagDrawer.classList.add("open");backdrop.classList.add("open");bagDrawer.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeBag(){bagDrawer.classList.remove("open");backdrop.classList.remove("open");bagDrawer.setAttribute("aria-hidden","true");document.body.style.overflow=""}
grid.addEventListener("click",event=>{const button=event.target.closest("[data-add]");if(!button)return;const product=products.find(p=>p.id===Number(button.dataset.add));const existing=bag.find(item=>item.id===product.id);if(existing)existing.quantity++;else bag.push({...product,quantity:1});renderBag();showToast(`${product.name} added to your bag`)});
document.getElementById("filters").addEventListener("click",event=>{const button=event.target.closest("[data-filter]");if(!button)return;activeCategory=button.dataset.filter;document.querySelectorAll(".filter-chip").forEach(chip=>chip.classList.toggle("active",chip===button));renderProducts()});
document.getElementById("productSearch").addEventListener("input",renderProducts);
document.querySelectorAll(".category-tile").forEach(tile=>tile.addEventListener("click",()=>{activeCategory=tile.dataset.category;document.querySelectorAll(".filter-chip").forEach(chip=>chip.classList.toggle("active",chip.dataset.filter===activeCategory));renderProducts();document.getElementById("shop").scrollIntoView({behavior:"smooth"})}));
document.getElementById("bagButton").addEventListener("click",openBag);
document.getElementById("closeBag").addEventListener("click",closeBag);
backdrop.addEventListener("click",closeBag);
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeBag()});
document.getElementById("bagItems").addEventListener("click",event=>{const qty=event.target.closest("[data-qty]");const remove=event.target.closest("[data-remove]");if(qty){const item=bag.find(p=>p.id===Number(qty.dataset.qty));item.quantity+=Number(qty.dataset.change);if(item.quantity<=0)bag=bag.filter(p=>p.id!==item.id)}if(remove)bag=bag.filter(p=>p.id!==Number(remove.dataset.remove));renderBag()});
document.getElementById("checkoutButton").addEventListener("click",()=>{if(!bag.length){showToast("Your bag is empty — add a favourite first.");return}showToast("WhatsApp ordering will be connected when your business number is added.")});
document.getElementById("menuToggle").addEventListener("click",()=>{const nav=document.getElementById("mainNav");const isOpen=nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",String(isOpen))});
document.querySelectorAll("#mainNav a").forEach(link=>link.addEventListener("click",()=>{document.getElementById("mainNav").classList.remove("open");document.getElementById("menuToggle").setAttribute("aria-expanded","false")}));
document.getElementById("searchToggle").addEventListener("click",()=>{document.getElementById("shop").scrollIntoView({behavior:"smooth"});setTimeout(()=>document.getElementById("productSearch").focus(),450)});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderBag();