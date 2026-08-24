import { defaultSettings } from "@/hooks/use-site-settings";

type Json = Record<string, any> | any[] | string | number | boolean | null;

const STORE_PREFIX = "lucerne_static_demo_v3_";
const productImage = (id: number) => `/lucerne/products/product-${String(id).padStart(2, "0")}.jpg`;

const categories = [
  { id: 1, name: "Dresses", nameAr: "فساتين", slug: "dresses", image: productImage(1), showOnHome: true, sizeGuide: "clothes" },
  { id: 2, name: "Clothes", nameAr: "ملابس", slug: "clothes", image: productImage(5), showOnHome: true, sizeGuide: "clothes" },
  { id: 3, name: "Shoes", nameAr: "أحذية", slug: "shoes", image: productImage(11), showOnHome: true, sizeGuide: "shoes" },
  { id: 4, name: "Bags", nameAr: "حقائب", slug: "bags", image: productImage(15), showOnHome: true, sizeGuide: "none" },
  { id: 5, name: "Accessories", nameAr: "إكسسوارات", slug: "accessories", image: productImage(17), showOnHome: true, sizeGuide: "none" },
];

const subcategories = [
  { id: 1, categoryId: 1, name: "Evening Dresses", nameAr: "فساتين سهرة", slug: "evening-dresses", image: productImage(3), isActive: true, showOnHome: true },
  { id: 2, categoryId: 1, name: "Everyday Dresses", nameAr: "فساتين يومية", slug: "everyday-dresses", image: productImage(4), isActive: true, showOnHome: true },
  { id: 3, categoryId: 2, name: "Tops", nameAr: "قمصان وبلوزات", slug: "tops", image: productImage(5), isActive: true, showOnHome: true },
  { id: 4, categoryId: 2, name: "Jackets", nameAr: "جاكيتات", slug: "jackets", image: productImage(7), isActive: true, showOnHome: true },
  { id: 5, categoryId: 2, name: "Trousers and Skirts", nameAr: "بناطيل وتنانير", slug: "bottoms", image: productImage(8), isActive: true, showOnHome: true },
  { id: 6, categoryId: 3, name: "Heels", nameAr: "كعب", slug: "heels", image: productImage(11), isActive: true, showOnHome: true },
  { id: 7, categoryId: 3, name: "Casual Shoes", nameAr: "أحذية يومية", slug: "casual-shoes", image: productImage(13), isActive: true, showOnHome: true },
  { id: 8, categoryId: 4, name: "Handbags", nameAr: "حقائب يد", slug: "handbags", image: productImage(15), isActive: true, showOnHome: true },
  { id: 9, categoryId: 5, name: "Belts and Watches", nameAr: "أحزمة وساعات", slug: "belts-watches", image: productImage(17), isActive: true, showOnHome: true },
];

const PRODUCT_DATA = [
  ["فستان أسود كلاسيكي", "Classic Black Midi Dress", 1, 2, "أسود", "#171717", 329],
  ["فستان ساتان زمردي", "Emerald Satin Maxi Dress", 1, 1, "زمردي", "#176B55", 459],
  ["فستان سهرة خمري", "Burgundy Evening Dress", 1, 1, "خمري", "#6A1E2C", 489],
  ["فستان كتان بيج", "Beige Linen Dress", 1, 2, "بيج", "#C9B79C", 279],
  ["قميص أبيض كلاسيكي", "Classic White Blouse", 2, 3, "أبيض", "#F5F3EE", 189],
  ["بلوزة ساتان وردية", "Dusty Rose Satin Blouse", 2, 3, "وردي", "#C9878D", 219],
  ["بليزر كحلي", "Navy Tailored Blazer", 2, 4, "كحلي", "#1E2C4A", 379],
  ["بنطال أسود واسع", "Black Wide-Leg Trousers", 2, 5, "أسود", "#171717", 239],
  ["تنورة ميدي كريمية", "Cream Pleated Midi Skirt", 2, 5, "كريمي", "#E5D7C1", 229],
  ["طقم نسائي بيج", "Beige Tailored Set", 2, 4, "بيج", "#C5AE8C", 499],
  ["حذاء كعب أسود", "Black Leather Pumps", 3, 6, "أسود", "#171717", 299],
  ["حذاء كعب بيج", "Nude Slingback Heels", 3, 6, "بيج", "#D2B39A", 289],
  ["سنيكرز أبيض", "Minimal White Sneakers", 3, 7, "أبيض", "#F4F4F2", 259],
  ["لوفر جلد بني", "Brown Leather Loafers", 3, 7, "بني", "#70442D", 319],
  ["حقيبة يد سوداء", "Black Structured Handbag", 4, 8, "أسود", "#171717", 349],
  ["حقيبة كتف كراميل", "Caramel Shoulder Bag", 4, 8, "كراميل", "#A8663A", 329],
  ["حزام جلد بني", "Brown Leather Belt", 5, 9, "بني", "#70442D", 129],
  ["ساعة ذهبية ناعمة", "Minimal Gold Watch", 5, 9, "ذهبي", "#C7A250", 389],
] as const;

