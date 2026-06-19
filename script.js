/* ===== DUMPLI sklep, logika ===== */

const PRICE = 49.99;
const FREE_SHIP = 99;
const SHIP_FEE = 12.99;
const THUMB = 'img/dumpli-set.webp'; // miniatura produktu w koszyku

let qty = 1;       // ilość wybrana na karcie produktu
let inCart = 0;    // ilość w koszyku

const zl = n => n.toFixed(2).replace('.', ',') + ' zł';

/* ---- ilość na karcie ---- */
const qtyValEl = document.getElementById('qtyVal');
document.getElementById('qtyMinus').addEventListener('click', () => { qty = Math.max(1, qty-1); qtyValEl.textContent = qty; });
document.getElementById('qtyPlus').addEventListener('click', () => { qty = Math.min(99, qty+1); qtyValEl.textContent = qty; });

/* ---- galeria zdjęć ---- */
const mainImg = document.getElementById('mainImg');
const thumbs = document.getElementById('thumbs');
thumbs.addEventListener('click', e => {
  const t = e.target.closest('.thumb');
  if (!t) return;
  mainImg.src = t.dataset.src;
  thumbs.querySelectorAll('.thumb').forEach(b => b.classList.toggle('active', b === t));
});

/* ---- dodaj do koszyka ---- */
document.getElementById('addToCart').addEventListener('click', () => {
  inCart += qty;
  renderCart();
  openCart();
});

/* ---- koszyk ---- */
const cartEl      = document.getElementById('cart');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');

const openCart  = () => { cartEl.classList.add('open'); cartOverlay.classList.add('open'); };
const closeCart = () => { cartEl.classList.remove('open'); cartOverlay.classList.remove('open'); };

document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function cartSubtotal(){ return inCart * PRICE; }

function renderCart(){
  cartCountEl.textContent = inCart;

  if (inCart === 0){
    cartItemsEl.innerHTML = `<div class="cart__empty"><span>🥟</span>Koszyk jest pusty.<br>Dodaj swojego DUMPLI™!</div>`;
    cartTotalEl.textContent = zl(0);
    return;
  }

  cartItemsEl.innerHTML = `
    <div class="ci">
      <img class="ci__img" src="${THUMB}" alt="DUMPLI squishy">
      <div class="ci__info">
        <div class="ci__name">DUMPLI™ squishy Mystery</div>
        <div class="ci__price">${zl(PRICE)} × ${inCart} = <strong>${zl(PRICE*inCart)}</strong> <span class="ci__rand">kolor losowy 🎁</span></div>
      </div>
      <div class="ci__qty">
        <button data-act="dec">−</button>
        <span>${inCart}</span>
        <button data-act="inc">+</button>
      </div>
    </div>`;

  const sub = cartSubtotal();
  const ship = sub >= FREE_SHIP ? 0 : SHIP_FEE;
  cartTotalEl.textContent = zl(sub + ship);
  cartItemsEl.insertAdjacentHTML('beforeend',
    `<div class="ci" style="border-style:dashed;justify-content:space-between">
       <span class="ci__info">Wysyłka</span><strong>${ship===0?'gratis 🎉':zl(ship)}</strong>
     </div>`);
}

cartItemsEl.addEventListener('click', e => {
  const b = e.target.closest('button[data-act]');
  if (!b) return;
  inCart = Math.max(0, inCart + (b.dataset.act === 'inc' ? 1 : -1));
  renderCart();
});

/* ---- checkout ---- */
const modal = document.getElementById('orderModal');
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (inCart === 0){ alert('Twój koszyk jest pusty 🥟 dodaj DUMPLI™!'); return; }
  const sub = cartSubtotal();
  const ship = sub >= FREE_SHIP ? 0 : SHIP_FEE;
  document.getElementById('orderSummary').textContent =
    `Zamówiłeś ${inCart} szt. DUMPLI™ (kolory losowe) na łączną kwotę ${zl(sub+ship)} (z wysyłką).`;
  modal.classList.add('open');
  inCart = 0;
  renderCart();
  closeCart();
});
document.getElementById('modalClose').addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });

/* ---- start ---- */
renderCart();
