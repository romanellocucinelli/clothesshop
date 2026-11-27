/* =========================================================
   Home (Discover) + Saved + Cart  — db.json (json-server, 5000-port)
   i18next: uz / ru / en
   ========================================================= */
const API = 'http://localhost:5000';

const homeState = {
  products: [],
  category: 'All',
  query: '',
  sort: 'none', // none | asc | desc
  tab: 'home',
  error: false,
  loading: true,
  loaded: false,
  scroll: 0,
};
const nav = { productId: null }; // qaysi mahsulot ochilgan
let notifShown = false;

function resetHome() {
  Object.assign(homeState, { category: 'All', query: '', sort: 'none', tab: 'home', scroll: 0 });
}

const hi = (inner, cls = 'w-5 h-5') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

const hIcons = {
  bell: hi('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>', 'w-[22px] h-[22px]'),
  search: hi('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>', 'w-[18px] h-[18px]'),
  mic: hi('<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', 'w-[18px] h-[18px]'),
  sliders: hi('<path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>', 'w-5 h-5'),
  heart: (on, cls = 'w-4 h-4') => hi(`<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" ${on ? 'fill="#ef4444" stroke="#ef4444"' : ''}/>`, cls),
  home: hi('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>', 'w-[22px] h-[22px]'),
  cart: hi('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 7H6"/>', 'w-[22px] h-[22px]'),
  user: hi('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.2 18.5a7 7 0 0 1 11.6 0"/>', 'w-[22px] h-[22px]'),
  x: hi('<path d="M18 6L6 18M6 6l12 12"/>', 'w-4 h-4'),
  arrowLeft: hi('<path d="M19 12H5M12 19l-7-7 7-7"/>', 'w-5 h-5'),
  bag: hi('<path d="M6 7h12l1 13H5L6 7z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>', 'w-[18px] h-[18px]'),
};

// funksiya: yorliqlar til o'zgarganda yangilanadi
const navItems = () => [
  ['home', t('home.nav.home'), hIcons.home],
  ['search', t('home.nav.search'), hIcons.search.replace('w-[18px] h-[18px]', 'w-[22px] h-[22px]')],
  ['saved', t('home.nav.saved'), hIcons.heart(false, 'w-[22px] h-[22px]')],
  ['cart', t('home.nav.cart'), hIcons.cart],
  ['account', t('home.nav.account'), hIcons.user],
];

const money = (n) => '$ ' + Number(n).toLocaleString('en-US');

// rasm topilmasa — mahsulot rangidagi oddiy fon
const fallbackImg = (color) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><rect width="300" height="400" fill="#f4f4f6"/><path d="M95 90l40-20q15 20 30 0l40 20 40 40-30 30-20-15v165H105V145l-20 15-30-30z" fill="${color || '#999'}"/></svg>`);

function attachFallback(root) {
  root.querySelectorAll('img[data-color]').forEach((img) => {
    img.addEventListener('error', () => { img.onerror = null; img.src = fallbackImg(img.dataset.color); }, { once: true });
  });
}

/* ---------- Kichik yordamchilar ---------- */
function showToast(msg) {
  const old = $('toast'); if (old) old.remove();
  const tt = document.createElement('div');
  tt.id = 'toast';
  tt.className = 'absolute z-50 inset-x-0 bottom-28 flex justify-center pointer-events-none';
  tt.innerHTML = `<span class="pop px-4 py-2 rounded-lg bg-[#1a1a1a] text-white text-xs font-medium shadow-lg"></span>`;
  tt.firstChild.textContent = msg;
  app.appendChild(tt);
  setTimeout(() => tt.remove(), 1800);
}

function setLiked(id, liked) {
  const p = homeState.products.find((x) => String(x.id) === String(id));
  if (p) p.liked = liked;
  fetch(`${API}/products/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ liked }),
  }).catch(() => { /* server o'chiq bo'lsa ham UI ishlayveradi */ });
}

