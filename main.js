/* =========================================================
   Auth App — barcha ekranlar bitta faylda  (i18next: uz / ru / en)
   Splash → Onboarding → Sign Up / Login → Forgot → Code → Reset → Home
   ========================================================= */

const app = document.getElementById('app');
const $ = (id) => document.getElementById(id);
const state = { email: '', name: '' };

/* ---------- Ikonkalar ---------- */
const svg = (inner, cls = 'w-5 h-5') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

const icons = {
  eye: svg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', 'w-[18px] h-[18px]'),
  eyeOff: svg('<path d="M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19M14.12 14.12a3 3 0 1 1-4.24-4.24M1 1l22 22"/>', 'w-[18px] h-[18px]'),
  check: svg('<circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-6"/>', 'w-[18px] h-[18px] text-green-500'),
  alert: svg('<circle cx="12" cy="12" r="10"/><path d="M12 8v5M12 16h.01"/>', 'w-[18px] h-[18px] text-red-500'),
  back: svg('<path d="M19 12H5M12 19l-7-7 7-7"/>', 'w-5 h-5'),
  arrow: svg('<path d="M5 12h14M12 5l7 7-7 7"/>', 'w-4 h-4'),
  google: `<svg class="w-5 h-5" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/><path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/></svg>`,
  facebook: `<svg class="w-5 h-5" viewBox="0 0 48 48"><path fill="#fff" d="M24 4C12.95 4 4 12.95 4 24c0 9.99 7.32 18.27 16.88 19.77V29.78h-5.08V24h5.08v-4.4c0-5.02 2.99-7.79 7.56-7.79 2.19 0 4.48.39 4.48.39v4.93h-2.52c-2.49 0-3.26 1.54-3.26 3.13V24h5.55l-.89 5.78h-4.66v13.99C36.68 42.27 44 33.99 44 24c0-11.05-8.95-20-20-20z"/></svg>`,
};

/* ---------- Validatsiya (xabarlar tilga qarab) ---------- */
const validators = {
  name: (v) => (v.trim().length >= 3 ? '' : t('auth.errName')),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : t('auth.errEmail')),
  password: (v) => (v.length >= 8 ? '' : t('auth.errPass')),
  confirm: (v) => (v === ($('np')?.value ?? '') && v.length >= 8 ? '' : t('auth.errMatch')),
};

/* ---------- Umumiy UI bo'laklari ---------- */
const waves = (color) => `
  <svg class="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" fill="none" stroke="${color}" stroke-width="1">
    ${[0, 18, 36, 54, 72].map((o) => `<path d="M-20 ${180 + o} C 100 ${120 + o}, 160 ${300 + o}, 260 ${280 + o} S 400 ${380 + o}, 420 ${470 + o}"/>`).join('')}
  </svg>`;

const field = (id, label, kind, placeholder) => {
  const isPw = kind === 'password' || kind === 'confirm';
  return `
  <div class="mb-4">
    <label for="${id}" class="block text-sm font-semibold mb-1.5">${label}</label>
    <div id="box-${id}" class="flex items-center h-11 px-3 rounded-lg border border-gray-200 bg-white transition-colors">
      <input id="${id}" type="${isPw ? 'password' : kind === 'email' ? 'email' : 'text'}" placeholder="${placeholder}"
        autocomplete="off" class="flex-1 min-w-0 bg-transparent outline-none text-sm placeholder-gray-400" />
      <span id="st-${id}" class="ml-2 flex"></span>
      ${isPw ? `<button type="button" id="eye-${id}" class="ml-2 text-gray-500 flex">${icons.eyeOff}</button>` : ''}
    </div>
    <p id="msg-${id}" class="text-xs text-red-500 mt-1 hidden"></p>
  </div>`;
};

const primaryBtn = (id, text, disabled = true) => `
  <button id="${id}" ${disabled ? 'disabled' : ''}
    class="w-full h-12 rounded-lg bg-[#1a1a1a] text-white text-sm font-medium transition
           disabled:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed active:scale-[.98]">${text}</button>`;

