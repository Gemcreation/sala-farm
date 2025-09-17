/* Mobile Menu */
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
toggle?.addEventListener('click', ()=> menu.classList.toggle('show'));

/* Footer year */
document.getElementById('year').textContent = new Date().getFullYear();

/* Newsletter */
document.getElementById('newsForm')?.addEventListener('submit', e=>{
  e.preventDefault();
  const email = e.currentTarget.querySelector('input').value;
  alert(`Subscribed: ${email}`);
  e.currentTarget.reset();
});

/* Simple product data */
const PRODUCTS = [
  { id: 1, name: 'Organic Eggs (Crate)', price: 3000, category: 'eggs', img: 'assets/images/happy-chick.jpg'  },
  { id: 2, name: 'Free-range Eggs (Crate)', price: 3500, category: 'eggs', img: 'assets/images/whole-chick.jpg' },
  { id: 3, name: 'Whole Chicken (2kg)', price: 7800, category: 'whole', img: 'assets/images/happy-chick.jpg' },
  { id: 4, name: 'Chicken Breast (1kg)', price: 5200, category: 'cuts', img: 'assets/images/happy-chick.jpg' },
  { id: 5, name: 'Drumsticks (1kg)', price: 4200, category: 'cuts', img: 'assets/images/happy-chick.jpg' },
  { id: 6, name: 'Gizzard (1kg)', price: 4000, category: 'cuts', img: 'assets/images/happy-chick.jpg' },
];

/* Cart helpers */
const CART_KEY = 'sala_cart_v1';
const readCart = ()=> JSON.parse(localStorage.getItem(CART_KEY)||'[]');
const writeCart = (c)=> localStorage.setItem(CART_KEY, JSON.stringify(c));
const cartCountEl = document.getElementById('cartCount');
const updateCartCount = ()=>{
  const count = readCart().reduce((a,i)=> a + i.qty, 0);
  if (cartCountEl) cartCountEl.textContent = count;
};
updateCartCount();

/* Render Home products preview */
const homeProducts = document.getElementById('homeProducts');
if (homeProducts){
  const picks = PRODUCTS.slice(0,3);
  homeProducts.innerHTML = picks.map(p => `
    <article class="card product">
      <img class="thumb" src="${p.img}" alt="${p.name}" width=400px >
      <h3>${p.name}</h3>
      <div class="price">₦${p.price.toLocaleString()}</div>
      <button class="btn add" data-id="${p.id}">Add to cart</button>
    </article>
  `).join('');
}

/* Render all products + filters (products.html) */
const productGrid = document.getElementById('productGrid');
if (productGrid){
  const render = (items)=>{
    productGrid.innerHTML = items.map(p => `
      <article class="card product">
        <img class="thumb" src="${p.img}" alt="${p.name}" width=400px >
        <h3>${p.name}</h3>
        <div class="price">₦${p.price.toLocaleString()}</div>
        <button class="btn add" data-id="${p.id}">Add to cart</button>
      </article>
    `).join('');
  };
  render(PRODUCTS);

  // filters
  const chips = document.querySelectorAll('.chip');
  chips.forEach(ch => ch.addEventListener('click', ()=>{
    chips.forEach(c => c.classList.remove('active'));
    ch.classList.add('active');
    const f = ch.dataset.filter;
    render(f==='all' ? PRODUCTS : PRODUCTS.filter(p => p.category === f));
  }));
}

/* Add-to-cart (delegated) */
document.addEventListener('click', e=>{
  const btn = e.target.closest('.add');
  if(!btn) return;
  const id = Number(btn.dataset.id);
  const item = PRODUCTS.find(p=>p.id===id);
  if (!item) return;
  const cart = readCart();
  const found = cart.find(i=>i.id===id);
  if (found) found.qty += 1; else cart.push(
    {
      id:item.id, name:item.name, price:item.price, qty:1
    });
  writeCart(cart);
  updateCartCount();
  alert(`${item.name} added to cart.`);
});