/* ---------- Filtr ---------- */
function visibleProducts() {
  let list = homeState.products;
  if (homeState.tab === 'saved') list = list.filter((p) => p.liked);
  if (homeState.category !== 'All') list = list.filter((p) => p.category === homeState.category);
  const q = homeState.query.trim().toLowerCase();
  // qidiruv: asl nom + tarjima qilingan nom + kategoriya (ikkala tilda)
  if (q) list = list.filter((p) => (p.name + ' ' + pName(p) + ' ' + p.category + ' ' + catLabel(p.category)).toLowerCase().includes(q));
  if (homeState.sort === 'asc') list = [...list].sort((a, b) => a.price - b.price);
  if (homeState.sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);
  return list;
}

function categoriesList() {
  return ['All', ...new Set(homeState.products.map((p) => p.category))];
}

/* ---------- Bo'laklar ---------- */
const card = (p) => `
  <div data-open="${p.id}" class="cursor-pointer">
    <div class="relative bg-[#f4f4f6] rounded-xl aspect-[3/3.7] overflow-hidden">
      <img src="${p.image}" alt="${pName(p)}" data-color="${p.color}" loading="lazy" class="w-full h-full object-cover" />
      <button data-like="${p.id}" aria-label="${t('home.saveAria')}" class="absolute top-2 right-2 w-8 h-8 rounded-lg bg-white flex items-center justify-center text-gray-900 active:scale-90 transition">
        ${hIcons.heart(p.liked)}</button>
    </div>
    <p class="mt-2 text-[13px] font-semibold leading-tight truncate">${pName(p)}</p>
    <p class="text-[11px] text-gray-500 mt-0.5">${money(p.price)}
      ${p.discount ? `<span class="text-red-500 ml-1">-${p.discount}%</span>` : ''}</p>
  </div>`;

function chipsHTML() {
  return categoriesList().map((c) => `
      <button data-cat="${c}" class="shrink-0 h-8 px-4 rounded-lg border text-xs font-medium transition
        ${homeState.category === c ? 'bg-[#1a1a1a] text-white border-[#1a1a1a]' : 'bg-white text-gray-900 border-gray-200'}">${catLabel(c)}</button>`).join('');
}

function paintNav() {
  $('h-nav').innerHTML = navItems().map(([id, label, icon]) => `
      <button data-tab="${id}" class="flex flex-col items-center gap-1 w-16 ${homeState.tab === id ? 'text-[#1a1a1a]' : 'text-gray-400'}">
        ${icon}<span class="text-[10px] ${homeState.tab === id ? 'font-semibold' : ''}">${label}</span></button>`).join('');
}

function paintGrid() {
  const grid = $('h-grid');
  if (!grid) return;
  if (homeState.loading) { grid.innerHTML = `<p class="col-span-2 text-center text-sm text-gray-400 py-16">${t('home.loading')}</p>`; return; }
  if (homeState.error) {
    grid.innerHTML = `<p class="col-span-2 text-center text-sm text-red-500 py-16 px-4">${t('home.loadError')}<br>
          <span class="text-gray-400 text-xs">${t('home.loadErrorHint')}</span></p>`;
    return;
  }
  const list = visibleProducts();
  if (!list.length) {
    grid.innerHTML = `<p class="col-span-2 text-center text-sm text-gray-400 py-16">${homeState.tab === 'saved' ? t('home.noSaved') : t('home.nothingFound')}</p>`;
    return;
  }
  grid.innerHTML = list.map(card).join('');
  attachFallback(grid);
}

function onGridClick(e) {
  const like = e.target.closest('[data-like]');
  if (like) {
    const p = homeState.products.find((x) => String(x.id) === like.dataset.like);
    if (p) { setLiked(p.id, !p.liked); paintGrid(); }
    return;
  }
  const open = e.target.closest('[data-open]');
  if (open) {
    homeState.scroll = $('h-grid').parentElement.scrollTop; // orqaga qaytganda joyida qoladi
    nav.productId = open.dataset.open;
    go('detail');
  }
}

