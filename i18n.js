/* =========================================================
   i18n.js — i18next sozlamasi, tarjimalar va til almashtirgich
   Tillar: uz (default) · ru · en
   ========================================================= */

const LANGS = [
    { code: 'uz', label: "O'zbekcha", short: 'UZ' },
    { code: 'ru', label: 'Русский', short: 'RU' },
    { code: 'en', label: 'English', short: 'EN' },
];

/* ---------- Tarjimalar ---------- */
const resources = {
    /* ================= O'ZBEKCHA ================= */
    uz: {
        translation: {
            onboarding: { title: "O'zingizni noyob uslubda namoyon eting.", start: 'Boshlash' },
            auth: {
                signupTitle: 'Hisob yaratish',
                signupSub: 'Keling, hisobingizni yarataylik.',
                fullName: "To'liq ism",
                email: 'Email',
                password: 'Parol',
                confirmPassword: 'Parolni tasdiqlang',
                phName: "To'liq ismingizni kiriting",
                phEmail: 'Email manzilingizni kiriting',
                phPass: 'Parolingizni kiriting',
                phNewPass: 'Yangi parolni kiriting',
                phConfirmPass: 'Yangi parolni tasdiqlang',
                termsText: "Ro'yxatdan o'tish orqali siz {{terms}}, {{privacy}} va {{cookie}} bilan roziligingizni bildirasiz",
                terms: 'Foydalanish shartlari',
                privacy: 'Maxfiylik siyosati',
                cookie: 'Cookie fayllaridan foydalanish',
                createBtn: 'Hisob yaratish',
                or: 'Yoki',
                signUpGoogle: "Google orqali ro'yxatdan o'tish",
                signUpFacebook: "Facebook orqali ro'yxatdan o'tish",
                loginGoogle: 'Google orqali kirish',
                loginFacebook: 'Facebook orqali kirish',
                haveAccount: 'Hisobingiz bormi?',
                logIn: 'Kirish',
                loginTitle: 'Hisobingizga kiring',
                loginSub: 'Sizni yana ko\'rganimizdan xursandmiz.',
                forgotQ: 'Parolni unutdingizmi?',
                resetYour: 'Parolni tiklang',
                loginBtn: 'Kirish',
                noAccount: "Hisobingiz yo'qmi?",
                join: "Qo'shiling",
                forgotTitle: 'Parolni unutdim',
                forgotSub: 'Tasdiqlash uchun emailingizni kiriting. Emailingizga 4 xonali kod yuboramiz.',
                sendCode: 'Kodni yuborish',
                verifyTitle: '4 xonali kodni kiriting',
                verifySub: 'Emailingizga kelgan 4 xonali kodni kiriting ({{email}}).',
                yourEmail: 'emailingiz',
                notReceived: 'Email kelmadimi?',
                resend: 'Kodni qayta yuborish',
                codeSent: 'Kod yuborildi!',
                continue: 'Davom etish',
                resetTitle: 'Parolni tiklash',
                resetSub: "Hisobingiz uchun yangi parol o'rnating, shunda tizimga kirib, barcha imkoniyatlardan foydalana olasiz.",
                pwChanged: "Parol o'zgartirildi!",
                pwChangedSub: 'Endi hisobingizga yangi parol bilan kirishingiz mumkin.',
                errName: "Iltimos, to'liq ismingizni kiriting",
                errEmail: "Iltimos, to'g'ri email manzil kiriting",
                errPass: "Parol kamida 8 ta belgidan iborat bo'lishi kerak",
                errMatch: 'Parollar mos kelmadi',
                demo: "Demo: bu tugma hozircha ishlamaydi",
            },
            home: {
                discover: 'Kashf qilish',
                saved: 'Saqlanganlar',
                cart: 'Savat',
                searchPh: 'Kiyim qidirish...',
                sortAria: 'Narx bo\'yicha saralash',
                notifAria: 'Bildirishnomalar',
                saveAria: 'Saqlash',
                loading: 'Yuklanmoqda...',
                loadError: "Mahsulotlarni yuklab bo'lmadi.",
                loadErrorHint: 'Serverni ishga tushiring: json-server 5000-portda.',
                noSaved: "Hali saqlangan mahsulot yo'q. Istalgan mahsulotdagi yurakchani bosing.",
                nothingFound: "Hech narsa topilmadi. Boshqa so'z yoki kategoriyani sinab ko'ring.",
                cartEmpty: "Savatingiz bo'sh",
                cartEmptySub: "Qo'shgan mahsulotlaringiz shu yerda ko'rinadi.",
                cartLoadError: "Savatni yuklab bo'lmadi. Server ishlayaptimi?",
                sizeQty: "O'lcham {{size}}, Soni {{qty}}",
                total: 'Jami',
                remove: "O'chirish",
                guest: 'Mehmon',
                logout: 'Chiqish',
                nav: { home: 'Asosiy', search: 'Qidiruv', saved: 'Saqlangan', cart: 'Savat', account: 'Profil' },
                notifTitle: '"App" sizga bildirishnoma yubormoqchi',
                notifText: "Bildirishnomalar ogohlantirishlar, tovushlar va belgi nishonlarini o'z ichiga olishi mumkin. Ularni Sozlamalarda o'zgartirish mumkin.",
                deny: 'Ruxsat bermaslik',
                allow: 'Ruxsat berish',
            },
            detail: {
                details: 'Tafsilotlar',
                reviews: 'Sharhlar',
                back: 'Orqaga',
                reviewsInline_one: '({{count}} ta sharh)',
                reviewsInline_other: '({{count}} ta sharh)',
                reviewsHead_one: '{{count}} ta sharh',
                reviewsHead_other: '{{count}} ta sharh',
                ratingsN_one: '{{count}} ta baho',
                ratingsN_other: '{{count}} ta baho',
                chooseSize: "O'lchamni tanlang",
                price: 'Narx',
                addToCart: "Savatga qo'shish",
                pickSizeFirst: "Avval o'lchamni tanlang",
                added: "Savatga qo'shildi",
                serverDown: 'Server ishlamayapti',
                productError: "Mahsulotni yuklab bo'lmadi.",
                productErrorHint: 'json-server 5000-portda ishlayotganini tekshiring.',
                save: 'Saqlash',
                sort: { relevant: 'Eng mos', newest: 'Eng yangi', highest: 'Eng yuqori baho', lowest: 'Eng past baho' },
                noReviews: "Hali sharhlar yo'q.",
            },
            time: {
                today: 'bugun',
                day_one: '{{count}} kun oldin',
                day_other: '{{count}} kun oldin',
                week_one: '{{count}} hafta oldin',
                week_other: '{{count}} hafta oldin',
                month_one: '{{count}} oy oldin',
                month_other: '{{count}} oy oldin',
                year_one: '{{count}} yil oldin',
                year_other: '{{count}} yil oldin',
            },
            categories: { All: 'Hammasi', Tshirts: 'Futbolkalar', Jeans: 'Jinsilar', Shoes: 'Poyabzal', Hoodies: 'Xudilar', Jackets: 'Kurtkalar' },
            products: {
                1: { name: "Klassik kesimdagi yozuvli futbolka", desc: "Nomi hammasini aytib turibdi: to'g'ri o'lcham tanaga ozgina yopishib turadi, yeng va belda esa qulaylik uchun yetarli joy qoladi." },
                2: { name: 'Klassik kesimdagi polo' },
                3: { name: 'Klassik qora futbolka' },
                4: { name: "Klassik V-yoqali futbolka" },
                5: { name: 'Oversayz oddiy futbolka' },
                6: { name: "Yo'l-yo'l futbolka" },
                7: { name: "Ko'k tor jinsi" },
                8: { name: "Qora to'g'ri jinsi" },
                9: { name: 'Yuvilgan keng jinsi' },
                10: { name: "To'q rangli skinny jinsi" },
                11: { name: 'Air Runner krossovka' },
                12: { name: 'Klassik oq krossovka' },
                13: { name: 'Street baland krossovka' },
                14: { name: 'Trail botinkalari' },
                15: { name: 'Oddiy xudi' },
                16: { name: 'Zamokli xudi' },
                17: { name: 'Oversayz kulrang xudi' },
                18: { name: 'Jinsi kurtka' },
                19: { name: 'Bomber kurtka' },
                20: { name: 'Shamoldan himoya kurtkasi' },
            },
            descByCat: {
                Tshirts: "Toza yoqali yumshoq paxta trikotaj. Ustidan kiyish oson va har yuvishdan keyin shaklini saqlaydi.",
                Jeans: "O'rta belli, ozgina cho'ziluvchan jinsi. Kun bo'yi shaklini saqlaydi va kiygan sari yumshaydi.",
                Shoes: "Yumshoq tag va kundalik yurish uchun yaxshi ushlaydigan taglik. Yengil ustki qismi nafas oladi va qulay bo'ladi.",
                Hoodies: "Ichki qismi momiq flis, keng kapyushon va old cho'ntak. Og'ir sezilmasdan iliq tutadi.",
                Jackets: "Silliq astarli va xavfsiz cho'ntakli yengil ustki kiyim. Shamol va salqin oqshomlar uchun.",
            },
            reviewTexts: {
                r1: "Mahsulot juda yaxshi, o'g'lim juda yoqtirdi va har kuni o'ynaydi.",
                r2: "Sotuvchi posilkani juda tez yubordi, hozirgina sotib oldim, mahsulot atigi 1 kunda yetib keldi!",
                r3: "Hozirgina sotib oldim, narsa juda yaxshi ekan! Tavsiya qilaman!",
                r4: 'Juda qulay, hozir deyarli har kuni kiyaman.',
                r5: "O'lchami mos tushdi, qadoqlash ham ehtiyotkorlik bilan qilingan. Yana sotib olaman.",
                r6: "O'lchami kutganimdek chiqmadi, qaytarishga to'g'ri keldi.",
                r7: "Narxiga nisbatan ajoyib sifat. Mato pishiq, o'lchami aynan o'zi.",
                r8: "Narxiga yomon emas, lekin o'lchami biroz kichik keladi.",
                r9: 'Mato tavsifda aytilganidan yupqaroq.',
                r10: 'Kutilganidan erta yetib keldi va suratdagidek ko\'rinadi.',
                r11: "Yaxshi mahsulot. Yetkazib berish kutganimdan uzoqroq davom etdi.",
                r12: 'Ikkinchi yuvishdan keyin choklari ochilib ketdi.',
                r13: "Umuman yaxshi, lekin rangi suratdagidan biroz farq qiladi.",
                r14: "Ranglar suratdagidek, choklari toza. Mamnunman.",
            },
        },
    },

    /* ================= РУССКИЙ ================= */
    ru: {
        translation: {
            onboarding: { title: 'Выразите себя по-своему.', start: 'Начать' },
            auth: {
                signupTitle: 'Создать аккаунт',
                signupSub: 'Давайте создадим ваш аккаунт.',
                fullName: 'Полное имя',
                email: 'Эл. почта',
                password: 'Пароль',
                confirmPassword: 'Подтвердите пароль',
                phName: 'Введите ваше полное имя',
                phEmail: 'Введите адрес эл. почты',
                phPass: 'Введите пароль',
                phNewPass: 'Введите новый пароль',
                phConfirmPass: 'Подтвердите новый пароль',
                termsText: 'Регистрируясь, вы соглашаетесь с {{terms}}, {{privacy}} и {{cookie}}',
                terms: 'Условиями',
                privacy: 'Политикой конфиденциальности',
                cookie: 'использованием файлов cookie',
                createBtn: 'Создать аккаунт',
                or: 'Или',
                signUpGoogle: 'Регистрация через Google',
                signUpFacebook: 'Регистрация через Facebook',
                loginGoogle: 'Войти через Google',
                loginFacebook: 'Войти через Facebook',
                haveAccount: 'Уже есть аккаунт?',
                logIn: 'Войти',
                loginTitle: 'Войдите в аккаунт',
                loginSub: 'Рады видеть вас снова.',
                forgotQ: 'Забыли пароль?',
                resetYour: 'Сбросить пароль',
                loginBtn: 'Войти',
                noAccount: 'Нет аккаунта?',
                join: 'Присоединяйтесь',
                forgotTitle: 'Забыли пароль',
                forgotSub: 'Введите свою почту для подтверждения. Мы отправим на неё 4-значный код.',
                sendCode: 'Отправить код',
                verifyTitle: 'Введите 4-значный код',
                verifySub: 'Введите 4-значный код, полученный на почту ({{email}}).',
                yourEmail: 'ваша почта',
                notReceived: 'Письмо не пришло?',
                resend: 'Отправить код ещё раз',
                codeSent: 'Код отправлен!',
                continue: 'Продолжить',
                resetTitle: 'Сброс пароля',
                resetSub: 'Задайте новый пароль для аккаунта, чтобы войти и пользоваться всеми функциями.',
                pwChanged: 'Пароль изменён!',
                pwChangedSub: 'Теперь вы можете войти в аккаунт с новым паролем.',
                errName: 'Пожалуйста, введите полное имя',
                errEmail: 'Пожалуйста, введите корректный адрес эл. почты',
                errPass: 'Пароль должен содержать не менее 8 символов',
                errMatch: 'Пароли не совпадают',
                demo: 'Демо: эта кнопка пока не работает',
            },
            home: {
                discover: 'Каталог',
                saved: 'Избранное',
                cart: 'Корзина',
                searchPh: 'Поиск одежды...',
                sortAria: 'Сортировка по цене',
                notifAria: 'Уведомления',
                saveAria: 'Сохранить',
                loading: 'Загрузка...',
                loadError: 'Не удалось загрузить товары.',
                loadErrorHint: 'Запустите сервер: json-server на порту 5000.',
                noSaved: 'Пока нет сохранённых товаров. Нажмите на сердечко у любого товара.',
                nothingFound: 'Ничего не найдено. Попробуйте другое слово или категорию.',
                cartEmpty: 'Ваша корзина пуста',
                cartEmptySub: 'Добавленные товары появятся здесь.',
                cartLoadError: 'Не удалось загрузить корзину. Сервер запущен?',
                sizeQty: 'Размер {{size}}, Кол-во {{qty}}',
                total: 'Итого',
                remove: 'Удалить',
                guest: 'Гость',
                logout: 'Выйти',
                nav: { home: 'Главная', search: 'Поиск', saved: 'Избранное', cart: 'Корзина', account: 'Профиль' },
                notifTitle: '«App» хочет отправлять вам уведомления',
                notifText: 'Уведомления могут включать оповещения, звуки и значки. Их можно настроить в Настройках.',
                deny: 'Не разрешать',
                allow: 'Разрешить',
            },
            detail: {
                details: 'Подробности',
                reviews: 'Отзывы',
                back: 'Назад',
                reviewsInline_one: '({{count}} отзыв)',
                reviewsInline_few: '({{count}} отзыва)',
                reviewsInline_many: '({{count}} отзывов)',
                reviewsInline_other: '({{count}} отзыва)',
                reviewsHead_one: '{{count}} отзыв',
                reviewsHead_few: '{{count}} отзыва',
                reviewsHead_many: '{{count}} отзывов',
                reviewsHead_other: '{{count}} отзыва',
                ratingsN_one: '{{count}} оценка',
                ratingsN_few: '{{count}} оценки',
                ratingsN_many: '{{count}} оценок',
                ratingsN_other: '{{count}} оценки',
                chooseSize: 'Выберите размер',
                price: 'Цена',
                addToCart: 'В корзину',
                pickSizeFirst: 'Сначала выберите размер',
                added: 'Добавлено в корзину',
                serverDown: 'Сервер не запущен',
                productError: 'Не удалось загрузить товар.',
                productErrorHint: 'Проверьте, что json-server запущен на порту 5000.',
                save: 'Сохранить',
                sort: { relevant: 'Самые полезные', newest: 'Новые', highest: 'Высокая оценка', lowest: 'Низкая оценка' },
                noReviews: 'Отзывов пока нет.',
            },
            time: {
                today: 'сегодня',
                day_one: '{{count}} день назад',
                day_few: '{{count}} дня назад',
                day_many: '{{count}} дней назад',
                day_other: '{{count}} дня назад',
                week_one: '{{count}} неделю назад',
                week_few: '{{count}} недели назад',
                week_many: '{{count}} недель назад',
                week_other: '{{count}} недели назад',
                month_one: '{{count}} месяц назад',
                month_few: '{{count}} месяца назад',
                month_many: '{{count}} месяцев назад',
                month_other: '{{count}} месяца назад',
                year_one: '{{count}} год назад',
                year_few: '{{count}} года назад',
                year_many: '{{count}} лет назад',
                year_other: '{{count}} года назад',
            },
            categories: { All: 'Все', Tshirts: 'Футболки', Jeans: 'Джинсы', Shoes: 'Обувь', Hoodies: 'Худи', Jackets: 'Куртки' },
            products: {
                1: { name: 'Футболка классического кроя со слоганом', desc: 'Название говорит само за себя: правильный размер слегка облегает тело, оставляя достаточно свободы в рукавах и талии.' },
                2: { name: 'Поло классического кроя' },
                3: { name: 'Классическая чёрная футболка' },
                4: { name: 'Классическая футболка с V-вырезом' },
                5: { name: 'Базовая футболка оверсайз' },
                6: { name: 'Полосатая футболка' },
                7: { name: 'Синие джинсы слим' },
                8: { name: 'Чёрные прямые джинсы' },
                9: { name: 'Широкие потёртые джинсы' },
                10: { name: 'Тёмные джинсы скинни' },
                11: { name: 'Кроссовки Air Runner' },
                12: { name: 'Классические белые кеды' },
                13: { name: 'Высокие кеды Street' },
                14: { name: 'Ботинки Trail' },
                15: { name: 'Базовое худи' },
                16: { name: 'Худи на молнии' },
                17: { name: 'Серое худи оверсайз' },
                18: { name: 'Джинсовая куртка' },
                19: { name: 'Куртка-бомбер' },
                20: { name: 'Ветровка' },
            },
            descByCat: {
                Tshirts: 'Мягкий хлопковый трикотаж с аккуратным вырезом. Легко комбинировать со слоями, после стирки сохраняет форму.',
                Jeans: 'Джинсы со средней посадкой и лёгким стрейчем. Держат форму весь день и становятся мягче с ноской.',
                Shoes: 'Амортизирующая подошва с хорошим сцеплением для ежедневных прогулок. Лёгкий верх дышит и остаётся удобным.',
                Hoodies: 'Мягкая флисовая подкладка, просторный капюшон и передний карман. Тёплое, но не тяжёлое.',
                Jackets: 'Лёгкая верхняя одежда с гладкой подкладкой и надёжными карманами. Для ветра и прохладных вечеров.',
            },
            reviewTexts: {
                r1: 'Товар очень хороший, сыну очень нравится, играет каждый день.',
                r2: 'Продавец очень быстро отправил посылку, только что купил, и товар пришёл всего за 1 день!',
                r3: 'Только что купил, вещь действительно отличная! Очень рекомендую!',
                r4: 'Очень удобно, теперь ношу почти каждый день.',
                r5: 'Размер идеальный, упаковка тоже аккуратная. Куплю ещё.',
                r6: 'Посадка оказалась не такой, как я ожидал, пришлось вернуть.',
                r7: 'Отличное качество за эту цену. Ткань плотная, посадка как раз по мне.',
                r8: 'Неплохо за свою цену, но размер маломерит.',
                r9: 'Материал тоньше, чем указано в описании.',
                r10: 'Пришло раньше, чем ожидалось, и выглядит точно как на фото.',
                r11: 'Хороший товар. Доставка заняла дольше, чем хотелось.',
                r12: 'Швы разошлись после второй стирки.',
                r13: 'В целом хорошо, но цвет немного отличается от фото.',
                r14: 'Цвета как на картинке, швы аккуратные. Доволен.',
            },
        },
    },

    /* ================= ENGLISH ================= */
    en: {
        translation: {
            onboarding: { title: 'Define yourself in your unique way.', start: 'Get Started' },
            auth: {
                signupTitle: 'Create an account',
                signupSub: "Let's create your account.",
                fullName: 'Full Name',
                email: 'Email',
                password: 'Password',
                confirmPassword: 'Confirm Password',
                phName: 'Enter your full name',
                phEmail: 'Enter your email address',
                phPass: 'Enter your password',
                phNewPass: 'Enter new password',
                phConfirmPass: 'Confirm new password',
                termsText: 'By signing up you agree to our {{terms}}, {{privacy}}, and {{cookie}}',
                terms: 'Terms',
                privacy: 'Privacy Policy',
                cookie: 'Cookie Use',
                createBtn: 'Create an Account',
                or: 'Or',
                signUpGoogle: 'Sign Up with Google',
                signUpFacebook: 'Sign Up with Facebook',
                loginGoogle: 'Login with Google',
                loginFacebook: 'Login with Facebook',
                haveAccount: 'Already have an account?',
                logIn: 'Log In',
                loginTitle: 'Login to your account',
                loginSub: "It's great to see you again.",
                forgotQ: 'Forgot your password?',
                resetYour: 'Reset your password',
                loginBtn: 'Login',
                noAccount: "Don't have an account?",
                join: 'Join',
                forgotTitle: 'Forgot password',
                forgotSub: 'Enter your email for the verification process. We will send 4 digits code to your email.',
                sendCode: 'Send Code',
                verifyTitle: 'Enter 4 Digit Code',
                verifySub: 'Enter 4 digit code that you receive on your email ({{email}}).',
                yourEmail: 'your email',
                notReceived: 'Email not received?',
                resend: 'Resend code',
                codeSent: 'Code sent!',
                continue: 'Continue',
                resetTitle: 'Reset Password',
                resetSub: 'Set the new password for your account so you can login and access all the features.',
                pwChanged: 'Password Changed!',
                pwChangedSub: 'You can now use your new password to login to your account.',
                errName: 'Please enter your full name',
                errEmail: 'Please enter valid email address',
                errPass: 'Password must be at least 8 characters',
                errMatch: 'Passwords do not match',
                demo: 'Demo: this button does not work yet',
            },
            home: {
                discover: 'Discover',
                saved: 'Saved',
                cart: 'Cart',
                searchPh: 'Search for clothes...',
                sortAria: 'Sort by price',
                notifAria: 'Notifications',
                saveAria: 'Save',
                loading: 'Loading...',
                loadError: 'Could not load products.',
                loadErrorHint: 'Start the server: json-server on port 5000.',
                noSaved: 'No saved items yet. Tap the heart on any product.',
                nothingFound: 'Nothing found. Try another word or category.',
                cartEmpty: 'Your cart is empty',
                cartEmptySub: 'Items you add will show up here.',
                cartLoadError: 'Could not load cart. Is the server running?',
                sizeQty: 'Size {{size}}, Qty {{qty}}',
                total: 'Total',
                remove: 'Remove',
                guest: 'Guest',
                logout: 'Log out',
                nav: { home: 'Home', search: 'Search', saved: 'Saved', cart: 'Cart', account: 'Account' },
                notifTitle: '"App" Would Like To Send You Notifications',
                notifText: 'Notifications may include alerts, sounds, and icon badges. These can be configured in Settings.',
                deny: "Don't Allow",
                allow: 'Allow',
            },
            detail: {
                details: 'Details',
                reviews: 'Reviews',
                back: 'Back',
                reviewsInline_one: '({{count}} review)',
                reviewsInline_other: '({{count}} reviews)',
                reviewsHead_one: '{{count}} Review',
                reviewsHead_other: '{{count}} Reviews',
                ratingsN_one: '{{count}} Rating',
                ratingsN_other: '{{count}} Ratings',
                chooseSize: 'Choose size',
                price: 'Price',
                addToCart: 'Add to Cart',
                pickSizeFirst: 'Choose a size first',
                added: 'Added to cart',
                serverDown: 'Server is not running',
                productError: 'Could not load this product.',
                productErrorHint: 'Check that json-server runs on port 5000.',
                save: 'Save',
                sort: { relevant: 'Most Relevant', newest: 'Newest', highest: 'Highest rating', lowest: 'Lowest rating' },
                noReviews: 'No reviews yet.',
            },
            time: {
                today: 'today',
                day_one: '{{count}} day ago',
                day_other: '{{count}} days ago',
                week_one: '{{count}} week ago',
                week_other: '{{count}} weeks ago',
                month_one: '{{count}} month ago',
                month_other: '{{count}} months ago',
                year_one: '{{count}} year ago',
                year_other: '{{count}} years ago',
            },
            categories: { All: 'All', Tshirts: 'T-shirts', Jeans: 'Jeans', Shoes: 'Shoes', Hoodies: 'Hoodies', Jackets: 'Jackets' },
            // products / descByCat / reviewTexts: inglizcha matn db.json dan olinadi (defaultValue)
        },
    },
};