/* Render cart (products.html) trying to solve with AI but stuck */
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
function refreshCart(){
  if (!cartItems || !cartTotal) return;
  const cart = readCart();
  cartItems.innerHTML = cart.length ? cart.map(i=>`
    <div class="card cart-item">
      <div><strong>${i.name}</strong><br><small>₦${i.price.toLocaleString()}</small></div>
      <div>Qty: 
        <button class="qty" data-id="${i.id}" data-delta="-1">−</button>
        <b>${i.qty}</b>
        <button class="qty" data-id="${i.id}" data-delta="1">+</button>
      </div>
      <button class="remove" data-id="${i.id}">Remove</button>
    </div>
  `).join('') : '<p>Your cart is empty.</p>';
  const total = cart.reduce((sum, i)=> sum + i.price*i.qty, 0);
  cartTotal.textContent = '₦' + total.toLocaleString();
}
refreshCart();

document.addEventListener('click', e=>{
  if (e.target.classList.contains('qty')){
    const id = Number(e.target.dataset.id);
    const delta = Number(e.target.dataset.delta);
    const cart = readCart();
    const item = cart.find(i=>i.id===id);
    if (item){
      item.qty += delta;
      if (item.qty <= 0) cart.splice(cart.indexOf(item),1);
      writeCart(cart); updateCartCount(); refreshCart();
    }
  }
  if (e.target.classList.contains('remove')){
    const id = Number(e.target.dataset.id);
    const cart = readCart().filter(i=>i.id!==id);
    writeCart(cart); updateCartCount(); refreshCart();
  }
});

document.getElementById('checkoutBtn')?.addEventListener('click', ()=>{
  const cart = readCart();
  if (!cart.length) return alert('Your cart is empty.');
  alert('Thank you! Your order has been placed. We will contact you shortly.');
  writeCart([]); updateCartCount(); refreshCart();
}); /*The last part of the AI code */


/* Testimonials carousel (home) */
const carousel = document.getElementById('carousel');
if (carousel){
  const testimonials = [
    { name:'Sarah Johnson', role:'Restaurant Owner', text:"Audu's Poultry has been our supplier for 3 years. Quality is unmatched!", stars:5 },
    { name:'Ugochukwu E.', role:'Chef', text:'Their eggs are always fresh and delivery is fast.', stars:5 },
    { name:'Bisi Ade', role:'Home Customer', text:'Great prices and very reliable service.', stars:4 },
    { name:'Kunle A.', role:'Caterer', text:'Consistent quality — highly recommend.', stars:5 },
  ];
  function starStr(n){ 
    return '★'.repeat(n) + '☆'.repeat(5-n); 
  }
  carousel.innerHTML = testimonials.slice(0,3).map(t=>`
    <article class="testimonial">
      <div class="stars">${starStr(t.stars)}</div>
      <p>${t.text}</p>
      <div class="muted"><b>${t.name}</b> — ${t.role}</div>
    </article>
  `).join('');
  let start = 0;
  const prev = document.querySelector('.carousel-prev');
  const next = document.querySelector('.carousel-next');
  function renderSlides(){
    const view = testimonials.slice(start, start+3);
    while (view.length < 3) view.push(testimonials[view.length]);
    carousel.innerHTML = view.map(t=>`
      <article class="testimonial">
        <div class="stars">${starStr(t.stars)}</div>
        <p>${t.text}</p>
        <div class="muted"><b>${t.name}</b> — ${t.role}</div>
      </article>
    `).join('');
  }
  prev?.addEventListener('click', ()=>{ 
    start = (start-1+testimonials.length)%testimonials.length; renderSlides();
  });
  next?.addEventListener('click', ()=>{ 
    start = (start+1)%testimonials.length; renderSlides(); 
  });
}

/* Contact form */
document.getElementById('contactForm')?.addEventListener('submit', e=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.currentTarget).entries());
  alert(`Thanks ${data.name}! We will reach you at ${data.email}.`);
  e.currentTarget.reset();
});