/* ---------- Cart (API: /cart) ---------- */
async function paintCart() {
  const body = $('h-body');
  body.innerHTML = `
      <div class="px-5 pt-14 shrink-0"><h1 class="text-[28px] font-extrabold tracking-tighter leading-none">${t('home.cart')}</h1></div>
      <div id="h-cart" class="flex-1 min-h-0 overflow-y-auto px-5 pt-2 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <p class="text-center text-sm text-gray-400 py-16">${t('home.loading')}</p></div>
      <div id="h-cart-total"></div>`;
  let items = [];
  try {
    const res = await fetch(`${API}/cart`);
    if (!res.ok) throw new Error(res.status);
    items = await res.json();
  } catch (err) {
    if ($('h-cart')) $('h-cart').innerHTML = `<p class="text-center text-sm text-red-500 py-16">${t('home.cartLoadError')}</p>`;
    return;
  }
  if (homeState.tab !== 'cart' || !$('h-cart')) return;

  const rows = items
    .map((it) => ({ it, p: homeState.products.find((x) => String(x.id) === String(it.productId)) }))
    .filter((r) => r.p);

  if (!rows.length) {
    $('h-cart').innerHTML = `<div class="flex flex-col items-center text-center pt-24">
          <div class="text-gray-300 mb-3">${hIcons.cart.replace('w-[22px] h-[22px]', 'w-12 h-12')}</div>
          <h2 class="text-lg font-bold">${t('home.cartEmpty')}</h2>
          <p class="text-xs text-gray-400 mt-1">${t('home.cartEmptySub')}</p></div>`;
    return;
  }

  $('h-cart').innerHTML = rows.map(({ it, p }) => `
      <div class="flex items-center gap-3 py-3 border-b border-gray-100">
        <div class="w-16 h-20 rounded-lg bg-[#f4f4f6] overflow-hidden shrink-0">
          <img src="${p.image}" alt="" data-color="${p.color}" class="w-full h-full object-cover" /></div>
        <div class="flex-1 min-w-0">
          <p class="text-[13px] font-semibold truncate">${pName(p)}</p>
          <p class="text-[11px] text-gray-500 mt-0.5">${t('home.sizeQty', { size: it.size, qty: it.qty })}</p>
          <p class="text-sm font-bold mt-1">${money(p.price * it.qty)}</p>
        </div>
        <button data-rm="${it.id}" aria-label="${t('home.remove')}" class="p-2 text-gray-400">${hIcons.x}</button>
      </div>`).join('');
  attachFallback($('h-cart'));

  const total = rows.reduce((s, { it, p }) => s + p.price * it.qty, 0);
  $('h-cart-total').innerHTML = `
      <div class="shrink-0 border-t border-gray-100 px-5 py-4 flex items-center justify-between">
        <span class="text-xs text-gray-400">${t('home.total')}</span><span class="text-lg font-bold">${money(total)}</span></div>`;

  $('h-cart').onclick = async (e) => {
    const b = e.target.closest('[data-rm]');
    if (!b) return;
    try { await fetch(`${API}/cart/${b.dataset.rm}`, { method: 'DELETE' }); } catch (err) { /* ignore */ }
    paintCart();
  };
}