/* ---------- Init (sinxron) ---------- */
const savedLang = (() => { try { return localStorage.getItem('lang'); } catch (e) { return null; } })();

i18next.init({
    lng: LANGS.some((l) => l.code === savedLang) ? savedLang : 'uz',
    fallbackLng: 'en',
    resources,
    interpolation: { escapeValue: false },
    initImmediate: false, // resurslar darhol tayyor bo'lsin
});
document.documentElement.lang = i18next.language;

/* ---------- Yordamchilar ---------- */
const t = (key, opts) => i18next.t(key, opts);

const pName = (p) => t(`products.${p.id}.name`, { defaultValue: p.name });
const pDesc = (p) => t([`products.${p.id}.desc`, `descByCat.${p.category}`], { defaultValue: p.description });
const catLabel = (c) => t(`categories.${c}`, { defaultValue: c });

// review matni (db.json da inglizcha) -> reviewTexts kalitiga
const REVIEW_KEYS = {
    'The item is very good, my son likes it very much and plays every day.': 'r1',
    'The seller is very fast in sending parcels, I just bought it and the item arrived in just 1 day!': 'r2',
    'I just bought it and the stuff is really good! I highly recommend it!': 'r3',
    'Very comfortable, I wear it almost every day now.': 'r4',
    'Perfect size, the packaging was careful too. Would buy again.': 'r5',
    'The fit was not what I expected, had to return it.': 'r6',
    'Great quality for the price. The fabric feels solid and the fit is just right.': 'r7',
    'Decent for the price, though the size runs a little small.': 'r8',
    'Material feels thinner than the description says.': 'r9',
    'Arrived earlier than expected and looks exactly like the photos.': 'r10',
    'Nice item. Delivery took longer than I hoped.': 'r11',
    'Stitching came loose after the second wash.': 'r12',
    'Good overall, but the color is slightly different from the photo.': 'r13',
    'Colors are true to the picture and the stitching is neat. Happy with it.': 'r14',
};
const reviewText = (text) => (REVIEW_KEYS[text] ? t(`reviewTexts.${REVIEW_KEYS[text]}`, { defaultValue: text }) : text);

