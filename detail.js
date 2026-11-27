/* =========================================================
   Product Details + Reviews — hammasi API dan (json-server)
   GET /products/:id   GET /reviews?productId=:id   /cart
   i18next: uz / ru / en
   ========================================================= */

const STAR_PATH = 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21l1.2-6.9-5-4.9 6.9-1z';

const stars = (n, cls = 'w-3.5 h-3.5') =>
  [1, 2, 3, 4, 5].map((i) =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="${i <= Math.round(n) ? '#f59e0b' : '#d1d5db'}"><path d="${STAR_PATH}"/></svg>`).join('');

// i18next plural: time.day_one / day_few / day_many / day_other ...
function timeAgo(iso) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5);
  if (days < 1) return t('time.today');
  if (days < 7) return t('time.day', { count: days });
  if (days < 30) return t('time.week', { count: Math.floor(days / 7) });
  if (days < 365) return t('time.month', { count: Math.floor(days / 30) });
  return t('time.year', { count: Math.floor(days / 365) });
}

const pageHeader = (title) => `
  <div class="px-5 pt-14 pb-3 flex items-center justify-between shrink-0">
    <button id="pg-back" aria-label="${t('detail.back')}" class="w-8 h-8 -ml-1 flex items-center">${hIcons.arrowLeft}</button>
    <h1 class="text-base font-bold">${title}</h1>
    <button aria-label="${t('home.notifAria')}" class="w-8 h-8 flex items-center justify-end">${hIcons.bell}</button>
  </div>`;

let detailData = null; // { product, reviews } — reviews sahifasi ham shuni ishlatadi

async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(res.status + ' ' + url);
  return res.json();
}

// /products/:id 404 bersa ham (json-server versiyasiga qarab) ro'yxatdan topamiz
async function loadProduct(id) {
  let product;
  try { product = await getJSON(`${API}/products/${id}`); }
  catch (err) {
    const all = await getJSON(`${API}/products`);
    product = all.find((x) => String(x.id) === String(id));
    if (!product) throw new Error('product not found');
  }
  let reviews = [];
  try {
    reviews = await getJSON(`${API}/reviews?productId=${id}`);
    if (!reviews.length) {
      const all = await getJSON(`${API}/reviews`);
      reviews = all.filter((r) => String(r.productId) === String(id));
    }
  } catch (err) { reviews = []; }

  // eski db.json bo'lsa ham sahifa qulamasin
  product.sizes = product.sizes || ['S', 'M', 'L'];
  product.description = product.description || '';
  product.rating = product.rating || 0;
  product.ratingsCount = product.ratingsCount || 0;
  product.distribution = product.distribution || {};

  detailData = { product, reviews };
  return detailData;
}

async function addToCart(productId, size) {
  const headers = { 'Content-Type': 'application/json' };
  try {
    const cart = await getJSON(`${API}/cart`);
    const found = cart.find((c) => String(c.productId) === String(productId) && c.size === size);
    if (found) {
      await fetch(`${API}/cart/${found.id}`, { method: 'PATCH', headers, body: JSON.stringify({ qty: found.qty + 1 }) });
    } else {
      await fetch(`${API}/cart`, { method: 'POST', headers, body: JSON.stringify({ productId: String(productId), size, qty: 1 }) });
    }
    showToast(t('detail.added'));
  } catch (err) {
    showToast(t('detail.serverDown'));
  }
}

const errorBox = () => `
  <div class="flex-1 flex flex-col items-center justify-center text-center px-6">
    <p class="text-sm text-red-500">${t('detail.productError')}</p>
    <p class="text-xs text-gray-400 mt-1">${t('detail.productErrorHint')}</p></div>`;

/* ---------- Product Details ---------- */
const detailScreen = {
  html: () => `
      <section class="relative h-full flex flex-col bg-white fade">
        ${pageHeader(t('detail.details'))}
        <div id="d-main" class="flex-1 min-h-0 flex flex-col">
          <p class="text-center text-sm text-gray-400 py-16">${t('home.loading')}</p></div>
      </section>`,

  init: async () => {
    $('pg-back').onclick = () => go('home');
    let data;
    try { data = await loadProduct(nav.productId); }
    catch (err) { if ($('d-main')) $('d-main').innerHTML = errorBox(); return; }
    if (!$('d-main')) return; // foydalanuvchi allaqachon chiqib ketgan

    const { product: p, reviews } = data;
    let size = null;

    $('d-main').innerHTML = `
          <div class="flex-1 min-h-0 overflow-y-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div class="relative rounded-xl bg-[#f4f4f6] aspect-[1/1.05] overflow-hidden">
              <img src="${p.image}" alt="${pName(p)}" data-color="${p.color}" class="w-full h-full object-cover" />
              <button id="d-like" aria-label="${t('detail.save')}" class="absolute top-3 right-3 w-9 h-9 rounded-lg bg-white shadow-sm flex items-center justify-center text-gray-900 active:scale-90 transition"></button>
            </div>
            <h2 class="mt-4 text-xl font-bold leading-tight">${pName(p)}</h2>
            <div class="flex items-center gap-1.5 mt-1">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="#f59e0b"><path d="${STAR_PATH}"/></svg>
              <button id="d-rating" class="text-xs font-semibold underline">${Number(p.rating).toFixed(1)}/5</button>
              <span class="text-xs text-gray-400">${t('detail.reviewsInline', { count: reviews.length })}</span>
            </div>
            <p class="text-xs text-gray-500 leading-relaxed mt-3">${pDesc(p)}</p>
            <h3 class="text-base font-bold mt-5">${t('detail.chooseSize')}</h3>
            <div id="d-sizes" class="flex flex-wrap gap-2.5 mt-3">
              ${p.sizes.map((s) => `<button data-size="${s}" class="min-w-[44px] h-9 px-3 rounded-lg border border-gray-200 text-xs font-medium transition">${s}</button>`).join('')}
            </div>
          </div>
          <div class="shrink-0 border-t border-gray-100 px-5 pt-3 pb-6 flex items-center gap-6">
            <div>
              <p class="text-[11px] text-gray-400">${t('detail.price')}</p>
              <p class="text-lg font-bold leading-tight">${money(p.price)}</p>
            </div>
            <button id="d-add" class="flex-1 h-12 rounded-lg bg-[#1a1a1a] text-white text-sm font-medium flex items-center justify-center gap-2 active:scale-[.98] transition">
              ${hIcons.bag} ${t('detail.addToCart')}</button>
          </div>`;

    attachFallback($('d-main'));

    const paintLike = () => { $('d-like').innerHTML = hIcons.heart(p.liked, 'w-[18px] h-[18px]'); };
    paintLike();
    $('d-like').onclick = () => { p.liked = !p.liked; setLiked(p.id, p.liked); paintLike(); };

    $('d-rating').onclick = () => go('reviews');

    $('d-sizes').onclick = (e) => {
      const b = e.target.closest('[data-size]');
      if (!b) return;
      size = b.dataset.size;
      $('d-sizes').querySelectorAll('[data-size]').forEach((x) => {
        const on = x.dataset.size === size;
        x.className = 'min-w-[44px] h-9 px-3 rounded-lg border text-xs font-medium transition ' +
          (on ? 'bg-[#1a1a1a] text-white border-[#1a1a1a]' : 'border-gray-200');
      });
    };

    $('d-add').onclick = () => {
      if (!size) { showToast(t('detail.pickSizeFirst')); return; }
      addToCart(p.id, size);
    };
  },
};

/* ---------- Reviews ---------- */
const sortReviews = (list, mode) => {
  const byDate = (a, b) => new Date(b.date) - new Date(a.date);
  const copy = [...list];
  if (mode === 'newest') return copy.sort(byDate);
  if (mode === 'highest') return copy.sort((a, b) => b.rating - a.rating || byDate(a, b));
  if (mode === 'lowest') return copy.sort((a, b) => a.rating - b.rating || byDate(a, b));
  return copy.sort((a, b) => b.helpful - a.helpful || byDate(a, b)); // relevant
};

const reviewItem = (r) => `
  <div class="py-4 border-b border-gray-100">
    <div class="flex gap-0.5">${stars(r.rating, 'w-4 h-4')}</div>
    <p class="text-[11.5px] text-gray-600 leading-snug mt-2"></p>
    <p class="mt-2 text-[10px]"><span class="font-semibold text-gray-900"></span>
      <span class="text-gray-400"> · ${timeAgo(r.date)}</span></p>
  </div>`;

const reviewsScreen = {
  html: () => `
      <section class="relative h-full flex flex-col bg-white fade">
        ${pageHeader(t('detail.reviews'))}
        <div id="r-main" class="flex-1 min-h-0 flex flex-col">
          <p class="text-center text-sm text-gray-400 py-16">${t('home.loading')}</p></div>
      </section>`,

  init: async () => {
    $('pg-back').onclick = () => go('detail');
    let data = detailData && String(detailData.product.id) === String(nav.productId) ? detailData : null;
    if (!data) {
      try { data = await loadProduct(nav.productId); }
      catch (err) { if ($('r-main')) $('r-main').innerHTML = errorBox(); return; }
    }
    if (!$('r-main')) return;

    const { product: p, reviews } = data;
    const dist = p.distribution || {};
    const max = Math.max(1, ...Object.values(dist));

    $('r-main').innerHTML = `
          <div class="flex-1 min-h-0 overflow-y-auto px-5 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div class="flex items-center gap-4 mt-1">
              <span class="text-[48px] font-extrabold leading-none tracking-tighter">${Number(p.rating).toFixed(1)}</span>
              <div>
                <div class="flex gap-0.5">${stars(p.rating, 'w-5 h-5')}</div>
                <p class="text-xs text-gray-400 mt-1">${t('detail.ratingsN', { count: Number(p.ratingsCount) })}</p>
              </div>
            </div>
            <div class="mt-4 space-y-2">
              ${[5, 4, 3, 2, 1].map((k) => `
                <div class="flex items-center gap-3">
                  <div class="flex gap-0.5 shrink-0">${stars(k, 'w-3 h-3')}</div>
                  <div class="flex-1 h-1.5 rounded-full bg-gray-200 overflow-hidden">
                    <div class="h-full rounded-full bg-[#1a1a1a]" style="width:${((dist[k] || 0) / max) * 100}%"></div></div>
                </div>`).join('')}
            </div>
            <div class="border-t border-gray-100 mt-4 pt-4 flex items-center justify-between">
              <h3 class="text-sm font-bold">${t('detail.reviewsHead', { count: reviews.length })}</h3>
              <select id="r-sort" class="text-[11px] text-gray-500 bg-transparent outline-none">
                <option value="relevant">${t('detail.sort.relevant')}</option>
                <option value="newest">${t('detail.sort.newest')}</option>
                <option value="highest">${t('detail.sort.highest')}</option>
                <option value="lowest">${t('detail.sort.lowest')}</option>
              </select>
            </div>
            <div id="r-list"></div>
          </div>`;

    const paintList = (mode) => {
      const list = $('r-list');
      if (!reviews.length) { list.innerHTML = `<p class="text-center text-sm text-gray-400 py-10">${t('detail.noReviews')}</p>`; return; }
      const sorted = sortReviews(reviews, mode);
      list.innerHTML = sorted.map(reviewItem).join('');
      // matnni textContent bilan qo'yamiz (xavfsiz) — review matni tilga tarjima qilinadi
      list.querySelectorAll('p.leading-snug').forEach((el, i) => { el.textContent = reviewText(sorted[i].text); });
      list.querySelectorAll('span.font-semibold').forEach((el, i) => { el.textContent = sorted[i].author; });
    };
    paintList('relevant');
    $('r-sort').onchange = (e) => paintList(e.target.value);
  },
};