/* ---------- Asosiy qism ---------- */
function paintBody() {
  const body = $('h-body');
  if (!body) return;
  const tab = homeState.tab;

  if (tab === 'cart') { paintCart(); return; }

  if (tab === 'account') {
    body.innerHTML = `<div class="flex-1 flex flex-col items-center justify-center text-center px-6">
             <div class="mb-3 w-16 h-16 rounded-full bg-[#1a1a1a] text-white text-2xl font-bold flex items-center justify-center">
               ${(state.name || state.email || '?').charAt(0).toUpperCase()}</div>
             <h2 class="text-lg font-bold">${state.name || t('home.guest')}</h2>
             <p class="text-xs text-gray-400 mt-1 mb-6">${state.email || ''}</p>
             <button id="h-logout" class="h-11 px-8 rounded-lg bg-[#1a1a1a] text-white text-sm font-medium">${t('home.logout')}</button></div>`;
    $('h-logout').onclick = () => { resetHome(); go('login'); };
    return;
  }

  const title = tab === 'saved' ? t('home.saved') : t('home.discover');
  body.innerHTML = `
      <div class="px-5 pt-14 shrink-0">
        <div class="flex items-center justify-between">
          <h1 class="text-[28px] font-extrabold tracking-tighter leading-none">${title}</h1>
          <button aria-label="${t('home.notifAria')}" class="text-gray-900">${hIcons.bell}</button>
        </div>
        <div class="flex items-center gap-2.5 mt-4">
          <div class="flex-1 flex items-center h-11 px-3 gap-2 rounded-xl border border-gray-200 bg-white text-gray-400">
            ${hIcons.search}
            <input id="h-search" type="text" value="${homeState.query}" placeholder="${t('home.searchPh')}" autocomplete="off"
              class="flex-1 min-w-0 bg-transparent outline-none text-xs text-gray-900 placeholder-gray-400" />
            ${hIcons.mic}
          </div>
          <button id="h-sort" aria-label="${t('home.sortAria')}" class="w-11 h-11 rounded-xl bg-[#1a1a1a] text-white flex items-center justify-center relative">
            ${hIcons.sliders}
            ${homeState.sort !== 'none' ? `<span class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-[9px] flex items-center justify-center">${homeState.sort === 'asc' ? '↑' : '↓'}</span>` : ''}
          </button>
        </div>
        <div id="h-chips" class="flex gap-2 mt-3 pb-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">${chipsHTML()}</div>
      </div>
      <div class="flex-1 min-h-0 overflow-y-auto px-5 pt-3 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div id="h-grid" class="grid grid-cols-2 gap-x-3 gap-y-4"></div>
      </div>`;

  $('h-search').addEventListener('input', (e) => { homeState.query = e.target.value; paintGrid(); });
  $('h-sort').onclick = () => {
    homeState.sort = homeState.sort === 'none' ? 'asc' : homeState.sort === 'asc' ? 'desc' : 'none';
    homeState.scroll = 0;
    paintBody();
  };
  $('h-chips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    homeState.category = b.dataset.cat;
    $('h-chips').innerHTML = chipsHTML();
    paintGrid();
    $('h-grid').parentElement.scrollTop = 0;
  });
  $('h-grid').addEventListener('click', onGridClick);
  paintGrid();
  $('h-grid').parentElement.scrollTop = homeState.scroll;
  if (tab === 'search' && !homeState.scroll) $('h-search').focus();
}

function showNotifDialog() {
  if (notifShown) return;
  notifShown = true;
  const box = $('h-notif');
  box.innerHTML = `
      <div class="absolute inset-0 z-40 bg-black/30 flex items-center justify-center">
        <div class="pop w-[270px] rounded-2xl bg-white/95 backdrop-blur text-center overflow-hidden">
          <div class="px-4 pt-5 pb-4">
            <h3 class="text-[15px] font-semibold leading-snug">${t('home.notifTitle')}</h3>
            <p class="text-[11.5px] text-gray-700 mt-1 leading-snug">${t('home.notifText')}</p>
          </div>
          <div class="flex border-t border-gray-200 text-[15px] text-[#0a7aff]">
            <button data-close class="flex-1 h-11 border-r border-gray-200">${t('home.deny')}</button>
            <button data-close class="flex-1 h-11 font-semibold">${t('home.allow')}</button>
          </div>
        </div>
      </div>`;
  box.querySelectorAll('[data-close]').forEach((b) => (b.onclick = () => (box.innerHTML = '')));
}

/* ---------- Ekran ---------- */
const homeScreen = {
  html: () => `
      <section class="relative h-full flex flex-col bg-white fade">
        <div id="h-body" class="flex-1 min-h-0 flex flex-col"></div>
        <nav id="h-nav" class="h-[76px] shrink-0 border-t border-gray-100 bg-white flex items-start justify-around pt-3"></nav>
        <div id="h-notif"></div>
      </section>`,

  init: async () => {
    homeState.loading = !homeState.loaded;
    homeState.error = false;
    paintNav();
    paintBody();
    $('h-nav').addEventListener('click', (e) => {
      const b = e.target.closest('[data-tab]');
      if (!b) return;
      homeState.tab = b.dataset.tab;
      homeState.scroll = 0;
      if (homeState.tab !== 'search') homeState.query = '';
      paintNav();
      paintBody();
    });
    showNotifDialog();

    if (homeState.loaded) return; // detaildan qaytganda qayta yuklamaymiz
    try {
      const res = await fetch(`${API}/products`);
      if (!res.ok) throw new Error(res.status);
      homeState.products = await res.json();
      homeState.loaded = true;
    } catch (err) {
      homeState.error = true;
    }
    homeState.loading = false;
    if (['home', 'saved', 'search'].includes(homeState.tab)) paintBody();
  },
};