/* ---------- Bayroqlar (SVG — Windowsda emoji bayroqlar chiqmaydi) ---------- */
const FLAGS = {
    uz: `<svg viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice" class="w-full h-full">
    <rect width="30" height="20" fill="#1eb53a"/><rect width="30" height="6.67" fill="#0099b5"/>
    <rect y="6.67" width="30" height="6.66" fill="#fff"/>
    <rect y="6.1" width="30" height=".6" fill="#ce1126"/><rect y="13.3" width="30" height=".6" fill="#ce1126"/>
    <circle cx="5.5" cy="3.3" r="2" fill="#fff"/><circle cx="6.3" cy="3.3" r="1.7" fill="#0099b5"/>
    <g fill="#fff"><circle cx="9.5" cy="1.8" r=".45"/><circle cx="11.5" cy="1.8" r=".45"/><circle cx="13.5" cy="1.8" r=".45"/>
    <circle cx="9.5" cy="3.6" r=".45"/><circle cx="11.5" cy="3.6" r=".45"/><circle cx="13.5" cy="3.6" r=".45"/>
    <circle cx="11.5" cy="5.3" r=".45"/><circle cx="13.5" cy="5.3" r=".45"/></g></svg>`,
    ru: `<svg viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice" class="w-full h-full">
    <rect width="30" height="20" fill="#fff"/><rect y="6.67" width="30" height="6.67" fill="#0039a6"/>
    <rect y="13.33" width="30" height="6.67" fill="#d52b1e"/></svg>`,
    en: `<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" class="w-full h-full">
    <rect width="60" height="30" fill="#012169"/>
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/>
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#c8102e" stroke-width="2"/>
    <path d="M30,0 V30 M0,15 H60" stroke="#fff" stroke-width="10"/>
    <path d="M30,0 V30 M0,15 H60" stroke="#c8102e" stroke-width="6"/></svg>`,
};

