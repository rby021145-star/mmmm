const STORAGE_KEYS = {
  CART: "alrabea_cart_v1",
  WISHLIST: "alrabea_wishlist_v1",
  PRODUCTS: "alrabea_products_v1",
  OWNER_QUICK: "alrabea_owner_quick_v1"
};

const CATEGORY_LABELS = {
  men: "رجالي",
  women: "نسائي",
  kids: "أطفال"
};

const DEFAULT_SIZE_GUIDES = {
  men: [
    { size: "S", chest: "96 سم", length: "70 سم" },
    { size: "M", chest: "102 سم", length: "72 سم" },
    { size: "L", chest: "108 سم", length: "74 سم" },
    { size: "XL", chest: "114 سم", length: "76 سم" }
  ],
  women: [
    { size: "S", chest: "88 سم", length: "64 سم" },
    { size: "M", chest: "94 سم", length: "66 سم" },
    { size: "L", chest: "100 سم", length: "68 سم" },
    { size: "XL", chest: "106 سم", length: "70 سم" }
  ],
  kids: [
    { size: "2-3 سنوات", chest: "56 سم", length: "40 سم" },
    { size: "4-5 سنوات", chest: "60 سم", length: "44 سم" },
    { size: "6-7 سنوات", chest: "64 سم", length: "48 سم" },
    { size: "8-9 سنوات", chest: "68 سم", length: "52 سم" }
  ]
};

const DEFAULT_IMAGE_PLACEHOLDER =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450"><rect width="600" height="450" fill="#f2efe9"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#6b726e" font-family="Arial, sans-serif" font-size="24">Al-Rabea Store</text></svg>`
  );

const FREE_EXPRESS_THRESHOLD = 1500;
const EXPRESS_FEE = 50;

const PROMO_CODES = {
  SPRING10: { rate: 0.10, label: "خصم 10%" },
  RABEA15: { rate: 0.15, label: "خصم 15%" }
};

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "قميص قطني كلاسيك",
    category: "men",
    categoryLabel: "رجالي",
    price: 650,
    oldPrice: 790,
    rating: 4.9,
    reviewsCount: 128,
    sku: "RBC-M-101",
    fabric: "قطن مصري 100%",
    care: "غسيل آلي 30°م",
    stockText: "متوفر في المخزون",
    image: "images/mens-classic-shirt.png",
    desc: "قميص كلاسيكي منسوج من القطن المصري الصافي 100% فائق النعومة، بقصة مريحة وأنيقة تناسب العمل والإطلالات اليومية.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    sizeGuide: [
      { size: "S", chest: "96 سم", length: "70 سم" },
      { size: "M", chest: "102 سم", length: "72 سم" },
      { size: "L", chest: "108 سم", length: "74 سم" },
      { size: "XL", chest: "114 سم", length: "76 سم" },
      { size: "XXL", chest: "120 سم", length: "78 سم" }
    ],
    colors: [
      { name: "أزرق سماوي", hex: "#97b8cf" },
      { name: "أبيض ناصع", hex: "#f8fafc" },
      { name: "كحلي داكن", hex: "#233342" }
    ]
  },
  {
    id: 2,
    name: "جاكيت خفيف للربيع",
    category: "men",
    categoryLabel: "رجالي",
    price: 1150,
    oldPrice: 1390,
    rating: 4.8,
    reviewsCount: 94,
    sku: "RBC-M-204",
    fabric: "مزيج قطن وبوليستر معالج",
    care: "تنظيف جاف أو لطيف",
    stockText: "متوفر في المخزون",
    image: "images/mens-spring-jacket.png",
    desc: "جاكيت ربيعي عصري خفيف الوزن ومقاوم للنسيم المعتدل، مزود بسحاب معدني متين وجيوب جانبية عملية.",
    sizes: ["M", "L", "XL", "XXL"],
    sizeGuide: [
      { size: "M", chest: "106 سم", length: "68 سم" },
      { size: "L", chest: "112 سم", length: "70 سم" },
      { size: "XL", chest: "118 سم", length: "72 سم" },
      { size: "XXL", chest: "124 سم", length: "74 سم" }
    ],
    colors: [
      { name: "أخضر مريمي", hex: "#7a8f80" },
      { name: "رمادي حجري", hex: "#64748b" },
      { name: "بيج رملي", hex: "#d6cbb8" }
    ]
  },
  {
    id: 3,
    name: "فستان ناعم متوسط الطول",
    category: "women",
    categoryLabel: "نسائي",
    price: 980,
    oldPrice: 1200,
    rating: 5.0,
    reviewsCount: 167,
    sku: "RBC-W-309",
    fabric: "شيفون ناعم مبطن بالقطن",
    care: "غسيل يدوي بارد",
    stockText: "الأكثر مبيعاً",
    image: "images/womens-midi-dress.png",
    desc: "فستان أنثوي انسيابي بخامة شيفون ناعمة مبطنة تمنحك خفة وراحة طوال اليوم في المناسبات النهارية.",
    sizes: ["XS", "S", "M", "L", "XL"],
    sizeGuide: [
      { size: "XS", chest: "84 سم", length: "112 سم" },
      { size: "S", chest: "88 سم", length: "114 سم" },
      { size: "M", chest: "94 سم", length: "116 سم" },
      { size: "L", chest: "100 سم", length: "118 سم" },
      { size: "XL", chest: "106 سم", length: "120 سم" }
    ],
    colors: [
      { name: "وردي داستي", hex: "#c9959e" },
      { name: "أخضر نعناعي", hex: "#a4c4b5" },
      { name: "كريمي عاجي", hex: "#f3ede3" }
    ]
  },
  {
    id: 4,
    name: "كارديجان محبوك أنيق",
    category: "women",
    categoryLabel: "نسائي",
    price: 790,
    oldPrice: 950,
    rating: 4.9,
    reviewsCount: 89,
    sku: "RBC-W-412",
    fabric: "تريكو قطن وصوف خفيف",
    care: "غسيل لطيف وتجفيف مسطح",
    stockText: "متوفر في المخزون",
    image: "images/womens-knitted-cardigan.png",
    desc: "كارديجان محبوك بغرز مضلعة فاخرة وأزرار خشبية طبيعية، مثالي للتنسيق فوق الإطلالات الكاجوال والعملية.",
    sizes: ["S", "M", "L", "XL"],
    sizeGuide: [
      { size: "S", chest: "94 سم", length: "60 سم" },
      { size: "M", chest: "100 سم", length: "62 سم" },
      { size: "L", chest: "106 سم", length: "64 سم" },
      { size: "XL", chest: "112 سم", length: "66 سم" }
    ],
    colors: [
      { name: "تيراكوتا دافئ", hex: "#b45f3a" },
      { name: "بيج طبيعي", hex: "#d9cbba" },
      { name: "زيتوني هادئ", hex: "#5b6e58" }
    ]
  },
  {
    id: 5,
    name: "طقم أطفال قطني مرح",
    category: "kids",
    categoryLabel: "أطفال",
    price: 520,
    oldPrice: 650,
    rating: 4.9,
    reviewsCount: 112,
    sku: "RBC-K-505",
    fabric: "قطن عضوي 100%",
    care: "غسيل آلي 40°م",
    stockText: "لطيف على البشرة",
    image: "images/kids-cotton-set.png",
    desc: "طقم مرح للأطفال من تيشيرت وشورت دينيم ناعم بخصر مطاطي مريح، مصنوع من قطن عضوي يتحمل اللعب والحركة.",
    sizes: ["2-3 سنوات", "4-5 سنوات", "6-7 سنوات", "8-9 سنوات"],
    sizeGuide: [
      { size: "2-3 سنوات", chest: "56 سم", length: "39 سم" },
      { size: "4-5 سنوات", chest: "60 سم", length: "43 سم" },
      { size: "6-7 سنوات", chest: "64 سم", length: "47 سم" },
      { size: "8-9 سنوات", chest: "68 سم", length: "51 سم" }
    ],
    colors: [
      { name: "أصفر شمسي وسماوي", hex: "#f6dd82" },
      { name: "نعناعي فاتح", hex: "#a8e0cb" }
    ]
  },
  {
    id: 6,
    name: "هودي أطفال مريح",
    category: "kids",
    categoryLabel: "أطفال",
    price: 600,
    oldPrice: 740,
    rating: 4.8,
    reviewsCount: 76,
    sku: "RBC-K-618",
    fabric: "قطن ميلتون ناعم",
    care: "غسيل آلي مع ألوان مماثلة",
    stockText: "متوفر في المخزون",
    image: "images/kids-cozy-hoodie.png",
    desc: "هودي دافئ وعملي بغطاء رأس مبطن وجيب أمامي واسع، يمنح طفلك حرية الحركة وأناقة بألوان زاهية.",
    sizes: ["3-4 سنوات", "5-6 سنوات", "7-8 سنوات", "9-10 سنوات"],
    sizeGuide: [
      { size: "3-4 سنوات", chest: "62 سم", length: "42 سم" },
      { size: "5-6 سنوات", chest: "66 سم", length: "46 سم" },
      { size: "7-8 سنوات", chest: "70 سم", length: "50 سم" },
      { size: "9-10 سنوات", chest: "74 سم", length: "54 سم" }
    ],
    colors: [
      { name: "أزرق سماوي ناصع", hex: "#6bb9ec" },
      { name: "أصفر ليموني", hex: "#f4db6c" },
      { name: "رمادي فاتح", hex: "#cbd5e1" }
    ]
  },
  {
    id: 7,
    name: "بنطلون تشينو كاجوال",
    category: "men",
    categoryLabel: "رجالي",
    price: 780,
    oldPrice: 920,
    rating: 4.8,
    reviewsCount: 84,
    sku: "RBC-M-108",
    fabric: "قطن سترتش مرن 98%",
    care: "غسيل آلي 30°م",
    stockText: "متوفر في المخزون",
    image: "images/mens-chino-pants.jpg",
    desc: "بنطلون تشينو بقصة سليم مريحة وخامة قطنية مرنة تمنحك حرية الحركة ومظهراً مرتباً طوال اليوم.",
    sizes: ["30", "32", "34", "36", "38"],
    sizeGuide: [
      { size: "30", chest: "الخصر 78 سم", length: "100 سم" },
      { size: "32", chest: "الخصر 83 سم", length: "102 سم" },
      { size: "34", chest: "الخصر 88 سم", length: "103 سم" },
      { size: "36", chest: "الخصر 93 سم", length: "104 سم" },
      { size: "38", chest: "الخصر 98 سم", length: "105 سم" }
    ],
    colors: [
      { name: "بيج رملي", hex: "#d6c5ad" },
      { name: "كحلي كلاسيك", hex: "#233342" },
      { name: "زيتي داكن", hex: "#4d5d4e" }
    ]
  },
  {
    id: 8,
    name: "تيشيرت بولو قطني أنيق",
    category: "men",
    categoryLabel: "رجالي",
    price: 490,
    oldPrice: 600,
    rating: 4.7,
    reviewsCount: 109,
    sku: "RBC-M-112",
    fabric: "قطن بيكيه مسامي 100%",
    care: "غسيل آلي بارد",
    stockText: "الأكثر طلباً",
    image: "images/mens-polo-shirt.jpg",
    desc: "تيشيرت بولو كلاسيكي بنسيج بيكيه عالي التهوية وياقة متماسكة، مثالي لإطلالات الربيع والصيف اليومية.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    sizeGuide: [
      { size: "S", chest: "96 سم", length: "69 سم" },
      { size: "M", chest: "102 سم", length: "71 سم" },
      { size: "L", chest: "108 سم", length: "73 سم" },
      { size: "XL", chest: "114 سم", length: "75 سم" },
      { size: "XXL", chest: "120 سم", length: "77 سم" }
    ],
    colors: [
      { name: "أخضر مريمي", hex: "#4d7263" },
      { name: "أبيض عاجي", hex: "#f8fafc" },
      { name: "أسود فاحم", hex: "#27272a" }
    ]
  },
  {
    id: 9,
    name: "بلوزة كتان ربيعية ناعمة",
    category: "women",
    categoryLabel: "نسائي",
    price: 640,
    oldPrice: 780,
    rating: 4.9,
    reviewsCount: 73,
    sku: "RBC-W-315",
    fabric: "كتان طبيعي ومزيج قطن",
    care: "غسيل لطيف 30°م",
    stockText: "جديد التشكيلة",
    image: "images/womens-linen-blouse.jpg",
    desc: "بلوزة نسائية من الكتان الطبيعي الخفيف بأكمام مريحة وقصة انسيابية تمنحك انتعاشاً وأناقة في الأجواء الدافئة.",
    sizes: ["S", "M", "L", "XL"],
    sizeGuide: [
      { size: "S", chest: "90 سم", length: "63 سم" },
      { size: "M", chest: "96 سم", length: "65 سم" },
      { size: "L", chest: "102 سم", length: "67 سم" },
      { size: "XL", chest: "108 سم", length: "69 سم" }
    ],
    colors: [
      { name: "أبيض كريمي", hex: "#f5efe6" },
      { name: "بيج وردي", hex: "#e5c5be" },
      { name: "أخضر باستيل", hex: "#b7ccb9" }
    ]
  },
  {
    id: 10,
    name: "تنورة بليسيه أنيقة",
    category: "women",
    categoryLabel: "نسائي",
    price: 720,
    oldPrice: 880,
    rating: 4.8,
    reviewsCount: 95,
    sku: "RBC-W-320",
    fabric: "كريب شيفون مبطن",
    care: "غسيل يدوي بارد",
    stockText: "متوفر في المخزون",
    image: "images/womens-pleated-skirt.jpg",
    desc: "تنورة بليسيه متوسطة الطول بكسرات دقيقة وخصر مطاطي مريح، سهلة التنسيق لإطلالة أنثوية راقية.",
    sizes: ["S", "M", "L", "XL"],
    sizeGuide: [
      { size: "S", chest: "الخصر 66 سم", length: "78 سم" },
      { size: "M", chest: "الخصر 72 سم", length: "80 سم" },
      { size: "L", chest: "الخصر 78 سم", length: "82 سم" },
      { size: "XL", chest: "الخصر 84 سم", length: "84 سم" }
    ],
    colors: [
      { name: "أخضر نعناعي هادئ", hex: "#9bb5a3" },
      { name: "شمبانيا دافئ", hex: "#e6d7c3" },
      { name: "وردي ترابي", hex: "#cfa0a4" }
    ]
  },
  {
    id: 11,
    name: "جاكيت جينز أطفال خفيف",
    category: "kids",
    categoryLabel: "أطفال",
    price: 680,
    oldPrice: 820,
    rating: 4.9,
    reviewsCount: 64,
    sku: "RBC-K-512",
    fabric: "دنيم قطني ناعم 100%",
    care: "غسيل آلي 30°م",
    stockText: "متوفر في المخزون",
    image: "images/kids-denim-jacket.jpg",
    desc: "جاكيت جينز عملي وخفيف للأطفال ببطانة قطنية ناعمة وأزرار سهلة الفتح والغلق، مثالي للرحلات والنزهات.",
    sizes: ["3-4 سنوات", "5-6 سنوات", "7-8 سنوات", "9-10 سنوات"],
    sizeGuide: [
      { size: "3-4 سنوات", chest: "64 سم", length: "40 سم" },
      { size: "5-6 سنوات", chest: "68 سم", length: "44 سم" },
      { size: "7-8 سنوات", chest: "72 سم", length: "48 سم" },
      { size: "9-10 سنوات", chest: "76 سم", length: "52 سم" }
    ],
    colors: [
      { name: "أزرق دنيم فاتح", hex: "#8bb2d6" },
      { name: "أزرق متوسط", hex: "#5078a0" }
    ]
  },
  {
    id: 12,
    name: "فستان أطفال قطني ربيعي",
    category: "kids",
    categoryLabel: "أطفال",
    price: 560,
    oldPrice: 690,
    rating: 5.0,
    reviewsCount: 118,
    sku: "RBC-K-520",
    fabric: "قطن بوبلين عضوي 100%",
    care: "غسيل آلي 30°م",
    stockText: "جديد التشكيلة",
    image: "images/kids-floral-dress.jpg",
    desc: "فستان بناتي مبهج بنقشات ربيعية ناعمة من القطن العضوي الخفيف المريح للعب والمناسبات العائلية.",
    sizes: ["2-3 سنوات", "4-5 سنوات", "6-7 سنوات", "8-9 سنوات"],
    sizeGuide: [
      { size: "2-3 سنوات", chest: "56 سم", length: "54 سم" },
      { size: "4-5 سنوات", chest: "60 سم", length: "60 سم" },
      { size: "6-7 سنوات", chest: "64 سم", length: "66 سم" },
      { size: "8-9 سنوات", chest: "68 سم", length: "72 سم" }
    ],
    colors: [
      { name: "وردي مشجر", hex: "#f5c2cc" },
      { name: "أصفر باستيل", hex: "#fae898" }
    ]
  }
];

