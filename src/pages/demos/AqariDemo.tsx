import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import DemoShell from './DemoShell';
import {
  Search, Heart, MapPin, Bed, Bath, Maximize2, Star,
  Phone, MessageCircle, CheckCircle, ChevronRight, Upload,
  Users, BarChart3, Shield, Building2, Home, Layers,
  Calculator, Bell, Eye, Trash2, Plus, Filter, ShoppingBag, Crown,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const COLOR = '#FF385C';
const A = (n: number) => `${import.meta.env.BASE_URL}assets/showcase/aqari-${n}.png`;

const PROPERTIES = [
  { id: 1, titleAr: 'شقة فاخرة في رام الله', titleEn: 'Luxury Apt. in Ramallah', cityAr: 'رام الله', cityEn: 'Ramallah', type: 'apartment', mode: 'sale', price: 220000, area: 150, beds: 3, baths: 2, floor: 4, verified: true, photo: A(1), views: 342, rating: 4.8 },
  { id: 2, titleAr: 'منزل مستقل في بيرزيت', titleEn: 'Standalone House in Birzeit', cityAr: 'بيرزيت', cityEn: 'Birzeit', type: 'house', mode: 'sale', price: 350000, area: 280, beds: 4, baths: 3, floor: 0, verified: true, photo: A(2), views: 218, rating: 4.9 },
  { id: 3, titleAr: 'شقة للإيجار في نابلس', titleEn: 'Apartment for Rent in Nablus', cityAr: 'نابلس', cityEn: 'Nablus', type: 'apartment', mode: 'rent', price: 1200, area: 110, beds: 2, baths: 1, floor: 2, verified: false, photo: A(3), views: 95, rating: 4.5 },
  { id: 4, titleAr: 'فيلا فاخرة في أريحا', titleEn: 'Luxury Villa in Jericho', cityAr: 'أريحا', cityEn: 'Jericho', type: 'villa', mode: 'sale', price: 580000, area: 450, beds: 5, baths: 4, floor: 0, verified: true, photo: A(4), views: 521, rating: 5.0 },
  { id: 5, titleAr: 'أرض تجارية في الخليل', titleEn: 'Commercial Land in Hebron', cityAr: 'الخليل', cityEn: 'Hebron', type: 'land', mode: 'sale', price: 185000, area: 800, beds: 0, baths: 0, floor: 0, verified: true, photo: A(1), views: 183, rating: 4.6 },
  { id: 6, titleAr: 'مكتب في مركز رام الله', titleEn: 'Office in Ramallah Center', cityAr: 'رام الله', cityEn: 'Ramallah', type: 'office', mode: 'rent', price: 2500, area: 75, beds: 0, baths: 1, floor: 3, verified: false, photo: A(2), views: 67, rating: 4.3 },
];

const CITIES = ['رام الله', 'القدس', 'نابلس', 'الخليل', 'جنين', 'طولكرم', 'بيت لحم', 'أريحا'];
const PROP_TYPES = [{ id: 'all', ar: 'الكل' }, { id: 'apartment', ar: 'شقة' }, { id: 'house', ar: 'منزل' }, { id: 'villa', ar: 'فيلا' }, { id: 'land', ar: 'أرض' }, { id: 'office', ar: 'مكتب' }];
const MODES = [{ id: 'all', ar: 'الكل' }, { id: 'sale', ar: 'للبيع' }, { id: 'rent', ar: 'للإيجار' }];

const ADMIN_LISTINGS = [
  { id: 'PR-1042', titleAr: 'شقة فاخرة في رام الله', user: 'أحمد النابلسي', status: 'pending', date: '2026-08-23' },
  { id: 'PR-1041', titleAr: 'منزل مستقل في بيرزيت', user: 'سامي الجراح', status: 'approved', date: '2026-08-22' },
  { id: 'PR-1040', titleAr: 'محل تجاري في نابلس', user: 'محمد العبيد', status: 'rejected', date: '2026-08-21' },
  { id: 'PR-1039', titleAr: 'أرض في الخليل', user: 'خالد الحموري', status: 'pending', date: '2026-08-21' },
];

function PriceTag({ p }: { p: typeof PROPERTIES[0] }) {
  return <span className="font-bold text-lg" style={{ color: COLOR }}>₪{p.price.toLocaleString()} {p.mode === 'rent' ? '/شهر' : ''}</span>;
}

export default function AqariDemo() {
  const { lang } = useI18n();
  const [page, setPage] = useState<'home' | 'search' | 'property' | 'add' | 'messages' | 'account' | 'admin'>('home');
  const [adminTab, setAdminTab] = useState<'overview' | 'listings' | 'users' | 'verifications' | 'cities' | 'packages'>('overview');
  const [selectedProp, setSelectedProp] = useState(PROPERTIES[0]);
  const [typeFilter, setTypeFilter] = useState('all');
  const [modeFilter, setModeFilter] = useState('all');
  const [favorites, setFavorites] = useState<number[]>([1]);
  const [addStep, setAddStep] = useState(1);
  const [mortgagePrice, setMortgagePrice] = useState(220000);
  const [activeMsg, setActiveMsg] = useState(0);
  const [searchCity, setSearchCity] = useState('');

  const filtered = PROPERTIES.filter(p =>
    (typeFilter === 'all' || p.type === typeFilter) &&
    (modeFilter === 'all' || p.mode === modeFilter) &&
    (!searchCity || p.cityAr.includes(searchCity))
  );

  const monthly = Math.round(mortgagePrice * 0.006);

  const navItems = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home' },
    { id: 'search', labelAr: 'البحث', labelEn: 'Search' },
    { id: 'add', labelAr: 'أضف عقارك', labelEn: 'List Property' },
    { id: 'messages', labelAr: 'الرسائل', labelEn: 'Messages' },
    { id: 'account', labelAr: 'حسابي', labelEn: 'My Account' },
    { id: 'admin', labelAr: 'لوحة التحكم', labelEn: 'Admin' },
  ];

  const light = { backgroundColor: '#F7F7F7', color: '#111', minHeight: '100vh', direction: 'rtl' as const };

  return (
    <DemoShell nameAr="عقارات" nameEn="Real Estate" navItems={navItems} currentPage={page} onNavigate={p => { setPage(p as any); setAddStep(1); }} color={COLOR}>
      <AnimatePresence mode="wait">

        {/* HOME */}
        {page === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ background: '#f7f7f7', color: '#1a1a1a' }} dir="rtl">
            <style dangerouslySetInnerHTML={{ __html: `
              @keyframes red-ripple { 0% { box-shadow:0 0 0 0 rgba(255,56,92,.45) } 100% { box-shadow:0 0 0 16px rgba(255,56,92,0) } }
              .aq-search:focus-within { box-shadow:0 10px 35px rgba(255,56,92,.17),0 0 0 3px rgba(255,56,92,.12); } .aq-search-button:active { animation:red-ripple .65s ease-out; }
              .aq-type:after { content:""; position:absolute; height:3px; bottom:0; right:50%; left:50%; background:#ff385c; transition:.25s; } .aq-type:hover:after { right:0; left:0; }
            ` }} />
            <section className="relative min-h-screen overflow-hidden bg-white pt-20 text-center">
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="relative z-10 px-5">
                <p className="text-xs font-bold tracking-[.2em] text-[#ff385c] mb-5">عقارات موثّقة في فلسطين</p>
                <h1 className="font-bold text-5xl md:text-7xl tracking-tight mb-7">ابحث عن منزلك القادم.</h1>
                <div className="aq-search max-w-5xl mx-auto bg-white rounded-full p-2 border border-neutral-200 shadow-xl flex flex-wrap md:flex-nowrap items-center text-right transition-shadow">
                  <label className="flex-1 min-w-[145px] px-5 py-2 border-l border-neutral-200"><span className="block text-[11px] font-bold">المدينة</span><input onChange={e => setSearchCity(e.target.value)} placeholder="أين تريد السكن؟" className="w-full text-sm outline-none mt-1" /></label>
                  <label className="flex-1 min-w-[135px] px-5 py-2 border-l border-neutral-200"><span className="block text-[11px] font-bold">نوع العقار</span><select onChange={e => setTypeFilter(e.target.value)} className="w-full text-sm outline-none bg-transparent mt-1"><option value="all">كل العقارات</option>{PROP_TYPES.slice(1).map(t => <option key={t.id} value={t.id}>{t.ar}</option>)}</select></label>
                  <label className="flex-1 min-w-[120px] px-5 py-2"><span className="block text-[11px] font-bold">السعر</span><span className="block text-sm text-neutral-500 mt-1">أي سعر</span></label>
                  <button onClick={() => setPage('search')} className="aq-search-button rounded-full px-7 py-4 text-white font-bold flex items-center gap-2" style={{ background: COLOR }}><Search className="w-5 h-5" />بحث</button>
                </div>
                <div className="mt-8"><p className="text-sm text-neutral-500 mb-3">أو استعرض حسب المدينة:</p><div className="flex flex-wrap justify-center gap-2">{CITIES.slice(0, 5).map(c => <button key={c} onClick={() => { setSearchCity(c); setPage('search'); }} className="px-4 py-2 rounded-full text-sm border border-neutral-200 hover:bg-[#ff385c] hover:text-white hover:border-[#ff385c] transition-colors">{c}</button>)}</div></div>
                <p className="mt-10 text-sm text-neutral-500">أكثر من 5,000 عقار <span className="mx-2 text-neutral-300">|</span> موثّق ومضمون <span className="mx-2 text-neutral-300">|</span> مجاناً للباحثين</p>
              </motion.div>
              <div className="absolute w-[120%] -right-[10%] -bottom-24 h-56 grid grid-cols-5 gap-3 opacity-20 rotate-[-3deg]">{PROPERTIES.slice(0, 5).map(p => <img key={p.id} src={p.photo} alt="" className="w-full h-full object-cover rounded-2xl" />)}</div>
            </section>
            <section className="px-6 py-20"><div className="max-w-6xl mx-auto"><h2 className="text-3xl font-bold text-center mb-10">تصفّح حسب النوع</h2><div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">{[{ Icon: Building2, t: 'شقق' }, { Icon: Home, t: 'منازل' }, { Icon: Crown, t: 'فيلات' }, { Icon: Maximize2, t: 'أراضي' }, { Icon: Layers, t: 'مكاتب' }, { Icon: ShoppingBag, t: 'محلات' }].map(({ Icon, t }) => <button key={t} onClick={() => setPage('search')} className="aq-type relative overflow-hidden bg-white rounded-xl border border-transparent p-6 text-center hover:border-[#ff385c] hover:scale-[1.03] transition-all"><Icon className="w-7 h-7 mx-auto mb-3 text-[#ff385c]" /><span className="font-semibold text-sm">{t}</span></button>)}</div></div></section>
            <section className="px-6 py-20 bg-white"><div className="max-w-6xl mx-auto"><div className="flex justify-between items-end mb-9"><button onClick={() => setPage('search')} className="text-sm font-semibold text-[#ff385c]">عرض الكل ←</button><h2 className="text-3xl font-bold">عقارات مميزة</h2></div><div className="grid md:grid-cols-3 gap-6">{PROPERTIES.filter(p => p.verified).slice(0, 3).map((p, i) => <motion.button initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * .12 }} key={p.id} onClick={() => { setSelectedProp(p); setPage('property'); }} className="overflow-hidden rounded-2xl border border-neutral-100 shadow-sm text-right group bg-white"><div className="h-56 overflow-hidden relative"><img src={p.photo} alt={p.titleAr} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /><span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs text-white bg-[#ff385c]">{p.mode === 'sale' ? 'للبيع' : 'للإيجار'}</span></div><div className="p-5"><p className="font-bold">{p.titleAr}</p><p className="text-sm text-neutral-500 flex items-center gap-1 mt-2"><MapPin className="w-4 h-4 text-[#ff385c]" />{p.cityAr}</p><div className="flex justify-between items-center mt-4"><span className="text-sm text-neutral-500">{p.beds} غرف · {p.area} م²</span><PriceTag p={p} /></div></div></motion.button>)}</div></div></section>
            <section className="px-6 py-24"><div className="max-w-4xl mx-auto"><h2 className="text-3xl font-bold text-center mb-12">كيف تعمل منصة العقارات</h2><div className="grid md:grid-cols-3 gap-8 text-center">{[{ Icon: Search, t: 'ابحث بسهولة', d: 'حدّد ما تبحث عنه في ثوانٍ' }, { Icon: MessageCircle, t: 'تواصل مباشرة', d: 'تحدث مع المالك دون وسيط' }, { Icon: CheckCircle, t: 'انتقل بثقة', d: 'عقارات موثقة وخدمة موثوقة' }].map(({ Icon, t, d }, i) => <div key={t}><span className="text-xs font-bold text-[#ff385c]">0{i + 1}</span><div className="w-14 h-14 mt-3 mb-4 rounded-2xl mx-auto flex items-center justify-center bg-[#fff0f2]"><Icon className="w-6 h-6 text-[#ff385c]" /></div><h3 className="font-bold">{t}</h3><p className="text-sm text-neutral-500 mt-2">{d}</p></div>)}</div></div></section>
          </motion.div>
        )}

        {/* SEARCH */}
        {page === 'search' && (
          <motion.div key="search" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={light}>
            <div className="px-6 py-6">
              {/* Filters */}
              <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
                <div className="flex flex-wrap gap-2 justify-end mb-3">
                  {PROP_TYPES.map(t => (
                    <button key={t.id} onClick={() => setTypeFilter(t.id)} className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all" style={typeFilter === t.id ? { background: COLOR, color: 'white' } : { background: '#F3F4F6', color: '#555' }}>
                      {t.ar}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 justify-end">
                  {MODES.map(m => (
                    <button key={m.id} onClick={() => setModeFilter(m.id)} className="px-3 py-1.5 rounded-lg text-sm font-medium border transition-all" style={modeFilter === m.id ? { borderColor: COLOR, color: COLOR } : { borderColor: '#E5E7EB', color: '#777' }}>
                      {m.ar}
                    </button>
                  ))}
                  <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="px-3 py-1.5 rounded-lg text-sm flex items-center gap-1 border border-gray-200" style={{ color: '#555' }}>
                    <Filter className="w-3.5 h-3.5" /> فلاتر أخرى
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <p className="text-sm" style={{ color: '#777' }}>{filtered.length} نتيجة</p>
                <select className="text-sm border border-gray-200 px-3 py-1.5 rounded-lg focus:outline-none" style={{ color: '#111' }}>
                  <option>الأحدث</option><option>السعر: الأقل</option><option>السعر: الأعلى</option>
                </select>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map(p => (
                  <div key={p.id} onClick={() => { setSelectedProp(p); setPage('property'); }} className="text-start bg-white rounded-2xl overflow-hidden border border-gray-100 hover:-translate-y-1 transition-all shadow-sm group cursor-pointer">
                    <div className="relative h-36 overflow-hidden">
                      <img src={p.photo} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <button onClick={e => { e.stopPropagation(); setFavorites(prev => prev.includes(p.id) ? prev.filter(x => x !== p.id) : [...prev, p.id]); }} className="absolute top-2 left-2 w-8 h-8 rounded-full bg-white flex items-center justify-center">
                        <Heart className={`w-4 h-4 ${favorites.includes(p.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                      </button>
                      <span className="absolute top-2 right-2 text-xs px-2 py-0.5 rounded-full text-white font-semibold" style={{ background: p.mode === 'rent' ? '#2563EB' : COLOR }}>{p.mode === 'sale' ? 'للبيع' : 'للإيجار'}</span>
                      <div className="absolute bottom-2 right-2 flex items-center gap-1 text-xs text-white bg-black/40 px-2 py-0.5 rounded-full">
                        <Eye className="w-2.5 h-2.5" /> {p.views}
                      </div>
                    </div>
                    <div className="p-3">
                      <p className="font-semibold text-sm text-right mb-1" style={{ color: '#111' }}>{p.titleAr}</p>
                      <p className="text-xs text-right mb-2 flex items-center justify-end gap-1" style={{ color: '#999' }}><MapPin className="w-3 h-3" />{p.cityAr}</p>
                      <div className="flex items-center justify-between">
                        <PriceTag p={p} />
                        <div className="flex gap-2 text-xs text-gray-500">
                          {p.beds > 0 && <span className="flex items-center gap-0.5"><Bed className="w-3 h-3" />{p.beds}</span>}
                          <span className="flex items-center gap-0.5"><Maximize2 className="w-3 h-3" />{p.area}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* PROPERTY DETAIL */}
        {page === 'property' && (
          <motion.div key="property" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={light}>
            <div className="max-w-4xl mx-auto px-4 py-6">
              <button onClick={() => setPage('search')} className="text-sm mb-4 flex items-center gap-1 justify-end w-full" style={{ color: COLOR }}>← رجوع للبحث</button>
              
              {/* Gallery */}
              <div className="grid grid-cols-3 gap-2 mb-5 rounded-2xl overflow-hidden h-56">
                <div className="col-span-2 overflow-hidden"><img src={selectedProp.photo} alt="" className="w-full h-full object-cover" /></div>
                <div className="grid grid-rows-2 gap-2">
                  {PROPERTIES.slice(1, 3).map(p => <div key={p.id} className="overflow-hidden"><img src={p.photo} alt="" className="w-full h-full object-cover" /></div>)}
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-right flex-1">
                      <div className="flex items-center gap-2 justify-end mb-1">
                        {selectedProp.verified && <span className="text-xs flex items-center gap-1 text-emerald-600 font-semibold"><CheckCircle className="w-3.5 h-3.5" />موثّق</span>}
                        <span className="text-xs px-2 py-0.5 rounded-full text-white font-semibold" style={{ background: selectedProp.mode === 'rent' ? '#2563EB' : COLOR }}>{selectedProp.mode === 'sale' ? 'للبيع' : 'للإيجار'}</span>
                      </div>
                      <h1 className="font-bold text-2xl" style={{ color: '#111' }}>{selectedProp.titleAr}</h1>
                      <p className="flex items-center justify-end gap-1 mt-1 text-sm" style={{ color: '#777' }}><MapPin className="w-4 h-4" />{selectedProp.cityAr}</p>
                    </div>
                    <button onClick={() => setFavorites(prev => prev.includes(selectedProp.id) ? prev.filter(x => x !== selectedProp.id) : [...prev, selectedProp.id])} className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center shrink-0">
                      <Heart className={`w-5 h-5 ${favorites.includes(selectedProp.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                    </button>
                  </div>

                  <PriceTag p={selectedProp} />

                  {/* Specs */}
                  <div className="grid grid-cols-3 gap-3 my-4">
                    {[
                      { Icon: Maximize2, val: `${selectedProp.area} م²`, ar: 'المساحة' },
                      ...(selectedProp.beds > 0 ? [{ Icon: Bed, val: `${selectedProp.beds} غرف`, ar: 'الغرف' }] : []),
                      ...(selectedProp.baths > 0 ? [{ Icon: Bath, val: `${selectedProp.baths} حمام`, ar: 'الحمامات' }] : []),
                      ...(selectedProp.floor > 0 ? [{ Icon: Layers, val: `طابق ${selectedProp.floor}`, ar: 'الطابق' }] : []),
                    ].map(s => (
                      <div key={s.ar} className="bg-white border border-gray-100 rounded-xl p-3 text-center">
                        <s.Icon className="w-5 h-5 mx-auto mb-1" style={{ color: COLOR }} />
                        <p className="font-bold text-sm" style={{ color: '#111' }}>{s.val}</p>
                        <p className="text-xs" style={{ color: '#999' }}>{s.ar}</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-4">
                    <h3 className="font-bold text-right mb-2" style={{ color: '#111' }}>وصف العقار</h3>
                    <p className="text-sm text-right leading-relaxed" style={{ color: '#555' }}>
                      {lang === 'ar' ? 'عقار راقٍ في موقع استراتيجي ممتاز، يتميز بتشطيبات عالية الجودة وإطلالة رائعة. قريب من جميع الخدمات والمرافق الأساسية. مناسب للسكن العائلي أو الاستثمار.' : 'Premium property in an excellent strategic location, featuring high-quality finishes and a magnificent view. Close to all essential services. Suitable for family living or investment.'}
                    </p>
                  </div>

                  {/* Mortgage Calculator */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-4">
                    <h3 className="font-bold text-right mb-4 flex items-center justify-end gap-2" style={{ color: '#111' }}><Calculator className="w-4 h-4" style={{ color: COLOR }} /> حاسبة القرض العقاري</h3>
                    <div className="text-right">
                      <label className="text-xs text-gray-500">قيمة العقار</label>
                      <input type="range" min="50000" max="1000000" step="10000" value={mortgagePrice} onChange={e => setMortgagePrice(+e.target.value)} className="w-full my-2 accent-red-500" />
                      <div className="flex justify-between text-sm">
                        <span style={{ color: COLOR }} className="font-bold">₪{mortgagePrice.toLocaleString()}</span>
                        <span className="text-gray-500">قسط شهري تقديري: <span className="font-bold" style={{ color: '#111' }}>₪{monthly.toLocaleString()}</span></span>
                      </div>
                    </div>
                  </div>

                  {/* Reviews */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-4">
                    <div className="flex items-center justify-between mb-3">
                      <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="text-sm" style={{ color: COLOR }}>+ أضف تقييمك</button>
                      <h3 className="font-bold" style={{ color: '#111' }}>التقييمات</h3>
                    </div>
                    {[{ name: 'سامي ع.', text: 'موقع ممتاز والمالك متعاون جداً', rating: 5 }, { name: 'ليلى م.', text: 'العقار كما هو موصوف، مساحة جيدة', rating: 4 }].map((r, i) => (
                      <div key={i} className="mb-3 text-right">
                        <div className="flex items-center justify-end gap-2 mb-1">
                          <div className="flex">{Array.from({ length: r.rating }, (_, j) => <Star key={j} className="w-3 h-3 fill-amber-400 text-amber-400" />)}</div>
                          <span className="font-semibold text-sm" style={{ color: '#111' }}>{r.name}</span>
                        </div>
                        <p className="text-sm" style={{ color: '#666' }}>{r.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact */}
                <div className="space-y-3">
                  <div className="bg-white rounded-2xl border border-gray-100 p-4 text-right">
                    <div className="flex items-center justify-end gap-3 mb-4">
                      <div>
                        <p className="font-bold text-sm" style={{ color: '#111' }}>أحمد النابلسي</p>
                        <p className="text-xs" style={{ color: '#999' }}>مالك العقار</p>
                      </div>
                      <div className="w-12 h-12 rounded-full overflow-hidden"><img src={A(3)} alt="" className="w-full h-full object-cover" /></div>
                    </div>
                    <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="w-full py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 mb-2" style={{ background: '#25D366' }}>
                      <MessageCircle className="w-4 h-4" /> واتساب
                    </button>
                    <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="w-full py-3 rounded-xl font-semibold border flex items-center justify-center gap-2" style={{ borderColor: COLOR, color: COLOR }}>
                      <Phone className="w-4 h-4" /> اتصال
                    </button>
                  </div>
                  <div className="bg-white rounded-2xl border border-gray-100 p-4 text-center">
                    <p className="text-xs text-gray-500 mb-1">عدد المشاهدات</p>
                    <p className="text-2xl font-bold" style={{ color: COLOR }}>{selectedProp.views}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ADD PROPERTY */}
        {page === 'add' && (
          <motion.div key="add" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={light}>
            <div className="max-w-2xl mx-auto px-6 py-8">
              <h1 className="font-bold text-2xl text-right mb-2" style={{ color: '#111' }}>أضف عقارك</h1>
              <p className="text-sm text-right mb-6" style={{ color: '#777' }}>الخطوة {addStep} من 4</p>
              <div className="flex gap-1 mb-8">
                {[1,2,3,4].map(s => <div key={s} className="flex-1 h-1.5 rounded-full transition-all" style={{ background: s <= addStep ? COLOR : '#E5E7EB' }} />)}
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 p-6 text-right">
                {addStep === 1 && (
                  <>
                    <h2 className="font-bold text-lg mb-5" style={{ color: '#111' }}>نوع العقار</h2>
                    <div className="grid grid-cols-3 gap-3 mb-5">
                      {[{ar:'شقة',Icon:Home},{ar:'منزل',Icon:Building2},{ar:'فيلا',Icon:Crown},{ar:'أرض',Icon:Maximize2},{ar:'مكتب',Icon:Layers},{ar:'محل',Icon:ShoppingBag}].map(t => (
                        <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} key={t.ar} className="p-4 rounded-xl border text-center hover:border-red-400 transition-all" style={{ borderColor: '#E5E7EB' }}>
                          <t.Icon className="w-6 h-6 mx-auto mb-2" style={{ color: COLOR }} />
                          <span className="text-sm font-medium" style={{ color: '#111' }}>{t.ar}</span>
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2 mb-4">
                      {[{ar:'للبيع'},{ar:'للإيجار'},{ar:'للضمان'}].map(m => (
                        <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} key={m.ar} className="flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all" style={{ borderColor: '#E5E7EB', color: '#555' }}>{m.ar}</button>
                      ))}
                    </div>
                  </>
                )}
                {addStep === 2 && (
                  <>
                    <h2 className="font-bold text-lg mb-5" style={{ color: '#111' }}>تفاصيل العقار</h2>
                    <div className="space-y-4">
                      <div><label className="text-xs text-gray-500 block mb-1">عنوان الإعلان</label><input className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none text-right" /></div>
                      <div className="grid grid-cols-2 gap-3">
                        <div><label className="text-xs text-gray-500 block mb-1">المساحة (م²)</label><input type="number" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none text-right" /></div>
                        <div><label className="text-xs text-gray-500 block mb-1">عدد الغرف</label><input type="number" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none text-right" /></div>
                      </div>
                      <div><label className="text-xs text-gray-500 block mb-1">السعر (₪)</label><input type="number" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none text-right" /></div>
                      <div><label className="text-xs text-gray-500 block mb-1">المدينة</label><select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none text-right">{CITIES.map(c => <option key={c}>{c}</option>)}</select></div>
                    </div>
                  </>
                )}
                {addStep === 3 && (
                  <>
                    <h2 className="font-bold text-lg mb-5" style={{ color: '#111' }}>صور العقار</h2>
                    <div className="border-2 border-dashed rounded-xl p-10 text-center" style={{ borderColor: '#E5E7EB' }}>
                      <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm" style={{ color: '#777' }}>ارفع صور العقار</p>
                      <p className="text-xs text-gray-400 mt-1">JPG, PNG — الحد الأقصى 10 صور</p>
                    </div>
                  </>
                )}
                {addStep === 4 && (
                  <>
                    <h2 className="font-bold text-lg mb-5" style={{ color: '#111' }}>اختر الباقة</h2>
                    {[{ar:'مجاني',en:'Free',features:['3 صور','30 يوم'],price:0},{ar:'مميز',en:'Premium',features:['20 صورة','90 يوم','أولوية البحث','شارة موثّق'],price:49}].map(p => (
                      <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} key={p.ar} className="w-full p-4 rounded-xl border mb-3 text-right" style={{ borderColor: '#E5E7EB' }}>
                        <div className="flex items-center justify-between">
                          <span className="font-bold" style={{ color: COLOR }}>₪{p.price}/شهر</span>
                          <span className="font-bold text-lg" style={{ color: '#111' }}>{p.ar}</span>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2 justify-end">
                          {p.features.map(f => <span key={f} className="text-xs text-gray-500">• {f}</span>)}
                        </div>
                      </button>
                    ))}
                  </>
                )}
                <button onClick={() => addStep < 4 ? setAddStep(s => (s + 1) as any) : setPage('account')} className="w-full mt-5 py-3 rounded-xl font-bold text-white" style={{ background: COLOR }}>
                  {addStep < 4 ? 'التالي' : 'نشر الإعلان'}
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* MESSAGES */}
        {page === 'messages' && (
          <motion.div key="messages" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ ...light, minHeight: '60vh' }}>
            <div className="max-w-4xl mx-auto px-4 py-6">
              <h1 className="font-bold text-xl text-right mb-4" style={{ color: '#111' }}>الرسائل</h1>
              <div className="grid md:grid-cols-3 gap-4 bg-white rounded-2xl border border-gray-100 overflow-hidden">
                {/* List */}
                <div className="border-l border-gray-100">
                  {[{ name: 'أحمد النابلسي', prop: 'شقة رام الله', msg: 'هل المنزل متاح يوم الجمعة؟', time: '10:32', unread: 2 }, { name: 'سامي الجراح', prop: 'فيلا أريحا', msg: 'شكراً على سرعة الرد', time: '09:15', unread: 0 }].map((c, i) => (
                    <button key={i} onClick={() => setActiveMsg(i)} className="w-full p-4 text-right flex items-start gap-3 border-b border-gray-50 hover:bg-gray-50 transition-all" style={activeMsg === i ? { background: '#FFF5F5' } : {}}>
                      <div className="flex-1">
                        <p className="font-semibold text-sm" style={{ color: '#111' }}>{c.name}</p>
                        <p className="text-xs text-gray-500">{c.prop}</p>
                        <p className="text-xs text-gray-400 truncate mt-0.5">{c.msg}</p>
                      </div>
                      <div className="text-end shrink-0">
                        <p className="text-xs text-gray-400">{c.time}</p>
                        {c.unread > 0 && <span className="text-xs rounded-full w-5 h-5 flex items-center justify-center text-white font-bold mt-1" style={{ background: COLOR }}>{c.unread}</span>}
                      </div>
                    </button>
                  ))}
                </div>
                {/* Chat */}
                <div className="md:col-span-2 flex flex-col" style={{ height: '400px' }}>
                  <div className="p-4 border-b border-gray-100 text-right"><p className="font-bold text-sm" style={{ color: '#111' }}>{activeMsg === 0 ? 'أحمد النابلسي' : 'سامي الجراح'}</p><p className="text-xs text-gray-500">شقة فاخرة في رام الله</p></div>
                  <div className="flex-1 p-4 space-y-3 overflow-y-auto">
                    {[
                      { me: false, text: 'السلام عليكم، هل الشقة لا تزال متاحة؟' },
                      { me: true, text: 'وعليكم السلام، نعم لا تزال متاحة.' },
                      { me: false, text: 'ممتاز! هل يمكن معاينتها يوم الجمعة صباحاً؟' },
                    ].map((m, i) => (
                      <div key={i} className={`flex ${m.me ? 'justify-start' : 'justify-end'}`}>
                        <span className="px-3 py-2 rounded-2xl text-sm max-w-xs" style={m.me ? { background: '#F3F4F6', color: '#111' } : { background: COLOR, color: 'white' }}>{m.text}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-gray-100 flex gap-2">
                    <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="px-4 py-2 rounded-xl font-semibold text-sm text-white" style={{ background: COLOR }}>إرسال</button>
                    <input placeholder="اكتب رسالة..." className="flex-1 text-sm px-3 border border-gray-200 rounded-xl focus:outline-none text-right" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ACCOUNT */}
        {page === 'account' && (
          <motion.div key="account" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={light}>
            <div className="max-w-3xl mx-auto px-6 py-8 text-right">
              <div className="flex items-center justify-end gap-4 mb-8 bg-white rounded-2xl p-5 border border-gray-100">
                <div><h2 className="font-bold text-xl" style={{ color: '#111' }}>أحمد النابلسي</h2><p className="text-sm text-gray-500">عضو منذ 2025</p></div>
                <div className="w-16 h-16 rounded-full overflow-hidden"><img src={A(4)} alt="" className="w-full h-full object-cover" /></div>
              </div>
              <div className="grid sm:grid-cols-3 gap-3 mb-6">
                {[{ ar: 'إعلاناتي', val: '3' }, { ar: 'المشاهدات', val: '843' }, { ar: 'المحادثات', val: '12' }].map(s => (
                  <div key={s.ar} className="bg-white rounded-2xl p-4 text-center border border-gray-100">
                    <p className="text-2xl font-bold" style={{ color: COLOR }}>{s.val}</p>
                    <p className="text-sm text-gray-500">{s.ar}</p>
                  </div>
                ))}
              </div>
              <h3 className="font-bold mb-3" style={{ color: '#111' }}>إعلاناتي النشطة</h3>
              <div className="space-y-3">
                {PROPERTIES.slice(0, 2).map(p => (
                  <div key={p.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-3">
                    <div className="w-16 h-14 rounded-xl overflow-hidden shrink-0"><img src={p.photo} alt="" className="w-full h-full object-cover" /></div>
                    <div className="flex-1 text-right">
                      <p className="font-semibold text-sm" style={{ color: '#111' }}>{p.titleAr}</p>
                      <p className="text-xs flex items-center justify-end gap-1" style={{ color: '#999' }}><Eye className="w-3 h-3" />{p.views} مشاهدة</p>
                    </div>
                    <PriceTag p={p} />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ADMIN */}
        {page === 'admin' && (
          <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={light}>
            <div className="mx-auto max-w-7xl px-4 py-8">
              <div className="flex items-center justify-end gap-3 mb-6">
                <h1 className="font-bold text-xl" style={{ color: '#111' }}>لوحة تحكم منصة عقارات</h1>
                <Shield className="w-5 h-5" style={{ color: COLOR }} />
              </div>
              <div className="flex flex-wrap gap-1 mb-6 bg-white border border-gray-200 rounded-xl p-1 w-fit ms-auto">
                {(['overview','listings','users','verifications','cities','packages'] as const).map(t => (
                  <button key={t} onClick={() => setAdminTab(t)} className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all" style={adminTab === t ? { background: COLOR, color: 'white' } : { color: '#666' }}>
                    {t === 'overview' ? 'نظرة عامة' : t === 'listings' ? 'العقارات' : t === 'users' ? 'المستخدمون' : t === 'verifications' ? 'التوثيق' : t === 'cities' ? 'المدن' : 'الباقات'}
                  </button>
                ))}
              </div>

              {adminTab === 'overview' && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[{ ar: 'إجمالي العقارات', val: '2,841', Icon: Building2 }, { ar: 'المستخدمون', val: '18,320', Icon: Users }, { ar: 'طلبات التوثيق', val: '47', Icon: Shield }, { ar: 'عقارات تنتظر', val: '12', Icon: Bell }].map(s => (
                    <div key={s.ar} className="bg-white border border-gray-100 rounded-2xl p-4 text-right">
                      <s.Icon className="w-5 h-5 mb-2 ms-auto" style={{ color: COLOR }} />
                      <p className="text-2xl font-bold" style={{ color: '#111' }}>{s.val}</p>
                      <p className="text-xs text-gray-500">{s.ar}</p>
                    </div>
                  ))}
                </div>
              )}

              {adminTab === 'listings' && (
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                  <table className="w-full text-sm">
                    <thead><tr className="bg-gray-50 border-b border-gray-100">{['', 'العنوان', 'المستخدم', 'التاريخ', 'الحالة', 'إجراء'].map(h => <th key={h} className="px-4 py-3 text-right text-xs font-medium text-gray-500">{h}</th>)}</tr></thead>
                    <tbody>
                      {ADMIN_LISTINGS.map(l => (
                        <tr key={l.id} className="border-t border-gray-50">
                          <td className="px-4 py-3 text-xs font-mono text-gray-400">{l.id}</td>
                          <td className="px-4 py-3 font-medium text-right" style={{ color: '#111' }}>{l.titleAr}</td>
                          <td className="px-4 py-3 text-right text-gray-500">{l.user}</td>
                          <td className="px-4 py-3 text-right text-xs text-gray-400">{l.date}</td>
                          <td className="px-4 py-3 text-right"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${l.status === 'approved' ? 'bg-green-100 text-green-700' : l.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>{l.status === 'pending' ? 'بانتظار' : l.status === 'approved' ? 'موافق' : 'مرفوض'}</span></td>
                          <td className="px-4 py-3 text-right">
                            {l.status === 'pending' && <div className="flex gap-1 justify-end"><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="text-xs px-2 py-1 bg-green-500 text-white rounded">قبول</button><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="text-xs px-2 py-1 bg-red-500 text-white rounded">رفض</button></div>}
                            {l.status !== 'pending' && <Trash2 className="w-4 h-4 text-gray-400 ms-auto cursor-pointer" />}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {adminTab === 'users' && (
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                  <div className="p-4 border-b border-gray-100 flex items-center justify-end gap-3">
                    <input placeholder="بحث عن مستخدم..." className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none text-right" />
                  </div>
                  <table className="w-full text-sm">
                    <thead><tr className="bg-gray-50">{['الاسم', 'إعلانات', 'الحالة', 'منذ', 'إجراء'].map(h => <th key={h} className="px-4 py-3 text-right text-xs font-medium text-gray-500">{h}</th>)}</tr></thead>
                    <tbody>
                      {[{ name: 'أحمد النابلسي', listings: 3, status: 'verified', since: '2025-06' }, { name: 'سامي الجراح', listings: 1, status: 'pending', since: '2026-01' }, { name: 'محمد العبيد', listings: 5, status: 'verified', since: '2024-08' }].map((u, i) => (
                        <tr key={i} className="border-t border-gray-50">
                          <td className="px-4 py-3 font-medium text-right" style={{ color: '#111' }}>{u.name}</td>
                          <td className="px-4 py-3 text-right text-gray-500">{u.listings}</td>
                          <td className="px-4 py-3 text-right"><span className={`text-xs px-2 py-0.5 rounded-full ${u.status === 'verified' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>{u.status === 'verified' ? 'موثّق' : 'انتظار'}</span></td>
                          <td className="px-4 py-3 text-right text-xs text-gray-400">{u.since}</td>
                          <td className="px-4 py-3 text-right"><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="text-xs text-red-500 border border-red-200 px-2 py-0.5 rounded">حظر</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {adminTab === 'verifications' && (
                <div className="space-y-3">
                  {[{ name: 'خالد الحموري', type: 'مالك', docs: '2 مستندات', date: '2026-08-23' }, { name: 'يوسف عبدالله', type: 'وسيط عقاري', docs: '3 مستندات', date: '2026-08-22' }].map((v, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-3">
                      <div className="flex-1 text-right">
                        <p className="font-semibold" style={{ color: '#111' }}>{v.name}</p>
                        <p className="text-xs text-gray-500">{v.type} · {v.docs} · {v.date}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="px-3 py-1.5 text-xs font-bold text-white rounded-lg bg-green-500">قبول</button>
                        <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="px-3 py-1.5 text-xs font-bold border border-red-300 text-red-500 rounded-lg">رفض</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {adminTab === 'cities' && (
                <div>
                  <div className="flex justify-end mb-3"><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="px-4 py-2 text-xs font-bold text-white rounded-lg" style={{ background: COLOR }}>+ مدينة جديدة</button></div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {CITIES.map(c => (
                      <div key={c} className="bg-white rounded-xl border border-gray-100 p-3 flex items-center justify-between">
                        <Trash2 className="w-4 h-4 text-gray-400 cursor-pointer" />
                        <span className="font-medium" style={{ color: '#111' }}>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {adminTab === 'packages' && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {[{ ar: 'مجاني', price: 0, features: ['3 صور', '30 يوم'] }, { ar: 'مميز', price: 49, features: ['20 صورة', '90 يوم', 'أولوية', 'شارة موثّق'] }].map(p => (
                    <div key={p.ar} className="bg-white rounded-2xl border border-gray-100 p-5 text-right">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-bold text-2xl" style={{ color: COLOR }}>₪{p.price}/شهر</span>
                        <span className="font-bold text-xl" style={{ color: '#111' }}>{p.ar}</span>
                      </div>
                      {p.features.map(f => <p key={f} className="text-sm text-gray-500">• {f}</p>)}
                      <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="mt-3 px-4 py-2 text-xs font-bold border border-gray-300 rounded-lg text-gray-600">تعديل</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </DemoShell>
  );
}
