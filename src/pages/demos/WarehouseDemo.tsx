import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import DemoShell from './DemoShell';
import { Package, Truck, ClipboardList, BarChart3, AlertCircle, QrCode, CheckCircle, Search, Plus, ArrowLeft, ArrowRight, Warehouse, Boxes, ScanLine } from 'lucide-react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const COLOR = '#e67e22';

const A = (n: number) => `${import.meta.env.BASE_URL}assets/showcase/warehouse-${n}.png`;
const sq = '?auto=format&fit=crop&w=200&h=200&q=80';

const ITEMS = [
  { id: 'W-001', nameAr: 'لابتوب Dell XPS 15', nameEn: 'Dell XPS 15 Laptop', category: 'electronics', qty: 12, min: 5, location: 'A-1', photo: A(2), price: 1200 },
  { id: 'W-002', nameAr: 'طابعة HP LaserJet', nameEn: 'HP LaserJet Printer', category: 'electronics', qty: 4, min: 5, location: 'A-2', photo: A(3), price: 350 },
  { id: 'W-003', nameAr: 'كرسي مكتبي', nameEn: 'Office Chair', category: 'furniture', qty: 28, min: 10, location: 'B-1', photo: A(4), price: 280 },
  { id: 'W-004', nameAr: 'ورق A4 (رزمة)', nameEn: 'A4 Paper Ream', category: 'supplies', qty: 3, min: 10, location: 'C-3', photo: A(1), price: 8 },
  { id: 'W-005', nameAr: 'iPhone 15 Pro', nameEn: 'iPhone 15 Pro', category: 'electronics', qty: 7, min: 3, location: 'A-3', photo: A(2), price: 1100 },
  { id: 'W-006', nameAr: 'مكتب خشبي', nameEn: 'Wooden Desk', category: 'furniture', qty: 9, min: 4, location: 'B-2', photo: A(3), price: 450 },
  { id: 'W-007', nameAr: 'ماوس لاسلكي', nameEn: 'Wireless Mouse', category: 'electronics', qty: 22, min: 8, location: 'A-4', photo: A(4), price: 45 },
  { id: 'W-008', nameAr: 'أقلام حبر', nameEn: 'Ink Pens (box)', category: 'supplies', qty: 2, min: 10, location: 'C-4', photo: A(1), price: 15 },
];

const INBOUND = [
  { id: 'IN-001', titleAr: 'شحنة أجهزة إلكترونية', titleEn: 'Electronics Shipment', Icon: Package, qty: 45, date: '2026-08-24', status: 'pending', supplier: 'Tech Imports Ltd.' },
  { id: 'IN-002', titleAr: 'وصول شاحنة الأثاث', titleEn: 'Furniture Truck Arrival', Icon: Truck, qty: 12, date: '2026-08-22', status: 'received', supplier: 'Home Office Co.' },
  { id: 'IN-003', titleAr: 'طلبية مستلزمات مكتبية', titleEn: 'Office Supplies Order', Icon: ClipboardList, qty: 200, date: '2026-08-20', status: 'received', supplier: 'Office World' },
];

const OUTBOUND = [
  { id: 'OUT-001', destAr: 'مكتب رام الله', destEn: 'Ramallah Office', items: [ITEMS[0], ITEMS[6]], status: 'dispatched', date: '2026-08-21' },
  { id: 'OUT-002', destAr: 'مكتب نابلس', destEn: 'Nablus Office', items: [ITEMS[2], ITEMS[5]], status: 'pending', date: '2026-08-25' },
  { id: 'OUT-003', destAr: 'فرع الخليل', destEn: 'Hebron Branch', items: [ITEMS[4]], status: 'pending', date: '2026-08-26' },
];

const REPORTS_DATA = [
  { month: { ar: 'مايو', en: 'May' }, inbound: 40, outbound: 35 },
  { month: { ar: 'يونيو', en: 'Jun' }, inbound: 55, outbound: 48 },
  { month: { ar: 'يوليو', en: 'Jul' }, inbound: 38, outbound: 42 },
  { month: { ar: 'أغسطس', en: 'Aug' }, inbound: 70, outbound: 60 },
];

function CountStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const timer = window.setInterval(() => setCount(current => {
      const next = current + Math.max(1, Math.ceil((value - current) / 12));
      if (next >= value) { window.clearInterval(timer); return value; }
      return next;
    }), 45);
    return () => window.clearInterval(timer);
  }, [visible, value]);
  return <div ref={ref} className="text-center"><p className="text-3xl font-black text-white">{count.toLocaleString()}{suffix}</p><p className="mt-1 text-sm text-slate-400">{label}</p></div>;
}

export default function WarehouseDemo() {
  const { lang, dir } = useI18n();
  const [page, setPage] = useState<'home' | 'inventory' | 'receiving' | 'dispatch' | 'reports'>('home');
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [selectedInbound, setSelectedInbound] = useState<string | null>(null);
  const [selectedOutbound, setSelectedOutbound] = useState<string | null>(null);
  const [dispatchDone, setDispatchDone] = useState(false);
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const navItems = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home' },
    { id: 'inventory', labelAr: 'المخزون', labelEn: 'Inventory' },
    { id: 'receiving', labelAr: 'الاستلام', labelEn: 'Receiving' },
    { id: 'dispatch', labelAr: 'الشحن', labelEn: 'Dispatch' },
    { id: 'reports', labelAr: 'التقارير', labelEn: 'Reports' },
  ];

  const cats = ['all', 'electronics', 'furniture', 'supplies'];
  const filtered = ITEMS.filter(item => {
    const matchCat = catFilter === 'all' || item.category === catFilter;
    const matchSearch = !search || item.nameAr.includes(search) || item.nameEn.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const lowStock = ITEMS.filter(i => i.qty < i.min);
  const maxVal = Math.max(...REPORTS_DATA.map(d => Math.max(d.inbound, d.outbound)));

  const catLabel = (cat: string) => {
    const m: Record<string, { ar: string; en: string }> = {
      all: { ar: 'الكل', en: 'All' },
      electronics: { ar: 'إلكترونيات', en: 'Electronics' },
      furniture: { ar: 'أثاث', en: 'Furniture' },
      supplies: { ar: 'مستلزمات', en: 'Supplies' },
    };
    return lang === 'ar' ? m[cat].ar : m[cat].en;
  };

  return (
    <DemoShell
      nameAr="مخزون"
      nameEn="Inventory"
      navItems={navItems}
      currentPage={page}
      onNavigate={p => { setPage(p as any); setSelectedInbound(null); setSelectedOutbound(null); setDispatchDone(false); }}
      color={COLOR}
    >
      <AnimatePresence mode="wait">
        {page === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ background: '#1a2332' }}>
            <style dangerouslySetInnerHTML={{ __html: `@keyframes scan-line { 0%{transform:translateX(-130%)} 100%{transform:translateX(130%)} } .warehouse-cta:after{content:"";position:absolute;inset:0;width:35%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.65),transparent);animation:scan-line 2.4s infinite}` }} />
            <section className="relative min-h-screen overflow-hidden flex items-center" style={{ background: '#1c2530' }}>
              <div className="absolute inset-0 bg-cover bg-center opacity-35" style={{ backgroundImage: `url(${A(1)})` }} />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg,#1c2530 10%,rgba(28,37,48,.86) 50%,rgba(28,37,48,.55))' }} />
              <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:items-center">
                <div>
                  <div className="mb-5 flex w-fit items-center gap-2 border border-orange-400/40 bg-orange-500/10 px-3 py-1.5 text-xs font-bold tracking-widest text-orange-300"><Warehouse className="h-4 w-4" /> SMART WAREHOUSE SYSTEM</div>
                  <h1 className="text-5xl font-black leading-tight text-white md:text-7xl">{lang === 'ar' ? 'إدارة مخزونك بذكاء.' : 'Control inventory intelligently.'}</h1>
                  <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">{lang === 'ar' ? 'استقبال، تخزين، شحن — كل شيء تحت سيطرتك' : 'Receive, store and ship — everything under control.'}</p>
                  <div className="mt-9 flex flex-wrap gap-4">
                    <button onClick={() => setPage('inventory')} className="warehouse-cta relative overflow-hidden bg-orange-500 px-7 py-4 font-black text-slate-950 transition-transform hover:-translate-y-1">{lang === 'ar' ? 'ابدأ الإدارة الذكية' : 'Start smart management'}</button>
                    <button onClick={() => setPage('reports')} className="border border-slate-500 px-7 py-4 font-bold text-white hover:border-orange-400">{lang === 'ar' ? 'استكشف التقارير' : 'Explore reports'}</button>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                  {[['99.9%','دقة المخزون'], ['2x','سرعة الشحن'], ['صفر','أخطاء تشغيلية']].map(([num, label], i) => <motion.div key={label} initial={{ opacity: 0, x: 70 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .25 + i * .16 }} className="border-r-4 border-orange-500 bg-slate-900/90 p-5 shadow-2xl"><p className="text-3xl font-black text-orange-400">{num}</p><p className="mt-1 text-sm text-slate-300">{label}</p></motion.div>)}
                </div>
              </div>
            </section>
            <section className="mx-auto max-w-7xl px-6 py-20">
              <p className="text-sm font-bold tracking-[.25em] text-orange-400">{lang === 'ar' ? 'العمليات الأساسية' : 'CORE OPERATIONS'}</p><h2 className="mt-3 text-4xl font-black text-white">{lang === 'ar' ? 'وحداتنا' : 'Our modules'}</h2>
              <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {[[Package,'الاستقبال'],[Boxes,'إدارة الأرفف'],[Truck,'الشحن'],[BarChart3,'التقارير']].map(([Icon, title]: any) => <motion.button whileHover={{ scale: 1.04, boxShadow: '0 0 28px rgba(230,126,34,.35)' }} onClick={() => setPage(title === 'الاستقبال' ? 'receiving' : title === 'الشحن' ? 'dispatch' : title === 'التقارير' ? 'reports' : 'inventory')} key={title} className="border border-slate-700 bg-[#1c2530] p-6 text-right transition-colors hover:border-orange-500"><Icon className="h-9 w-9 text-orange-400" /><h3 className="mt-7 text-xl font-bold text-white">{title}</h3><p className="mt-2 text-sm text-slate-400">تشغيل دقيق ومتصل في الوقت الحقيقي</p></motion.button>)}
              </div>
              <div className="my-20 grid grid-cols-2 gap-8 border-y border-slate-700 py-10 md:grid-cols-4"><CountStat value={500} suffix="+" label="مستودع" /><CountStat value={99} suffix=".9%" label="دقة" /><CountStat value={2} suffix="m+" label="طلب يومياً" /><CountStat value={24} suffix="/7" label="دعم متواصل" /></div>
              <div className="flex flex-col items-center justify-between gap-5 border border-orange-500/40 bg-orange-500/10 p-8 text-center md:flex-row md:text-right"><div><h2 className="text-2xl font-black text-white">ابدأ تجربتك الآن</h2><p className="mt-2 text-slate-300">حوّل مستودعك إلى عملية ذكية متكاملة.</p></div><button onClick={() => setPage('inventory')} className="bg-orange-500 px-7 py-3 font-bold text-slate-950"><ScanLine className="ml-2 inline h-5 w-5" />ابدأ الإدارة الذكية</button></div>
            </section>
          </motion.div>
        )}

        {/* INVENTORY */}
        {page === 'inventory' && (
          <motion.div key="inventory" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Hero */}
            <div className="relative overflow-hidden flex items-center" style={{ background: 'linear-gradient(135deg, #0a2018 0%, #143828 50%, #0a2018 100%)', minHeight: '140px' }}>
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #5ba891 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
              <div className="relative z-10 mx-auto max-w-6xl px-6 py-8 w-full">
                <p className="text-xs font-semibold tracking-widest uppercase mb-1.5" style={{ color: COLOR }}>{lang === 'ar' ? 'مخزون' : 'Inventory'}</p>
                <h1 className="font-serif text-2xl font-bold text-white">{lang === 'ar' ? 'إدارة المخزون' : 'Inventory Management'}</h1>
                <div className="flex gap-6 mt-3">
                  {[
                    { ar: 'أصناف', en: 'SKUs', val: ITEMS.length },
                    { ar: 'منخفض', en: 'Low Stock', val: lowStock.length, warn: true },
                  ].map(s => (
                    <div key={s.en}>
                      <p className="text-xl font-bold" style={{ color: s.warn && s.val > 0 ? '#c9a870' : COLOR }}>{s.val}</p>
                      <p className="text-xs text-gray-400">{lang === 'ar' ? s.ar : s.en}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mx-auto max-w-6xl px-4 md:px-6 py-8">
              {/* Filters */}
              <div className="flex flex-wrap gap-3 mb-6">
                <div className="relative flex-1 min-w-[160px]">
                  <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input value={search} onChange={e => setSearch(e.target.value)} placeholder={lang === 'ar' ? 'بحث...' : 'Search...'} className="w-full bg-background border border-border rounded-xl ps-9 pe-4 py-2.5 text-sm text-foreground focus:outline-none" />
                </div>
                <div className="flex gap-2">
                  {cats.map(c => (
                    <button key={c} onClick={() => setCatFilter(c)} className="px-4 py-2 rounded-xl text-sm font-medium transition-all" style={catFilter === c ? { background: COLOR, color: 'white' } : { background: 'hsl(213 38% 21%)', color: 'hsl(213 20% 55%)' }}>
                      {catLabel(c)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filtered.map(item => (
                  <div key={item.id} className={`bg-card border rounded-2xl overflow-hidden hover:-translate-y-0.5 transition-all ${item.qty < item.min ? 'border-amber-500/30' : 'border-border hover:border-emerald-500/30'}`}>
                    <div className="h-32 overflow-hidden">
                      <img src={item.photo} alt={lang === 'ar' ? item.nameAr : item.nameEn} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                      <p className="font-semibold text-sm text-foreground mb-1">{lang === 'ar' ? item.nameAr : item.nameEn}</p>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs bg-secondary px-2 py-0.5 rounded text-muted-foreground">{item.location}</span>
                        <span className={`text-xs font-semibold ${item.qty < item.min ? 'text-amber-400' : 'text-foreground'}`}>{item.qty} {lang === 'ar' ? 'قطعة' : 'units'}</span>
                      </div>
                      <div className="h-1.5 bg-secondary rounded-full mb-2">
                        <div className="h-full rounded-full" style={{ width: `${Math.min((item.qty / (item.min * 3)) * 100, 100)}%`, background: item.qty < item.min ? '#c9a870' : COLOR }} />
                      </div>
                      {item.qty < item.min && (
                        <div className="flex items-center gap-1 text-xs text-amber-400">
                          <AlertCircle className="w-3 h-3" />
                          <span>{lang === 'ar' ? 'مخزون منخفض' : 'Low stock'}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* RECEIVING */}
        {page === 'receiving' && (
          <motion.div key="receiving" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-4xl px-4 md:px-6 py-10">
              <div className="flex items-center justify-between mb-6">
                <h1 className="font-serif text-3xl font-bold">{lang === 'ar' ? 'استلام الشحنات' : 'Receive Shipments'}</h1>
                <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-black hover:-translate-y-px transition-all" style={{ background: COLOR }}>
                  <Plus className="w-4 h-4" /> {lang === 'ar' ? 'شحنة جديدة' : 'New Shipment'}
                </button>
              </div>

              <div className="space-y-4">
                {INBOUND.map(ship => (
                  <div key={ship.id} className="bg-card border border-border rounded-2xl p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${COLOR}15` }}>
                        <ship.Icon className="w-6 h-6" style={{ color: COLOR }} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-foreground">{lang === 'ar' ? ship.titleAr : ship.titleEn}</h3>
                            <p className="text-sm text-muted-foreground">{ship.supplier}</p>
                          </div>
                          <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${ship.status === 'received' ? '' : 'bg-amber-500/20 text-amber-400'}`} style={ship.status === 'received' ? { background: `${COLOR}20`, color: COLOR } : {}}>
                            {ship.status === 'received' ? (lang === 'ar' ? 'مستلمة' : 'Received') : (lang === 'ar' ? 'معلقة' : 'Pending')}
                          </span>
                        </div>
                        <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1"><Package className="w-3.5 h-3.5" /> {ship.qty} {lang === 'ar' ? 'قطعة' : 'units'}</span>
                          <span>{ship.date}</span>
                          <span className="font-mono text-xs">{ship.id}</span>
                        </div>
                      </div>
                    </div>

                    {ship.status === 'pending' && (
                      <div className="mt-4 pt-4 border-t border-border flex gap-3">
                        <button onClick={() => setSelectedInbound(ship.id)} className="px-5 py-2.5 rounded-xl text-sm font-semibold text-black hover:-translate-y-px transition-all" style={{ background: COLOR }}>
                          <QrCode className="w-4 h-4 inline me-1" /> {lang === 'ar' ? 'مسح وتأكيد' : 'Scan & Confirm'}
                        </button>
                        {selectedInbound === ship.id && (
                          <div className="flex items-center gap-3">
                            <div className="flex gap-1">
                              {Array.from({ length: 12 }).map((_, i) => (
                                <div key={i} className="w-1 rounded-sm" style={{ height: `${16 + Math.sin(i * 2.3) * 10}px`, background: COLOR }} />
                              ))}
                            </div>
                            <CheckCircle className="w-5 h-5" style={{ color: COLOR }} />
                            <span className="text-sm font-semibold" style={{ color: COLOR }}>{lang === 'ar' ? 'تم التأكيد!' : 'Confirmed!'}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* DISPATCH */}
        {page === 'dispatch' && (
          <motion.div key="dispatch" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-4xl px-4 md:px-6 py-10">
              <div className="flex items-center justify-between mb-6">
                <h1 className="font-serif text-3xl font-bold">{lang === 'ar' ? 'الشحن والتوزيع' : 'Dispatch & Delivery'}</h1>
                <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-black" style={{ background: COLOR }}>
                  <Plus className="w-4 h-4" /> {lang === 'ar' ? 'طلب شحن' : 'New Order'}
                </button>
              </div>

              <div className="space-y-4">
                {OUTBOUND.map(order => (
                  <div key={order.id} className="bg-card border border-border rounded-2xl p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-foreground">{lang === 'ar' ? order.destAr : order.destEn}</h3>
                        <p className="text-sm text-muted-foreground font-mono">{order.id} · {order.date}</p>
                      </div>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${order.status === 'dispatched' ? '' : 'bg-amber-500/20 text-amber-400'}`} style={order.status === 'dispatched' ? { background: `${COLOR}20`, color: COLOR } : {}}>
                        {order.status === 'dispatched' ? (lang === 'ar' ? 'تم الشحن' : 'Dispatched') : (lang === 'ar' ? 'معلق' : 'Pending')}
                      </span>
                    </div>

                    {/* Ordered items */}
                    <div className="space-y-2 mb-4">
                      {order.items.map(item => (
                        <div key={item.id} className="flex items-center gap-3 p-2.5 bg-background rounded-xl">
                          <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0">
                            <img src={item.photo} alt="" className="w-full h-full object-cover" />
                          </div>
                          <span className="flex-1 text-sm text-foreground">{lang === 'ar' ? item.nameAr : item.nameEn}</span>
                          <span className="text-xs text-muted-foreground">{item.location}</span>
                        </div>
                      ))}
                    </div>

                    {order.status !== 'dispatched' && (
                      <div className="pt-4 border-t border-border flex gap-3">
                        <button onClick={() => { setSelectedOutbound(order.id); setDispatchDone(true); }} className="px-5 py-2.5 rounded-xl text-sm font-semibold text-black hover:-translate-y-px transition-all" style={{ background: COLOR }}>
                          <Truck className="w-4 h-4 inline me-1" /> {lang === 'ar' ? 'تأكيد الشحن' : 'Dispatch Now'}
                        </button>
                        {selectedOutbound === order.id && dispatchDone && (
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5" style={{ color: COLOR }} />
                            <span className="text-sm font-semibold" style={{ color: COLOR }}>{lang === 'ar' ? 'تم الشحن!' : 'Dispatched!'}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* REPORTS */}
        {page === 'reports' && (
          <motion.div key="reports" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-5xl px-4 md:px-6 py-10">
              <h1 className="font-serif text-3xl font-bold mb-8">{lang === 'ar' ? 'تقارير المستودع' : 'Warehouse Reports'}</h1>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { ar: 'إجمالي الأصناف', en: 'Total SKUs', val: ITEMS.length, color: COLOR },
                  { ar: 'منخفض المخزون', en: 'Low Stock', val: lowStock.length, color: '#c9a870' },
                  { ar: 'واردة هذا الشهر', en: 'Inbound This Month', val: 92, color: '#7090c9' },
                  { ar: 'صادرة هذا الشهر', en: 'Outbound This Month', val: 85, color: '#c97060' },
                ].map(({ ar, en, val, color }) => (
                  <div key={en} className="bg-card border border-border rounded-2xl p-5 text-center">
                    <p className="text-2xl font-bold mb-1" style={{ color }}>{val}</p>
                    <p className="text-xs text-muted-foreground">{lang === 'ar' ? ar : en}</p>
                  </div>
                ))}
              </div>

              <div className="bg-card border border-border rounded-2xl p-6 mb-6">
                <h3 className="font-semibold mb-5">{lang === 'ar' ? 'حركة المستودع الشهرية' : 'Monthly Warehouse Activity'}</h3>
                <div className="flex items-end gap-6 h-40">
                  {REPORTS_DATA.map((d, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full flex gap-1">
                        <div className="flex-1 rounded-t-lg" style={{ height: `${(d.inbound / maxVal) * 120}px`, background: '#7090c9' }} />
                        <div className="flex-1 rounded-t-lg" style={{ height: `${(d.outbound / maxVal) * 120}px`, background: COLOR }} />
                      </div>
                      <span className="text-xs text-muted-foreground">{lang === 'ar' ? d.month.ar : d.month.en}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4 mt-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground"><div className="w-3 h-3 rounded-sm bg-[#7090c9]" />{lang === 'ar' ? 'واردة' : 'Inbound'}</div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground"><div className="w-3 h-3 rounded-sm" style={{ background: COLOR }} />{lang === 'ar' ? 'صادرة' : 'Outbound'}</div>
                </div>
              </div>

              {lowStock.length > 0 && (
                <div className="bg-card border border-amber-500/20 rounded-2xl p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertCircle className="w-5 h-5 text-amber-400" />
                    <h3 className="font-semibold">{lang === 'ar' ? 'تنبيه: أصناف منخفضة المخزون' : 'Alert: Low Stock Items'}</h3>
                  </div>
                  <div className="space-y-2">
                    {lowStock.map(item => (
                      <div key={item.id} className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0">
                          <img src={item.photo} alt="" className="w-full h-full object-cover" />
                        </div>
                        <span className="flex-1 text-foreground">{lang === 'ar' ? item.nameAr : item.nameEn}</span>
                        <span className="text-amber-400 font-semibold">{item.qty}/{item.min}</span>
                        <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="text-xs px-3 py-1 rounded-lg border border-amber-500/30 text-amber-400 hover:bg-amber-500/10 transition-all">
                          {lang === 'ar' ? 'طلب' : 'Reorder'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </DemoShell>
  );
}