let products = loadProducts();
let ownerQuickMode = loadFromStorage(STORAGE_KEYS.OWNER_QUICK, false);

let currentFilter = "all";
let searchQuery = "";
let currentSort = "featured";
let cart = loadFromStorage(STORAGE_KEYS.CART, []);
let wishlist = loadFromStorage(STORAGE_KEYS.WISHLIST, []);
if (!Array.isArray(cart)) cart = [];
if (!Array.isArray(wishlist)) wishlist = [];
wishlist = wishlist.filter(id => products.some(p => p.id === id));

let shippingType = "standard";
let selectedPayment = "card";
let activePromo = null;

// Modal state
let activeModalProduct = null;
let modalSelectedSize = "";
let modalSelectedColor = "";
let modalSelectedImageIndex = 0;
let modalQuantity = 1;
let toastTimer = null;

// Admin state
let adminView = "list";
let adminSearchQuery = "";
let adminCategoryFilter = "all";
let adminDraft = null;

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeImageSrc(src) {
  const val = String(src ?? "").trim();
  if (!val) return DEFAULT_IMAGE_PLACEHOLDER;
  if (/^(https?:\/\/|images\/|\/images\/|data:image\/)/i.test(val)) {
    return val;
  }
  if (/^[a-z0-9_\-./]+\.(png|jpe?g|webp|gif|svg)$/i.test(val) && !val.includes("..")) {
    return val;
  }
  return DEFAULT_IMAGE_PLACEHOLDER;
}

function getProductImages(product) {
  const list = [];
  const candidates = [product.image, ...(Array.isArray(product.gallery) ? product.gallery : [])];
  candidates.forEach(item => {
    const clean = String(item ?? "").trim();
    if (clean && !list.includes(clean)) {
      list.push(clean);
    }
  });
  return list.length > 0 ? list : [DEFAULT_IMAGE_PLACEHOLDER];
}