// prefix: 'signUp' | 'login'
const socials = (prefix) => `
  <div class="flex items-center gap-3 my-4 text-xs text-gray-400">
    <div class="flex-1 h-px bg-gray-200"></div>${t('auth.or')}<div class="flex-1 h-px bg-gray-200"></div>
  </div>
  <button data-social class="w-full h-11 mb-3 rounded-lg border border-gray-200 bg-white flex items-center justify-center gap-2 text-sm font-medium active:scale-[.98] transition">
    ${icons.google} ${t(`auth.${prefix}Google`)}</button>
  <button data-social class="w-full h-11 rounded-lg bg-[#1a73ff] text-white flex items-center justify-center gap-2 text-sm font-medium active:scale-[.98] transition">
    ${icons.facebook} ${t(`auth.${prefix}Facebook`)}</button>`;

const backBtn = (to) => `<button id="back" data-to="${to}" class="mb-6 -ml-1 p-1 w-fit">${icons.back}</button>`;

/* ---------- Maydonni bog'lash ---------- */
function bindField(id, kind, onChange) {
  const input = $(id), box = $('box-' + id), st = $('st-' + id), msg = $('msg-' + id);
  const eye = $('eye-' + id);
  let touched = false;

  const paint = (showError) => {
    const v = input.value;
    const err = validators[kind](v);
    box.className = 'flex items-center h-11 px-3 rounded-lg border bg-white transition-colors ';
    st.innerHTML = '';
    msg.classList.add('hidden');
    if (!v) { box.className += 'border-gray-200'; return; }
    if (!err) { box.className += 'border-green-500'; st.innerHTML = icons.check; return; }
    if (showError) {
      box.className += 'border-red-500';
      st.innerHTML = icons.alert;
      msg.textContent = err;
      msg.classList.remove('hidden');
    } else box.className += 'border-gray-200';
  };

  input.addEventListener('input', () => { paint(touched); onChange && onChange(); });
  input.addEventListener('blur', () => { touched = true; paint(true); });
  if (eye) {
    eye.addEventListener('click', () => {
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      eye.innerHTML = show ? icons.eye : icons.eyeOff;
    });
  }
  return { ok: () => !validators[kind](input.value), repaint: () => paint(touched) };
}

function bindForm(defs, btnId, onSubmit) {
  const btn = $(btnId);
  const fields = {};
  const check = () => { btn.disabled = !Object.values(fields).every((f) => f.ok()); };
  defs.forEach(([id, kind]) => { fields[id] = bindField(id, kind, check); });
  btn.addEventListener('click', () => !btn.disabled && onSubmit());
  return fields;
}

