import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

type Language = 'uz' | 'en' | 'ru';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  uz: {
    // Navigation
    'nav.home': 'Bosh sahifa',
    'nav.menu': 'Menyu',
    'nav.builder': 'Konstruktor',
    'nav.whyUs': 'Nima uchun biz?',
    'nav.contact': 'Aloqa',
    'nav.cart': 'Savat',

    // Hero
    'hero.eyebrow': 'Sovuq ichimliklar · Talabar yarmarkasi',
    'hero.title': 'SHARBAT',
    'hero.title.suffix': '— BU',
    'hero.subtitle': '5 ta mualliflik ichimlik + o\'zingiznikini yarating — barchasi bir narxda.',
    'hero.subtitle2': 'Yashil ingredientlar, muz, a\'lo ta\'m',
    'hero.price': '17 000',
    'hero.priceSuffix': 'so\'m har qanday ichimlik uchun',
    'hero.btn.menu': 'Menyuni ko\'rish',
    'hero.btn.builder': 'O\'zingizniki',
    'hero.btn.location': 'Bizni topish',

    // Menu
    'menu.title': 'Menyu',
    'menu.subtitle': '5 ta a\'lo ta\'mli ichimliklar',
    'menu.addToCart': 'Savatga qo\'shish',
    'menu.ingredients': 'Tarkib',
    'menu.price': '17 000',
    'menu.currency': 'so\'m',
    'menu.priceBanner.title': 'Yagona narx',
    'menu.priceBanner.desc': 'Menyudan tanlang yoki o\'zingiznikini yarating — barchasi uchun bir narx!',

    // Drink names
    'drink.mojito': 'Mojito',
    'drink.lemonade': 'Limanad',
    'drink.cucumberTonic': 'Bodring Tonic',
    'drink.strawberryMojito': 'Qulupnay Mojito',
    'drink.pomegranateMint': 'Anor-Na\'no',

    // Drink descriptions
    'drink.mojito.desc': 'Unutulmas klassik. Yangi na\'no, limon kislotaliligi, gazlangan suv — stakandagi ajoyib salqinlik.',
    'drink.lemonade.desc': 'Limon va apelsinning quyoshli uyg\'unligi. Nordon, shirin, tetiklantiruvchi — bir yutim va hammasi yaxshi.',
    'drink.cucumberTonic.desc': 'Kutilmaganda, lekin ajoyib. Yangi bodring + tonik + na\'no + laym = yarmarkadagi eng g\'ayrioddiy ichimlik.',
    'drink.strawberryMojito.desc': 'Mojitoda sevgan hamma narsangiz — va ustiga pishgan qulupnay. pushti, yeryong\'oq, jasur va ajoyib lazzatli.',
    'drink.pomegranateMint.desc': 'Yangi na\'no salqini bilan boy anor sharbati. Kislotali, chuqur, haqiqiy sharqiy xarakterga ega.',

    // Ingredients
    'ingredient.mint': 'Na\'no',
    'ingredient.lime': 'Laym',
    'ingredient.lemon': 'Limon',
    'ingredient.syrup': 'Sirop',
    'ingredient.soda': 'Soda',
    'ingredient.ice': 'Muz',
    'ingredient.orange': 'Apelsin',
    'ingredient.sparkling': 'Gazlangan',
    'ingredient.cucumber': 'Bodring',
    'ingredient.tonic': 'Tonik',
    'ingredient.strawberry': 'Qulupnay',
    'ingredient.pomegranate': 'Anor',

    // Builder
    'builder.title': 'Konstruktor',
    'builder.subtitle': 'O\'z ichimingizni yarating',
    'builder.selectBase': 'Asosni tanlang',
    'builder.selectFlavors': 'Ta\'m tanlang',
    'builder.selectToppings': 'Qo\'shimcha',
    'builder.addToCart': 'Savatga qo\'shish',
    'builder.yourCreation': 'Sizning yaratishingiz',
    'builder.chooseOne': 'bittasini tanlang',
    'builder.multiple': 'bir nechta',
    'builder.optional': 'ixtiyoriy',
    'builder.constructorTitle': '🧪 ICHIMLIK KONSTRUKTORI',
    'builder.constructorDesc': 'Asos, ta\'m va qo\'shimchalarni tanlang — biz maxsus siz uchun tayyorlaymiz. Bir xil narx, to\'liq erkinlik tanlovi!',
    'builder.selectIngredients': 'Tarkibni tanlang',
    'builder.reset': 'Qayta boshlash',
    'builder.myDrink': 'Mening ichimligim',
    'base.on': 'uchida',

    // Base options
    'base.soda': 'Soda',
    'base.tonic': 'Tonik',
    'base.orangeJuice': 'Apelsin sharbati',
    'base.pomegranateJuice': 'Anor sharbati',
    'base.lemonJuice': 'Limon sharbati',

    // Flavors
    'flavor.mint': 'Na\'no',
    'flavor.strawberry': 'Qulupnay',
    'flavor.lime': 'Laym',
    'flavor.cucumber': 'Bodring',
    'flavor.orange': 'Apelsin',
    'flavor.blueberry': 'Chernika',
    'flavor.pineapple': 'Ananas',

    // Extras
    'extra.sugarSyrup': 'Shakar siropi',
    'extra.extraIce': 'Ko\'p muz',
    'extra.spicy': 'Achchiq',
    'extra.honey': 'Asal',
    'extra.roseWater': 'Atirgul suvi',

    // Why Us
    'whyUs.title': 'Nima uchun biz?',
    'whyUs.subtitle': 'Eng yaxshi tanlov',
    'whyUs.quality': 'Sifatli ingredientlar',
    'whyUs.quality.desc': 'Faqat eng yaxshi va yashil mahsulotlar',
    'whyUs.fast': 'Tez tayyorlash',
    'whyUs.fast.desc': '2 daqiqada tayyor',
    'whyUs.price': 'Qulay narx',
    'whyUs.price.desc': 'Barcha ichimliklar bir narxda',
    'whyUs.fresh': 'Faqat yangi',
    'whyUs.fresh.desc': 'Konsentratsiyalarsiz. Hammasi tabiiy ingredientlardan.',
    'whyUs.onePrice': 'Yagona narx',
    'whyUs.onePrice.desc': 'Har qanday ichimlik uchun 17 000 so\'m — hech qanday kutilmagan narsalar.',
    'whyUs.quick': 'Tez',
    'whyUs.quick.desc': 'Ichimligingiz navbatsiz bir necha daqiqada tayyor.',
    'whyUs.yourRecipe': 'Sizning retseptingiz',
    'whyUs.yourRecipe.desc': 'O\'z mualliflik ichimligingizni yarating — biz siz uchun tayyorlaymiz!',
    'whyUs.alwaysIced': 'Har doim muz bilan',
    'whyUs.alwaysIced.desc': 'Sovuq va tetiklantiruvchi — hatto eng issiq kunda ham.',
    'whyUs.students': 'Talabalar uchun talabalar',
    'whyUs.students.desc': 'Dil va faxr bilan tayyorlaymiz — biz sizdek.',

    // CTA
    'cta.title': 'Hali ham o\'ylayapsizmi?',
    'cta.subtitle': 'Hoziroq buyurtma bering va ta\'mdan bahramand bo\'ling',
    'cta.order': 'Buyurtma berish',
    'cta.location': 'Talabalar yarmarkasi · Universitet',

    // Footer
    'footer.findUs': 'Bizni topish',
    'footer.hours': 'Ish vaqti',
    'footer.contact': 'Aloqa',
    'footer.follow': 'Bizni kuzating',
    'footer.copyright': '© 2024 SHARBAT. Barcha huquqlar himoyalangan.',

    // Cart
    'cart.title': 'Savat',
    'cart.empty': 'Savat bo\'sh',
    'cart.total': 'Jami',
    'cart.checkout': 'Buyurtma berish',
    'cart.continue': 'Xarid qilishni davom ettirish',
    'cart.remove': 'O\'chirish',

    // Payment
    'payment.title': 'To\'lov',
    'payment.method': 'To\'lov usuli',
    'payment.card': 'Karta',
    'payment.cash': 'Naqd',
    'payment.confirm': 'Tasdiqlash',
    'payment.cancel': 'Bekor qilish',

    // Toast
    'toast.added': 'Savatga qo\'shildi!',
    'toast.removed': 'O\'chirildi',
    'toast.orderPlaced': 'Buyurtma qabul qilindi!',

    // Marquee
    'marquee.mojito': 'MOJITO',
    'marquee.lemonade': 'LIMONAD',
    'marquee.cucumberTonic': 'BODRING TONIC',
    'marquee.strawberryMojito': 'QULUPNAY MOJITO',
    'marquee.pomegranateMint': 'ANOR-NA\'NO',
    'marquee.price': '17 000 SO\'M',
    'marquee.myDrink': 'MENING ICHIMLIKIM',

    // Cashier
    'cashier.title': 'KASSIR',
    'cashier.subtitle': 'Buyurtmalar va to\'lovlar',
    'cashier.pending': 'Kutilmoqda',
    'cashier.paid': 'To\'langan',
    'cashier.revenue': 'Daromad',
    'cashier.pendingOrders': 'Kutilayotgan buyurtmalar',
    'cashier.readyForBar': 'Bar uchun tayyor',
    'cashier.sendToBar': 'Barga yuborish',
    'cashier.processPayment': 'To\'lovni amalga oshirish',

    // Bartender
    'bartender.title': 'BARMEN',
    'bartender.subtitle': 'Ichimliklarni tayyorlash',
    'bartender.new': 'Yangi',
    'bartender.preparing': 'Tayyorlanmoqda',
    'bartender.ready': 'Tayyor',
    'bartender.urgent': 'Shoshilinch',
    'bartender.newOrders': 'Yangi buyurtmalar',
    'bartender.preparingOrders': 'Jarayonda',
    'bartender.readyOrders': 'Berishga tayyor',
    'bartender.startCooking': 'Boshlash',
    'bartender.markReady': 'Tayyor',
    'bartender.complete': 'Yakunlash',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.menu': 'Menu',
    'nav.builder': 'Builder',
    'nav.whyUs': 'Why Us',
    'nav.contact': 'Contact',
    'nav.cart': 'Cart',

    // Hero
    'hero.eyebrow': 'Cold drinks · Student Fair',
    'hero.title': 'SHARBAT',
    'hero.title.suffix': '— IS',
    'hero.subtitle': '5 signature drinks + create your own — all at one price.',
    'hero.subtitle2': 'Fresh ingredients, ice, delicious taste',
    'hero.price': '17 000',
    'hero.priceSuffix': 'UZS for any drink',
    'hero.btn.menu': 'View Menu',
    'hero.btn.builder': 'Create Your Own',
    'hero.btn.location': 'Find Us',

    // Menu
    'menu.title': 'Menu',
    'menu.subtitle': '5 delicious flavors',
    'menu.addToCart': 'Add to Cart',
    'menu.ingredients': 'Ingredients',
    'menu.price': '17 000',
    'menu.currency': 'UZS',
    'menu.priceBanner.title': 'One Price',
    'menu.priceBanner.desc': 'Choose from menu or create your own — one price for all!',

    // Drink names
    'drink.mojito': 'Mojito',
    'drink.lemonade': 'Lemonade',
    'drink.cucumberTonic': 'Cucumber Tonic',
    'drink.strawberryMojito': 'Strawberry Mojito',
    'drink.pomegranateMint': 'Pomegranate-Mint',

    // Drink descriptions
    'drink.mojito.desc': 'A classic you won\'t forget. Fresh mint, lime tang, fizzy soda — perfect chill in a glass.',
    'drink.lemonade.desc': 'A sunny blend of lemon and orange in soda. Sour, sweet, refreshing — one sip and everything\'s good.',
    'drink.cucumberTonic.desc': 'Unexpected, but incredible. Fresh cucumber + tonic + mint + lime = the most unusual drink at the fair.',
    'drink.strawberryMojito.desc': 'Everything you love in a mojito — plus ripe strawberries on top. Pink, berry, bold and incredibly tasty.',
    'drink.pomegranateMint.desc': 'Rich pomegranate juice with the coolness of fresh mint. Tart, deep, with a true Eastern character.',

    // Ingredients
    'ingredient.mint': 'Mint',
    'ingredient.lime': 'Lime',
    'ingredient.lemon': 'Lemon',
    'ingredient.syrup': 'Syrup',
    'ingredient.soda': 'Soda',
    'ingredient.ice': 'Ice',
    'ingredient.orange': 'Orange',
    'ingredient.sparkling': 'Sparkling',
    'ingredient.cucumber': 'Cucumber',
    'ingredient.tonic': 'Tonic',
    'ingredient.strawberry': 'Strawberry',
    'ingredient.pomegranate': 'Pomegranate',

    // Builder
    'builder.title': 'Builder',
    'builder.subtitle': 'Create your own drink',
    'builder.selectBase': 'Select Base',
    'builder.selectFlavors': 'Select Flavors',
    'builder.selectToppings': 'Select Toppings',
    'builder.addToCart': 'Add to Cart',
    'builder.yourCreation': 'Your Creation',
    'builder.chooseOne': 'choose one',
    'builder.multiple': 'multiple',
    'builder.optional': 'optional',
    'builder.constructorTitle': '🧪 DRINK BUILDER',
    'builder.constructorDesc': 'Choose base, flavor and extras — we\'ll prepare it specially for you. Same price, complete freedom of choice!',
    'builder.selectIngredients': 'Select ingredients',
    'builder.reset': 'Reset',
    'builder.myDrink': 'My Drink',
    'base.on': 'on',

    // Base options
    'base.soda': 'Soda',
    'base.tonic': 'Tonic',
    'base.orangeJuice': 'Orange Juice',
    'base.pomegranateJuice': 'Pomegranate Juice',
    'base.lemonJuice': 'Lemon Juice',

    // Flavors
    'flavor.mint': 'Mint',
    'flavor.strawberry': 'Strawberry',
    'flavor.lime': 'Lime',
    'flavor.cucumber': 'Cucumber',
    'flavor.orange': 'Orange',
    'flavor.blueberry': 'Blueberry',
    'flavor.pineapple': 'Pineapple',

    // Extras
    'extra.sugarSyrup': 'Sugar Syrup',
    'extra.extraIce': 'Extra Ice',
    'extra.spicy': 'Spicy',
    'extra.honey': 'Honey',
    'extra.roseWater': 'Rose Water',

    // Why Us
    'whyUs.title': 'Why Us?',
    'whyUs.subtitle': 'The best choice',
    'whyUs.quality': 'Quality Ingredients',
    'whyUs.quality.desc': 'Only the best and freshest products',
    'whyUs.fast': 'Fast Preparation',
    'whyUs.fast.desc': 'Ready in 2 minutes',
    'whyUs.price': 'Great Price',
    'whyUs.price.desc': 'All drinks at one price',
    'whyUs.fresh': 'Only Fresh',
    'whyUs.fresh.desc': 'No concentrates. Everything from natural ingredients.',
    'whyUs.onePrice': 'One Price',
    'whyUs.onePrice.desc': '17 000 UZS for any drink — no surprises.',
    'whyUs.quick': 'Quick',
    'whyUs.quick.desc': 'Your drink is ready in a couple of minutes without queues.',
    'whyUs.yourRecipe': 'Your Recipe',
    'whyUs.yourRecipe.desc': 'Create your signature drink — we\'ll prepare it for you!',
    'whyUs.alwaysIced': 'Always Iced',
    'whyUs.alwaysIced.desc': 'Cold and refreshing — even on the hottest day.',
    'whyUs.students': 'Students for Students',
    'whyUs.students.desc': 'Made with heart and pride — we are just like you.',

    // CTA
    'cta.title': 'Still thinking?',
    'cta.subtitle': 'Order now and enjoy the taste',
    'cta.order': 'Order Now',
    'cta.location': 'Student Fair · University',

    // Footer
    'footer.findUs': 'Find Us',
    'footer.hours': 'Hours',
    'footer.contact': 'Contact',
    'footer.follow': 'Follow Us',
    'footer.copyright': '© 2024 SHARBAT. All rights reserved.',

    // Cart
    'cart.title': 'Cart',
    'cart.empty': 'Cart is empty',
    'cart.total': 'Total',
    'cart.checkout': 'Checkout',
    'cart.continue': 'Continue Shopping',
    'cart.remove': 'Remove',

    // Payment
    'payment.title': 'Payment',
    'payment.method': 'Payment Method',
    'payment.card': 'Card',
    'payment.cash': 'Cash',
    'payment.confirm': 'Confirm',
    'payment.cancel': 'Cancel',

    // Toast
    'toast.added': 'Added to cart!',
    'toast.removed': 'Removed',
    'toast.orderPlaced': 'Order placed!',

    // Marquee
    'marquee.mojito': 'MOJITO',
    'marquee.lemonade': 'LEMONADE',
    'marquee.cucumberTonic': 'CUCUMBER TONIC',
    'marquee.strawberryMojito': 'STRAWBERRY MOJITO',
    'marquee.pomegranateMint': 'POMEGRANATE-MINT',
    'marquee.price': '17 000 UZS',
    'marquee.myDrink': 'MY DRINK',

    // Cashier
    'cashier.title': 'CASHIER',
    'cashier.subtitle': 'Orders & Payments',
    'cashier.pending': 'Pending',
    'cashier.paid': 'Paid',
    'cashier.revenue': 'Revenue',
    'cashier.pendingOrders': 'Pending Orders',
    'cashier.readyForBar': 'Ready for Bar',
    'cashier.sendToBar': 'Send to Bar',
    'cashier.processPayment': 'Process Payment',

    // Bartender
    'bartender.title': 'BARTENDER',
    'bartender.subtitle': 'Drink Preparation',
    'bartender.new': 'New',
    'bartender.preparing': 'Preparing',
    'bartender.ready': 'Ready',
    'bartender.urgent': 'Urgent',
    'bartender.newOrders': 'New Orders',
    'bartender.preparingOrders': 'In Progress',
    'bartender.readyOrders': 'Ready to Serve',
    'bartender.startCooking': 'Start',
    'bartender.markReady': 'Ready',
    'bartender.complete': 'Complete',
  },
  ru: {
    // Navigation
    'nav.home': 'Главная',
    'nav.menu': 'Меню',
    'nav.builder': 'Конструктор',
    'nav.whyUs': 'Почему мы',
    'nav.contact': 'Контакты',
    'nav.cart': 'Корзина',

    // Hero
    'hero.eyebrow': 'Холодные напитки · Студенческая ярмарка',
    'hero.title': 'SHARBAT',
    'hero.title.suffix': '— ЭТО',
    'hero.subtitle': '5 авторских напитков + создай свой — всё по единой цене.',
    'hero.subtitle2': 'Живые ингредиенты, лёд, вкус',
    'hero.price': '17 000',
    'hero.priceSuffix': 'сум за любой напиток',
    'hero.btn.menu': 'Посмотреть меню',
    'hero.btn.builder': 'Создать свой',
    'hero.btn.location': 'Где нас найти',

    // Menu
    'menu.title': 'Меню',
    'menu.subtitle': '5 авторских напитков',
    'menu.addToCart': 'В корзину',
    'menu.ingredients': 'Состав',
    'menu.price': '17 000',
    'menu.currency': 'сум',
    'menu.priceBanner.title': 'Единая цена на все напитки',
    'menu.priceBanner.desc': 'Выбери из меню или создай свой — цена одна для всех!',

    // Drink names
    'drink.mojito': 'Мохито',
    'drink.lemonade': 'Лимонад',
    'drink.cucumberTonic': 'Огуречный Тоник',
    'drink.strawberryMojito': 'Клубничный Мохито',
    'drink.pomegranateMint': 'Гранат-Мята',

    // Drink descriptions
    'drink.mojito.desc': 'Классика, которую не забудешь. Свежая мята, кислинка лайма, игристая содовая — идеальная прохлада в стакане.',
    'drink.lemonade.desc': 'Солнечное сочетание лимона и апельсина на газировке. Кисло, сладко, освежающе — один глоток и всё хорошо.',
    'drink.cucumberTonic.desc': 'Неожиданно, но невероятно. Свежий огурец + тоник + мята + лайм = самый необычный напиток на ярмарке.',
    'drink.strawberryMojito.desc': 'Всё что ты любишь в мохито — и спелая клубника сверху. Розовый, ягодный, дерзкий и невероятно вкусный.',
    'drink.pomegranateMint.desc': 'Насыщенный гранатовый сок с прохладой свежей мяты. Терпкий, глубокий, с настоящим восточным характером.',

    // Ingredients
    'ingredient.mint': 'Мята',
    'ingredient.lime': 'Лайм',
    'ingredient.lemon': 'Лимон',
    'ingredient.syrup': 'Сироп',
    'ingredient.soda': 'Содовая',
    'ingredient.ice': 'Лёд',
    'ingredient.orange': 'Апельсин',
    'ingredient.sparkling': 'Газировка',
    'ingredient.cucumber': 'Огурец',
    'ingredient.tonic': 'Тоник',
    'ingredient.strawberry': 'Клубника',
    'ingredient.pomegranate': 'Гранат',

    // Builder
    'builder.title': 'Конструктор',
    'builder.subtitle': 'Создай свой напиток',
    'builder.selectBase': 'Выбери основу',
    'builder.selectFlavors': 'Выбери вкус',
    'builder.selectToppings': 'Добавки',
    'builder.addToCart': 'В корзину',
    'builder.yourCreation': 'Твоё творение',
    'builder.chooseOne': 'выбери одно',
    'builder.multiple': 'несколько',
    'builder.optional': 'опционально',
    'builder.constructorTitle': '🧪 КОНСТРУКТОР НАПИТКА',
    'builder.constructorDesc': 'Выбери основу, вкус и добавки — и мы приготовим это специально для тебя. Та же цена, полная свобода выбора!',
    'builder.selectIngredients': 'Выбери ингредиенты',
    'builder.reset': 'Сбросить',
    'builder.myDrink': 'Мой напиток',
    'base.on': 'на',

    // Base options
    'base.soda': 'Содовая',
    'base.tonic': 'Тоник',
    'base.orangeJuice': 'Апельсиновый сок',
    'base.pomegranateJuice': 'Гранатовый сок',
    'base.lemonJuice': 'Лимонный сок',

    // Flavors
    'flavor.mint': 'Мята',
    'flavor.strawberry': 'Клубника',
    'flavor.lime': 'Лайм',
    'flavor.cucumber': 'Огурец',
    'flavor.orange': 'Апельсин',
    'flavor.blueberry': 'Черника',
    'flavor.pineapple': 'Ананас',

    // Extras
    'extra.sugarSyrup': 'Сахарный сироп',
    'extra.extraIce': 'Много льда',
    'extra.spicy': 'Острая нотка',
    'extra.honey': 'Мёд',
    'extra.roseWater': 'Розовая вода',

    // Why Us
    'whyUs.title': 'Почему мы?',
    'whyUs.subtitle': 'Лучший выбор',
    'whyUs.quality': 'Качественные ингредиенты',
    'whyUs.quality.desc': 'Только лучшие и свежие продукты',
    'whyUs.fast': 'Быстрая подготовка',
    'whyUs.fast.desc': 'Готов за 2 минуты',
    'whyUs.price': 'Отличная цена',
    'whyUs.price.desc': 'Все напитки по единой цене',
    'whyUs.fresh': 'Только свежее',
    'whyUs.fresh.desc': 'Никаких концентратов. Всё из натуральных ингредиентов.',
    'whyUs.onePrice': 'Единая цена',
    'whyUs.onePrice.desc': '17 000 сум за любой напиток — никаких сюрпризов.',
    'whyUs.quick': 'Быстро',
    'whyUs.quick.desc': 'Твой напиток готов за пару минут без очередей.',
    'whyUs.yourRecipe': 'Твой рецепт',
    'whyUs.yourRecipe.desc': 'Создай свой авторский напиток — мы приготовим его для тебя!',
    'whyUs.alwaysIced': 'Всегда со льдом',
    'whyUs.alwaysIced.desc': 'Холодно и освежающе — даже в самый жаркий день.',
    'whyUs.students': 'Студенты для студентов',
    'whyUs.students.desc': 'Делаем с душой и гордостью — мы такие же как ты.',

    // CTA
    'cta.title': 'Всё ещё думаешь?',
    'cta.subtitle': 'Закажи сейчас и наслаждайся вкусом',
    'cta.order': 'Заказать',
    'cta.location': 'Студенческая ярмарка · Университет',

    // Footer
    'footer.findUs': 'Где нас найти',
    'footer.hours': 'Часы работы',
    'footer.contact': 'Контакты',
    'footer.follow': 'Подпишись',
    'footer.copyright': '© 2024 SHARBAT. Все права защищены.',

    // Cart
    'cart.title': 'Корзина',
    'cart.empty': 'Корзина пуста',
    'cart.total': 'Итого',
    'cart.checkout': 'Оформить заказ',
    'cart.continue': 'Продолжить покупки',
    'cart.remove': 'Удалить',

    // Payment
    'payment.title': 'Оплата',
    'payment.method': 'Способ оплаты',
    'payment.card': 'Карта',
    'payment.cash': 'Наличные',
    'payment.confirm': 'Подтвердить',
    'payment.cancel': 'Отмена',

    // Toast
    'toast.added': 'Добавлено в корзину!',
    'toast.removed': 'Удалено',
    'toast.orderPlaced': 'Заказ принят!',

    // Marquee
    'marquee.mojito': 'МОХИТО',
    'marquee.lemonade': 'ЛИМОНАД',
    'marquee.cucumberTonic': 'ОГУРЕЧНЫЙ ТОНИК',
    'marquee.strawberryMojito': 'КЛУБНИЧНЫЙ МОХИТО',
    'marquee.pomegranateMint': 'ГРАНАТ-МЯТА',
    'marquee.price': '17 000 СУМ',
    'marquee.myDrink': 'МОЙ НАПИТОК',

    // Cashier
    'cashier.title': 'КАССИР',
    'cashier.subtitle': 'Заказы и платежи',
    'cashier.pending': 'Ожидают',
    'cashier.paid': 'Оплачено',
    'cashier.revenue': 'Выручка',
    'cashier.pendingOrders': 'Ожидающие заказы',
    'cashier.readyForBar': 'Готово для бара',
    'cashier.sendToBar': 'Отправить в бар',
    'cashier.processPayment': 'Обработка платежа',

    // Bartender
    'bartender.title': 'БАРМЕН',
    'bartender.subtitle': 'Приготовление напитков',
    'bartender.new': 'Новые',
    'bartender.preparing': 'Готовятся',
    'bartender.ready': 'Готовы',
    'bartender.urgent': 'Срочно',
    'bartender.newOrders': 'Новые заказы',
    'bartender.preparingOrders': 'В процессе',
    'bartender.readyOrders': 'Готовы к выдаче',
    'bartender.startCooking': 'Начать',
    'bartender.markReady': 'Готово',
    'bartender.complete': 'Завершить',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language') as Language;
    return saved || 'ru';
  });

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = useCallback(
    (key: string): string => {
      return translations[language][key as keyof typeof translations['uz']] || key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