function normalizeProduct(raw, index = 0) {
  const category = CATEGORY_LABELS[raw.category] ? raw.category : "women";
  const price = Math.max(1, Number(raw.price) || 100);
  const oldPriceNum = Number(raw.oldPrice);
  const oldPrice = oldPriceNum > price ? oldPriceNum : null;
  const images = getProductImages(raw);
  const sizes =
    Array.isArray(raw.sizes) && raw.sizes.length > 0
      ? raw.sizes.map(s => String(s).trim()).filter(Boolean)
      : DEFAULT_SIZE_GUIDES[category].map(g => g.size);
  const colors =
    Array.isArray(raw.colors) && raw.colors.length > 0
      ? raw.colors
      : [{ name: "كلاسيك", hex: "#2d5a4c" }];
  const sizeGuide =
    Array.isArray(raw.sizeGuide) && raw.sizeGuide.length > 0
      ? raw.sizeGuide
      : sizes.map(sz => ({ size: sz, chest: "قياسي", length: "قياسي" }));

  return {
    id: Number(raw.id) || Date.now() + index,
    name: String(raw.name || "منتج جديد").trim(),
    category,
    categoryLabel: CATEGORY_LABELS[category],
    price,
    oldPrice,
    rating: Number(raw.rating) || 4.9,
    reviewsCount: Number(raw.reviewsCount) || 12,
    sku: String(raw.sku || `RBC-${category[0].toUpperCase()}-${100 + index}`).trim(),
    fabric: String(raw.fabric || "قطن مصري 100%").trim(),
    care: String(raw.care || "غسيل آلي 30°م").trim(),
    stockText: String(raw.stockText || "متوفر في المخزون").trim(),
    image: images[0],
    gallery: images.slice(1),
    desc: String(raw.desc || "تصميم عصري مريح من أجود الخامات القطنية المختارة بعناية.").trim(),
    sizes,
    sizeGuide,
    colors
  };
}

function loadProducts() {
  const saved = loadFromStorage(STORAGE_KEYS.PRODUCTS, null);
  if (Array.isArray(saved) && saved.length > 0) {
    return saved.map((p, idx) => normalizeProduct(p, idx));
  }
  return DEFAULT_PRODUCTS.map((p, idx) => normalizeProduct(p, idx));
}

function syncWishlistWithProducts() {
  const validIds = new Set(products.map(p => p.id));
  const filtered = wishlist.filter(id => validIds.has(id));
  if (filtered.length !== wishlist.length) {
    wishlist = filtered;
    saveToStorage(STORAGE_KEYS.WISHLIST, wishlist);
  }
}

function persistProducts() {
  const ok = saveToStorage(STORAGE_KEYS.PRODUCTS, products);
  if (!ok) {
    showToast("تعذر الحفظ: مساحة المتصفح ممتلئة. جرّب تقليل حجم أو عدد الصور.");
    return false;
  }
  syncWishlistWithProducts();
  syncCartWithProducts();
  syncHeroCollage();
  renderProducts();
  if (activeModalProduct) {
    const refreshed = products.find(p => p.id === activeModalProduct.id);
    if (refreshed) {
      activeModalProduct = refreshed;
      renderProductModalContent();
    } else {
      closeProductModal();
    }
  }
  return true;
}

function syncHeroCollage() {
  document.querySelectorAll("[data-hero-id]").forEach((card, idx) => {
    if (!card.dataset.defaultHeroId) {
      card.dataset.defaultHeroId = card.dataset.heroId;
      card.dataset.defaultHeroLabel = card.dataset.heroLabel || "";
    }
    const preferredId = Number(card.dataset.defaultHeroId);
    const product = products.find(p => p.id === preferredId) || products[idx % products.length];
    if (!product) return;
    card.dataset.heroId = String(product.id);
    const imgEl = card.querySelector("img");
    const capEl = card.querySelector(".collage-caption");
    const label = product.id === preferredId && card.dataset.defaultHeroLabel
      ? card.dataset.defaultHeroLabel
      : product.name;
    if (imgEl) {
      imgEl.src = sanitizeImageSrc(product.image);
      imgEl.alt = product.name;
    }
    if (capEl) {
      capEl.textContent = `${label} • ${formatPrice(product.price)}`;
    }
  });
}

function syncCartWithProducts() {
  let changed = false;
  cart = cart.reduce((acc, item) => {
    const prod = products.find(p => p.id === item.id);
    if (!prod) {
      changed = true;
      return acc;
    }
    if (item.price !== prod.price || item.image !== prod.image || item.name !== prod.name) {
      changed = true;
      acc.push({
        ...item,
        name: prod.name,
        price: prod.price,
        image: prod.image
      });
    } else {
      acc.push(item);
    }
    return acc;
  }, []);
  if (changed) {
    saveToStorage(STORAGE_KEYS.CART, cart);
  }
  updateCartUI();
  if (!document.getElementById("checkoutView").classList.contains("hidden")) {
    if (cart.length === 0) {
      returnToStore();
    } else {
      renderCheckoutSummary();
    }
  }
}

function formatPrice(amount) {
  return `${Number(amount).toLocaleString("ar-EG")} ج.م`;
}

function getDiscountPercent(product) {
  if (!product.oldPrice || product.oldPrice <= product.price) return 0;
  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
}

/* Filtering, Search & Sorting */
function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === filter);
  });
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.nav === filter);
  });
  renderProducts();
}

function handleSearch(val) {
  searchQuery = val.trim();
  document.getElementById("clearSearchBtn").classList.toggle("hidden", !searchQuery);
  renderProducts();
}

function clearSearch() {
  searchQuery = "";
  const input = document.getElementById("searchInput");
  input.value = "";
  document.getElementById("clearSearchBtn").classList.add("hidden");
  renderProducts();
}

function handleSort(val) {
  currentSort = val;
  renderProducts();
}

function resetFilters() {
  clearSearch();
  currentSort = "featured";
  document.getElementById("sortSelect").value = "featured";
  setFilter("all");
}

function updateCountsUI() {
  const counts = {
    all: products.length,
    men: products.filter(p => p.category === "men").length,
    women: products.filter(p => p.category === "women").length,
    kids: products.filter(p => p.category === "kids").length,
    wishlist: wishlist.length
  };
  Object.entries(counts).forEach(([key, count]) => {
    const el = document.querySelector(`.filter-count[data-count="${key}"]`);
    if (el) el.textContent = count;
  });
  document.getElementById("wishlistCount").textContent = wishlist.length;
}