const initialProducts = PRODUCT_DATA.map((entry, index) => {
  const id = index + 1;
  const [name, english, categoryId, subcategoryId, color, colorCode, price] = entry;
  const shoe = categoryId === 3;
  const sized = categoryId <= 3;
  const sizes = shoe ? ["36", "37", "38", "39", "40"] : sized ? ["S", "M", "L", "XL"] : ["One Size"];
  const sizeInventory = Object.fromEntries(sizes.map((size, i) => [size, 3 + ((id + i) % 5)]));
  const stockQuantity = Object.values(sizeInventory).reduce((sum, value) => sum + value, 0);
  const image = productImage(id);
  return {
    id,
    name,
    nameEn: english,
    description: `قطعة مختارة بعناية من لوسيرن، بتفاصيل راقية وخامات مريحة تناسب إطلالتك اليومية والمناسبات. ${english}.`,
    price: String(price),
    costPrice: String(Math.round(price * 0.52)),
    discountPrice: id % 6 === 0 ? String(Math.round(price * 0.8)) : null,
    mainImage: image,
    images: [image],
    categoryId,
    subcategoryId,
    subcategoryIds: [subcategoryId],
    brand: "Lucerne",
    barcode: `LCN-${String(id).padStart(5, "0")}`,
    sizes,
    colors: [color],
    sizeInventory,
    colorVariants: [{
      name: color,
      colorCode,
      mainImage: image,
      images: [image],
      sizes,
      sizeInventory,
      colorTags: [color],
      barcode: `LCN-${String(id).padStart(5, "0")}`,
      media: [{ type: "image", url: image, isPrimary: true }],
    }],
    videoUrl: null,
    stockQuantity,
    isFeatured: id <= 8,
    isNewArrival: id >= 7 && id <= 14,
    isBestSeller: [1, 2, 5, 11, 15, 16].includes(id),
    createdAt: new Date(Date.now() - id * 86400000).toISOString(),
  };
});

const adminUser = {
  id: 1,
  email: "admin@lucerne.ps",
  role: "admin",
  fullName: "مديرة لوسيرن",
  phone: "0597314193",
  address: "رام الله، طلعة ضراغمة",
  isVerified: true,
  isBlocked: false,
  points: 850,
  credit: "120",
  createdAt: "2025-01-10T09:00:00.000Z",
};

const initialUsers = [
  adminUser,
  { id: 2, email: "sara@example.com", role: "customer", fullName: "سارة خالد", phone: "0599001122", address: "رام الله", isVerified: true, isBlocked: false, points: 280, credit: "25", createdAt: "2025-09-12T10:00:00.000Z" },
  { id: 3, email: "lina@example.com", role: "customer", fullName: "لينا عوض", phone: "0568554433", address: "نابلس", isVerified: true, isBlocked: false, points: 145, credit: "0", createdAt: "2025-11-18T12:30:00.000Z" },
  { id: 4, email: "maya@example.com", role: "customer", fullName: "مايا سمير", phone: "0597445566", address: "القدس", isVerified: true, isBlocked: false, points: 410, credit: "50", createdAt: "2026-02-03T15:00:00.000Z" },
];

const orderItem = (id: number, orderId: number, productId: number, quantity = 1) => {
  const product = initialProducts[productId - 1];
  return { id, orderId, productId, quantity, price: product.price, size: product.sizes[1] ?? product.sizes[0], color: product.colors[0], product, name: product.name, barcode: product.barcode };
};