const flag = (code) =>
    `<span class="w-6 h-4 rounded-[3px] overflow-hidden inline-flex shrink-0 ring-1 ring-black/10">${FLAGS[code]}</span>`;

/* ---------- Til almashtirgich (har bir sahifa tepasida) ---------- */
function langSwitcher() {
    const cur = LANGS.find((l) => l.code === i18next.language) || LANGS[0];
    return `
  <div id="lang" class="absolute z-30 top-3 right-4">
    <button id="lang-btn" type="button" aria-label="Language"
      class="flex items-center gap-1.5 h-8 pl-2 pr-2.5 rounded-full bg-white/90 backdrop-blur border border-gray-200 shadow-sm text-[11px] font-semibold text-gray-900 active:scale-95 transition">
      ${flag(cur.code)}<span>${cur.short}</span>
      <svg class="w-3 h-3 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
    </button>
    <div id="lang-menu" class="hidden pop absolute right-0 mt-2 w-40 rounded-xl bg-white border border-gray-100 shadow-lg overflow-hidden">
      ${LANGS.map((l) => `
        <button type="button" data-lang="${l.code}"
          class="w-full flex items-center gap-2.5 px-3 h-10 text-xs text-left hover:bg-gray-50 ${l.code === cur.code ? 'font-semibold bg-gray-50' : 'text-gray-700'}">
          ${flag(l.code)}<span class="flex-1">${l.label}</span>
          ${l.code === cur.code ? '<svg class="w-3.5 h-3.5 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>' : ''}
        </button>`).join('')}
    </div>
  </div>`;
}

function bindLangSwitcher() {
    const btn = document.getElementById('lang-btn');
    const menu = document.getElementById('lang-menu');
    if (!btn) return;
    btn.onclick = (e) => { e.stopPropagation(); menu.classList.toggle('hidden'); };
    menu.querySelectorAll('[data-lang]').forEach((b) => {
        b.onclick = (e) => { e.stopPropagation(); setLang(b.dataset.lang); };
    });
}

// menyudan tashqariga bosilsa yopiladi
document.addEventListener('click', (e) => {
    const menu = document.getElementById('lang-menu');
    if (menu && !e.target.closest('#lang')) menu.classList.add('hidden');
});

function setLang(code) {
    if (code === i18next.language) { document.getElementById('lang-menu')?.classList.add('hidden'); return; }
    try { localStorage.setItem('lang', code); } catch (e) { /* ignore */ }
    i18next.changeLanguage(code).then(() => {
        document.documentElement.lang = code;
        if (typeof rerender === 'function') rerender(); // main.js
    });
}