function getFilteredProducts() {
  let list = [...products];

  if (currentFilter === "wishlist") {
    list = list.filter(p => wishlist.includes(p.id));
  } else if (currentFilter !== "all") {
    list = list.filter(p => p.category === currentFilter);
  }

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q)
    );
  }

  if (currentSort === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (currentSort === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else if (currentSort === "rating") {
    list.sort((a, b) => b.rating - a.rating);
  }

  return list;
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const emptyState = document.getElementById("emptyState");
  const resultsEl = document.getElementById("resultsCount");
  const filtered = getFilteredProducts();

  updateCountsUI();

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    const isWishlistEmpty = currentFilter === "wishlist" && !searchQuery;
    document.getElementById("emptyStateTitle").textContent = isWishlistEmpty
      ? "قائمة المفضلة فارغة حالياً"
      : "لم نجد منتجات مطابقة لبحثك";
    document.getElementById("emptyStateDesc").textContent = isWishlistEmpty
      ? "اضغط على أيقونة القلب ❤️ على أي منتج لحفظه هنا."
      : "جرّب البحث بكلمة أخرى أو تصفّح جميع الأقسام المتاحة.";
    resultsEl.textContent = "لا توجد منتجات معروضة";
    return;
  }

  emptyState.classList.add("hidden");
  resultsEl.textContent = `عرض ${filtered.length} ${filtered.length === 1 ? "منتج" : "منتجات"} من تشكيلة الربيع`;

  grid.innerHTML = filtered
    .map(p => {
      const discount = getDiscountPercent(p);
      const isSaved = wishlist.includes(p.id);
      const mainImg = sanitizeImageSrc(p.image);
      const colorDots = p.colors
        .map(c => `<span class="mini-swatch" style="background-color:${escapeHtml(c.hex)}" title="${escapeHtml(c.name)}"></span>`)
        .join("");

      return `
        <article class="card" onclick="openProductModal(${p.id})">
          <div class="card-img-wrap">
            <div class="card-badges-top">
              <div class="card-tag-group">
                <span class="card-tag">${escapeHtml(p.categoryLabel)}</span>
                ${discount > 0 ? `<span class="card-discount">-${discount}%</span>` : ""}
                ${
                  ownerQuickMode
                    ? `<button type="button" class="card-owner-edit-btn" onclick="event.stopPropagation(); openAdminEditor(${p.id})">✏️ تعديل</button>`
                    : ""
                }
              </div>
              <button
                type="button"
                class="wishlist-btn ${isSaved ? "active" : ""}"
                aria-label="${isSaved ? "إزالة من المفضلة" : "إضافة للمفضلة"}"
                onclick="event.stopPropagation(); toggleWishlist(${p.id})"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>
            <img class="card-img" src="${mainImg}" alt="${escapeHtml(p.name)}" loading="lazy" />
            <span class="quick-view-badge">عرض التفاصيل والمقاسات 👁</span>
          </div>

          <div class="card-body">
            <div class="card-meta-row">
              <div class="card-rating">★ ${p.rating} <span>(${p.reviewsCount})</span></div>
              <div class="card-swatches">${colorDots}</div>
            </div>
            <h3 class="card-title">${escapeHtml(p.name)}</h3>
            <p class="card-desc">${escapeHtml(p.desc)}</p>
            <div class="card-footer">
              <div class="price-wrap">
                <span class="price">${formatPrice(p.price)}</span>
                ${p.oldPrice ? `<span class="old-price">${formatPrice(p.oldPrice)}</span>` : ""}
              </div>
              <button type="button" class="add-btn" onclick="event.stopPropagation(); addToCart(${p.id})">أضف للسلة</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

/* Wishlist */
function toggleWishlist(productId) {
  const idx = wishlist.indexOf(productId);
  if (idx >= 0) {
    wishlist.splice(idx, 1);
    showToast("تمت إزالة المنتج من المفضلة");
  } else {
    wishlist.push(productId);
    showToast("تمت إضافة المنتج إلى المفضلة ❤️");
  }
  saveToStorage(STORAGE_KEYS.WISHLIST, wishlist);
  renderProducts();
  if (activeModalProduct && activeModalProduct.id === productId) {
    renderProductModalContent();
  }
}

/* Product Details Modal */
function openProductModal(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  activeModalProduct = product;
  modalSelectedSize = product.sizes[0] || "قياسي";
  modalSelectedColor = product.colors[0]?.name || "كلاسيك";
  modalSelectedImageIndex = 0;
  modalQuantity = 1;

  renderProductModalContent();
  document.getElementById("productModal").classList.add("open");
  updateBodyScroll();
}

function selectModalImage(index) {
  modalSelectedImageIndex = index;
  renderProductModalContent();
}

function renderProductModalContent() {
  const p = activeModalProduct;
  if (!p) return;
  const isSaved = wishlist.includes(p.id);
  const discount = getDiscountPercent(p);
  const galleryImages = getProductImages(p);
  if (modalSelectedImageIndex >= galleryImages.length) {
    modalSelectedImageIndex = 0;
  }
  const activeImageSrc = sanitizeImageSrc(galleryImages[modalSelectedImageIndex]);

  const galleryThumbsHtml =
    galleryImages.length > 1
      ? `<div class="modal-gallery-thumbs">${galleryImages
          .map(
            (img, idx) => `
            <button type="button" class="modal-gallery-thumb ${idx === modalSelectedImageIndex ? "active" : ""}" onclick="selectModalImage(${idx})" aria-label="عرض الصورة ${idx + 1}">
              <img src="${sanitizeImageSrc(img)}" alt="${escapeHtml(p.name)} ${idx + 1}" />
            </button>
          `
          )
          .join("")}</div>`
      : "";

  const sizeButtons = p.sizes
    .map(
      (sz, idx) => `
      <button type="button" class="size-chip ${sz === modalSelectedSize ? "active" : ""}" onclick="selectModalSizeByIndex(${idx})">
        ${escapeHtml(sz)}
      </button>
    `
    )
    .join("");

  const colorDots = p.colors
    .map(
      (c, idx) => `
      <button
        type="button"
        class="color-swatch ${c.name === modalSelectedColor ? "active" : ""}"
        style="background-color: ${escapeHtml(c.hex)};"
        title="${escapeHtml(c.name)}"
        aria-label="${escapeHtml(c.name)}"
        onclick="selectModalColorByIndex(${idx})"
      ></button>
    `
    )
    .join("");

  const sizeGuideRows = p.sizeGuide
    .map(
      row => `
      <tr>
        <td><strong>${escapeHtml(row.size)}</strong></td>
        <td>${escapeHtml(row.chest)}</td>
        <td>${escapeHtml(row.length)}</td>
      </tr>
    `
    )
    .join("");

  document.getElementById("modalDynamicContent").innerHTML = `
    <div class="modal-image-col">
      <div class="modal-img-wrap">
        <img src="${activeImageSrc}" alt="${escapeHtml(p.name)}" />
        <button
          type="button"
          class="wishlist-btn modal-wishlist-float ${isSaved ? "active" : ""}"
          aria-label="إضافة للمفضلة"
          onclick="toggleWishlist(${p.id})"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>

      ${galleryThumbsHtml}

      <div class="modal-badges-row">
        <span class="badge-pill">${escapeHtml(p.categoryLabel)}</span>
        <span class="badge-pill spring">تشكيلة ربيع 2026</span>
        <span class="badge-pill sku">${escapeHtml(p.sku)}</span>
      </div>

      <div class="modal-specs-grid">
        <div class="spec-box">
          <span class="spec-label">نوع الخامة</span>
          <span class="spec-val">${escapeHtml(p.fabric)}</span>
        </div>
        <div class="spec-box">
          <span class="spec-label">العناية والغسيل</span>
          <span class="spec-val">${escapeHtml(p.care)}</span>
        </div>
      </div>
    </div>

    <div class="modal-details">
      <div class="modal-header-meta">
        <div class="rating-wrap">
          <span>★ ${p.rating}</span>
          <span class="count">(${p.reviewsCount} تقييم موثق)</span>
        </div>
        <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
          ${
            ownerQuickMode
              ? `<button type="button" class="modal-owner-edit-btn" onclick="openAdminEditor(${p.id})">✏️ تعديل السعر والصورة</button>`
              : ""
          }
          <span class="stock-badge">✓ ${escapeHtml(p.stockText)}</span>
        </div>
      </div>

      <h2 class="modal-title" id="modalTitle">${escapeHtml(p.name)}</h2>

      <div class="modal-price-row">
        <span class="modal-price">${formatPrice(p.price)}</span>
        ${p.oldPrice ? `<span class="modal-old-price">${formatPrice(p.oldPrice)}</span>` : ""}
        ${discount > 0 ? `<span class="card-discount">وفر ${discount}%</span>` : ""}
        <span class="modal-tax-tag">شامل الضريبة</span>
      </div>

      <p class="modal-desc">${escapeHtml(p.desc)}</p>

      <div>
        <div class="option-group-label">
          <span>المقاس: <span class="selected-val">${escapeHtml(modalSelectedSize)}</span></span>
          <button type="button" class="size-guide-toggle" onclick="toggleSizeGuide()">دليل المقاسات 📏</button>
        </div>
        <div class="size-chips">${sizeButtons}</div>
        <div class="size-guide-box hidden" id="sizeGuideBox">
          <table>
            <thead>
              <tr>
                <th>المقاس</th>
                <th>محيط الصدر</th>
                <th>الطول</th>
              </tr>
            </thead>
            <tbody>${sizeGuideRows}</tbody>
          </table>
        </div>
      </div>

      <div>
        <div class="option-group-label">
          <span>اللون: <span class="selected-val">${escapeHtml(modalSelectedColor)}</span></span>
        </div>
        <div class="color-swatches">${colorDots}</div>
      </div>

      <div class="qty-total-box">
        <div class="modal-qty-control">
          <span style="font-size:0.88rem; font-weight:700; color:var(--muted); margin-left:0.35rem;">الكمية:</span>
          <button type="button" class="modal-qty-btn" onclick="changeModalQty(-1)">−</button>
          <span class="modal-qty-val" id="modalQtyVal">${modalQuantity}</span>
          <button type="button" class="modal-qty-btn" onclick="changeModalQty(1)">+</button>
        </div>
        <div class="modal-calc-total">
          <span style="font-size:0.84rem; color:var(--muted); font-weight:600;">الإجمالي: </span>
          <span id="modalTotalPrice">${formatPrice(p.price * modalQuantity)}</span>
        </div>
      </div>

      <div class="modal-actions">
        <button type="button" class="modal-btn-cart" onclick="addProductFromModal(false)">
          <span>🛒</span>
          <span>أضف إلى السلة</span>
        </button>
        <button type="button" class="modal-btn-buy" onclick="addProductFromModal(true)">
          شراء الآن ⚡
        </button>
      </div>
    </div>
  `;
}

function toggleSizeGuide() {
  const box = document.getElementById("sizeGuideBox");
  if (box) box.classList.toggle("hidden");
}

function closeProductModal() {
  document.getElementById("productModal").classList.remove("open");
  activeModalProduct = null;
  updateBodyScroll();
}

function handleModalBackdropClick(event) {
  if (event.target.id === "productModal") {
    closeProductModal();
  }
}

function selectModalSize(size) {
  modalSelectedSize = size;
  renderProductModalContent();
}

function selectModalSizeByIndex(idx) {
  if (!activeModalProduct || !activeModalProduct.sizes[idx]) return;
  modalSelectedSize = activeModalProduct.sizes[idx];
  renderProductModalContent();
}

function selectModalColor(colorName) {
  modalSelectedColor = colorName;
  renderProductModalContent();
}

function selectModalColorByIndex(idx) {
  if (!activeModalProduct || !activeModalProduct.colors[idx]) return;
  modalSelectedColor = activeModalProduct.colors[idx].name;
  renderProductModalContent();
}

function changeModalQty(delta) {
  const next = modalQuantity + delta;
  if (next >= 1 && next <= 20) {
    modalQuantity = next;
    document.getElementById("modalQtyVal").textContent = modalQuantity;
    if (activeModalProduct) {
      document.getElementById("modalTotalPrice").textContent = formatPrice(
        activeModalProduct.price * modalQuantity
      );
    }
  }
}

/* Cart Logic */
function addItemToCart(product, size, color, qty) {
  const existing = cart.find(
    item => item.id === product.id && item.size === size && item.color === color
  );
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
      color,
      qty
    });
  }
  saveToStorage(STORAGE_KEYS.CART, cart);
  updateCartUI();
}

function addProductFromModal(goToCheckout = false) {
  if (!activeModalProduct) return;
  const p = activeModalProduct;
  addItemToCart(p, modalSelectedSize, modalSelectedColor, modalQuantity);
  closeProductModal();

  if (goToCheckout) {
    checkout();
  } else {
    showToast(`تمت إضافة ${p.name} (${modalSelectedSize}) إلى السلة`);
    toggleCart(true);
  }
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const defaultSize = product.sizes[0];
  const defaultColor = product.colors[0].name;
  addItemToCart(product, defaultSize, defaultColor, 1);
  showToast(`تمت إضافة ${product.name} إلى السلة`);
  toggleCart(true);
}

function changeQty(index, delta) {
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveToStorage(STORAGE_KEYS.CART, cart);
  updateCartUI();
  if (!document.getElementById("checkoutView").classList.contains("hidden")) {
    if (cart.length === 0) {
      returnToStore();
    } else {
      renderCheckoutSummary();
    }
  }
}

function removeCartItem(index) {
  if (!cart[index]) return;
  cart.splice(index, 1);
  saveToStorage(STORAGE_KEYS.CART, cart);
  updateCartUI();
  showToast("تم حذف المنتج من السلة");
  if (!document.getElementById("checkoutView").classList.contains("hidden")) {
    if (cart.length === 0) {
      returnToStore();
    } else {
      renderCheckoutSummary();
    }
  }
}

function clearCart() {
  cart = [];
  saveToStorage(STORAGE_KEYS.CART, cart);
  updateCartUI();
  showToast("تم إفراغ سلة التسوق");
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const itemsEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  const clearBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const progressBar = document.getElementById("shippingProgressBar");
  const progressText = document.getElementById("shippingProgressText");

  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  countEl.textContent = totalCount;
  totalEl.textContent = formatPrice(totalPrice);
  clearBtn.classList.toggle("hidden", cart.length === 0);
  checkoutBtn.disabled = cart.length === 0;

  // Free Express Shipping Progress
  const progressPct = Math.min(100, Math.round((totalPrice / FREE_EXPRESS_THRESHOLD) * 100));
  progressBar.style.width = `${progressPct}%`;
  if (totalPrice >= FREE_EXPRESS_THRESHOLD) {
    progressText.textContent = "🎉 مبروك! حصلت على شحن سريع مجاني على طلبك";
  } else {
    const remaining = FREE_EXPRESS_THRESHOLD - totalPrice;
    progressText.textContent = `أضف بقيمة ${formatPrice(remaining)} للحصول على شحن سريع مجاني`;
  }

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="empty-cart">سلة التسوق فارغة حالياً.<br>أضف منتجاتك المفضلة للبدء.</p>`;
    return;
  }

  itemsEl.innerHTML = cart
    .map(
      (item, index) => `
      <div class="cart-item">
        <img src="${sanitizeImageSrc(item.image)}" alt="${escapeHtml(item.name)}" class="cart-item-thumb" />
        <div class="cart-item-info">
          <h4>${escapeHtml(item.name)}</h4>
          <div class="cart-item-meta">${escapeHtml(item.size)} • ${escapeHtml(item.color)}</div>
          <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
        </div>
        <div class="cart-item-actions">
          <button type="button" class="remove-item-btn" onclick="removeCartItem(${index})" title="حذف">🗑 حذف</button>
          <div class="qty-controls">
            <button type="button" class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
            <span style="font-weight:700; min-width:18px; text-align:center;">${item.qty}</span>
            <button type="button" class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

/* Overlays & Drawers */
function updateBodyScroll() {
  const modalOpen = document.getElementById("productModal").classList.contains("open");
  const adminOpen = document.getElementById("adminModal")?.classList.contains("open");
  const cartOpen = document.getElementById("cartDrawer").classList.contains("open");
  const mobileOpen = document.getElementById("mobileNav").classList.contains("open");
  document.body.style.overflow = modalOpen || adminOpen || cartOpen || mobileOpen ? "hidden" : "";
}

function toggleCart(open) {
  if (open) {
    document.getElementById("mobileNav").classList.remove("open");
  }
  document.getElementById("cartDrawer").classList.toggle("open", open);
  syncBackdrop();
}

function toggleMobileNav(open) {
  if (open) {
    document.getElementById("cartDrawer").classList.remove("open");
  }
  document.getElementById("mobileNav").classList.toggle("open", open);
  syncBackdrop();
}

function syncBackdrop() {
  const anyDrawerOpen =
    document.getElementById("cartDrawer").classList.contains("open") ||
    document.getElementById("mobileNav").classList.contains("open");
  document.getElementById("overlay").classList.toggle("open", anyDrawerOpen);
  updateBodyScroll();
}

function closeOverlays() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("mobileNav").classList.remove("open");
  syncBackdrop();
}

/* Checkout Flow */
function checkout() {
  if (cart.length === 0) return;
  closeOverlays();
  closeProductModal();
  document.getElementById("storeView").classList.add("hidden");
  document.getElementById("confirmationView").classList.add("hidden");
  document.getElementById("checkoutView").classList.remove("hidden");
  document.getElementById("checkoutError").classList.add("hidden");
  clearFieldErrors();
  renderCheckoutSummary();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function returnToStore(scrollToTop = true) {
  document.getElementById("checkoutView").classList.add("hidden");
  document.getElementById("confirmationView").classList.add("hidden");
  document.getElementById("storeView").classList.remove("hidden");
  if (scrollToTop) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function getEffectiveShippingCost(subtotal) {
  if (shippingType === "standard") return 0;
  return subtotal >= FREE_EXPRESS_THRESHOLD ? 0 : EXPRESS_FEE;
}

function selectShipping(type) {
  shippingType = type;
  document.getElementById("shipStandardCard").classList.toggle("selected", type === "standard");
  document.getElementById("shipExpressCard").classList.toggle("selected", type === "express");
  document.querySelectorAll('input[name="shipping"]').forEach(radio => {
    radio.checked = radio.value === type;
  });
  renderCheckoutSummary();
}

function selectPayment(method) {
  selectedPayment = method;
  document.getElementById("payCardOption").classList.toggle("selected", method === "card");
  document.getElementById("payCodOption").classList.toggle("selected", method === "cod");
  document.getElementById("payWalletOption").classList.toggle("selected", method === "wallet");
  document.querySelectorAll('input[name="payment"]').forEach(radio => {
    radio.checked = radio.value === method;
  });
  document.getElementById("cardDetailsBox").classList.toggle("hidden", method !== "card");
  document.getElementById("walletDetailsBox").classList.toggle("hidden", method !== "wallet");
}

function usePromoCode(code) {
  document.getElementById("promoInput").value = code;
  applyPromo();
}

function applyPromo() {
  const code = document.getElementById("promoInput").value.trim().toUpperCase();
  const msgEl = document.getElementById("promoMsg");

  if (PROMO_CODES[code]) {
    activePromo = { code, ...PROMO_CODES[code] };
    msgEl.textContent = `تم تطبيق ${code} بنجاح! حصلت على ${activePromo.label}.`;
    msgEl.className = "promo-msg success";
    showToast(`تم تفعيل كود الخصم ${code}`);
  } else {
    activePromo = null;
    msgEl.textContent = "كود الخصم غير صالح. جرّب SPRING10 أو RABEA15";
    msgEl.className = "promo-msg error";
  }
  renderCheckoutSummary();
}

function renderCheckoutSummary() {
  const itemsContainer = document.getElementById("checkoutItems");
  itemsContainer.innerHTML = cart
    .map(
      item => `
      <div class="summary-item">
        <img src="${sanitizeImageSrc(item.image)}" alt="${escapeHtml(item.name)}" />
        <div class="summary-item-info">
          <h4>${escapeHtml(item.name)}</h4>
          <span>الكمية: ${item.qty} • ${escapeHtml(item.size)} • ${escapeHtml(item.color)}</span>
        </div>
        <span class="summary-item-price">${formatPrice(item.price * item.qty)}</span>
      </div>
    `
    )
    .join("");

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shippingCost = getEffectiveShippingCost(subtotal);
  const expressLabel = document.getElementById("expressPriceLabel");
  expressLabel.textContent = subtotal >= FREE_EXPRESS_THRESHOLD ? "مجاناً 🎉" : formatPrice(EXPRESS_FEE);

  const discount = activePromo ? Math.round(subtotal * activePromo.rate) : 0;
  const finalTotal = subtotal - discount + shippingCost;

  document.getElementById("summarySubtotal").textContent = formatPrice(subtotal);
  document.getElementById("summaryShipping").textContent =
    shippingCost === 0 ? "مجاناً" : formatPrice(shippingCost);

  const discountRow = document.getElementById("summaryDiscountRow");
  if (discount > 0 && activePromo) {
    discountRow.classList.remove("hidden");
    document.getElementById("summaryDiscountLabel").textContent = `${activePromo.label} (${activePromo.code})`;
    document.getElementById("summaryDiscount").textContent = `-${formatPrice(discount)}`;
  } else {
    discountRow.classList.add("hidden");
  }

  document.getElementById("summaryTotal").textContent = formatPrice(finalTotal);
}

/* Input Formatting & Validation */
function formatCardNumber(input) {
  const digits = input.value.replace(/\D/g, "").slice(0, 16);
  input.value = digits.replace(/(.{4})/g, "$1 ").trim();
}

function formatExpiry(input) {
  const digits = input.value.replace(/\D/g, "").slice(0, 4);
  input.value = digits.length >= 3 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

function setFieldError(id, msg) {
  const input = document.getElementById(id);
  const err = document.getElementById(`err-${id}`);
  if (input) input.classList.toggle("invalid", Boolean(msg));
  if (err) err.textContent = msg || "";
}

function clearFieldErrors() {
  [
    "custName",
    "custPhone",
    "custEmail",
    "custCity",
    "custAddress",
    "cardNumber",
    "cardExpiry",
    "cardCvv",
    "walletPhone"
  ].forEach(id => setFieldError(id, ""));
}

function confirmOrder() {
  clearFieldErrors();
  const errorEl = document.getElementById("checkoutError");
  errorEl.classList.add("hidden");

  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const email = document.getElementById("custEmail").value.trim();
  const city = document.getElementById("custCity").value.trim();
  const address = document.getElementById("custAddress").value.trim();

  let hasError = false;

  if (name.length < 3) {
    setFieldError("custName", "يرجى إدخال الاسم الكامل");
    hasError = true;
  }
  if (!/^01[0125]\d{8}$/.test(phone)) {
    setFieldError("custPhone", "أدخل رقم هاتف مصري صحيح (11 رقم يبدأ بـ 01)");
    hasError = true;
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setFieldError("custEmail", "أدخل بريداً إلكترونياً صحيحاً");
    hasError = true;
  }
  if (!city) {
    setFieldError("custCity", "اختر المحافظة");
    hasError = true;
  }
  if (address.length < 6) {
    setFieldError("custAddress", "يرجى كتابة العنوان بالتفصيل");
    hasError = true;
  }

  if (selectedPayment === "card") {
    const cardDigits = document.getElementById("cardNumber").value.replace(/\s/g, "");
    const cardExp = document.getElementById("cardExpiry").value.trim();
    const cardCvv = document.getElementById("cardCvv").value.trim();

    if (cardDigits.length < 16) {
      setFieldError("cardNumber", "أدخل رقم بطاقة مكوّن من 16 رقماً");
      hasError = true;
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExp)) {
      setFieldError("cardExpiry", "صيغة MM/YY");
      hasError = true;
    }
    if (!/^\d{3,4}$/.test(cardCvv)) {
      setFieldError("cardCvv", "3 أو 4 أرقام");
      hasError = true;
    }
  } else if (selectedPayment === "wallet") {
    const walletPhone = document.getElementById("walletPhone").value.trim();
    if (!/^01[0125]\d{8}$/.test(walletPhone)) {
      setFieldError("walletPhone", "أدخل رقم محفظة صحيحاً (11 رقم)");
      hasError = true;
    }
  }

  if (hasError) {
    errorEl.textContent = "يرجى مراجعة الحقول المحددة باللون الأحمر قبل تأكيد الطلب.";
    errorEl.classList.remove("hidden");
    return;
  }

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shippingCost = getEffectiveShippingCost(subtotal);
  const discount = activePromo ? Math.round(subtotal * activePromo.rate) : 0;
  const finalTotal = subtotal - discount + shippingCost;
  const orderNum = "RB-" + Math.floor(100000 + Math.random() * 900000);

  const paymentLabels = {
    card: "البطاقة الائتمانية / الخصم المباشر",
    cod: "الدفع عند الاستلام",
    wallet: "المحفظة الإلكترونية / فوري"
  };

  const shippingLabel =
    shippingType === "standard"
      ? "توصيل قياسي (3 - 5 أيام عمل) - مجاناً"
      : `توصيل سريع (24 ساعة) - ${shippingCost === 0 ? "مجاناً" : formatPrice(shippingCost)}`;

  document.getElementById("confirmOrderNumber").textContent = `رقم الطلب: #${orderNum}`;
  document.getElementById("confirmSummaryBox").innerHTML = `
    <div><strong>العميل:</strong> ${escapeHtml(name)} (${escapeHtml(phone)})</div>
    <div><strong>العنوان:</strong> ${escapeHtml(city)} - ${escapeHtml(address)}</div>
    <div><strong>طريقة التوصيل:</strong> ${escapeHtml(shippingLabel)}</div>
    <div><strong>طريقة الدفع:</strong> ${escapeHtml(paymentLabels[selectedPayment])}</div>
    ${discount > 0 ? `<div><strong>الخصم المطبق:</strong> -${formatPrice(discount)} (${escapeHtml(activePromo.code)})</div>` : ""}
    <div><strong>الإجمالي النهائي:</strong> ${formatPrice(finalTotal)}</div>
  `;

  document.getElementById("confirmItemsList").innerHTML = `
    <strong>المنتجات المطلوبة:</strong>
    ${cart
      .map(
        item => `
      <div class="confirm-item-row">
        <span>${escapeHtml(item.name)} (${escapeHtml(item.size)} • ${escapeHtml(item.color)}) × ${item.qty}</span>
        <strong>${formatPrice(item.price * item.qty)}</strong>
      </div>
    `
      )
      .join("")}
  `;

  // Clear cart once order is confirmed
  cart = [];
  activePromo = null;
  shippingType = "standard";
  saveToStorage(STORAGE_KEYS.CART, cart);
  document.getElementById("promoInput").value = "";
  document.getElementById("promoMsg").textContent = "";
  updateCartUI();

  document.getElementById("checkoutView").classList.add("hidden");
  document.getElementById("confirmationView").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function finishAndReturn() {
  selectShipping("standard");
  returnToStore();
}

/* Utilities */
function copyAnnouncementCode(code) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).catch(() => {});
  }
  showToast(`تم نسخ كود الخصم ${code} بنجاح!`);
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  document.getElementById("toastMessage").textContent = msg;
  toast.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeAdminModal();
    closeProductModal();
    closeOverlays();
  }
});