const initialOrders = [
  { id: 1004, userId: 4, totalAmount: "648", shippingCost: "20", shippingRegion: "westBank", status: "Pending", paymentMethod: "Cash on delivery", fullName: "مايا سمير", phone: "0597445566", phone2: null, address: "شارع الإرسال", city: "رام الله", notes: "الاتصال قبل التوصيل", discountCode: null, discountAmount: "0", creditUsed: "0", createdAt: "2026-08-22T13:20:00.000Z", deliveredAt: null, items: [orderItem(8, 1004, 2), orderItem(9, 1004, 5)] },
  { id: 1003, userId: 2, totalAmount: "558", shippingCost: "20", shippingRegion: "westBank", status: "OnTheWay", paymentMethod: "Cash on delivery", fullName: "سارة خالد", phone: "0599001122", phone2: null, address: "الماصيون", city: "رام الله", notes: null, discountCode: "WELCOME10", discountAmount: "55", creditUsed: "0", createdAt: "2026-08-20T10:15:00.000Z", deliveredAt: null, items: [orderItem(6, 1003, 3), orderItem(7, 1003, 17)] },
  { id: 1002, userId: 3, totalAmount: "608", shippingCost: "20", shippingRegion: "westBank", status: "Delivered", paymentMethod: "card", fullName: "لينا عوض", phone: "0568554433", phone2: null, address: "رفيديا", city: "نابلس", notes: null, discountCode: null, discountAmount: "0", creditUsed: "0", createdAt: "2026-08-14T09:40:00.000Z", deliveredAt: "2026-08-17T14:00:00.000Z", items: [orderItem(4, 1002, 7), orderItem(5, 1002, 9)] },
  { id: 1001, userId: 2, totalAmount: "698", shippingCost: "20", shippingRegion: "westBank", status: "Delivered", paymentMethod: "Cash on delivery", fullName: "سارة خالد", phone: "0599001122", phone2: null, address: "الطيرة", city: "رام الله", notes: null, discountCode: null, discountAmount: "0", creditUsed: "20", createdAt: "2026-07-28T16:10:00.000Z", deliveredAt: "2026-07-30T15:30:00.000Z", items: [orderItem(1, 1001, 1), orderItem(2, 1001, 16)] },
];

const initialPosOrders = [
  { id: 501, totalAmount: "518", subtotalAmount: "518", discountAmount: "0", paymentMethod: "cash", items: [{ productId: 11, name: initialProducts[10].name, barcode: initialProducts[10].barcode, quantity: 1, price: initialProducts[10].price, size: "38", color: "أسود" }, { productId: 6, name: initialProducts[5].name, barcode: initialProducts[5].barcode, quantity: 1, price: initialProducts[5].price, size: "M", color: "وردي" }], note: "شراء من الفرع", cashAmount: "518", cardAmount: "0", createdAt: "2026-08-23T12:20:00.000Z" },
  { id: 500, totalAmount: "678", subtotalAmount: "678", discountAmount: "0", paymentMethod: "card", items: [{ productId: 2, name: initialProducts[1].name, barcode: initialProducts[1].barcode, quantity: 1, price: initialProducts[1].price, size: "L", color: "زمردي" }, { productId: 6, name: initialProducts[5].name, barcode: initialProducts[5].barcode, quantity: 1, price: initialProducts[5].price, size: "S", color: "وردي" }], note: null, cashAmount: "0", cardAmount: "678", createdAt: "2026-08-21T16:45:00.000Z" },
];

const initialDiscounts = [
  { id: 1, code: "WELCOME10", discountPercent: 10, maxUses: 100, maxUsesPerUser: 1, usedCount: 14, expiresAt: "2027-01-01T00:00:00.000Z", isActive: true, categoryIds: null, subcategoryIds: null, createdAt: "2026-01-01T00:00:00.000Z" },
  { id: 2, code: "LUCERNE15", discountPercent: 15, maxUses: 50, maxUsesPerUser: 1, usedCount: 7, expiresAt: "2026-12-31T00:00:00.000Z", isActive: true, categoryIds: [1, 2], subcategoryIds: null, createdAt: "2026-06-01T00:00:00.000Z" },
];

