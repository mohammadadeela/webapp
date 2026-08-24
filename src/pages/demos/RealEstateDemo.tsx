import { useState, useMemo } from 'react';
import { useI18n } from '@/lib/i18n';
import DemoShell from './DemoShell';
import { MapPin, Bed, Bath, Square, Heart, Phone, ArrowLeftRight, Star, Search, ChevronRight, Building2, ShieldCheck, Headphones, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const COLOR = '#3a7fc1';

const A = (n: number) => `${import.meta.env.BASE_URL}assets/showcase/realestate-${n}.png`;
const B = (n: number) => `${import.meta.env.BASE_URL}assets/showcase/aqari-${n}.png`;
const land = '?auto=format&fit=crop&w=600&h=400&q=80';

const PROPERTIES = [
  { id: 1, typeAr: 'شقة', typeEn: 'Apartment', titleAr: 'شقة فاخرة في رام الله', titleEn: 'Luxury Apartment — Ramallah', locationAr: 'رام الله، المنارة', locationEn: 'Ramallah, Al-Manara', price: 185000, rent: 850, bedrooms: 3, bathrooms: 2, area: 140, floor: 5, photo: A(1), status: 'for-sale', rating: 4.8, views: 234 },
  { id: 2, typeAr: 'فيلا', typeEn: 'Villa', titleAr: 'فيلا مستقلة في بيرزيت', titleEn: 'Independent Villa — Birzeit', locationAr: 'بيرزيت، فلسطين', locationEn: 'Birzeit, Palestine', price: 420000, rent: 2200, bedrooms: 5, bathrooms: 4, area: 350, floor: 0, photo: A(2), status: 'for-sale', rating: 5.0, views: 189 },
  { id: 3, typeAr: 'شقة', typeEn: 'Apartment', titleAr: 'شقة عصرية في البيرة', titleEn: 'Modern Apartment — Al-Bireh', locationAr: 'البيرة، فلسطين', locationEn: 'Al-Bireh, Palestine', price: 130000, rent: 650, bedrooms: 2, bathrooms: 1, area: 95, floor: 3, photo: A(3), status: 'for-rent', rating: 4.6, views: 312 },
  { id: 4, typeAr: 'أرض', typeEn: 'Land', titleAr: 'أرض سكنية في الطيرة', titleEn: 'Residential Land — Al-Tayba', locationAr: 'الطيرة، رام الله', locationEn: 'Al-Tayba, Ramallah', price: 95000, rent: 0, bedrooms: 0, bathrooms: 0, area: 600, floor: 0, photo: A(4), status: 'for-sale', rating: 4.7, views: 145 },
  { id: 5, typeAr: 'شقة', typeEn: 'Apartment', titleAr: 'شقة ريفية في بيت لحم', titleEn: 'Country Apartment — Bethlehem', locationAr: 'بيت لحم، فلسطين', locationEn: 'Bethlehem, Palestine', price: 160000, rent: 700, bedrooms: 3, bathrooms: 2, area: 125, floor: 2, photo: B(3), status: 'for-sale', rating: 4.9, views: 267 },
  { id: 6, typeAr: 'محل تجاري', typeEn: 'Commercial', titleAr: 'محل تجاري في نابلس', titleEn: 'Commercial Unit — Nablus', locationAr: 'نابلس، شارع الغرناطة', locationEn: 'Nablus, Granada St.', price: 220000, rent: 1200, bedrooms: 0, bathrooms: 1, area: 80, floor: 1, photo: B(4), status: 'for-rent', rating: 4.5, views: 98 },
];

type Status = 'all' | 'for-sale' | 'for-rent';

export default function RealEstateDemo() {
  const { lang } = useI18n();
  const [page, setPage] = useState<'home' | 'listings' | 'detail' | 'compare' | 'admin'>('home');
  const [selectedProperty, setSelectedProperty] = useState<(typeof PROPERTIES)[0] | null>(null);
  const [compareList, setCompareList] = useState<(typeof PROPERTIES)[0][]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [status, setStatus] = useState<Status>('all');
  const [search, setSearch] = useState('');
  const [maxPrice, setMaxPrice] = useState(500000);
  const [minBeds, setMinBeds] = useState(0);
  const [contactShown, setContactShown] = useState(false);

  const navItems = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home' },
    { id: 'listings', labelAr: 'العقارات', labelEn: 'Listings' },
    { id: 'compare', labelAr: `مقارنة (${compareList.length})`, labelEn: `Compare (${compareList.length})` },
    { id: 'admin', labelAr: 'إدارة العقارات', labelEn: 'Property Admin' },
  ];

  const filtered = useMemo(() => PROPERTIES.filter(p => {
    const matchStatus = status === 'all' || p.status === status;
    const matchSearch = !search || p.titleAr.includes(search) || p.titleEn.toLowerCase().includes(search.toLowerCase()) || p.locationAr.includes(search);
    const matchPrice = p.price <= maxPrice || (p.rent > 0 && p.rent * 12 <= maxPrice);
    const matchBeds = p.bedrooms >= minBeds;
    return matchStatus && matchSearch && matchPrice && matchBeds;
  }), [status, search, maxPrice, minBeds]);

  const toggleCompare = (p: (typeof PROPERTIES)[0]) => {
    setCompareList(c => {
      if (c.find(x => x.id === p.id)) return c.filter(x => x.id !== p.id);
      if (c.length >= 3) return c;
      return [...c, p];
    });
  };

  return (
    <DemoShell
      nameAr="منصة عقارات"
      nameEn="Property Platform"
      navItems={navItems}
      currentPage={page === 'detail' ? 'listings' : page}
      onNavigate={p => setPage(p as any)}
      color={COLOR}
    >
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes beytak-shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
        @keyframes beytak-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
        .beytak-search:focus-within { box-shadow: 0 0 0 4px rgba(201,168,112,.2), 0 10px 30px rgba(26,58,42,.1); }
        .beytak-shimmer { background-size: 200% 100%; animation: beytak-shimmer 2.5s linear infinite; }
      ` }} />
      <AnimatePresence mode="wait">
        {page === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <section className="relative min-h-[calc(100vh-64px)] overflow-hidden flex items-center justify-center px-4" style={{ background: '#faf8f4' }}>
              <div className="absolute inset-0 opacity-50" style={{ backgroundImage: 'linear-gradient(#1a3a2a0b 1px, transparent 1px), linear-gradient(90deg, #1a3a2a0b 1px, transparent 1px)', backgroundSize: '42px 42px' }} />
              <motion.div initial={{ x: -45, opacity: 0 }} animate={{ x: 0, opacity: 1, y: [0, -8, 0] }} transition={{ duration: .7, y: { repeat: Infinity, duration: 4 } }} className="absolute hidden md:block start-[8%] top-[30%] rounded-2xl p-5 shadow-xl border" style={{ background: '#fffdf9', borderColor: '#e8dfd0' }}>
                <Building2 className="w-6 h-6 mb-2" style={{ color: '#c9a870' }} /><b className="text-xl" style={{ color: '#1a3a2a' }}>1,200+</b><p className="text-xs text-stone-500">{lang === 'ar' ? 'عقار مميز' : 'curated properties'}</p>
              </motion.div>
              <motion.div initial={{ x: 45, opacity: 0 }} animate={{ x: 0, opacity: 1, y: [0, -8, 0] }} transition={{ duration: .7, delay: .15, y: { repeat: Infinity, duration: 4, delay: .6 } }} className="absolute hidden md:block end-[8%] bottom-[24%] rounded-2xl p-5 shadow-xl border" style={{ background: '#1a3a2a', borderColor: '#315442' }}>
                <Star className="w-6 h-6 mb-2 fill-current" style={{ color: '#c9a870' }} /><b className="text-xl text-white">98%</b><p className="text-xs text-stone-300">{lang === 'ar' ? 'رضا العملاء' : 'client satisfaction'}</p>
              </motion.div>
              <div className="relative z-10 text-center max-w-4xl w-full">
                <p className="tracking-[.25em] text-xs font-bold mb-5" style={{ color: '#c9a870' }}>{lang === 'ar' ? 'عقارات' : 'BEYTAK REAL ESTATE'}</p>
                <h1 className="font-serif text-5xl md:text-7xl font-bold" style={{ color: '#1a3a2a' }}>{lang === 'ar' ? 'ابحث عن منزل أحلامك' : 'Find your dream home'}</h1>
                <div className="w-20 h-1 mx-auto my-7" style={{ background: '#c9a870' }} />
                <div className="beytak-search bg-white shadow-lg rounded-2xl p-3 md:p-4 flex flex-col md:flex-row gap-3 text-start transition-shadow">
                  <div className="flex-1 flex items-center gap-3 px-3 border-b md:border-b-0 md:border-e border-stone-200"><MapPin className="w-5 h-5" style={{ color: '#c9a870' }} /><input className="w-full py-3 outline-none text-stone-700" placeholder={lang === 'ar' ? 'المدينة أو المنطقة' : 'City or neighborhood'} /></div>
                  <select className="py-3 px-3 bg-transparent outline-none text-stone-600"><option>{lang === 'ar' ? 'نوع العقار' : 'Property type'}</option><option>{lang === 'ar' ? 'شقة' : 'Apartment'}</option><option>{lang === 'ar' ? 'فيلا' : 'Villa'}</option></select>
                  <button onClick={() => setPage('listings')} className="beytak-shimmer px-9 py-3 rounded-xl font-bold text-white" style={{ backgroundImage: 'linear-gradient(110deg, #1a3a2a 35%, #315442 50%, #1a3a2a 65%)' }}><Search className="inline w-4 h-4 me-2" />{lang === 'ar' ? 'ابحث' : 'Search'}</button>
                </div>
                <div className="flex justify-center gap-2 mt-5 flex-wrap">{(lang === 'ar' ? ['شقق', 'فيلات', 'أراضي', 'مكاتب'] : ['Apartments', 'Villas', 'Land', 'Offices']).map((item, i) => <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} key={item} className="px-4 py-2 rounded-full text-sm border" style={i === 0 ? { background: '#c9a870', color: '#fff', borderColor: '#c9a870' } : { color: '#1a3a2a', borderColor: '#d9cbb5' }}>{item}</button>)}</div>
              </div>
            </section>
            <section className="py-20 px-4" style={{ background: '#f0ebe0' }}><div className="max-w-6xl mx-auto">
              <div className="flex justify-between items-end mb-8"><div><p className="text-sm font-bold" style={{ color: '#c9a870' }}>{lang === 'ar' ? 'اختياراتنا' : 'OUR SELECTION'}</p><h2 className="font-serif text-3xl font-bold" style={{ color: '#1a3a2a' }}>{lang === 'ar' ? 'عقارات مميزة' : 'Featured properties'}</h2></div></div>
              <div className="grid md:grid-cols-3 gap-6">{PROPERTIES.slice(0, 3).map((p, i) => <motion.button onClick={() => { setSelectedProperty(p); setPage('detail'); }} key={p.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }} className="text-start bg-white rounded-2xl overflow-hidden shadow-sm hover:-translate-y-1 transition-transform"><img src={p.photo} alt={p.titleAr} className="h-52 w-full object-cover" /><div className="p-5"><p className="font-bold text-lg" style={{ color: '#1a3a2a' }}>{p.titleAr}</p><p className="text-sm text-stone-500 flex gap-1 mt-1"><MapPin className="w-4 h-4" />{p.locationAr}</p><div className="flex gap-3 text-xs text-stone-500 my-4"><span><Bed className="w-4 h-4 inline" /> {p.bedrooms}</span><span><Bath className="w-4 h-4 inline" /> {p.bathrooms}</span><span>{p.area}م²</span></div><b style={{ color: '#c9a870' }}>${p.price.toLocaleString()}</b></div></motion.button>)}</div>
              <div className="mt-20 text-center"><h2 className="font-serif text-3xl font-bold mb-8" style={{ color: '#1a3a2a' }}>{lang === 'ar' ? 'لماذا بيتك؟' : 'Why Beytak?'}</h2><div className="grid grid-cols-2 md:grid-cols-4 gap-5">{[[Award, 'خبرة 15 سنة'], [Building2, 'آلاف العقارات'], [ShieldCheck, 'تقييم موثّق'], [Headphones, 'دعم مستمر']].map(([Icon, label]) => { const TrustIcon = Icon as typeof Award; return <div key={label as string} className="bg-white rounded-xl p-5"><TrustIcon className="w-7 h-7 mx-auto mb-3" style={{ color: '#c9a870' }} /><p className="font-semibold text-sm" style={{ color: '#1a3a2a' }}>{label as string}</p></div> })}</div><button onClick={() => setPage('listings')} className="mt-10 px-8 py-3 rounded-xl font-bold text-white" style={{ background: '#1a3a2a' }}>{lang === 'ar' ? 'تصفّح جميع العقارات' : 'Browse all properties'}</button></div>
            </div></section>
          </motion.div>
        )}

        {/* LISTINGS */}
        {(page === 'listings' || page === 'detail') && (
          <motion.div key={page} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>

            {/* Property detail */}
            {page === 'detail' && selectedProperty ? (
              <div className="mx-auto max-w-5xl px-4 md:px-6 py-10">
                <button onClick={() => setPage('listings')} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
                  <ChevronRight className="w-4 h-4 rotate-180" />
                  {lang === 'ar' ? 'العودة للقائمة' : 'Back to listings'}
                </button>

                <div className="grid md:grid-cols-[1fr_350px] gap-8">
                  <div>
                    <div className="h-64 rounded-2xl overflow-hidden mb-5">
                      <img src={selectedProperty.photo} alt={lang === 'ar' ? selectedProperty.titleAr : selectedProperty.titleEn} className="w-full h-full object-cover" />
                    </div>

                    <div className="bg-card border border-border rounded-2xl p-5 mb-4">
                      <h2 className="font-semibold mb-3">{lang === 'ar' ? 'تفاصيل العقار' : 'Property Details'}</h2>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        {[
                          { ar: 'النوع', en: 'Type', val: lang === 'ar' ? selectedProperty.typeAr : selectedProperty.typeEn },
                          { ar: 'المساحة', en: 'Area', val: `${selectedProperty.area} م²` },
                          ...(selectedProperty.bedrooms > 0 ? [{ ar: 'غرف النوم', en: 'Bedrooms', val: `${selectedProperty.bedrooms}` }] : []),
                          ...(selectedProperty.bathrooms > 0 ? [{ ar: 'الحمامات', en: 'Bathrooms', val: `${selectedProperty.bathrooms}` }] : []),
                          ...(selectedProperty.floor > 0 ? [{ ar: 'الطابق', en: 'Floor', val: `${selectedProperty.floor}` }] : []),
                          { ar: 'الحالة', en: 'Status', val: selectedProperty.status === 'for-sale' ? (lang === 'ar' ? 'للبيع' : 'For Sale') : (lang === 'ar' ? 'للإيجار' : 'For Rent') },
                        ].map(d => (
                          <div key={d.en} className="flex justify-between p-3 bg-background rounded-lg">
                            <span className="text-muted-foreground">{lang === 'ar' ? d.ar : d.en}</span>
                            <span className="font-semibold text-foreground">{d.val}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-card border border-border rounded-2xl p-5">
                      <h2 className="font-semibold mb-3">{lang === 'ar' ? 'الوصف' : 'Description'}</h2>
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        {lang === 'ar'
                          ? `${selectedProperty.typeAr} ${selectedProperty.titleAr} — عقار مميز بموقع استراتيجي وتشطيبات عالية الجودة. تتوفر جميع الخدمات من مياه وكهرباء وإنترنت. قريب من المدارس والمستشفيات ومراكز التسوق.`
                          : `${selectedProperty.typeEn} — ${selectedProperty.titleEn}. A distinctive property in a strategic location with high-quality finishes. All utilities available. Close to schools, hospitals, and shopping centers.`}
                      </p>
                    </div>
                  </div>

                  {/* Sidebar */}
                  <div>
                    <div className="bg-card border border-border rounded-2xl p-5 sticky top-20">
                      <h1 className="font-serif text-xl font-bold text-foreground mb-1">{lang === 'ar' ? selectedProperty.titleAr : selectedProperty.titleEn}</h1>
                      <p className="flex items-center gap-1 text-sm text-muted-foreground mb-4"><MapPin className="w-3.5 h-3.5" /> {lang === 'ar' ? selectedProperty.locationAr : selectedProperty.locationEn}</p>

                      <div className="text-3xl font-bold mb-1" style={{ color: COLOR }}>
                        {selectedProperty.status === 'for-sale' ? `$${selectedProperty.price.toLocaleString()}` : `$${selectedProperty.rent}/شهر`}
                      </div>
                      {selectedProperty.status === 'for-rent' && selectedProperty.price > 0 && (
                        <p className="text-sm text-muted-foreground mb-4">{lang === 'ar' ? `أو للبيع بـ $${selectedProperty.price.toLocaleString()}` : `Or for sale at $${selectedProperty.price.toLocaleString()}`}</p>
                      )}

                      <div className="flex items-center gap-1 mb-5">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        <span className="text-sm font-medium">{selectedProperty.rating}</span>
                        <span className="text-xs text-muted-foreground">({selectedProperty.views} {lang === 'ar' ? 'مشاهدة' : 'views'})</span>
                      </div>

                      {!contactShown ? (
                        <button onClick={() => setContactShown(true)} className="w-full py-3 rounded-xl font-bold text-white mb-3 hover:-translate-y-px transition-all" style={{ background: COLOR }}>
                          {lang === 'ar' ? 'تواصل مع الوكيل' : 'Contact Agent'}
                        </button>
                      ) : (
                        <div className="bg-background border border-border rounded-xl p-4 mb-3 text-sm">
                          <p className="font-semibold text-foreground mb-1">{lang === 'ar' ? 'أحمد العمري' : 'Ahmad Al-Omari'}</p>
                          <p className="flex items-center gap-2 text-muted-foreground"><Phone className="w-3.5 h-3.5" /> +970-59-XXX-XXXX</p>
                        </div>
                      )}

                      <button onClick={() => toggleCompare(selectedProperty)} className={`w-full py-3 rounded-xl font-semibold text-sm border transition-all`} style={compareList.find(x => x.id === selectedProperty.id) ? { borderColor: COLOR, color: COLOR, background: `${COLOR}10` } : { borderColor: 'hsl(213 32% 27%)', color: 'hsl(213 20% 55%)' }}>
                        <ArrowLeftRight className="w-4 h-4 inline me-1" />
                        {compareList.find(x => x.id === selectedProperty.id) ? (lang === 'ar' ? 'إزالة من المقارنة' : 'Remove from Compare') : (lang === 'ar' ? 'إضافة للمقارنة' : 'Add to Compare')}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Listings */
              <div className="mx-auto max-w-7xl px-4 md:px-6 py-10">
                {/* Hero */}
                <div className="relative h-52 rounded-2xl overflow-hidden mb-8 flex items-center" style={{ background: 'linear-gradient(135deg, #0d1f35 0%, #1a3a5c 50%, #0d1f35 100%)' }}>
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #3a7fc1 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                  <div className="relative z-10 px-8">
                    <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: COLOR }}>{lang === 'ar' ? 'عقارات' : 'Real Estate'}</p>
                    <h1 className="font-serif text-3xl font-bold text-white mb-2">{lang === 'ar' ? 'اعثر على بيت أحلامك' : 'Find Your Dream Home'}</h1>
                    <p className="text-gray-400 text-sm">{lang === 'ar' ? 'أفضل العقارات في فلسطين بأسعار تنافسية' : 'The best properties in Palestine at competitive prices'}</p>
                  </div>
                </div>

                {/* Filters */}
                <div className="bg-card border border-border rounded-2xl p-5 mb-8">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="relative">
                      <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input value={search} onChange={e => setSearch(e.target.value)} placeholder={lang === 'ar' ? 'ابحث...' : 'Search...'} className="w-full bg-background border border-border rounded-lg ps-9 pe-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" />
                    </div>

                    <div className="flex gap-2">
                      {([['all', lang === 'ar' ? 'الكل' : 'All'], ['for-sale', lang === 'ar' ? 'للبيع' : 'For Sale'], ['for-rent', lang === 'ar' ? 'للإيجار' : 'For Rent']] as [Status, string][]).map(([v, l]) => (
                        <button key={v} onClick={() => setStatus(v)} className="flex-1 py-2 rounded-lg text-xs font-medium transition-all" style={status === v ? { background: COLOR, color: 'white' } : { background: 'hsl(213 38% 21%)', color: 'hsl(213 20% 55%)' }}>
                          {l}
                        </button>
                      ))}
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground mb-1">{lang === 'ar' ? 'الحد الأقصى للسعر' : 'Max Price'}: ${maxPrice.toLocaleString()}</p>
                      <input type="range" min={50000} max={500000} step={10000} value={maxPrice} onChange={e => setMaxPrice(+e.target.value)} className="w-full" style={{ accentColor: COLOR }} />
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground mb-1">{lang === 'ar' ? 'أدنى عدد غرف' : 'Min Bedrooms'}: {minBeds}</p>
                      <input type="range" min={0} max={5} step={1} value={minBeds} onChange={e => setMinBeds(+e.target.value)} className="w-full" style={{ accentColor: COLOR }} />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-5">
                  <p className="text-sm text-muted-foreground">{filtered.length} {lang === 'ar' ? 'عقار' : 'properties'}</p>
                  {compareList.length > 0 && (
                    <button onClick={() => setPage('compare')} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white" style={{ background: COLOR }}>
                      <ArrowLeftRight className="w-4 h-4" />
                      {lang === 'ar' ? `قارن (${compareList.length})` : `Compare (${compareList.length})`}
                    </button>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filtered.map(p => (
                    <div key={p.id} className="bg-card border border-border rounded-2xl overflow-hidden hover:border-blue-500/30 hover:-translate-y-1 transition-all">
                      <div className="h-44 relative overflow-hidden">
                        <img src={p.photo} alt={lang === 'ar' ? p.titleAr : p.titleEn} className="w-full h-full object-cover" />
                        <button onClick={e => { e.stopPropagation(); setWishlist(w => w.includes(p.id) ? w.filter(i => i !== p.id) : [...w, p.id]); }} className="absolute top-3 end-3 w-8 h-8 bg-background/70 rounded-full flex items-center justify-center backdrop-blur-sm">
                          <Heart className={`w-4 h-4 ${wishlist.includes(p.id) ? 'fill-red-400 text-red-400' : 'text-muted-foreground'}`} />
                        </button>
                        <span className="absolute top-3 start-3 text-xs px-2 py-0.5 rounded-full font-semibold bg-background/80 text-foreground backdrop-blur-sm">
                          {p.status === 'for-sale' ? (lang === 'ar' ? 'للبيع' : 'For Sale') : (lang === 'ar' ? 'للإيجار' : 'For Rent')}
                        </span>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-foreground mb-1 text-sm">{lang === 'ar' ? p.titleAr : p.titleEn}</h3>
                        <p className="flex items-center gap-1 text-xs text-muted-foreground mb-3"><MapPin className="w-3 h-3" /> {lang === 'ar' ? p.locationAr : p.locationEn}</p>

                        <div className="flex gap-4 text-xs text-muted-foreground mb-3">
                          {p.bedrooms > 0 && <span className="flex items-center gap-1"><Bed className="w-3 h-3" /> {p.bedrooms}</span>}
                          {p.bathrooms > 0 && <span className="flex items-center gap-1"><Bath className="w-3 h-3" /> {p.bathrooms}</span>}
                          <span className="flex items-center gap-1"><Square className="w-3 h-3" /> {p.area}م²</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <p className="font-bold" style={{ color: COLOR }}>
                            {p.status === 'for-sale' ? `$${p.price.toLocaleString()}` : `$${p.rent}/شهر`}
                          </p>
                          <div className="flex gap-2">
                            <button onClick={() => toggleCompare(p)} className="w-8 h-8 flex items-center justify-center rounded-lg border border-border hover:border-blue-500/40 transition-all" style={compareList.find(x => x.id === p.id) ? { borderColor: COLOR, background: `${COLOR}15` } : {}}>
                              <ArrowLeftRight className="w-3.5 h-3.5" style={compareList.find(x => x.id === p.id) ? { color: COLOR } : {}} />
                            </button>
                            <button onClick={() => { setSelectedProperty(p); setContactShown(false); setPage('detail'); }} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: COLOR }}>
                              {lang === 'ar' ? 'تفاصيل' : 'Details'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* COMPARE */}
        {page === 'compare' && (
          <motion.div key="compare" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-6xl px-4 md:px-6 py-10">
              <h1 className="font-serif text-3xl font-bold mb-8">{lang === 'ar' ? 'مقارنة العقارات' : 'Compare Properties'}</h1>

              {compareList.length < 2 ? (
                <div className="text-center py-16 bg-card border border-dashed border-border rounded-2xl">
                  <ArrowLeftRight className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">{lang === 'ar' ? 'أضف عقارين على الأقل للمقارنة' : 'Add at least 2 properties to compare'}</p>
                  <button onClick={() => setPage('listings')} className="mt-4 px-5 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: COLOR }}>
                    {lang === 'ar' ? 'تصفح العقارات' : 'Browse Properties'}
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr>
                        <th className="text-start p-4 text-sm font-medium text-muted-foreground w-40">{lang === 'ar' ? 'الخاصية' : 'Feature'}</th>
                        {compareList.map(p => (
                          <th key={p.id} className="p-4 text-center">
                            <div className="h-24 rounded-xl overflow-hidden mb-2">
                              <img src={p.photo} alt="" className="w-full h-full object-cover" />
                            </div>
                            <p className="text-sm font-semibold text-foreground">{lang === 'ar' ? p.titleAr : p.titleEn}</p>
                            <button onClick={() => setCompareList(c => c.filter(x => x.id !== p.id))} className="text-xs text-muted-foreground hover:text-red-400 mt-1">
                              {lang === 'ar' ? 'إزالة' : 'Remove'}
                            </button>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { ar: 'السعر', en: 'Price', format: (p: typeof PROPERTIES[0]) => p.status === 'for-sale' ? `$${p.price.toLocaleString()}` : `$${p.rent}/شهر` },
                        { ar: 'الموقع', en: 'Location', format: (p: typeof PROPERTIES[0]) => lang === 'ar' ? p.locationAr : p.locationEn },
                        { ar: 'المساحة', en: 'Area', format: (p: typeof PROPERTIES[0]) => `${p.area} م²` },
                        { ar: 'غرف النوم', en: 'Bedrooms', format: (p: typeof PROPERTIES[0]) => p.bedrooms > 0 ? `${p.bedrooms}` : '—' },
                        { ar: 'الحمامات', en: 'Bathrooms', format: (p: typeof PROPERTIES[0]) => p.bathrooms > 0 ? `${p.bathrooms}` : '—' },
                        { ar: 'التقييم', en: 'Rating', format: (p: typeof PROPERTIES[0]) => `★ ${p.rating}` },
                      ].map(row => (
                        <tr key={row.en} className="border-t border-border">
                          <td className="p-4 text-sm text-muted-foreground font-medium">{lang === 'ar' ? row.ar : row.en}</td>
                          {compareList.map(p => (
                            <td key={p.id} className="p-4 text-center text-sm text-foreground font-semibold">{row.format(p)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {page === 'admin' && (
          <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-[calc(100vh-112px)] bg-[#f4f8fb] px-4 py-8 text-[#152b3c] sm:px-6 sm:py-10">
            <div className="mx-auto max-w-7xl"><div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-black uppercase tracking-[.18em]" style={{ color: COLOR }}>{lang === 'ar' ? 'مكتب إدارة العقارات' : 'Property operations'}</p><h1 className="mt-2 font-serif text-3xl font-black sm:text-4xl">{lang === 'ar' ? 'العقارات والعملاء' : 'Listings & leads'}</h1><p className="mt-2 text-sm text-slate-500">{lang === 'ar' ? 'إدارة الإعلانات والوكلاء والعملاء المحتملين في لوحة خاصة بالقطاع العقاري.' : 'Manage listings, agents and qualified leads in a real-estate-specific workspace.'}</p></div><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback', { detail: lang === 'ar' ? 'تم فتح نموذج إضافة عقار' : 'New listing form opened' }))} className="min-h-12 rounded-xl px-5 font-black text-white" style={{ background: COLOR }}>{lang === 'ar' ? 'إضافة عقار' : 'Add property'}</button></div><div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[[Building2,'86','إعلاناً نشطاً'],[Heart,'24','عميلاً محتملاً'],[Phone,'11','متابعة اليوم'],[Award,'68%','تحويل المعاينات']].map(([Icon,value,label]: any) => <article key={label} className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm"><Icon className="size-5" style={{ color: COLOR }} /><b className="mt-4 block text-2xl">{value}</b><span className="text-xs text-slate-500">{label}</span></article>)}</div><div className="mt-6 grid gap-6 xl:grid-cols-[1.25fr_.75fr]"><section className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm"><div className="flex items-center justify-between border-b border-blue-50 p-5"><h2 className="text-xl font-black">{lang === 'ar' ? 'الإعلانات النشطة' : 'Active listings'}</h2><span className="text-xs font-bold text-emerald-600">{lang === 'ar' ? 'مزامنة مباشرة' : 'Live sync'}</span></div><div className="space-y-2 p-3 sm:p-5">{PROPERTIES.map((property,index) => <article key={property.id} className="grid gap-3 rounded-2xl border border-blue-50 p-3 sm:grid-cols-[auto_1fr_auto] sm:items-center"><img src={property.photo} alt="" className="h-16 w-full rounded-xl object-cover sm:w-20" /><div className="min-w-0"><b className="block truncate text-sm">{lang === 'ar' ? property.titleAr : property.titleEn}</b><p className="mt-1 text-xs text-slate-500">{lang === 'ar' ? property.locationAr : property.locationEn} · {property.views} {lang === 'ar' ? 'مشاهدة' : 'views'}</p></div><div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end"><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${index === 2 ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>{index === 2 ? (lang === 'ar' ? 'يحتاج تحديث' : 'Needs update') : (lang === 'ar' ? 'منشور' : 'Published')}</span><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="text-xs font-bold" style={{ color: COLOR }}>{lang === 'ar' ? 'إدارة' : 'Manage'}</button></div></article>)}</div></section><aside className="space-y-6"><section className="rounded-3xl border border-blue-100 bg-white p-5 shadow-sm"><h2 className="font-black">{lang === 'ar' ? 'عملاء يحتاجون متابعة' : 'Leads to follow up'}</h2><div className="mt-4 space-y-3">{[['ليان عودة','شقة في رام الله','ساخن'],['عمر صالح','فيلا في بيرزيت','جديد'],['سارة خليل','محل تجاري','موعد اليوم'],['محمد ناصر','أرض سكنية','متابعة']].map(([name,interest,status],index) => <div key={name} className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-full bg-blue-50 text-xs font-black" style={{ color: COLOR }}>{name.charAt(0)}</span><div className="min-w-0 flex-1"><b className="block truncate text-sm">{name}</b><span className="text-xs text-slate-500">{interest}</span></div><span className={`size-2.5 rounded-full ${index < 2 ? 'bg-rose-400' : 'bg-amber-400'}`} title={status} /></div>)}</div></section><section className="rounded-3xl bg-[#163a58] p-5 text-white"><Headphones className="size-6 text-blue-200" /><h2 className="mt-4 font-black">{lang === 'ar' ? 'أداء الفريق' : 'Team performance'}</h2><p className="mt-3 text-3xl font-black">19</p><p className="text-xs text-blue-100/70">{lang === 'ar' ? 'معاينة عقار هذا الأسبوع' : 'property viewings this week'}</p></section></aside></div></div>
          </motion.div>
        )}

      </AnimatePresence>
    </DemoShell>
  );
}