/* Store Owner Admin Dashboard */
function updateOwnerModeUI() {
  const navBtn = document.getElementById("ownerPanelBtn");
  const toggle = document.getElementById("ownerQuickEditToggle");
  if (navBtn) navBtn.classList.toggle("owner-active", ownerQuickMode);
  if (toggle) toggle.checked = ownerQuickMode;
}

function toggleOwnerQuickMode(enabled) {
  ownerQuickMode = Boolean(enabled);
  saveToStorage(STORAGE_KEYS.OWNER_QUICK, ownerQuickMode);
  updateOwnerModeUI();
  renderProducts();
  if (activeModalProduct) {
    renderProductModalContent();
  }
  showToast(
    ownerQuickMode
      ? "تم تفعيل أزرار التعديل السريع على المنتجات"
      : "تم إخفاء أزرار التعديل السريع"
  );
}

function openAdminModal() {
  closeOverlays();
  closeProductModal();
  adminView = "list";
  adminDraft = null;
  updateOwnerModeUI();
  renderAdminContent();
  document.getElementById("adminModal").classList.add("open");
  updateBodyScroll();
}

function openAdminEditor(productId) {
  closeOverlays();
  closeProductModal();
  const product = products.find(p => p.id === productId);
  if (!product) {
    openAdminModal();
    return;
  }
  adminDraft = {
    isNew: false,
    id: product.id,
    name: product.name,
    category: product.category,
    price: product.price,
    oldPrice: product.oldPrice || "",
    stockText: product.stockText,
    fabric: product.fabric,
    care: product.care,
    desc: product.desc,
    sizesText: product.sizes.join("، "),
    images: [...getProductImages(product)]
  };
  adminView = "edit";
  updateOwnerModeUI();
  renderAdminContent();
  document.getElementById("adminModal").classList.add("open");
  updateBodyScroll();
}