const localSettings = {
  ...defaultSettings,
  home_hero_image: productImage(2),
  dresses_hero_image: productImage(3),
  clothes_hero_image: productImage(10),
  shoes_hero_image: productImage(12),
  sales_hero_image: productImage(6),
  category_circle_dresses: productImage(1),
  category_circle_clothes: productImage(7),
  category_circle_shoes: productImage(13),
  news_bar_enabled: "true",
  news_bar_text_ar: "توصيل لجميع مدن فلسطين — مجموعة لوسيرن الجديدة متوفرة الآن",
  news_bar_text_en: "Delivery across Palestine — the new Lucerne collection is here",
};

function readStore<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(STORE_PREFIX + key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeStore(key: string, value: unknown) {
  try { localStorage.setItem(STORE_PREFIX + key, JSON.stringify(value)); } catch {}
}

function json(data: Json, status = 200) {
  return Promise.resolve(new Response(status === 204 ? null : JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  }));
}

async function bodyOf(init?: RequestInit) {
  if (!init?.body || typeof init.body !== "string") return {};
  try { return JSON.parse(init.body); } catch { return {}; }
}

const getProducts = () => readStore("products", initialProducts);
const getOrders = () => readStore("orders", initialOrders);
const getUsers = () => readStore("users", initialUsers);
const getPosOrders = () => readStore("pos_orders", initialPosOrders);

function inventoryRows() {
  const products = getProducts();
  return categories.map((category) => {
    const list = products.filter((product: any) => product.categoryId === category.id);
    const sellingValue = list.reduce((sum: number, product: any) => sum + Number(product.price) * Number(product.stockQuantity || 0), 0);
    return {
      category_id: category.id,
      category: category.name,
      category_ar: category.nameAr,
      product_count: list.length,
      in_stock_count: list.filter((p: any) => p.stockQuantity > 0).length,
      out_of_stock_count: list.filter((p: any) => p.stockQuantity <= 0).length,
      total_units: list.reduce((sum: number, product: any) => sum + Number(product.stockQuantity || 0), 0),
      total_selling_value: sellingValue.toFixed(2),
      paid_up_capital: (sellingValue * 0.5).toFixed(2),
      avg_price: list.length ? (list.reduce((sum: number, product: any) => sum + Number(product.price), 0) / list.length).toFixed(2) : "0",
    };
  });
}

function analytics() {
  const websiteMonthly = [
    { month: "2026-05", revenue: "5480", order_count: 14 },
    { month: "2026-06", revenue: "6240", order_count: 18 },
    { month: "2026-07", revenue: "7130", order_count: 21 },
    { month: "2026-08", revenue: "8390", order_count: 25 },
  ];
  const posMonthly = [
    { month: "2026-05", revenue: "4200", order_count: 22 },
    { month: "2026-06", revenue: "4780", order_count: 25 },
    { month: "2026-07", revenue: "5660", order_count: 29 },
    { month: "2026-08", revenue: "6920", order_count: 34 },
  ];
  const webRevenue = categories.map((c, i) => ({ category: c.name, category_ar: c.nameAr, revenue: String(4200 - i * 480) }));
  const posRevenue = categories.map((c, i) => ({ category: c.name, category_ar: c.nameAr, revenue: String(3500 - i * 360) }));
  return {
    websiteTotal: 27240,
    posTotal: 21560,
    websiteMonthly,
    posMonthly,
    websiteCategoryRevenue: webRevenue,
    posCategoryRevenue: posRevenue,
    websitePaymentBreakdown: [{ payment_type: "cash", revenue: "16100" }, { payment_type: "card", revenue: "11140" }],
    posPaymentBreakdown: { cash: 12800, card: 8760 },
    paymentByCategory: categories.map((c, i) => ({ category: c.name, category_ar: c.nameAr, cash: 3100 - i * 250, card: 2100 - i * 160 })),
    posCategoryPayment: categories.map((c, i) => ({ category: c.name, category_ar: c.nameAr, cash: 2600 - i * 210, card: 1700 - i * 120 })),
    ordersByRegion: [{ region: "westBank", order_count: 38 }, { region: "jerusalem", order_count: 9 }, { region: "interior", order_count: 5 }],
    ordersByCity: [{ city: "رام الله", order_count: 21 }, { city: "نابلس", order_count: 12 }, { city: "القدس", order_count: 9 }, { city: "الخليل", order_count: 7 }],
  };
}