/* ---------- Ekranlar ---------- */
const screens = {
  /* 1. Splash */
  splash: {
    html: () => `
      <section class="relative h-full bg-[#1a1a1a] flex items-center justify-center fade">
        ${waves('rgba(255,255,255,.14)')}
        <img src="assets/plus.png" alt="logo" class="relative w-28 h-28 object-contain" />
        <div class="absolute bottom-24 w-9 h-9 rounded-full border-4 border-white/20 border-t-white animate-spin"></div>
      </section>`,
    init: () => { setTimeout(() => go('onboarding'), 2200); },
  },

  /* 2. Onboarding */
  onboarding: {
    html: () => `
      <section class="relative h-full bg-white overflow-hidden fade">
        ${waves('rgba(0,0,0,.10)')}
        <h1 class="relative z-10 px-6 pt-16 text-[46px] leading-[.95] font-extrabold tracking-tighter">
          ${t('onboarding.title')}</h1>
        <img src="assets/boy.png" alt="" class="absolute right-0 bottom-[92px] h-[66%] object-contain object-bottom" />
        <div class="absolute bottom-0 inset-x-0 h-[92px] bg-white border-t border-gray-100 p-4">
          <button id="start" class="w-full h-12 rounded-lg bg-[#1a1a1a] text-white text-sm font-medium flex items-center justify-center gap-2 active:scale-[.98] transition">
            ${t('onboarding.start')} ${icons.arrow}</button>
        </div>
      </section>`,
    init: () => { $('start').onclick = () => go('signup'); },
  },

  /* 3. Sign Up */
  signup: {
    html: () => `
      <section class="h-full flex flex-col px-6 pt-14 pb-6 overflow-y-auto fade">
        <h1 class="text-2xl font-bold">${t('auth.signupTitle')}</h1>
        <p class="text-xs text-gray-400 mt-1 mb-6">${t('auth.signupSub')}</p>
        ${field('su-name', t('auth.fullName'), 'name', t('auth.phName'))}
        ${field('su-email', t('auth.email'), 'email', t('auth.phEmail'))}
        ${field('su-pass', t('auth.password'), 'password', t('auth.phPass'))}
        <p class="text-[11px] text-gray-500 mb-4 leading-snug">${t('auth.termsText', {
      terms: `<u class="font-medium text-gray-700">${t('auth.terms')}</u>`,
      privacy: `<u class="font-medium text-gray-700">${t('auth.privacy')}</u>`,
      cookie: `<u class="font-medium text-gray-700">${t('auth.cookie')}</u>`,
    })}</p>
        ${primaryBtn('su-btn', t('auth.createBtn'))}
        ${socials('signUp')}
        <p class="text-xs text-gray-500 text-center mt-auto pt-6">${t('auth.haveAccount')}
          <button data-to="login" class="font-semibold text-black underline">${t('auth.logIn')}</button></p>
      </section>`,
    init: () => {
      bindForm([['su-name', 'name'], ['su-email', 'email'], ['su-pass', 'password']], 'su-btn', () => {
        state.name = $('su-name').value.trim();
        state.email = $('su-email').value.trim();
        go('home');
      });
    },
  },

  /* 4. Login */
  login: {
    html: () => `
      <section class="h-full flex flex-col px-6 pt-14 pb-6 overflow-y-auto fade">
        <h1 class="text-2xl font-bold">${t('auth.loginTitle')}</h1>
        <p class="text-xs text-gray-400 mt-1 mb-6">${t('auth.loginSub')}</p>
        ${field('lg-email', t('auth.email'), 'email', t('auth.phEmail'))}
        ${field('lg-pass', t('auth.password'), 'password', t('auth.phPass'))}
        <p class="text-xs text-gray-500 mb-5">${t('auth.forgotQ')}
          <button data-to="forgot" class="font-semibold text-black underline">${t('auth.resetYour')}</button></p>
        ${primaryBtn('lg-btn', t('auth.loginBtn'))}
        ${socials('login')}
        <p class="text-xs text-gray-500 text-center mt-auto pt-6">${t('auth.noAccount')}
          <button data-to="signup" class="font-semibold text-black underline">${t('auth.join')}</button></p>
      </section>`,
    init: () => {
      bindForm([['lg-email', 'email'], ['lg-pass', 'password']], 'lg-btn', () => {
        state.email = $('lg-email').value.trim();
        go('home');
      });
    },
  },

  /* 5. Forgot password */
  forgot: {
    html: () => `
      <section class="h-full flex flex-col px-6 pt-14 pb-6 fade">
        ${backBtn('login')}
        <h1 class="text-2xl font-bold">${t('auth.forgotTitle')}</h1>
        <p class="text-xs text-gray-400 mt-1 mb-6 leading-snug">${t('auth.forgotSub')}</p>
        ${field('fg-email', t('auth.email'), 'email', t('auth.phEmail'))}
        <div class="mt-auto">${primaryBtn('fg-btn', t('auth.sendCode'))}</div>
      </section>`,
    init: () => {
      bindForm([['fg-email', 'email']], 'fg-btn', () => { state.email = $('fg-email').value.trim(); go('verify'); });
    },
  },

  /* 6. Verification code */
  verify: {
    html: () => `
      <section class="h-full flex flex-col px-6 pt-14 pb-6 fade">
        ${backBtn('forgot')}
        <h1 class="text-2xl font-bold">${t('auth.verifyTitle')}</h1>
        <p class="text-xs text-gray-400 mt-1 mb-8 leading-snug">${t('auth.verifySub', {
      email: `<span class="text-gray-600">${state.email || t('auth.yourEmail')}</span>`,
    })}</p>
        <div class="flex justify-center gap-3 mb-5">
          ${[0, 1, 2, 3].map((i) => `<input id="otp-${i}" inputmode="numeric" maxlength="1"
            class="w-14 h-14 text-center text-lg font-semibold rounded-lg border border-gray-200 outline-none focus:border-black transition" />`).join('')}
        </div>
        <p class="text-xs text-gray-500 text-center">${t('auth.notReceived')}
          <button id="resend" class="font-semibold text-black underline">${t('auth.resend')}</button></p>
        <div class="mt-auto">${primaryBtn('vf-btn', t('auth.continue'))}</div>
      </section>`,
    init: () => {
      const boxes = [0, 1, 2, 3].map((i) => $('otp-' + i));
      const btn = $('vf-btn');
      const check = () => { btn.disabled = !boxes.every((b) => /^\d$/.test(b.value)); };
      boxes[0].focus();
      boxes.forEach((b, i) => {
        b.addEventListener('input', () => {
          b.value = b.value.replace(/\D/g, '').slice(0, 1);
          if (b.value && boxes[i + 1]) boxes[i + 1].focus();
          check();
        });
        b.addEventListener('keydown', (e) => {
          if (e.key === 'Backspace' && !b.value && boxes[i - 1]) { boxes[i - 1].focus(); }
        });
        b.addEventListener('paste', (e) => {
          const digits = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 4);
          if (!digits) return;
          e.preventDefault();
          digits.split('').forEach((d, k) => { boxes[k].value = d; });
          (boxes[digits.length] || boxes[3]).focus();
          check();
        });
      });
      $('resend').onclick = (e) => {
        e.target.textContent = t('auth.codeSent');
        setTimeout(() => { if ($('resend')) $('resend').textContent = t('auth.resend'); }, 2000);
      };
      btn.onclick = () => !btn.disabled && go('reset');
    },
  },

  /* 7. Reset password (+ success modal) */
  reset: {
    html: () => `
      <section class="relative h-full flex flex-col px-6 pt-14 pb-6 fade">
        ${backBtn('verify')}
        <h1 class="text-2xl font-bold">${t('auth.resetTitle')}</h1>
        <p class="text-xs text-gray-400 mt-1 mb-6 leading-snug">${t('auth.resetSub')}</p>
        ${field('np', t('auth.password'), 'password', t('auth.phNewPass'))}
        ${field('cp', t('auth.confirmPassword'), 'confirm', t('auth.phConfirmPass'))}
        <div class="mt-auto">${primaryBtn('rs-btn', t('auth.continue'))}</div>

        <div id="modal" class="hidden absolute inset-0 z-20 bg-black/50 items-center justify-center px-6">
          <div class="pop w-full bg-white rounded-2xl p-6 text-center">
            <div class="mx-auto mb-3 w-14 h-14 rounded-full bg-green-50 text-green-500 flex items-center justify-center">
              ${svg('<path d="M5 13l4 4L19 7"/>', 'w-8 h-8')}</div>
            <h2 class="text-lg font-bold">${t('auth.pwChanged')}</h2>
            <p class="text-xs text-gray-400 mt-1 mb-5">${t('auth.pwChangedSub')}</p>
            <button data-to="login" class="w-full h-11 rounded-lg bg-[#1a1a1a] text-white text-sm font-medium">${t('auth.loginBtn')}</button>
          </div>
        </div>
      </section>`,
    init: () => {
      bindForm([['np', 'password'], ['cp', 'confirm']], 'rs-btn', () => {
        const m = $('modal'); m.classList.remove('hidden'); m.classList.add('flex');
      });
      // yangi parol o'zgarsa, tasdiqlashni qayta tekshir
      $('np').addEventListener('input', () => { if ($('cp').value) $('cp').dispatchEvent(new Event('input')); });
    },
  },

  /* 8. Home — dashboard (home.js dan) */
  home: {
    html: () => homeScreen.html(),
    init: () => homeScreen.init(),
  },

  /* 9. Product details (detail.js dan) */
  detail: {
    html: () => detailScreen.html(),
    init: () => detailScreen.init(),
  },

  /* 10. Reviews (detail.js dan) */
  reviews: {
    html: () => reviewsScreen.html(),
    init: () => reviewsScreen.init(),
  },
};

/* ---------- Router ---------- */
let currentScreen = 'splash';

function go(name) {
  const s = screens[name];
  currentScreen = name;
  app.innerHTML = s.html();
  s.init();
  // data-to="..." bo'lgan hamma tugmalar ekranlar orasida o'tkazadi
  app.querySelectorAll('[data-to]').forEach((el) => el.addEventListener('click', () => go(el.dataset.to)));
  app.querySelectorAll('[data-social]').forEach((el) =>
    el.addEventListener('click', () => alert(t('auth.demo'))));

  // til almashtirgich — splashdan tashqari hamma ekranning tepasida
  if (name !== 'splash') {
    app.insertAdjacentHTML('beforeend', langSwitcher());
    bindLangSwitcher();
  }
}

// Til o'zgarganda joriy ekranni qayta chizamiz (yozilgan matnlar saqlanadi)
function rerender() {
  const values = {};
  app.querySelectorAll('input[id]').forEach((i) => { values[i.id] = i.value; });
  go(currentScreen);
  Object.entries(values).forEach(([id, v]) => {
    const el = $(id);
    if (el && v) { el.value = v; el.dispatchEvent(new Event('input')); }
  });
}

go('splash');