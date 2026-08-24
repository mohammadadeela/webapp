import { useState, useMemo } from 'react';
import { useI18n } from '@/lib/i18n';
import DemoShell from './DemoShell';
import { ShoppingCart, Plus, Minus, X, BarChart3, Package, TrendingUp, TrendingDown, AlertCircle, Search, CreditCard, Banknote, Smartphone, CheckCircle, Printer, Layers, Play, Clock, Headphones, ArrowLeft, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const COLOR = '#a870c9';

const A = (n: number) => `${import.meta.env.BASE_URL}assets/showcase/pos-product-${n}.jpg`;
const sq = '?auto=format&fit=crop&w=200&h=200&q=80';

const PRODUCTS = [
  { id: 1,  nameAr: 'قهوة عربية',    nameEn: 'Arabic Coffee',     price: 8,  category: 'beverages', photo: A(1), stock: 45,  sold: 120 },
  { id: 2,  nameAr: 'شاي أخضر',      nameEn: 'Green Tea',         price: 6,  category: 'beverages', photo: A(2), stock: 60,  sold: 89  },
  { id: 3,  nameAr: 'عصير برتقال',   nameEn: 'Orange Juice',      price: 12, category: 'beverages', photo: A(3), stock: 30,  sold: 67  },
  { id: 4,  nameAr: 'كنافة',          nameEn: 'Kunafa',            price: 22, category: 'desserts',  photo: A(4), stock: 15,  sold: 95  },
  { id: 5,  nameAr: 'حلوى شرقية',    nameEn: 'Oriental Sweets',   price: 18, category: 'desserts',  photo: A(5), stock: 28,  sold: 73  },
  { id: 6,  nameAr: 'فلافل',          nameEn: 'Falafel',           price: 15, category: 'food',      photo: A(6), stock: 50,  sold: 142 },
  { id: 7,  nameAr: 'شاورما',         nameEn: 'Shawarma',          price: 25, category: 'food',      photo: A(7), stock: 20,  sold: 98  },
  { id: 8,  nameAr: 'سلطة طازجة',    nameEn: 'Fresh Salad',       price: 14, category: 'food',      photo: A(8), stock: 10,  sold: 24  },
  { id: 9,  nameAr: 'ماء معدني',      nameEn: 'Water Bottle',      price: 3,  category: 'beverages', photo: A(9), stock: 100, sold: 210 },
  { id: 10, nameAr: 'سندويش تونا',   nameEn: 'Tuna Sandwich',     price: 18, category: 'food',      photo: A(10), stock: 12,  sold: 56  },
  { id: 11, nameAr: 'أيس كريم',       nameEn: 'Ice Cream',         price: 10, category: 'desserts',  photo: A(11), stock: 40,  sold: 88  },
  { id: 12, nameAr: 'شيبس',           nameEn: 'Chips',             price: 7,  category: 'other',     photo: A(12), stock: 55,  sold: 134 },
];

const CATEGORIES = [
  { id: 'all', ar: 'الكل', en: 'All' },
  { id: 'beverages', ar: 'مشروبات', en: 'Beverages' },
  { id: 'food', ar: 'طعام', en: 'Food' },
  { id: 'desserts', ar: 'حلويات', en: 'Desserts' },
  { id: 'other', ar: 'أخرى', en: 'Other' },
];

const DAILY_SALES = [
  { day: 'الأحد', en: 'Sun', amount: 1240 },
  { day: 'الاثنين', en: 'Mon', amount: 1890 },
  { day: 'الثلاثاء', en: 'Tue', amount: 1520 },
  { day: 'الأربعاء', en: 'Wed', amount: 2100 },
  { day: 'الخميس', en: 'Thu', amount: 1750 },
  { day: 'الجمعة', en: 'Fri', amount: 980 },
  { day: 'السبت', en: 'Sat', amount: 2350 },
];

type CartItem = { product: (typeof PRODUCTS)[0]; qty: number };

export default function PosDemo() {
  const { lang } = useI18n();
  const [page, setPage] = useState<'home' | 'cashier' | 'reports' | 'inventory'>('cashier');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'mobile' | 'mixed'>('cash');
  const [mixedCash, setMixedCash] = useState('');
  const [mixedCard, setMixedCard] = useState('');
  const [receiptShown, setReceiptShown] = useState(false);
  const [cashGiven, setCashGiven] = useState('');

  const navItems = [
    { id: 'cashier', labelAr: 'الكاشير', labelEn: 'Cashier' },
    { id: 'reports', labelAr: 'التقارير', labelEn: 'Reports' },
    { id: 'inventory', labelAr: 'المخزون', labelEn: 'Inventory' },
    { id: 'home', labelAr: 'عن النظام', labelEn: 'About POS' },
  ];

  const filtered = useMemo(() => PRODUCTS.filter(p => {
    const matchCat = category === 'all' || p.category === category;
    const matchSearch = !search || p.nameAr.includes(search) || p.nameEn.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  }), [category, search]);

  const addItem = (p: (typeof PRODUCTS)[0]) => {
    setCart(c => {
      const ex = c.find(i => i.product.id === p.id);
      if (ex) return c.map(i => i.product.id === p.id ? { ...i, qty: i.qty + 1 } : i);
      return [...c, { product: p, qty: 1 }];
    });
  };

  const removeItem = (id: number) => {
    setCart(c => c.map(i => i.product.id === id ? { ...i, qty: i.qty - 1 } : i).filter(i => i.qty > 0));
  };

  const total = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const tax = Math.round(total * 0.16);
  const grandTotal = total + tax;
  const change = cashGiven ? Math.max(0, +cashGiven - grandTotal) : 0;
  const maxSales = Math.max(...DAILY_SALES.map(d => d.amount));

  return (
    <DemoShell
      nameAr="POS"
      nameEn="POS"
      navItems={navItems}
      currentPage={page}
      onNavigate={p => setPage(p as any)}
      color={COLOR}
    >
      <style dangerouslySetInnerHTML={{ __html: `@keyframes purple-pulse { 0%,100% { box-shadow: 0 0 15px #8b5cf655; } 50% { box-shadow: 0 0 35px #8b5cf6bb; } } .purple-pulse { animation: purple-pulse 2s infinite; }` }} />
      <AnimatePresence mode="wait">
        {page === 'home' && <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} dir={lang === 'ar' ? 'rtl' : 'ltr'} style={{ background: '#0d1117', color: '#fff' }}>
          <section className="min-h-[calc(100vh-64px)] max-w-6xl mx-auto px-5 py-16 grid lg:grid-cols-2 gap-14 items-center">
            <motion.div initial={{ x: -35, opacity: 0 }} animate={{ x: 0, opacity: 1 }}><p className="text-purple-400 text-sm font-bold tracking-widest mb-5">CASHIER PRO</p><h1 className="text-5xl md:text-6xl font-bold leading-tight">{lang === 'ar' ? 'نقطة بيع ذكية لأعمالك.' : 'A smart point of sale for your business.'}</h1><p className="text-lg text-slate-400 mt-6">{lang === 'ar' ? 'كاشير، مخزون، تقارير — كل شيء في مكان واحد' : 'Cashier, inventory, reports — everything in one place.'}</p><div className="flex gap-3 mt-8"><button onClick={() => setPage('cashier')} className="purple-pulse rounded-xl px-6 py-3 font-bold bg-violet-500">{lang === 'ar' ? 'جرّب مجاناً' : 'Try for free'}</button><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="rounded-xl px-6 py-3 font-semibold border border-violet-400 text-violet-200"><Play className="inline w-4 h-4 me-2" />{lang === 'ar' ? 'شاهد العرض' : 'Watch demo'}</button></div><p className="mt-6 text-sm text-slate-400"><span className="text-yellow-300">★★★★★</span> 4.9 ★ {lang === 'ar' ? 'من 500+ متجر' : 'from 500+ stores'}</p></motion.div>
            <motion.div initial={{ x: 35, opacity: 0 }} animate={{ x: 0, opacity: 1, y: [0, -10, 0] }} transition={{ duration: .7, y: { repeat: Infinity, duration: 4 } }} className="rounded-3xl p-5 border border-violet-500/30 shadow-2xl shadow-violet-600/20 bg-[#161d2b]"><div className="flex justify-between border-b border-slate-700 pb-4"><b>POS</b><span className="text-violet-400">متصل الآن</span></div><div className="mt-5 space-y-3">{['قهوة عربية × 2', 'كنافة × 1', 'شاورما × 1'].map((x, i) => <div key={x} className="flex justify-between text-sm text-slate-300"><span>{x}</span><span>₪{[16,22,25][i]}</span></div>)}</div><div className="mt-7 rounded-2xl bg-violet-500/15 p-5 flex justify-between"><span className="text-slate-300">الإجمالي اليوم</span><b className="text-2xl text-violet-300">₪2,350</b></div><div className="grid grid-cols-2 gap-3 mt-4"><div className="rounded-xl bg-slate-800 p-3 text-xs text-slate-400">47 فاتورة</div><div className="rounded-xl bg-slate-800 p-3 text-xs text-slate-400">+12% نمو</div></div></motion.div>
          </section>
          <section className="bg-[#111827] px-5 py-20"><div className="max-w-6xl mx-auto"><h2 className="text-3xl font-bold text-center mb-10">{lang === 'ar' ? 'لماذا POS؟' : 'Why Cashier Pro?'}</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{[[Zap,'دفع سريع'],[BarChart3,'تقارير لحظية'],[Package,'إدارة المخزون'],[Headphones,'دعم 24/7']].map(([Icon,label], i) => { const FeatureIcon = Icon as typeof Zap; return <motion.div key={label as string} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * .1 }} className="bg-[#182131] border border-slate-700 rounded-2xl p-6"><FeatureIcon className="text-violet-400 mb-5" /><h3 className="font-bold">{label as string}</h3></motion.div> })}</div><div className="mt-16 text-center rounded-3xl py-12 px-5 bg-gradient-to-l from-violet-600 to-purple-800"><h2 className="text-3xl font-bold">{lang === 'ar' ? 'ابدأ تجربتك المجانية' : 'Start your free trial'}</h2><button onClick={() => setPage('cashier')} className="mt-6 bg-white text-violet-700 px-7 py-3 rounded-xl font-bold">{lang === 'ar' ? 'ابدأ الآن' : 'Get started'} <ArrowLeft className="inline w-4 h-4 ms-1" /></button></div></div></section>
        </motion.div>}

        {/* CASHIER */}
        {page === 'cashier' && (
          <motion.div key="cashier" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex h-[calc(100vh-110px)] overflow-hidden">
              {/* Products */}
              <div className="flex-1 flex flex-col overflow-hidden border-e border-border">
                {/* Search + categories */}
                <div className="p-4 border-b border-border space-y-3">
                  <div className="relative">
                    <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder={lang === 'ar' ? 'بحث...' : 'Search...'} className="w-full bg-background border border-border rounded-lg ps-9 pe-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-purple-500/50" />
                  </div>
                  <div className="flex gap-2 overflow-x-auto">
                    {CATEGORIES.map(cat => (
                      <button key={cat.id} onClick={() => setCategory(cat.id)} className="px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all" style={category === cat.id ? { background: COLOR, color: 'white' } : { background: 'hsl(213 38% 21%)', color: 'hsl(213 20% 55%)' }}>
                        {lang === 'ar' ? cat.ar : cat.en}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Product grid */}
                <div className="flex-1 overflow-y-auto p-3">
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                    {filtered.map(p => (
                      <button key={p.id} onClick={() => addItem(p)} className="bg-card border border-border rounded-xl overflow-hidden hover:border-purple-500/40 hover:-translate-y-0.5 transition-all text-start group">
                        <div className="h-24 overflow-hidden">
                          <img src={p.photo} alt={lang === 'ar' ? p.nameAr : p.nameEn} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                        </div>
                        <div className="p-2.5">
                          <p className="text-xs font-semibold text-foreground line-clamp-1">{lang === 'ar' ? p.nameAr : p.nameEn}</p>
                          <p className="text-sm font-bold mt-0.5" style={{ color: COLOR }}>₪{p.price}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Cart */}
              <div className="w-72 flex flex-col bg-card">
                <div className="p-4 border-b border-border">
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4" style={{ color: COLOR }} />
                    <h3 className="font-semibold text-sm">{lang === 'ar' ? 'الطلب الحالي' : 'Current Order'}</h3>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-3 space-y-2">
                  {cart.length === 0 ? (
                    <div className="text-center text-muted-foreground text-xs py-8">
                      {lang === 'ar' ? 'اضغط على المنتج للإضافة' : 'Tap a product to add'}
                    </div>
                  ) : cart.map(i => (
                    <div key={i.product.id} className="flex items-center gap-2 bg-background rounded-lg p-2">
                      <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                        <img src={i.product.photo} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium truncate">{lang === 'ar' ? i.product.nameAr : i.product.nameEn}</p>
                        <p className="text-xs" style={{ color: COLOR }}>₪{i.product.price * i.qty}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => removeItem(i.product.id)} className="w-5 h-5 rounded flex items-center justify-center bg-secondary hover:bg-border transition-colors"><Minus className="w-3 h-3" /></button>
                        <span className="text-xs w-4 text-center font-bold">{i.qty}</span>
                        <button onClick={() => addItem(i.product)} className="w-5 h-5 rounded flex items-center justify-center bg-secondary hover:bg-border transition-colors"><Plus className="w-3 h-3" /></button>
                        <button onClick={() => setCart(c => c.filter(j => j.product.id !== i.product.id))} className="w-5 h-5 rounded flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors ms-1"><X className="w-3 h-3" /></button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals + Payment */}
                <div className="p-4 border-t border-border space-y-3">
                  <div className="space-y-1 text-xs text-muted-foreground">
                    <div className="flex justify-between"><span>{lang === 'ar' ? 'المجموع' : 'Subtotal'}</span><span>₪{total}</span></div>
                    <div className="flex justify-between"><span>{lang === 'ar' ? 'ض.ق.م 16%' : 'VAT 16%'}</span><span>₪{tax}</span></div>
                    <div className="flex justify-between font-bold text-sm text-foreground border-t border-border pt-1 mt-1"><span>{lang === 'ar' ? 'الإجمالي' : 'Total'}</span><span style={{ color: COLOR }}>₪{grandTotal}</span></div>
                  </div>

                  {/* Payment method */}
                  <div className="grid grid-cols-2 gap-1.5">
                    {([
                      ['cash', Banknote, lang === 'ar' ? 'نقدي' : 'Cash'],
                      ['card', CreditCard, lang === 'ar' ? 'بطاقة' : 'Card'],
                      ['mobile', Smartphone, lang === 'ar' ? 'موبايل' : 'Mobile'],
                      ['mixed', Layers, lang === 'ar' ? 'مختلط' : 'Split'],
                    ] as [typeof paymentMethod, any, string][]).map(([m, Icon, label]) => (
                      <button key={m} onClick={() => setPaymentMethod(m)} className="flex flex-col items-center gap-1 py-2 rounded-lg border text-xs font-medium transition-all" style={paymentMethod === m ? { background: COLOR, borderColor: COLOR, color: 'white' } : { borderColor: 'hsl(213 32% 27%)', color: 'hsl(213 20% 55%)' }}>
                        <Icon className="w-3.5 h-3.5" />
                        {label}
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'cash' && (
                    <input value={cashGiven} onChange={e => setCashGiven(e.target.value)} placeholder={lang === 'ar' ? 'المبلغ المُعطى ₪' : 'Cash given ₪'} type="number" className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" />
                  )}
                  {paymentMethod === 'mixed' && (
                    <div className="space-y-1.5">
                      <p className="text-xs text-muted-foreground">{lang === 'ar' ? 'دفع مختلط — نقدي + بطاقة' : 'Split Payment — Cash + Card'}</p>
                      <input value={mixedCash} onChange={e => setMixedCash(e.target.value)} placeholder={lang === 'ar' ? 'النقدي ₪' : 'Cash ₪'} type="number" className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" />
                      <input value={mixedCard} onChange={e => setMixedCard(e.target.value)} placeholder={lang === 'ar' ? 'البطاقة ₪' : 'Card ₪'} type="number" className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" />
                      {!!(mixedCash || mixedCard) && (+mixedCash + +mixedCard) < grandTotal && (
                        <p className="text-xs text-amber-400 text-center">{lang === 'ar' ? `متبقي: ₪${grandTotal - (+mixedCash + +mixedCard)}` : `Remaining: ₪${grandTotal - (+mixedCash + +mixedCard)}`}</p>
                      )}
                      {!!(mixedCash || mixedCard) && (+mixedCash + +mixedCard) >= grandTotal && (
                        <p className="text-xs text-center font-semibold" style={{ color: COLOR }}>{lang === 'ar' ? '✓ المبلغ مكتمل' : '✓ Amount complete'}</p>
                      )}
                    </div>
                  )}

                  <button
                    onClick={() => cart.length > 0 && setReceiptShown(true)}
                    disabled={cart.length === 0}
                    className="w-full py-3 rounded-xl font-bold text-sm text-white disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ background: COLOR }}
                  >
                    {lang === 'ar' ? 'إتمام البيع' : 'Complete Sale'} — ₪{grandTotal}
                  </button>
                </div>
              </div>
            </div>

            {/* Receipt modal */}
            <AnimatePresence>
              {receiptShown && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm px-4">
                  <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="bg-card border border-border rounded-2xl w-full max-w-sm overflow-hidden">
                    <div className="p-5 text-center border-b border-border" style={{ background: `${COLOR}10` }}>
                      <CheckCircle className="w-10 h-10 mx-auto mb-2" style={{ color: COLOR }} />
                      <h3 className="font-bold">{lang === 'ar' ? 'تمت عملية البيع!' : 'Sale Complete!'}</h3>
                    </div>
                    <div className="p-5 font-mono text-sm space-y-1 border-b border-dashed border-border">
                      <p className="text-center font-bold mb-3">{lang === 'ar' ? 'فاتورة ضريبية' : 'Tax Invoice'}</p>
                      {cart.map(i => (
                        <div key={i.product.id} className="flex justify-between text-xs text-muted-foreground">
                          <span>{lang === 'ar' ? i.product.nameAr : i.product.nameEn} ×{i.qty}</span>
                          <span>₪{i.product.price * i.qty}</span>
                        </div>
                      ))}
                      <div className="border-t border-border pt-2 mt-2 space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground"><span>{lang === 'ar' ? 'ض.ق.م' : 'VAT'}</span><span>₪{tax}</span></div>
                        <div className="flex justify-between font-bold"><span>{lang === 'ar' ? 'الإجمالي' : 'Total'}</span><span style={{ color: COLOR }}>₪{grandTotal}</span></div>
                        {paymentMethod === 'cash' && cashGiven && <div className="flex justify-between text-xs" style={{ color: COLOR }}><span>{lang === 'ar' ? 'الباقي' : 'Change'}</span><span>₪{change}</span></div>}
                      </div>
                    </div>
                    <div className="p-4 flex gap-3">
                      <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-border text-foreground text-sm hover:bg-secondary transition-all">
                        <Printer className="w-4 h-4" /> {lang === 'ar' ? 'طباعة' : 'Print'}
                      </button>
                      <button onClick={() => { setReceiptShown(false); setCart([]); setCashGiven(''); }} className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ background: COLOR }}>
                        {lang === 'ar' ? 'طلب جديد' : 'New Order'}
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* REPORTS */}
        {page === 'reports' && (
          <motion.div key="reports" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-5xl px-4 md:px-6 py-10">
              <h1 className="font-serif text-3xl font-bold mb-8">{lang === 'ar' ? 'التقارير والإحصاءات' : 'Reports & Analytics'}</h1>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { ar: 'مبيعات اليوم', en: "Today's Sales", val: '₪2,350', icon: TrendingUp, color: COLOR, trend: '+12%' },
                  { ar: 'عدد الفواتير', en: 'Transactions', val: '47', icon: BarChart3, color: '#70c990', trend: '+5' },
                  { ar: 'متوسط الفاتورة', en: 'Avg. Bill', val: '₪50', icon: TrendingDown, color: '#c9a870', trend: '+₪3' },
                  { ar: 'الضريبة المحصلة', en: 'VAT Collected', val: '₪376', icon: CreditCard, color: '#c97060', trend: '' },
                ].map(({ ar, en, val, icon: Icon, color, trend }) => (
                  <div key={en} className="bg-card border border-border rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-2">
                      <Icon className="w-5 h-5" style={{ color }} />
                      {trend && <span className="text-xs font-semibold text-green-400">{trend}</span>}
                    </div>
                    <p className="text-2xl font-bold text-foreground mb-1">{val}</p>
                    <p className="text-xs text-muted-foreground">{lang === 'ar' ? ar : en}</p>
                  </div>
                ))}
              </div>

              {/* Sales bar chart */}
              <div className="bg-card border border-border rounded-2xl p-6 mb-6">
                <h3 className="font-semibold mb-5">{lang === 'ar' ? 'المبيعات الأسبوعية' : 'Weekly Sales'}</h3>
                <div className="flex items-end gap-3 h-40">
                  {DAILY_SALES.map((d, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs font-bold" style={{ color: COLOR }}>₪{(d.amount / 1000).toFixed(1)}k</span>
                      <div className="w-full rounded-t-lg" style={{ height: `${(d.amount / maxSales) * 100}%`, background: i === 6 ? COLOR : `${COLOR}50` }} />
                      <span className="text-xs text-muted-foreground">{lang === 'ar' ? d.day.slice(0, 2) : d.en}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top products — with real photos */}
              <div className="bg-card border border-border rounded-2xl p-5">
                <h3 className="font-semibold mb-4">{lang === 'ar' ? 'الأكثر مبيعاً' : 'Top Selling Products'}</h3>
                <div className="space-y-3">
                  {[...PRODUCTS].sort((a, b) => b.sold - a.sold).slice(0, 5).map((p, i) => (
                    <div key={p.id} className="flex items-center gap-3">
                      <span className="text-sm font-bold text-muted-foreground w-5">{i + 1}</span>
                      <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                        <img src={p.photo} alt={lang === 'ar' ? p.nameAr : p.nameEn} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium text-foreground">{lang === 'ar' ? p.nameAr : p.nameEn}</span>
                          <span className="text-sm font-bold" style={{ color: COLOR }}>{p.sold} {lang === 'ar' ? 'مباع' : 'sold'}</span>
                        </div>
                        <div className="h-1.5 bg-secondary rounded-full">
                          <div className="h-full rounded-full" style={{ width: `${(p.sold / 210) * 100}%`, background: COLOR }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* INVENTORY */}
        {page === 'inventory' && (
          <motion.div key="inventory" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-5xl px-4 md:px-6 py-10">
              <div className="flex items-center justify-between mb-8">
                <h1 className="font-serif text-3xl font-bold">{lang === 'ar' ? 'إدارة المخزون' : 'Inventory Management'}</h1>
                <div className="flex items-center gap-2 text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">
                  <AlertCircle className="w-4 h-4" />
                  {lang === 'ar' ? '3 منتجات منخفضة المخزون' : '3 products low in stock'}
                </div>
              </div>

              <div className="space-y-3">
                {PRODUCTS.map(p => {
                  const pct = (p.stock / 60) * 100;
                  const low = p.stock < 15;
                  return (
                    <div key={p.id} className={`flex items-center gap-4 p-4 bg-card border rounded-xl transition-all ${low ? '' : 'border-border'}`} style={low ? { borderColor: '#c9a87040', background: '#c9a87008' } : {}}>
                      <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                        <img src={p.photo} alt={lang === 'ar' ? p.nameAr : p.nameEn} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-medium text-sm text-foreground">{lang === 'ar' ? p.nameAr : p.nameEn}</span>
                          <div className="flex items-center gap-2">
                            {low && <AlertCircle className="w-4 h-4 text-amber-400" />}
                            <span className={`text-sm font-bold ${low ? 'text-amber-400' : 'text-foreground'}`}>{p.stock} {lang === 'ar' ? 'وحدة' : 'units'}</span>
                          </div>
                        </div>
                        <div className="h-1.5 bg-secondary rounded-full">
                          <div className="h-full rounded-full" style={{ width: `${Math.min(pct, 100)}%`, background: low ? '#c9a870' : COLOR }} />
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="px-3 py-1.5 rounded-lg border border-border text-xs font-medium text-foreground hover:bg-secondary transition-all">
                          {lang === 'ar' ? 'طلب' : 'Reorder'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </DemoShell>
  );
}