function categoryReport(categoryId: number) {
  const category = categories.find((c) => c.id === categoryId) ?? categories[0];
  const products = getProducts().filter((p: any) => p.categoryId === category.id);
  const inv = inventoryRows().find((row) => row.category_id === category.id)!;
  const series = ["2026-05", "2026-06", "2026-07", "2026-08"];
  const paymentSeries = (multiplier: number) => series.map((period, i) => ({ period, revenue: 430 * multiplier + i * 95 }));
  const weekly = ["2026-08-03", "2026-08-10", "2026-08-17", "2026-08-24"];
  const weeklySeries = (multiplier: number) => weekly.map((period, i) => ({ period, revenue: 150 * multiplier + i * 42 }));
  return {
    category: { id: category.id, name: category.name, nameAr: category.nameAr, image: category.image },
    capital: { productCount: inv.product_count, inStockCount: inv.in_stock_count, outOfStockCount: inv.out_of_stock_count, totalUnits: inv.total_units, avgPrice: Number(inv.avg_price), sellingValue: Number(inv.total_selling_value), paidUpCapital: Number(inv.paid_up_capital) },
    website: { revenue: 5400, units: 32, orderCount: 24, cash: 3200, card: 2200 },
    pos: { revenue: 4600, units: 29, orderCount: 26, cash: 2750, card: 1850 },
    subcategories: subcategories.filter((s) => s.categoryId === category.id).map((s) => ({ ...s, productCount: products.filter((p: any) => p.subcategoryId === s.id).length, websiteRevenue: 2400, websiteUnits: 15, posRevenue: 1900, posUnits: 12, totalRevenue: 4300 })),
    bestSellers: products.slice(0, 4).map((p: any, i: number) => ({ id: p.id, name: p.name, image: p.mainImage, webUnits: 8 - i, webRevenue: (8 - i) * Number(p.price), posUnits: 6 - i, posRevenue: (6 - i) * Number(p.price), totalUnits: 14 - i * 2, totalRevenue: (14 - i * 2) * Number(p.price) })),
    monthly: { website: series.map((month, i) => ({ month, revenue: String(940 + i * 180) })), pos: series.map((month, i) => ({ month, revenue: String(790 + i * 140) })) },
    daily: { website: weekly.map((day, i) => ({ day, revenue: String(260 + i * 52) })), pos: weekly.map((day, i) => ({ day, revenue: String(210 + i * 46) })) },
    monthlyPayment: { websiteCash: paymentSeries(1), websiteCard: paymentSeries(0.7), posCash: paymentSeries(0.85), posCard: paymentSeries(0.55) },
    weeklyPayment: { websiteCash: weeklySeries(1), websiteCard: weeklySeries(0.7), posCash: weeklySeries(0.85), posCard: weeklySeries(0.55) },
  };
}

const originalFetch = window.fetch.bind(window);