function startAddNewProduct() {
  adminDraft = {
    isNew: true,
    id: Date.now(),
    name: "",
    category: "women",
    price: 650,
    oldPrice: "",
    stockText: "جديد التشكيلة",
    fabric: "قطن مصري 100%",
    care: "غسيل آلي 30°م",
    desc: "تصميم عصري مريح من أجود الخامات القطنية المختارة بعناية.",
    sizesText: DEFAULT_SIZE_GUIDES.women.map(g => g.size).join("، "),
    images: []
  };
  adminView = "edit";
  renderAdminContent();
}

function closeAdminModal() {
  const modal = document.getElementById("adminModal");
  if (!modal || !modal.classList.contains("open")) return;
  modal.classList.remove("open");
  adminDraft = null;
  updateBodyScroll();
}

function handleAdminBackdropClick(event) {
  if (event.target.id === "adminModal") {
    closeAdminModal();
  }
}

function switchAdminView(view) {
  adminView = view;
  if (view === "list") adminDraft = null;
  renderAdminContent();
}

function updateAdminTabsUI() {
  const listTab = document.getElementById("adminTabList");
  const addTab = document.getElementById("adminTabAdd");
  if (listTab) {
    listTab.classList.toggle("active", adminView === "list" || (adminView === "edit" && !adminDraft?.isNew));
  }
  if (addTab) {
    addTab.classList.toggle("active", adminView === "edit" && Boolean(adminDraft?.isNew));
  }
}

function renderAdminContent() {
  updateAdminTabsUI();
  const container = document.getElementById("adminDynamicContent");
  if (!container) return;

  if (adminView === "edit" && adminDraft) {
    renderAdminEditor(container);
  } else {
    renderAdminProductList(container);
  }
}

