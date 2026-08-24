import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import DemoShell from './DemoShell';
import { Star, Clock, Users, CheckCircle, Utensils, Phone, MapPin, Plus, Minus, ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const COLOR = '#c97060';

const MENU_CATEGORIES = [
  { id: 'starters', ar: 'المقبلات', en: 'Starters' },
  { id: 'mains', ar: 'الأطباق الرئيسية', en: 'Main Dishes' },
  { id: 'grills', ar: 'المشويات', en: 'Grills' },
  { id: 'desserts', ar: 'الحلويات', en: 'Desserts' },
  { id: 'drinks', ar: 'المشروبات', en: 'Drinks' },
];

const A = (n: number) => `${import.meta.env.BASE_URL}assets/showcase/restaurant-${n}.png`;
const P = (n: number) => `${import.meta.env.BASE_URL}assets/showcase/restaurant-item-${n}.jpg`;
const crop = '?auto=format&fit=crop&w=400&h=280&q=80';

const MENU_ITEMS = [
  { id: 1, cat: 'starters', ar: 'حمص بالطحينة', en: 'Hummus Tahini', price: 18, photo: P(9), descAr: 'حمص طازج مع الطحينة وزيت الزيتون', descEn: 'Fresh hummus with tahini and olive oil', rating: 4.9, popular: true },
  { id: 2, cat: 'starters', ar: 'راب فلافل', en: 'Falafel Wrap', price: 15, photo: P(6), descAr: 'فلافل مقرمشة مع سلطة وصلصة طحينة', descEn: 'Crispy falafel with salad and tahini sauce', rating: 4.8, popular: true },
  { id: 3, cat: 'starters', ar: 'تبولة', en: 'Tabbouleh', price: 16, photo: P(10), descAr: 'سلطة تبولة طازجة', descEn: 'Fresh tabbouleh salad', rating: 4.7, popular: false },
  { id: 4, cat: 'mains', ar: 'مقلوبة', en: 'Maqluba', price: 45, photo: P(11), descAr: 'مقلوبة تقليدية مع الدجاج والخضار', descEn: 'Traditional maqluba with chicken and vegetables', rating: 4.9, popular: true },
  { id: 5, cat: 'mains', ar: 'سندويش دجاج مشوي', en: 'Grilled Chicken Sandwich', price: 32, photo: P(5), descAr: 'دجاج مشوي مع خضار طازجة وصوص خاص', descEn: 'Grilled chicken with fresh vegetables and house sauce', rating: 4.9, popular: true },
  { id: 6, cat: 'mains', ar: 'طبق شاورما', en: 'Shawarma Plate', price: 35, photo: P(7), descAr: 'شاورما دجاج مع بطاطا ومخللات', descEn: 'Chicken shawarma with fries and pickles', rating: 4.6, popular: false },
  { id: 7, cat: 'grills', ar: 'مشاوي مشكلة', en: 'Mixed Grill', price: 58, photo: P(8), descAr: 'تشكيلة مشاوي على الفحم مع خضار', descEn: 'Charcoal-grilled selection with vegetables', rating: 4.8, popular: true },
  { id: 8, cat: 'drinks', ar: 'قهوة عربية', en: 'Arabic Coffee', price: 10, photo: P(1), descAr: 'قهوة عربية محمصة وطازجة', descEn: 'Freshly roasted Arabic coffee', rating: 4.7, popular: false },
  { id: 9, cat: 'desserts', ar: 'كنافة', en: 'Kunafa', price: 22, photo: P(12), descAr: 'كنافة نابلسية أصيلة بالقطر', descEn: 'Authentic Nabulsi kunafa with syrup', rating: 5.0, popular: true },
  { id: 10, cat: 'desserts', ar: 'قطايف', en: 'Qatayef', price: 18, photo: P(14), descAr: 'قطايف بالجوز والقشطة', descEn: 'Qatayef with walnuts and cream', rating: 4.8, popular: false },
  { id: 11, cat: 'drinks', ar: 'ليموناضة', en: 'Lemonade', price: 12, photo: P(4), descAr: 'عصير ليمون طازج مع النعناع', descEn: 'Fresh lemon juice with mint', rating: 4.7, popular: true },
  { id: 12, cat: 'drinks', ar: 'شاي بالنعناع', en: 'Mint Tea', price: 8, photo: P(2), descAr: 'شاي عربي بالنعناع الطازج', descEn: 'Arabic tea with fresh mint', rating: 4.6, popular: false },
];

const HERO_PHOTO = A(1);
const ABOUT_PHOTO = A(2);

const ORDER_STEPS = [
  { ar: 'تم استلام طلبك', en: 'Order Received', time: '12:05', done: true },
  { ar: 'المطبخ يعمل على طلبك', en: 'Kitchen Preparing', time: '12:08', done: true },
  { ar: 'جاري التوصيل', en: 'Out for Delivery', time: '12:25', done: false },
  { ar: 'تم التوصيل', en: 'Delivered', time: '~12:40', done: false },
];

type OrderItem = { item: (typeof MENU_ITEMS)[0]; qty: number };

export default function RestaurantDemo() {
  const { lang, dir } = useI18n();
  const [page, setPage] = useState<'home' | 'menu' | 'reserve' | 'track' | 'about' | 'admin'>('home');
  const [activeCategory, setActiveCategory] = useState('starters');
  const [order, setOrder] = useState<OrderItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [reserved, setReserved] = useState(false);
  const [reserveDate, setReserveDate] = useState('');
  const [reserveTime, setReserveTime] = useState('');
  const [reserveGuests, setReserveGuests] = useState(2);

  const navItems = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home' },
    { id: 'menu', labelAr: 'القائمة', labelEn: 'Menu' },
    { id: 'reserve', labelAr: 'احجز طاولة', labelEn: 'Reserve' },
    { id: 'track', labelAr: 'تتبع الطلب', labelEn: 'Track Order' },
    { id: 'about', labelAr: 'عن المطعم', labelEn: 'About' },
    { id: 'admin', labelAr: 'إدارة المطعم', labelEn: 'Restaurant Admin' },
  ];

  const addToOrder = (item: (typeof MENU_ITEMS)[0]) => {
    setOrder(prev => {
      const ex = prev.find(o => o.item.id === item.id);
      if (ex) return prev.map(o => o.item.id === item.id ? { ...o, qty: o.qty + 1 } : o);
      return [...prev, { item, qty: 1 }];
    });
  };

  const removeFromOrder = (id: number) => {
    setOrder(prev => prev.map(o => o.item.id === id ? { ...o, qty: o.qty - 1 } : o).filter(o => o.qty > 0));
  };

  const menuItems = MENU_ITEMS.filter(i => i.cat === activeCategory);
  const total = order.reduce((s, o) => s + o.item.price * o.qty, 0);
  const orderCount = order.reduce((s, o) => s + o.qty, 0);

  return (
    <DemoShell
      nameAr="مطعم"
      nameEn="Restaurant"
      navItems={navItems}
      currentPage={page}
      onNavigate={p => setPage(p as any)}
      color={COLOR}
    >
      <AnimatePresence mode="wait">

        {/* HOME */}
        {page === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <style dangerouslySetInnerHTML={{ __html: `@keyframes shake-subtle { 0%,100% { transform: translateX(0); } 20%,60% { transform: translateX(-4px); } 40%,80% { transform: translateX(4px); } } .reserve-shake { animation: shake-subtle .55s ease 2s both; }` }} />
            <section className="relative flex min-h-screen items-center justify-center overflow-hidden text-center text-[#f5e6d3]" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <img src={HERO_PHOTO} alt="مطعم" className="absolute inset-0 h-full w-full object-cover" />
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.1 }} className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(26,14,7,.88), rgba(26,14,7,.58), rgba(26,14,7,.88))' }} />
              <div className="relative z-10 mx-auto max-w-4xl px-6 pt-16">
                <motion.p initial={{ y: 25, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .2 }} className="mb-5 font-serif text-lg tracking-[.25em]" style={{ color: '#e8925a' }}>{lang === 'ar' ? 'مطبخ متوسطي من القلب' : 'MEDITERRANEAN KITCHEN FROM THE HEART'}</motion.p>
                <motion.h1 initial={{ y: 55, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .8, delay: .35 }} className="font-serif text-5xl font-bold leading-tight md:text-7xl">{lang === 'ar' ? 'أصالة الطعم في كل لقمة.' : 'A legacy of flavor in every bite.'}</motion.h1>
                <motion.p initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .58 }} className="mx-auto mt-5 max-w-xl font-serif text-xl italic text-[#f5e6d3]/80">{lang === 'ar' ? 'حكاية أرضنا تُقدّم كل مساء على مائدتكم' : 'The story of our land, served at your table each evening'}</motion.p>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .78 }} className="mt-9 flex flex-wrap justify-center gap-4">
                  <button onClick={() => setPage('menu')} className="px-8 py-4 font-bold text-[#1a0e07]" style={{ background: '#e8925a' }}>{lang === 'ar' ? 'استعرض القائمة' : 'Explore Menu'}</button>
                  <button onClick={() => setPage('reserve')} className="reserve-shake border border-[#f5e6d3] px-8 py-4 font-bold text-[#f5e6d3]">{lang === 'ar' ? 'احجز طاولة' : 'Reserve a table'}</button>
                </motion.div>
              </div>
              <motion.div initial={{ y: 35, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1 }} className="absolute bottom-7 flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm font-semibold">
                <span className="flex items-center gap-2"><Clock className="h-4 w-4" style={{ color: '#e8925a' }} />Opens 12pm</span><span className="flex items-center gap-2"><Star className="h-4 w-4 fill-[#e8925a]" style={{ color: '#e8925a' }} />4.9 Rating</span><span className="flex items-center gap-2"><MapPin className="h-4 w-4" style={{ color: '#e8925a' }} />Ramallah</span>
              </motion.div>
            </section>
            <section className="bg-[#f5e6d3] py-20 text-[#1a0e07]" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <div className="mx-auto max-w-7xl px-6">
                <motion.div initial={{ y: 25, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="mb-9 text-center"><p className="font-bold tracking-[.2em]" style={{ color: '#b85e32' }}>{lang === 'ar' ? 'من مطبخنا' : 'FROM OUR KITCHEN'}</p><h2 className="mt-2 font-serif text-4xl font-bold">{lang === 'ar' ? 'طعامنا الأشهر' : 'Our signature dishes'}</h2></motion.div>
                <div className="grid gap-5 md:grid-cols-3">
                  {MENU_ITEMS.filter(i => i.popular).slice(0, 3).map((item, index) => <motion.div key={item.id} initial={{ y: 35, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: index * .12 }} whileHover={{ y: -8 }} className="group relative h-[390px] overflow-hidden">
                    <img src={item.photo} alt={lang === 'ar' ? item.ar : item.en} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a0e07] via-[#1a0e07]/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-[#f5e6d3]"><div className="flex items-end justify-between"><div><h3 className="font-serif text-2xl font-bold">{lang === 'ar' ? item.ar : item.en}</h3><p className="mt-1 font-bold" style={{ color: '#e8925a' }}>₪{item.price}</p></div><button onClick={() => { addToOrder(item); setPage('menu'); }} className="translate-y-4 bg-[#e8925a] px-4 py-2 text-sm font-bold text-[#1a0e07] opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">{lang === 'ar' ? 'اطلب الآن' : 'Order now'}</button></div></div>
                  </motion.div>)}
                </div>
                <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-16 flex flex-col items-center justify-between gap-5 bg-[#1a0e07] p-8 text-center text-[#f5e6d3] md:flex-row md:text-right"><div><p className="font-serif text-3xl font-bold">{lang === 'ar' ? 'احجز طاولتك الآن' : 'Reserve your table now'}</p><p className="mt-2 text-[#f5e6d3]/65">{lang === 'ar' ? 'أمسية دافئة تبدأ بحجز بسيط.' : 'A warm evening starts with a simple reservation.'}</p></div><button onClick={() => setPage('reserve')} className="whitespace-nowrap px-7 py-3 font-bold text-[#1a0e07]" style={{ background: '#e8925a' }}>{lang === 'ar' ? 'ابدأ الحجز' : 'Book now'}</button></motion.div>
              </div>
            </section>
          </motion.div>
        )}

        {/* MENU */}
        {page === 'menu' && (
          <motion.div key="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-7xl px-4 md:px-6 py-10">
              <div className="flex items-center justify-between mb-8">
                <h1 className="font-serif text-3xl font-bold">{lang === 'ar' ? 'القائمة' : 'Menu'}</h1>
                {orderCount > 0 && (
                  <button onClick={() => setShowCart(!showCart)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-white" style={{ background: COLOR }}>
                    <ShoppingCart className="w-4 h-4" />
                    {lang === 'ar' ? `الطلب (${orderCount})` : `Order (${orderCount})`} — ₪{total}
                  </button>
                )}
              </div>

              {/* Category tabs */}
              <div className="flex gap-2 overflow-x-auto pb-3 mb-8">
                {MENU_CATEGORIES.map(cat => (
                  <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className="px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all" style={activeCategory === cat.id ? { background: COLOR, color: 'white' } : { background: 'hsl(213 38% 21%)', color: 'hsl(213 20% 55%)' }}>
                    {lang === 'ar' ? cat.ar : cat.en}
                  </button>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {menuItems.map(item => {
                  const inOrder = order.find(o => o.item.id === item.id);
                  return (
                    <div key={item.id} className="bg-card border border-border rounded-2xl overflow-hidden group">
                      <div className="h-36 overflow-hidden relative">
                        <img src={item.photo} alt={lang === 'ar' ? item.ar : item.en} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        {item.popular && <span className="absolute top-2 end-2 text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: `${COLOR}e0`, color: 'white' }}>{lang === 'ar' ? 'الأكثر طلباً' : 'Popular'}</span>}
                      </div>
                      <div className="p-4">
                        <div className="flex items-start justify-between mb-1">
                          <h3 className="font-semibold text-foreground">{lang === 'ar' ? item.ar : item.en}</h3>
                          <div className="flex items-center gap-1"><Star className="w-3 h-3 fill-amber-400 text-amber-400" /><span className="text-xs text-muted-foreground">{item.rating}</span></div>
                        </div>
                        <p className="text-xs text-muted-foreground mb-3">{lang === 'ar' ? item.descAr : item.descEn}</p>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-lg" style={{ color: COLOR }}>₪{item.price}</span>
                          {inOrder ? (
                            <div className="flex items-center border border-border rounded-lg overflow-hidden">
                              <button onClick={() => removeFromOrder(item.id)} className="w-8 h-8 flex items-center justify-center hover:bg-secondary transition-colors"><Minus className="w-3 h-3" /></button>
                              <span className="w-8 text-center text-sm font-semibold">{inOrder.qty}</span>
                              <button onClick={() => addToOrder(item)} className="w-8 h-8 flex items-center justify-center hover:bg-secondary transition-colors"><Plus className="w-3 h-3" /></button>
                            </div>
                          ) : (
                            <button onClick={() => addToOrder(item)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-white" style={{ background: COLOR }}>
                              <Plus className="w-3.5 h-3.5" />{lang === 'ar' ? 'أضف' : 'Add'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Cart panel */}
              {showCart && orderCount > 0 && (
                <div className="fixed inset-y-0 end-0 w-80 bg-card border-s border-border z-50 flex flex-col shadow-2xl">
                  <div className="flex items-center justify-between p-5 border-b border-border">
                    <h3 className="font-semibold">{lang === 'ar' ? 'طلبك' : 'Your Order'}</h3>
                    <button onClick={() => setShowCart(false)} className="text-muted-foreground hover:text-foreground">✕</button>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {order.map(o => (
                      <div key={o.item.id} className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0">
                          <img src={o.item.photo} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{lang === 'ar' ? o.item.ar : o.item.en}</p>
                          <p className="text-xs text-muted-foreground">₪{o.item.price} × {o.qty}</p>
                        </div>
                        <p className="text-sm font-bold" style={{ color: COLOR }}>₪{o.item.price * o.qty}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-5 border-t border-border">
                    <div className="flex justify-between font-bold mb-4">
                      <span>{lang === 'ar' ? 'الإجمالي' : 'Total'}</span>
                      <span style={{ color: COLOR }}>₪{total}</span>
                    </div>
                    <button onClick={() => { setShowCart(false); setPage('track'); }} className="w-full py-3 rounded-xl font-bold text-white" style={{ background: COLOR }}>
                      {lang === 'ar' ? 'تأكيد الطلب' : 'Place Order'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* RESERVE */}
        {page === 'reserve' && (
          <motion.div key="reserve" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-2xl px-4 md:px-6 py-10">
              {reserved ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: `${COLOR}20` }}>
                    <CheckCircle className="w-10 h-10" style={{ color: COLOR }} />
                  </div>
                  <h2 className="font-serif text-2xl font-bold mb-3">{lang === 'ar' ? 'تم تأكيد حجزك!' : 'Reservation Confirmed!'}</h2>
                  <p className="text-muted-foreground mb-6">
                    {lang === 'ar' ? `تم حجز طاولة لـ ${reserveGuests} أشخاص بتاريخ ${reserveDate} الساعة ${reserveTime}` : `Table for ${reserveGuests} reserved on ${reserveDate} at ${reserveTime}`}
                  </p>
                  <div className="demo-badge mx-auto w-fit mb-6">{lang === 'ar' ? 'نموذج توضيحي' : 'Demo Only'}</div>
                  <button onClick={() => setReserved(false)} className="px-6 py-3 rounded-xl border border-border text-foreground font-medium hover:bg-secondary transition-all">
                    {lang === 'ar' ? 'حجز آخر' : 'New Reservation'}
                  </button>
                </div>
              ) : (
                <>
                  <h1 className="font-serif text-3xl font-bold mb-2">{lang === 'ar' ? 'احجز طاولتك' : 'Reserve Your Table'}</h1>
                  <p className="text-muted-foreground mb-8">{lang === 'ar' ? 'اختر التاريخ والوقت والعدد لتأكيد حجزك.' : 'Choose date, time and party size to confirm your reservation.'}</p>

                  <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium block mb-1.5">{lang === 'ar' ? 'التاريخ' : 'Date'}</label>
                        <input type="date" value={reserveDate} onChange={e => setReserveDate(e.target.value)} className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red-500/50" />
                      </div>
                      <div>
                        <label className="text-sm font-medium block mb-1.5">{lang === 'ar' ? 'الوقت' : 'Time'}</label>
                        <div className="grid grid-cols-3 gap-2">
                          {['12:00', '14:00', '16:00', '18:00', '20:00', '21:30'].map(t => (
                            <button key={t} onClick={() => setReserveTime(t)} className="py-2 rounded-lg text-sm font-medium border transition-all" style={reserveTime === t ? { background: COLOR, borderColor: COLOR, color: 'white' } : { borderColor: 'hsl(213 32% 27%)', color: 'hsl(213 20% 55%)' }}>
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium block mb-1.5">{lang === 'ar' ? 'عدد الأشخاص' : 'Party Size'}</label>
                      <div className="flex items-center gap-4">
                        <button onClick={() => setReserveGuests(g => Math.max(1, g - 1))} className="w-10 h-10 border border-border rounded-lg flex items-center justify-center hover:bg-secondary transition-colors">
                          <Minus className="w-4 h-4" />
                        </button>
                        <div className="flex items-center gap-2">
                          <Users className="w-5 h-5 text-muted-foreground" />
                          <span className="text-2xl font-bold text-foreground">{reserveGuests}</span>
                          <span className="text-muted-foreground text-sm">{lang === 'ar' ? 'أشخاص' : 'guests'}</span>
                        </div>
                        <button onClick={() => setReserveGuests(g => Math.min(12, g + 1))} className="w-10 h-10 border border-border rounded-lg flex items-center justify-center hover:bg-secondary transition-colors">
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium block mb-1.5">{lang === 'ar' ? 'الاسم' : 'Name'}</label>
                      <input placeholder={lang === 'ar' ? 'اسمك الكامل' : 'Your full name'} className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-red-500/50" />
                    </div>

                    <button
                      onClick={() => { if (reserveDate && reserveTime) setReserved(true); }}
                      disabled={!reserveDate || !reserveTime}
                      className="w-full py-3.5 rounded-xl font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-0.5 transition-all"
                      style={{ background: COLOR }}
                    >
                      {lang === 'ar' ? 'تأكيد الحجز' : 'Confirm Reservation'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}

        {/* TRACK */}
        {page === 'track' && (
          <motion.div key="track" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-2xl px-4 md:px-6 py-10">
              <h1 className="font-serif text-3xl font-bold mb-8">{lang === 'ar' ? 'تتبع طلبك' : 'Track Your Order'}</h1>

              <div className="bg-card border border-border rounded-2xl p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">{lang === 'ar' ? 'رقم الطلب' : 'Order #'}</p>
                    <p className="font-bold text-foreground">#ASL-3842</p>
                  </div>
                  <div className="text-end">
                    <p className="text-sm text-muted-foreground">{lang === 'ar' ? 'الوقت المتوقع' : 'Expected'}</p>
                    <p className="font-bold" style={{ color: COLOR }}>~12:40</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {ORDER_STEPS.map((step, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step.done ? 'text-white' : 'bg-card border-2 border-border'}`} style={step.done ? { background: COLOR } : {}}>
                          {step.done ? <CheckCircle className="w-4 h-4" /> : <span className="text-xs text-muted-foreground">{i + 1}</span>}
                        </div>
                        {i < ORDER_STEPS.length - 1 && <div className={`w-0.5 h-8 mt-1 ${step.done ? '' : 'bg-border'}`} style={step.done ? { background: COLOR } : {}} />}
                      </div>
                      <div className="flex-1 pb-4">
                        <p className={`font-medium ${step.done ? 'text-foreground' : 'text-muted-foreground'}`}>{lang === 'ar' ? step.ar : step.en}</p>
                        <p className="text-xs text-muted-foreground">{step.time}</p>
                      </div>
                      {i === 2 && (
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary animate-bounce">
                          <Utensils className="w-4 h-4" style={{ color: COLOR }} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Order summary */}
              <div className="bg-card border border-border rounded-2xl p-5">
                <h3 className="font-semibold mb-4">{lang === 'ar' ? 'تفاصيل الطلب' : 'Order Details'}</h3>
                {(order.length > 0 ? order : [{ item: MENU_ITEMS[0], qty: 1 }, { item: MENU_ITEMS[9], qty: 2 }]).map((o, i) => (
                  <div key={i} className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0">
                      <img src={o.item.photo} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{lang === 'ar' ? o.item.ar : o.item.en}</p>
                      <p className="text-xs text-muted-foreground">×{o.qty}</p>
                    </div>
                    <p className="text-sm font-bold" style={{ color: COLOR }}>₪{o.item.price * o.qty}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ABOUT */}
        {page === 'about' && (
          <motion.div key="about" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="max-w-4xl mx-auto">
              <div className="h-64 overflow-hidden relative">
                <img src={ABOUT_PHOTO} alt="restaurant interior" className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end p-8">
                  <h1 className="font-serif text-4xl font-bold">{lang === 'ar' ? 'مطعم الأصيل' : 'Al Aseel Restaurant'}</h1>
                </div>
              </div>
              <div className="px-4 md:px-6 py-10">
                <p className="text-muted-foreground text-lg mb-10 max-w-xl">
                  {lang === 'ar' ? 'منذ عام 1995، نقدم أشهى المأكولات الشرقية الأصيلة بوصفات موروثة جيلاً بعد جيل.' : "Since 1995, we've been serving authentic Eastern cuisine with recipes passed down through generations."}
                </p>

                <div className="grid md:grid-cols-3 gap-5 mb-12">
                  {[
                    { n: '25+', ar: 'سنة خبرة', en: 'Years Experience' },
                    { n: '50+', ar: 'طبق في القائمة', en: 'Menu Items' },
                    { n: '4.9', ar: 'تقييم العملاء', en: 'Customer Rating' },
                  ].map(s => (
                    <div key={s.n} className="bg-card border border-border rounded-2xl p-6 text-center">
                      <p className="font-serif text-4xl font-bold mb-2" style={{ color: COLOR }}>{s.n}</p>
                      <p className="text-muted-foreground">{lang === 'ar' ? s.ar : s.en}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-card border border-border rounded-2xl p-6">
                  <h3 className="font-semibold mb-4">{lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}</h3>
                  <div className="space-y-3">
                    {[
                      { icon: MapPin, ar: 'رام الله، شارع النيرة، بناية 45', en: 'Ramallah, Al-Nayra St., Building 45' },
                      { icon: Phone, ar: '02-XXX-XXXX', en: '02-XXX-XXXX' },
                      { icon: Clock, ar: 'يومياً 12:00 - 23:00', en: 'Daily 12:00 - 23:00' },
                    ].map(({ icon: Icon, ar, en }) => (
                      <div key={en} className="flex items-center gap-3">
                        <Icon className="w-4 h-4 shrink-0" style={{ color: COLOR }} />
                        <p className="text-sm text-muted-foreground">{lang === 'ar' ? ar : en}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {page === 'admin' && (
          <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-[calc(100vh-112px)] bg-[#100c0a] px-4 py-8 text-[#f5e6d3] sm:px-6 sm:py-10">
            <div className="mx-auto max-w-7xl">
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div><p className="text-xs font-black uppercase tracking-[.18em]" style={{ color: COLOR }}>{lang === 'ar' ? 'تشغيل المطعم الآن' : 'Live restaurant operations'}</p><h1 className="mt-2 font-serif text-3xl font-black sm:text-4xl">{lang === 'ar' ? 'مركز المطبخ والطلبات' : 'Kitchen & order control'}</h1><p className="mt-2 text-sm text-[#cbb9aa]">{lang === 'ar' ? 'الطلبات والطاولات وحالة التحضير في شاشة واحدة.' : 'Orders, tables and kitchen progress in one purpose-built workspace.'}</p></div>
                <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback', { detail: lang === 'ar' ? 'تم فتح طلب جديد' : 'New order opened' }))} className="min-h-12 rounded-xl px-5 font-black text-white" style={{ background: COLOR }}>{lang === 'ar' ? 'طلب يدوي جديد' : 'New manual order'}</button>
              </div>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[[ShoppingCart,'18','طلبات مفتوحة','Open orders'],[Clock,'11 د','متوسط التحضير','Avg. prep'],[Users,'14/22','طاولات مشغولة','Occupied tables'],[Utensils,'96%','جاهزية المطبخ','Kitchen readiness']].map(([Icon,value,ar,en]: any) => <div key={en} className="rounded-2xl border border-white/10 bg-[#1a1310] p-4 sm:p-5"><Icon className="size-5" style={{ color: COLOR }} /><b className="mt-4 block text-2xl">{value}</b><span className="text-xs text-[#b8a79a]">{lang === 'ar' ? ar : en}</span></div>)}</div>
              <div className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_.7fr]">
                <section className="rounded-3xl border border-white/10 bg-[#1a1310] p-4 sm:p-6"><div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-black">{lang === 'ar' ? 'طابور الطلبات' : 'Order queue'}</h2><span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">{lang === 'ar' ? 'متصل بالمطبخ' : 'Kitchen connected'}</span></div><div className="space-y-3">{[
                  ['#184','طاولة 7','2 مقلوبة، حمص، عصير','08:24','preparing'],['#183','توصيل — المصايف','شاورما، تبولة، كنافة','06:51','ready'],['#182','طاولة 12','مشاوي مشكلة × 2','03:14','new'],['#181','استلام من الفرع','فلافل × 3، شاي','12:08','preparing'],
                ].map(([id,channel,items,time,status]) => <article key={id} className="grid gap-3 rounded-2xl border border-white/8 bg-black/15 p-4 sm:grid-cols-[auto_1fr_auto] sm:items-center"><span className="font-mono text-sm font-black" style={{ color: COLOR }}>{id}</span><div><b className="text-sm">{channel}</b><p className="mt-1 text-xs leading-5 text-[#b8a79a]">{items}</p></div><div className="flex items-center gap-2 sm:flex-col sm:items-end"><span className="text-xs text-[#b8a79a]">{time}</span><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-bold">{status === 'ready' ? (lang === 'ar' ? 'جاهز' : 'Ready') : status === 'new' ? (lang === 'ar' ? 'قبول' : 'Accept') : (lang === 'ar' ? 'قيد التحضير' : 'Preparing')}</button></div></article>)}</div></section>
                <aside className="space-y-6"><section className="rounded-3xl border border-white/10 bg-[#1a1310] p-5"><h2 className="font-black">{lang === 'ar' ? 'محطات المطبخ' : 'Kitchen stations'}</h2><div className="mt-5 space-y-4">{[['المشاوي','Grill',82],['الأطباق الساخنة','Hot kitchen',64],['الحلويات','Dessert',38],['التغليف','Packing',51]].map(([ar,en,val]: any) => <div key={en}><div className="mb-1.5 flex justify-between text-xs"><span>{lang === 'ar' ? ar : en}</span><b>{val}%</b></div><div className="h-2 overflow-hidden rounded-full bg-white/8"><div className="h-full rounded-full" style={{ width: `${val}%`, background: COLOR }} /></div></div>)}</div></section><section className="rounded-3xl border border-white/10 bg-[#1a1310] p-5"><h2 className="font-black">{lang === 'ar' ? 'حالة الصالة' : 'Dining room'}</h2><div className="mt-4 grid grid-cols-5 gap-2">{Array.from({ length: 20 },(_,i) => <button key={i} onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="aspect-square rounded-lg border text-xs font-bold" style={{ borderColor: i % 4 === 0 ? `${COLOR}70` : 'rgba(255,255,255,.1)', background: i % 4 === 0 ? `${COLOR}20` : 'rgba(255,255,255,.04)' }}>{i+1}</button>)}</div></section></aside>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </DemoShell>
  );
}