window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  const raw = input instanceof Request ? input.url : String(input);
  const url = new URL(raw, window.location.origin);
  if (!url.pathname.startsWith("/api/")) return originalFetch(input, init);

  const path = url.pathname;
  const method = (init?.method || (input instanceof Request ? input.method : "GET")).toUpperCase();
  const body = await bodyOf(init);
  const parts = path.split("/").filter(Boolean);

  if (path === "/api/auth/me") return json(adminUser);
  if (["/api/auth/login", "/api/auth/register", "/api/auth/firebase-login", "/api/auth/phone-login", "/api/auth/phone-signup"].includes(path)) return json({ ...adminUser, ...body }, method === "POST" && path.endsWith("register") ? 201 : 200);
  if (path === "/api/auth/logout") return json({ message: "Demo session remains available" });
  if (path.startsWith("/api/auth/profile")) return json({ ...adminUser, ...body });
  if (path.startsWith("/api/auth/")) return json({ success: true, message: "تمت العملية بنجاح", verified: true, exists: true });

  if (path === "/api/categories") {
    if (method === "POST") return json({ id: Date.now(), ...body }, 201);
    return json(categories);
  }
  if (path.startsWith("/api/categories/")) return json({ ...(categories.find((c) => c.id === Number(parts[2])) || {}), ...body });
  if (path === "/api/subcategories") {
    if (method === "POST") return json({ id: Date.now(), ...body }, 201);
    return json(subcategories);
  }
  if (path.startsWith("/api/subcategories/")) return json({ ...(subcategories.find((c) => c.id === Number(parts[2])) || {}), ...body });

  if (path === "/api/products/featured") return json(getProducts().filter((p: any) => p.isFeatured).slice(0, Number(url.searchParams.get("limit") || 8)));
  if (path === "/api/products/best-sellers") return json(getProducts().filter((p: any) => p.isBestSeller).slice(0, Number(url.searchParams.get("limit") || 8)));
  if (path === "/api/products/new-arrivals") return json(getProducts().filter((p: any) => p.isNewArrival).slice(0, Number(url.searchParams.get("limit") || 8)));
  if (path === "/api/products/on-sale") return json(getProducts().filter((p: any) => p.discountPrice).slice(0, Number(url.searchParams.get("limit") || 8)));
  if (path.startsWith("/api/products/by-category/")) return json(getProducts().filter((p: any) => p.categoryId === Number(parts[3])).slice(0, Number(url.searchParams.get("limit") || 20)));
  if (path === "/api/products/bulk-flags" || path === "/api/products/bulk-edit") return json({ success: true, updated: (body.ids || []).length });
  if (path === "/api/products") {
    let products = getProducts();
    if (method === "POST") {
      const created = { ...initialProducts[0], ...body, id: Math.max(...products.map((p: any) => p.id), 0) + 1, createdAt: new Date().toISOString() };
      products = [created, ...products];
      writeStore("products", products);
      return json(created, 201);
    }
    const categoryIds = url.searchParams.get("categoryIds")?.split(",").map(Number).filter(Boolean);
    if (categoryIds?.length) products = products.filter((p: any) => categoryIds.includes(p.categoryId));
    return json(products);
  }
  const productMatch = path.match(/^\/api\/products\/(\d+)(?:\/(recommendations|variant-stock))?$/);
  if (productMatch) {
    const id = Number(productMatch[1]);
    let products = getProducts();
    const found = products.find((p: any) => p.id === id);
    if (!found) return json({ message: "Product not found" }, 404);
    if (productMatch[2] === "recommendations") return json(products.filter((p: any) => p.id !== id && p.categoryId === found.categoryId).slice(0, 4));
    if (productMatch[2] === "variant-stock") return json({ success: true, product: found, ...body });
    if (method === "DELETE") {
      writeStore("products", products.filter((p: any) => p.id !== id));
      return json(null, 204);
    }
    if (method === "PUT" || method === "PATCH") {
      const updated = { ...found, ...body };
      products = products.map((p: any) => p.id === id ? updated : p);
      writeStore("products", products);
      return json(updated);
    }
    return json(found);
  }

  if (path === "/api/cart") {
    let cart = readStore<any[]>("cart", []);
    if (method === "POST") {
      const product = getProducts().find((p: any) => p.id === Number(body.productId));
      if (product) {
        const existing = cart.find((item) => item.product.id === product.id && item.size === body.size && item.color === body.color);
        if (existing) existing.quantity += Number(body.quantity || 1);
        else cart.push({ product, quantity: Number(body.quantity || 1), size: body.size ?? null, color: body.color ?? null });
        writeStore("cart", cart);
      }
    } else if (method === "DELETE") {
      cart = [];
      writeStore("cart", cart);
    }
    return json(cart);
  }
  if (path === "/api/cart/item") {
    let cart = readStore<any[]>("cart", []);
    const same = (item: any) => item.product.id === Number(body.productId) && (item.size ?? null) === (body.size ?? null) && (item.color ?? null) === (body.color ?? null);
    if (method === "DELETE") cart = cart.filter((item) => !same(item));
    else cart = cart.map((item) => same(item) ? { ...item, quantity: Number(body.quantity || 1) } : item);
    writeStore("cart", cart);
    return json(cart);
  }
  if (path === "/api/cart/merge") return json({ success: true });
  if (path === "/api/cart/validate") return json({ valid: true, items: readStore("cart", []) });

  if (path === "/api/wishlist/products") {
    const ids = readStore<number[]>("wishlist", [2, 7, 15]);
    return json(getProducts().filter((p: any) => ids.includes(p.id)));
  }
  if (path === "/api/wishlist") {
    let ids = readStore<number[]>("wishlist", [2, 7, 15]);
    if (method === "POST" && !ids.includes(Number(body.productId))) ids.push(Number(body.productId));
    writeStore("wishlist", ids);
    return json(ids.map((productId, i) => ({ id: i + 1, userId: 1, productId, color: null, createdAt: new Date().toISOString() })));
  }
  if (path.startsWith("/api/wishlist/")) {
    writeStore("wishlist", readStore<number[]>("wishlist", []).filter((id) => id !== Number(parts[2])));
    return json({ success: true });
  }

  if (path === "/api/orders") {
    let orders = getOrders();
    if (method === "POST") {
      const id = Math.max(...orders.map((o: any) => o.id), 1000) + 1;
      const created = { id, userId: 1, status: "Pending", createdAt: new Date().toISOString(), deliveredAt: null, discountAmount: "0", creditUsed: "0", ...body };
      orders = [created, ...orders];
      writeStore("orders", orders);
      return json(created, 201);
    }
    return json(orders);
  }
  if (path === "/api/orders/bulk-status") {
    const orders = getOrders().map((order: any) => (body.ids || []).includes(order.id) ? { ...order, status: body.status } : order);
    writeStore("orders", orders);
    return json({ success: true });
  }
  const orderMatch = path.match(/^\/api\/orders\/(\d+)$/);
  if (orderMatch) {
    const id = Number(orderMatch[1]);
    let orders = getOrders();
    const order = orders.find((o: any) => o.id === id);
    if (!order) return json({ message: "Order not found" }, 404);
    if (method === "PATCH" || method === "PUT") {
      const updated = { ...order, ...body };
      writeStore("orders", orders.map((o: any) => o.id === id ? updated : o));
      return json(updated);
    }
    return json(order);
  }

  if (path === "/api/stats") {
    const products = getProducts();
    const orders = getOrders();
    return json({ totalSales: orders.filter((o: any) => o.status !== "Cancelled").reduce((sum: number, o: any) => sum + Number(o.totalAmount), 0), totalOrders: orders.length, totalProducts: products.length, totalUsers: getUsers().length, lowStockCount: products.filter((p: any) => p.stockQuantity <= 10).length });
  }
  if (path === "/api/admin/low-stock") return json(getProducts().filter((p: any) => p.stockQuantity <= 10).slice(0, 8));

  if (path === "/api/admin/users") return json(getUsers());
  const adminUserMatch = path.match(/^\/api\/admin\/users\/(\d+)(?:\/orders)?$/);
  if (adminUserMatch) {
    const id = Number(adminUserMatch[1]);
    if (path.endsWith("/orders")) return json(getOrders().filter((o: any) => o.userId === id));
    let users = getUsers();
    const user = users.find((u: any) => u.id === id) || {};
    if (method === "DELETE") users = users.filter((u: any) => u.id !== id);
    else users = users.map((u: any) => u.id === id ? { ...u, ...body } : u);
    writeStore("users", users);
    return json({ ...user, ...body });
  }

  if (path === "/api/site-settings") return json(readStore("settings", localSettings));
  if (path === "/api/site-settings/bulk") {
    const settings = { ...readStore("settings", localSettings), ...body };
    writeStore("settings", settings);
    return json(settings);
  }

  if (path === "/api/admin/analytics") return json(analytics());
  if (path === "/api/admin/category-inventory") return json(inventoryRows());
  if (path.startsWith("/api/admin/category-report/")) return json(categoryReport(Number(parts[3])));

  if (path === "/api/pos/orders") {
    let orders = getPosOrders();
    if (method === "POST") {
      const created = { id: Math.max(...orders.map((o: any) => o.id), 500) + 1, createdAt: new Date().toISOString(), ...body };
      orders = [created, ...orders];
      writeStore("pos_orders", orders);
      return json(created, 201);
    }
    return json(orders);
  }
  if (path === "/api/pos/orders/transfer-status") return json({ success: true });
  if (path === "/api/pos/return") return json({ success: true, refundAmount: body.amount || 0 });
  if (path.startsWith("/api/pos/orders/")) {
    const key = decodeURIComponent(parts[3]);
    const order = getPosOrders().find((o: any) => String(o.id) === key || String(o.code || "") === key);
    return order ? json(order) : json({ message: "Order not found" }, 404);
  }

  if (path === "/api/admin/discount-codes") {
    let discounts = readStore("discounts", initialDiscounts);
    if (method === "POST") {
      const created = { id: Date.now(), usedCount: 0, createdAt: new Date().toISOString(), ...body };
      discounts = [created, ...discounts];
      writeStore("discounts", discounts);
      return json(created, 201);
    }
    return json(discounts);
  }
  if (path.startsWith("/api/admin/discount-codes/")) return json({ success: true, ...body });
  if (path === "/api/discounts/validate") {
    const code = readStore<any[]>("discounts", initialDiscounts).find((d) => d.code.toLowerCase() === String(body.code || "").toLowerCase() && d.isActive);
    return code ? json({ valid: true, discountPercent: code.discountPercent, code: code.code }) : json({ valid: false, message: "الكود غير صالح" }, 400);
  }

  if (path === "/api/admin/exchange-requests" || path === "/api/exchange-requests") return json(readStore("exchanges", []));
  if (path.startsWith("/api/admin/exchange-requests/")) return json({ success: true, ...body });
  if (path === "/api/notifications") return json([{ id: 1, userId: 1, type: "welcome", message: "Welcome to Lucerne", messageAr: "أهلاً بك في لوسيرن", link: "/", isRead: false, createdAt: new Date().toISOString() }]);
  if (path === "/api/loyalty") return json({ points: adminUser.points, credit: adminUser.credit, conversionRate: 100 });
  if (path === "/api/loyalty/convert") return json({ success: true, points: adminUser.points - Number(body.points || 0), credit: Number(adminUser.credit) + Number(body.points || 0) / 10 });

  if (path === "/api/admin/db/tables") return json([{ name: "products", rowCount: getProducts().length }, { name: "orders", rowCount: getOrders().length }, { name: "users", rowCount: getUsers().length }, { name: "categories", rowCount: categories.length }, { name: "pos_orders", rowCount: getPosOrders().length }]);
  if (path.startsWith("/api/admin/db/table/")) {
    const table = parts[4];
    const rows = table === "products" ? getProducts() : table === "orders" ? getOrders() : table === "users" ? getUsers() : table === "categories" ? categories : getPosOrders();
    return json({ rows, total: rows.length, page: 1, pageSize: 50, columns: rows.length ? Object.keys(rows[0]).map((name) => ({ name, type: typeof rows[0][name] })) : [] });
  }
  if (path === "/api/admin/db/query") return json({ rows: getProducts().slice(0, 5), rowCount: 5, command: "SELECT" });
  if (path === "/api/admin/db/backup") return json({ success: true, filename: "lucerne-demo-backup.json" });

  if (path === "/api/upload" || path === "/api/upload-video") return json({ url: productImage(1), imageUrl: productImage(1), videoUrl: "" });
  if (path.startsWith("/api/admin/cloudinary/")) return json({ resources: getProducts().map((p: any) => ({ secure_url: p.mainImage, public_id: `lucerne-${p.id}`, format: "jpg", width: 720, height: 960 })), next_cursor: null });
  if (path.startsWith("/api/admin/ai-")) return json({ success: true, name: "قطعة لوسيرن جديدة", description: "وصف أنيق لمنتج مختار بعناية.", imageUrl: productImage(1), products: [] });
  if (path.startsWith("/api/admin/products/") || path.startsWith("/api/admin/send-") || path.startsWith("/api/admin/bulk-")) return json({ success: true, updated: true, message: "تم حفظ التغييرات في النسخة التجريبية" });
  if (path === "/api/chat/suggestions") return json(["أرني الفساتين الجديدة", "ما هي المقاسات المتوفرة؟", "كيف أتابع طلبي؟"]);
  if (path === "/api/chat" || path === "/api/ollama/chat") return json({ response: "أهلاً بك في لوسيرن. يمكنني مساعدتك في اختيار المنتج والمقاس المناسب." });
  if (path === "/api/ollama/health") return json({ ok: true, model: "lucerne-demo" });

  if (method === "GET") return json([]);
  return json({ success: true, message: "تمت العملية بنجاح" });
};