function renderAdminProductList(container) {
  const q = adminSearchQuery.trim().toLowerCase();
  const list = products.filter(p => {
    const matchesCat = adminCategoryFilter === "all" || p.category === adminCategoryFilter;
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const rowsHtml =
    list.length === 0
      ? `<div class="empty-state" style="padding:2rem 1rem;">
           <div class="empty-icon">📦</div>
           <h3>لا توجد منتجات مطابقة</h3>
           <p>جرّب تغيير كلمة البحث أو إضافة منتج جديد.</p>
         </div>`
      : list
          .map(p => {
            const imgs = getProductImages(p);
            const discount = getDiscountPercent(p);
            return `
              <div class="admin-product-row">
                <img class="admin-row-thumb" src="${sanitizeImageSrc(p.image)}" alt="${escapeHtml(p.name)}" />
                <div class="admin-row-info">
                  <h4>${escapeHtml(p.name)}</h4>
                  <div class="admin-row-meta">
                    <span>${escapeHtml(p.categoryLabel)}</span>
                    <span>•</span>
                    <span>${imgs.length} ${imgs.length === 1 ? "صورة" : "صور"}</span>
                    ${discount > 0 ? `<span>• خصم ${discount}%</span>` : ""}
                  </div>
                </div>
                <div class="admin-inline-prices">
                  <div class="admin-price-field">
                    <label for="quickPrice-${p.id}">السعر (ج.م)</label>
                    <input type="number" min="1" step="1" id="quickPrice-${p.id}" value="${p.price}" />
                  </div>
                  <div class="admin-price-field">
                    <label for="quickOldPrice-${p.id}">قبل الخصم</label>
                    <input type="number" min="0" step="1" id="quickOldPrice-${p.id}" value="${p.oldPrice || ""}" placeholder="اختياري" />
                  </div>
                  <button type="button" class="admin-btn-primary" onclick="saveInlinePrice(${p.id})">حفظ السعر</button>
                </div>
                <div class="admin-row-actions">
                  <button type="button" class="admin-btn-secondary" onclick="openAdminEditor(${p.id})">تعديل الصور والبيانات</button>
                  <button type="button" class="admin-btn-danger" onclick="deleteAdminProduct(${p.id})" title="حذف المنتج">حذف</button>
                </div>
              </div>
            `;
          })
          .join("");

  container.innerHTML = `
    <div class="admin-filter-row">
      <input
        type="search"
        class="admin-search-input"
        placeholder="ابحث باسم المنتج أو الكود..."
        value="${escapeHtml(adminSearchQuery)}"
        oninput="adminSearchQuery = this.value; renderAdminProductList(document.getElementById('adminDynamicContent'))"
      />
      <select
        class="sort-select"
        aria-label="تصفية حسب القسم"
        onchange="adminCategoryFilter = this.value; renderAdminProductList(document.getElementById('adminDynamicContent'))"
      >
        <option value="all" ${adminCategoryFilter === "all" ? "selected" : ""}>كل الأقسام (${products.length})</option>
        <option value="men" ${adminCategoryFilter === "men" ? "selected" : ""}>رجالي</option>
        <option value="women" ${adminCategoryFilter === "women" ? "selected" : ""}>نسائي</option>
        <option value="kids" ${adminCategoryFilter === "kids" ? "selected" : ""}>أطفال</option>
      </select>
    </div>
    <div class="admin-product-list">${rowsHtml}</div>
  `;
}

function saveInlinePrice(productId) {
  const priceInput = document.getElementById(`quickPrice-${productId}`);
  const oldPriceInput = document.getElementById(`quickOldPrice-${productId}`);
  if (!priceInput) return;

  const newPrice = Number(priceInput.value);
  const newOldPrice = Number(oldPriceInput?.value);

  if (!Number.isFinite(newPrice) || newPrice <= 0) {
    showToast("يرجى إدخال سعر صحيح أكبر من صفر");
    priceInput.focus();
    return;
  }

  const idx = products.findIndex(p => p.id === productId);
  if (idx < 0) return;

  products[idx].price = Math.round(newPrice);
  products[idx].oldPrice =
    Number.isFinite(newOldPrice) && newOldPrice > products[idx].price ? Math.round(newOldPrice) : null;

  if (persistProducts()) {
    showToast(`تم تحديث سعر "${products[idx].name}" بنجاح`);
    renderAdminContent();
  }
}

function deleteAdminProduct(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  if (products.length <= 1) {
    showToast("يجب أن يحتوي المتجر على منتج واحد على الأقل");
    return;
  }
  if (!confirm(`هل تريد حذف "${product.name}" من المتجر؟`)) return;

  products = products.filter(p => p.id !== productId);
  wishlist = wishlist.filter(id => id !== productId);
  saveToStorage(STORAGE_KEYS.WISHLIST, wishlist);

  if (persistProducts()) {
    showToast(`تم حذف "${product.name}"`);
    renderAdminContent();
  }
}

function renderAdminEditor(container) {
  const d = adminDraft;
  const previewSrc = sanitizeImageSrc(d.images[0]);
  const priceNum = Number(d.price) || 0;
  const oldPriceNum = Number(d.oldPrice) || 0;
  const discountPct =
    priceNum > 0 && oldPriceNum > priceNum ? Math.round(((oldPriceNum - priceNum) / oldPriceNum) * 100) : 0;

  const galleryHtml =
    d.images.length === 0
      ? `<p style="font-size:0.82rem; color:var(--muted);">لم تتم إضافة صور بعد — ارفع صورة من جهازك أو أضف رابط صورة.</p>`
      : `<div class="admin-gallery-grid">
          ${d.images
            .map(
              (img, idx) => `
              <div class="admin-gallery-item ${idx === 0 ? "is-main" : ""}">
                <img src="${sanitizeImageSrc(img)}" alt="صورة ${idx + 1}" />
                <div class="admin-gallery-item-actions">
                  ${
                    idx === 0
                      ? `<button type="button" class="main-tag" disabled>رئيسية</button>`
                      : `<button type="button" onclick="setDraftMainImage(${idx})">تعيين كرئيسية</button>`
                  }
                  <button type="button" class="remove-img" onclick="removeDraftImage(${idx})">حذف</button>
                </div>
              </div>
            `
            )
            .join("")}
        </div>`;

  container.innerHTML = `
    <div class="admin-editor-topbar">
      <h3>${d.isNew ? "إضافة منتج جديد" : `تعديل: ${escapeHtml(d.name)}`}</h3>
      <button type="button" class="admin-btn-secondary" onclick="switchAdminView('list')">→ العودة لقائمة المنتجات</button>
    </div>

    <div class="admin-editor-grid">
      <div class="admin-image-panel">
        <div class="admin-preview-wrap">
          <img id="adminMainPreview" src="${previewSrc}" alt="${escapeHtml(d.name || "معاينة الصورة")}" />
        </div>

        <div class="admin-upload-row">
          <label class="upload-btn-label">
            📷 تغيير الصورة الرئيسية
            <input type="file" accept="image/*" class="hidden" onchange="handleAdminImageUpload(event, true)" />
          </label>
          <label class="upload-btn-label secondary">
            ➕ إضافة صور إضافية
            <input type="file" accept="image/*" multiple class="hidden" onchange="handleAdminImageUpload(event, false)" />
          </label>
        </div>

        <div>
          <label style="display:block; font-size:0.8rem; font-weight:700; margin-bottom:0.35rem; color:var(--muted);">أو إضافة / تغيير عبر رابط أو مسار الصورة:</label>
          <div class="admin-url-row">
            <input type="text" id="adminImageUrlInput" placeholder="https://... أو images/name.jpg" />
            <button type="button" class="admin-btn-primary" onclick="addDraftImageFromUrl(true)">كرئيسية</button>
            <button type="button" class="admin-btn-secondary" onclick="addDraftImageFromUrl(false)">+ للمعرض</button>
          </div>
        </div>

        <div class="admin-gallery-section">
          <h4>صور المنتج (${d.images.length})</h4>
          ${galleryHtml}
        </div>
      </div>

      <form class="admin-form-panel" onsubmit="saveAdminProduct(event)">
        <div class="admin-form-grid">
          <div class="admin-field full">
            <label for="editProdName">اسم المنتج *</label>
            <input id="editProdName" type="text" required value="${escapeHtml(d.name)}" oninput="adminDraft.name = this.value" placeholder="مثال: قميص كتان ربيعي" />
          </div>

          <div class="admin-field">
            <label for="editProdCategory">القسم *</label>
            <select id="editProdCategory" onchange="handleDraftCategoryChange(this.value)">
              <option value="men" ${d.category === "men" ? "selected" : ""}>رجالي</option>
              <option value="women" ${d.category === "women" ? "selected" : ""}>نسائي</option>
              <option value="kids" ${d.category === "kids" ? "selected" : ""}>أطفال</option>
            </select>
          </div>

          <div class="admin-field">
            <label for="editProdStock">حالة التوفر / الشارة</label>
            <input id="editProdStock" type="text" value="${escapeHtml(d.stockText)}" oninput="adminDraft.stockText = this.value" placeholder="متوفر في المخزون" />
          </div>

          <div class="admin-field">
            <label for="editProdPrice">السعر الحالي (ج.م) *</label>
            <input id="editProdPrice" type="number" min="1" step="1" required value="${escapeHtml(d.price)}" oninput="adminDraft.price = this.value; updateAdminDiscountPreview()" />
          </div>

          <div class="admin-field">
            <label for="editProdOldPrice">السعر قبل الخصم (اختياري)</label>
            <input id="editProdOldPrice" type="number" min="0" step="1" value="${escapeHtml(d.oldPrice)}" oninput="adminDraft.oldPrice = this.value; updateAdminDiscountPreview()" placeholder="مثال: 850" />
          </div>

          <div class="admin-field full">
            <div class="admin-discount-preview" id="adminDiscountPreview">
              ${
                discountPct > 0
                  ? `سيظهر خصم ${discountPct}% على بطاقة المنتج (${formatPrice(oldPriceNum)} ← ${formatPrice(priceNum)})`
                  : "أدخل سعراً قبل الخصم أعلى من السعر الحالي لإظهار نسبة الخصم."
              }
            </div>
          </div>

          <div class="admin-field">
            <label for="editProdFabric">الخامة</label>
            <input id="editProdFabric" type="text" value="${escapeHtml(d.fabric)}" oninput="adminDraft.fabric = this.value" />
          </div>

          <div class="admin-field">
            <label for="editProdSizes">المقاسات المتاحة (افصل بينها بفاصلة)</label>
            <input id="editProdSizes" type="text" value="${escapeHtml(d.sizesText)}" oninput="adminDraft.sizesText = this.value" />
          </div>

          <div class="admin-field full">
            <label for="editProdDesc">وصف المنتج</label>
            <textarea id="editProdDesc" rows="3" oninput="adminDraft.desc = this.value">${escapeHtml(d.desc)}</textarea>
          </div>
        </div>

        <div class="admin-form-footer">
          <button type="button" class="admin-btn-secondary" onclick="switchAdminView('list')">إلغاء</button>
          <button type="submit" class="admin-btn-primary">${d.isNew ? "إضافة المنتج للمتجر" : "حفظ التعديلات"}</button>
        </div>
      </form>
    </div>
  `;
}

function handleDraftCategoryChange(cat) {
  if (!adminDraft) return;
  const prevCat = adminDraft.category;
  adminDraft.category = cat;
  if (adminDraft.isNew && DEFAULT_SIZE_GUIDES[cat]) {
    const prevDefaults = (DEFAULT_SIZE_GUIDES[prevCat] || []).map(g => g.size).join("، ");
    if (!adminDraft.sizesText || adminDraft.sizesText === prevDefaults) {
      adminDraft.sizesText = DEFAULT_SIZE_GUIDES[cat].map(g => g.size).join("، ");
      const sizesInput = document.getElementById("editProdSizes");
      if (sizesInput) sizesInput.value = adminDraft.sizesText;
    }
  }
}

function updateAdminDiscountPreview() {
  if (!adminDraft) return;
  const el = document.getElementById("adminDiscountPreview");
  if (!el) return;
  const priceNum = Number(adminDraft.price) || 0;
  const oldPriceNum = Number(adminDraft.oldPrice) || 0;
  if (priceNum > 0 && oldPriceNum > priceNum) {
    const pct = Math.round(((oldPriceNum - priceNum) / oldPriceNum) * 100);
    el.textContent = `سيظهر خصم ${pct}% على بطاقة المنتج (${formatPrice(oldPriceNum)} ← ${formatPrice(priceNum)})`;
  } else {
    el.textContent = "أدخل سعراً قبل الخصم أعلى من السعر الحالي لإظهار نسبة الخصم.";
  }
}

function compressImageFile(file, maxDimension = 900, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read_error"));
    reader.onload = () => {
      const dataUrl = reader.result;
      if (typeof dataUrl !== "string") {
        reject(new Error("invalid_data"));
        return;
      }
      if (file.type === "image/svg+xml" || dataUrl.length < 90000) {
        resolve(dataUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

async function handleAdminImageUpload(event, replaceMain) {
  if (!adminDraft) return;
  const files = Array.from(event.target.files || []);
  event.target.value = "";
  if (files.length === 0) return;

  let added = 0;
  for (const file of files) {
    if (!file.type.startsWith("image/")) continue;
    try {
      const compressed = await compressImageFile(file);
      if (replaceMain && added === 0) {
        if (adminDraft.images.length === 0) {
          adminDraft.images.push(compressed);
        } else {
          adminDraft.images[0] = compressed;
        }
      } else if (!adminDraft.images.includes(compressed)) {
        adminDraft.images.push(compressed);
      }
      added++;
    } catch {
      showToast("تعذر قراءة إحدى الصور المختارة");
    }
  }

  if (added > 0) {
    renderAdminContent();
    showToast(replaceMain ? "تم تحديث الصورة الرئيسية" : `تمت إضافة ${added} ${added === 1 ? "صورة" : "صور"}`);
  }
}

function addDraftImageFromUrl(asMain) {
  if (!adminDraft) return;
  const input = document.getElementById("adminImageUrlInput");
  if (!input) return;
  const raw = input.value.trim();
  if (!raw) {
    showToast("أدخل رابط أو مسار الصورة أولاً");
    input.focus();
    return;
  }
  const safe = sanitizeImageSrc(raw);
  if (safe === DEFAULT_IMAGE_PLACEHOLDER) {
    showToast("الرابط غير صالح — استخدم رابط http/https أو مسار داخل images/");
    return;
  }

  if (asMain) {
    adminDraft.images = [raw, ...adminDraft.images.filter(i => i !== raw)];
    showToast("تم تعيين الصورة كصورة رئيسية");
  } else if (!adminDraft.images.includes(raw)) {
    adminDraft.images.push(raw);
    showToast("تمت إضافة الصورة إلى معرض المنتج");
  }
  renderAdminContent();
}

function setDraftMainImage(index) {
  if (!adminDraft || index <= 0 || index >= adminDraft.images.length) return;
  const [chosen] = adminDraft.images.splice(index, 1);
  adminDraft.images.unshift(chosen);
  renderAdminContent();
  showToast("تم تعيين الصورة المختارة كصورة رئيسية");
}

function removeDraftImage(index) {
  if (!adminDraft || index < 0 || index >= adminDraft.images.length) return;
  adminDraft.images.splice(index, 1);
  renderAdminContent();
}

function saveAdminProduct(event) {
  event.preventDefault();
  if (!adminDraft) return;

  const name = adminDraft.name.trim();
  const price = Number(adminDraft.price);
  const oldPrice = Number(adminDraft.oldPrice);

  if (!name) {
    showToast("يرجى إدخال اسم المنتج");
    return;
  }
  if (!Number.isFinite(price) || price <= 0) {
    showToast("يرجى إدخال سعر صحيح أكبر من صفر");
    return;
  }
  if (adminDraft.images.length === 0) {
    showToast("يرجى اختيار صورة واحدة على الأقل للمنتج");
    return;
  }

  const parsedSizes = adminDraft.sizesText
    .split(/[،,]/)
    .map(s => s.trim())
    .filter(Boolean);

  const existingIndex = products.findIndex(p => p.id === adminDraft.id);
  const existing = existingIndex >= 0 ? products[existingIndex] : null;

  const updated = normalizeProduct(
    {
      ...(existing || {}),
      id: adminDraft.id,
      name,
      category: adminDraft.category,
      price: Math.round(price),
      oldPrice: Number.isFinite(oldPrice) && oldPrice > price ? Math.round(oldPrice) : null,
      stockText: adminDraft.stockText.trim() || "متوفر في المخزون",
      fabric: adminDraft.fabric.trim() || "قطن مصري 100%",
      care: adminDraft.care.trim() || "غسيل آلي 30°م",
      desc: adminDraft.desc.trim() || "تصميم عصري مريح من أجود الخامات القطنية.",
      image: adminDraft.images[0],
      gallery: adminDraft.images.slice(1),
      sizes: parsedSizes.length > 0 ? parsedSizes : undefined
    },
    products.length
  );

  if (existingIndex >= 0) {
    products[existingIndex] = updated;
  } else {
    products.unshift(updated);
  }

  if (persistProducts()) {
    showToast(adminDraft.isNew ? `تمت إضافة "${updated.name}" للمتجر` : `تم حفظ تعديلات "${updated.name}"`);
    switchAdminView("list");
  }
}

function copyProductsForPublish() {
  const snippet = `const DEFAULT_PRODUCTS = ${JSON.stringify(products, null, 2)};`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(snippet)
      .then(() => {
        showToast("تم نسخ كود المنتجات — استبدل به DEFAULT_PRODUCTS داخل js/app.js");
      })
      .catch(() => {
        exportCatalogJson();
      });
  } else {
    exportCatalogJson();
  }
}

function exportCatalogJson() {
  const blob = new Blob([JSON.stringify(products, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "alrabea-products.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast("تم تصدير ملف بيانات المنتجات بنجاح");
}

function importCatalogJson(event) {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      if (!Array.isArray(parsed) || parsed.length === 0) {
        showToast("ملف JSON غير صالح أو فارغ");
        return;
      }
      products = parsed.map((p, idx) => normalizeProduct(p, idx));
      if (persistProducts()) {
        showToast(`تم استيراد ${products.length} منتجاً بنجاح`);
        switchAdminView("list");
      }
    } catch {
      showToast("تعذر قراءة ملف JSON — تأكد من صحة الملف");
    }
  };
  reader.readAsText(file);
}

function resetCatalogToDefaults() {
  if (!confirm("هل تريد استعادة جميع المنتجات والأسعار والصور الافتراضية؟ سيتم إلغاء التعديلات المحفوظة.")) {
    return;
  }
  products = DEFAULT_PRODUCTS.map((p, idx) => normalizeProduct(p, idx));
  try {
    localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
  } catch {
    // Ignore storage error
  }
  syncWishlistWithProducts();
  syncCartWithProducts();
  syncHeroCollage();
  renderProducts();
  switchAdminView("list");
  showToast("تمت استعادة الكتالوج الافتراضي");
}

// Initialize Storefront
updateOwnerModeUI();
syncHeroCollage();
renderProducts();
updateCartUI();
