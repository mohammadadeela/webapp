import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import DemoShell from './DemoShell';
import {
  Calendar, Clock, Star, CheckCircle, CreditCard, Banknote, Wallet,
  Users, QrCode, Trophy, Gift, Tag, ChevronRight, Zap, Shield,
  Dumbbell, Flame, BadgeCheck, X, Plus, Minus, ArrowRight, ArrowLeft,
  MapPin, Search, Radio, Timer, Crown, Activity,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const COLOR = '#35e3a7';
const A = (n: number) => `${import.meta.env.BASE_URL}assets/showcase/sports-${n}.png`;
const S = (n: number) => `${import.meta.env.BASE_URL}assets/showcase/stadium-${n}.png`;
const land = '?auto=format&fit=crop&w=600&h=380&q=80';
const sq = '?auto=format&fit=crop&w=400&h=260&q=80';

/* ─── DATA ──────────────────────────────────────────────────────────────── */

const FIELD_TYPES = [
  { id: 'all', ar: 'الكل', en: 'All' },
  { id: 'padel', ar: 'بادل', en: 'Padel' },
  { id: 'football', ar: 'كرة قدم', en: 'Football' },
  { id: 'squash', ar: 'سكواش', en: 'Squash' },
  { id: 'tennis', ar: 'تنس', en: 'Tennis' },
  { id: 'basketball', ar: 'كرة سلة', en: 'Basketball' },
  { id: 'volleyball', ar: 'طائرة', en: 'Volleyball' },
  { id: 'badminton', ar: 'ريشة', en: 'Badminton' },
];

const FIELDS = [
  { id: 1, typeId: 'padel',      nameAr: 'ملعب بادل — A',       nameEn: 'Padel Court A',        indoor: true,  surfaceAr: 'أرضية زجاجية',    surfaceEn: 'Glass Floor',     players: 4,  photo: A(2), offPeakPrice: 55, peakPrice: 85,  rating: 4.9, reviews: 287, amenitiesAr: ['تكييف', 'LED', 'بث مباشر'],      amenitiesEn: ['AC', 'LED', 'Live Cam'] },
  { id: 2, typeId: 'football',   nameAr: 'كرة القدم 5×5',        nameEn: '5-a-Side Football',    indoor: false, surfaceAr: 'عشب صناعي',       surfaceEn: 'Artificial Turf', players: 10, photo: A(3), offPeakPrice: 70, peakPrice: 100, rating: 4.8, reviews: 412, amenitiesAr: ['إضاءة كاملة', 'كرات', 'دُش'],     amenitiesEn: ['Full Lighting', 'Balls', 'Shower'] },
  { id: 3, typeId: 'squash',     nameAr: 'ملعب سكواش',           nameEn: 'Squash Court',         indoor: true,  surfaceAr: 'باركيه',           surfaceEn: 'Hardwood',        players: 2,  photo: A(4), offPeakPrice: 40, peakPrice: 60,  rating: 4.7, reviews: 189, amenitiesAr: ['تكييف', 'مضارب مجانية', 'دُش'],   amenitiesEn: ['AC', 'Free Rackets', 'Shower'] },
  { id: 4, typeId: 'tennis',     nameAr: 'ملعب تنس',             nameEn: 'Tennis Court',         indoor: false, surfaceAr: 'هارد كورت',        surfaceEn: 'Hard Court',      players: 4,  photo: A(1), offPeakPrice: 50, peakPrice: 75,  rating: 4.8, reviews: 156, amenitiesAr: ['إضاءة ليلية', 'تدريب', 'مشروبات'], amenitiesEn: ['Night Lighting', 'Coaching', 'Drinks'] },
  { id: 5, typeId: 'basketball', nameAr: 'ملعب كرة السلة',        nameEn: 'Basketball Court',     indoor: true,  surfaceAr: 'باركيه احترافي',  surfaceEn: 'Pro Hardwood',    players: 10, photo: S(1), offPeakPrice: 60, peakPrice: 90,  rating: 4.9, reviews: 203, amenitiesAr: ['تكييف', 'مشجّعون', 'شاشات'],     amenitiesEn: ['AC', 'Bleachers', 'Screens'] },
  { id: 6, typeId: 'volleyball', nameAr: 'ملعب طائرة',           nameEn: 'Volleyball Court',     indoor: true,  surfaceAr: 'أرضية مخصصة',    surfaceEn: 'Sport Flooring',  players: 12, photo: S(2), offPeakPrice: 45, peakPrice: 65,  rating: 4.6, reviews: 98,  amenitiesAr: ['شبكة احترافية', 'كرات مجانية'],  amenitiesEn: ['Pro Net', 'Free Balls'] },
  { id: 7, typeId: 'badminton',  nameAr: 'ملعب ريشة طائرة',      nameEn: 'Badminton Court',      indoor: true,  surfaceAr: 'خشب سنثيتك',      surfaceEn: 'Synthetic Wood',  players: 4,  photo: S(3), offPeakPrice: 35, peakPrice: 50,  rating: 4.7, reviews: 67,  amenitiesAr: ['تكييف', 'مضارب مجانية', 'كوتش'], amenitiesEn: ['AC', 'Free Rackets', 'Coach'] },
];

const TIME_SLOTS = ['06:00','07:00','08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00','22:00','23:00'];
const PEAK_HOURS = new Set(['16:00','17:00','18:00','19:00','20:00','21:00','22:00','23:00']);

const OFFERS = [
  { id: 1, titleAr: 'باقة الصباح الذهبية', titleEn: 'Golden Morning Package', descAr: 'احجز من 6:00 إلى 12:00 بخصم 35% على أي ملعب', descEn: '35% off any court from 6:00 to 12:00', discount: 35, color: '#f59e0b', validUntil: '2026-10-31', photo: A(1), Icon: Flame },
  { id: 2, titleAr: 'ليلة الجمعة العائلية', titleEn: 'Friday Family Night',   descAr: 'احجز ملعبين يوم الجمعة واحصل على ساعة مجانية', descEn: 'Book 2 courts on Friday, get 1 hour free', discount: 20, color: '#a855f7', validUntil: '2026-09-30', photo: A(2), Icon: Gift },
  { id: 3, titleAr: 'خصم الطلاب',          titleEn: 'Student Discount',       descAr: '40% خصم طوال الأسبوع بإبراز بطاقة الجامعة',    descEn: '40% off all week with student ID',           discount: 40, color: '#0ea5e9', validUntil: '2026-12-31', photo: A(3), Icon: BadgeCheck },
  { id: 4, titleAr: 'باقة عيد الميلاد',    titleEn: 'Birthday Package',       descAr: '3 ساعات + زينة + كيك مجاناً للاحتفال',          descEn: '3 hours + decoration + cake included',       discount: 0,  color: '#ec4899', validUntil: '2026-12-31', photo: A(4), Icon: Gift },
  { id: 5, titleAr: 'باقة الشركات',        titleEn: 'Corporate Package',      descAr: '10 ساعات شهرياً لفريقك بأسعار مخصصة',           descEn: '10 monthly hours for your team at special rates', discount: 25, color: '#0d9488', validUntil: '2026-12-31', photo: A(1), Icon: Shield },
];

const SUBSCRIPTIONS = [
  { id: 'basic', nameAr: 'أساسي', nameEn: 'Basic', price: 150, hoursPerMonth: 8,  members: 1, popular: false, features: [{ ar: '8 ساعات / شهر', en: '8 hours/month' }, { ar: 'ملعب واحد اختياري', en: '1 field type' }, { ar: 'حجز بالتطبيق', en: 'App booking' }, { ar: 'نقاط مكافأة', en: 'Reward points' }] },
  { id: 'pro',   nameAr: 'برو',    nameEn: 'Pro',   price: 250, hoursPerMonth: 20, members: 1, popular: true,  features: [{ ar: '20 ساعة / شهر', en: '20 hours/month' }, { ar: 'جميع الملاعب', en: 'All fields' }, { ar: 'أولوية في الحجز', en: 'Priority booking' }, { ar: 'خصم 10% على الإضافات', en: '10% off add-ons' }, { ar: 'تقارير الأداء', en: 'Performance reports' }] },
  { id: 'group', nameAr: 'مجموعة', nameEn: 'Group', price: 400, hoursPerMonth: 30, members: 5, popular: false, features: [{ ar: '30 ساعة / شهر', en: '30 hours/month' }, { ar: 'حتى 5 أعضاء', en: 'Up to 5 members' }, { ar: 'جميع الملاعب', en: 'All fields' }, { ar: 'غرفة VIP مجانية', en: 'Free VIP room' }, { ar: 'جلسة تدريب جماعي', en: 'Group coaching session' }] },
  { id: 'corp',  nameAr: 'شركات', nameEn: 'Corporate', price: 800, hoursPerMonth: 60, members: 10, popular: false, features: [{ ar: '60 ساعة / شهر', en: '60 hours/month' }, { ar: 'حتى 10 موظفين', en: 'Up to 10 employees' }, { ar: 'قاعة كبار VIP', en: 'VIP lounge access' }, { ar: 'فاتورة ضريبية', en: 'Tax invoice' }, { ar: 'مدير حساب خاص', en: 'Dedicated manager' }, { ar: 'إلغاء مجاني', en: 'Free cancellation' }] },
];

const MY_BOOKINGS = [
  { id: 'BK-2841', field: FIELDS[1], date: '2026-08-26', slots: ['19:00', '20:00'], total: 200, status: 'upcoming', points: 20 },
  { id: 'BK-2842', field: FIELDS[0], date: '2026-08-29', slots: ['18:00', '19:00', '20:00'], total: 255, status: 'upcoming', points: 26 },
  { id: 'BK-2840', field: FIELDS[3], date: '2026-08-22', slots: ['10:00', '11:00'], total: 100, status: 'completed', points: 10 },
  { id: 'BK-2839', field: FIELDS[4], date: '2026-08-19', slots: ['20:00', '21:00'], total: 180, status: 'completed', points: 18 },
];

/* ─── HELPERS ────────────────────────────────────────────────────────────── */

function slotTaken(fieldId: number, date: string, slot: string): boolean {
  if (!date) return false;
  const h = (fieldId * 17 + date.split('-').reduce((s, n) => s + +n, 0) + parseInt(slot)) % 5;
  return h === 0 || h === 3;
}

function QrVisual() {
  return (
    <div className="grid grid-cols-8 gap-0.5 p-2 bg-white rounded-lg w-24 h-24">
      {Array.from({ length: 64 }, (_, i) => (
        <div key={i} className="rounded-[1px]" style={{ background: Math.sin(i * 2.3) > 0.2 ? '#111' : 'white' }} />
      ))}
    </div>
  );
}

/* ─── COMPONENT ──────────────────────────────────────────────────────────── */

export default function SportsDemo() {
  const { lang } = useI18n();

  const [page, setPage] = useState<'home' | 'fields' | 'book' | 'offers' | 'tournaments' | 'subscriptions' | 'my-bookings' | 'admin'>('home');
  const [filterType, setFilterType] = useState('all');
  const [bookField, setBookField] = useState<typeof FIELDS[0] | null>(null);
  const [bookDate, setBookDate] = useState('');
  const [bookSlots, setBookSlots] = useState<string[]>([]);
  const [bookPayment, setBookPayment] = useState<'card' | 'cash' | 'wallet'>('card');
  const [bookDone, setBookDone] = useState(false);
  const [bookStep, setBookStep] = useState<1 | 2 | 3>(1);
  const [activeOffer, setActiveOffer] = useState<typeof OFFERS[0] | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<typeof SUBSCRIPTIONS[0] | null>(null);
  const [subDone, setSubDone] = useState(false);
  const [showQr, setShowQr] = useState<string | null>(null);
  const [addCoaching, setAddCoaching] = useState(false);
  const [addEquipment, setAddEquipment] = useState(false);
  const [homeSport, setHomeSport] = useState('padel');
  const [homeDate, setHomeDate] = useState('');

  const navItems = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home' },
    { id: 'fields', labelAr: 'الملاعب', labelEn: 'Fields' },
    { id: 'book', labelAr: 'احجز الآن', labelEn: 'Book Now' },
    { id: 'offers', labelAr: 'العروض', labelEn: 'Offers' },
    { id: 'tournaments', labelAr: 'البطولات', labelEn: 'Tournaments' },
    { id: 'subscriptions', labelAr: 'الاشتراكات', labelEn: 'Subscriptions' },
    { id: 'my-bookings', labelAr: 'حجوزاتي', labelEn: 'My Bookings' },
    { id: 'admin', labelAr: 'إدارة المنشآت', labelEn: 'Venue Admin' },
  ];

  const filteredFields = FIELDS.filter(f => filterType === 'all' || f.typeId === filterType);

  const hasPeak = bookSlots.some(s => PEAK_HOURS.has(s));
  const pricePerHour = bookField ? (hasPeak ? bookField.peakPrice : bookField.offPeakPrice) : 0;
  const subtotal = pricePerHour * bookSlots.length;
  const offerDiscount = activeOffer?.discount ? Math.round(subtotal * activeOffer.discount / 100) : 0;
  const coachingFee = addCoaching ? 30 : 0;
  const equipmentFee = addEquipment ? 15 : 0;
  const total = subtotal - offerDiscount + coachingFee + equipmentFee;

  const startBook = (f: typeof FIELDS[0]) => {
    setBookField(f); setBookDate(''); setBookSlots([]); setBookDone(false); setBookStep(1); setActiveOffer(null); setAddCoaching(false); setAddEquipment(false);
    setPage('book');
  };

  const toggleSlot = (slot: string) => {
    if (!bookDate || slotTaken(bookField?.id || 0, bookDate, slot)) return;
    setBookSlots(prev => prev.includes(slot) ? prev.filter(s => s !== slot) : [...prev, slot].sort());
  };

  return (
    <DemoShell
      nameAr="حجز ملاعب"
      nameEn="Sports Booking"
      navItems={navItems}
      currentPage={page}
      onNavigate={p => { setPage(p as any); if (p !== 'book') { setBookDone(false); setSubDone(false); } }}
      color={COLOR}
    >
      <AnimatePresence mode="wait">

        {/* ── HOME ── */}
        {page === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <style dangerouslySetInnerHTML={{ __html: `@keyframes sport-float{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-12px) rotate(1deg)}}@keyframes live-pulse{0%,100%{box-shadow:0 0 0 0 rgba(53,227,167,.35)}50%{box-shadow:0 0 0 12px rgba(53,227,167,0)}}.sport-float{animation:sport-float 6s ease-in-out infinite}.live-dot{animation:live-pulse 2s ease-in-out infinite}.booking-input:focus{box-shadow:0 0 0 3px rgba(53,227,167,.25)}` }} />
            <section className="relative overflow-hidden bg-[#06111d] text-white">
              <div className="absolute inset-0 opacity-[.14]" style={{ backgroundImage: 'linear-gradient(#5b87a8 1px,transparent 1px),linear-gradient(90deg,#5b87a8 1px,transparent 1px)', backgroundSize: '54px 54px' }} />
              <div className="absolute -end-32 top-6 h-[32rem] w-[32rem] rounded-full bg-[#137ff2]/20 blur-3xl" />
              <div className="absolute -start-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#35e3a7]/15 blur-3xl" />
              <div className="relative mx-auto grid min-h-[780px] max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-[1.03fr_.97fr] lg:px-8">
                <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="mb-7 flex w-fit items-center gap-2 rounded-full border border-[#35e3a7]/25 bg-[#35e3a7]/10 px-4 py-2 text-sm font-bold text-[#8ff9d2]"><Radio className="live-dot h-3.5 w-3.5 rounded-full" />{lang === 'ar' ? '42 ملعباً متاحاً الآن' : '42 fields available now'}</div>
                  <h1 className="max-w-3xl text-5xl font-black leading-[1.05] md:text-7xl">{lang === 'ar' ? <>ملعبك القادم <span className="bg-gradient-to-l from-[#35e3a7] to-[#68a8ff] bg-clip-text text-transparent">أقرب مما تتخيل.</span></> : <>Your next game is <span className="bg-gradient-to-r from-[#35e3a7] to-[#68a8ff] bg-clip-text text-transparent">closer than you think.</span></>}</h1>
                  <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">{lang === 'ar' ? 'ابحث وقارن واحجز ملاعب البادل وكرة القدم والتنس والسلة وكل رياضتك في تجربة واحدة سريعة.' : 'Find, compare and book padel, football, tennis, basketball and every sport in one fast experience.'}</p>
                  <div className="mt-9 flex flex-wrap gap-3"><button onClick={() => setPage('fields')} className="rounded-2xl bg-[#35e3a7] px-7 py-4 font-black text-[#04151a] shadow-[0_18px_48px_rgba(53,227,167,.25)] transition hover:-translate-y-1 hover:brightness-105"><Search className="me-2 inline h-4 w-4" />{lang === 'ar' ? 'اكتشف الملاعب' : 'Explore fields'}</button><button onClick={() => setPage('offers')} className="rounded-2xl border border-white/15 bg-white/5 px-7 py-4 font-bold text-white backdrop-blur transition hover:border-[#68a8ff]/60 hover:bg-white/10">{lang === 'ar' ? 'العروض والبطولات' : 'Offers & tournaments'}</button></div>
                  <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">{[[7,'رياضات'],[24,'حجز فوري'],[4.9,'تقييم اللاعبين']].map(([value,label]) => <div key={label} className="rounded-2xl border border-white/10 bg-white/[.045] p-4 backdrop-blur"><b className="block text-2xl text-white">{value}{value === 24 ? '/7' : value === 7 ? '+' : ''}</b><span className="mt-1 block text-xs text-slate-400">{label}</span></div>)}</div>
                </motion.div>
                <motion.div initial={{ opacity: 0, scale: .94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .7 }} className="sport-float relative">
                  <div className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-white/5 p-3 shadow-[0_35px_100px_rgba(0,0,0,.55)] backdrop-blur"><img src={A(1)} alt={lang === 'ar' ? 'ملعب بادل احترافي' : 'Professional padel court'} className="h-[500px] w-full rounded-[2rem] object-cover" /><div className="absolute inset-3 rounded-[2rem] bg-gradient-to-t from-[#06111d]/85 via-transparent to-transparent" /><div className="absolute bottom-8 start-8 end-8 flex items-end justify-between gap-3"><div><span className="rounded-full bg-[#35e3a7] px-3 py-1 text-xs font-black text-[#06111d]">PADEL</span><h2 className="mt-3 text-2xl font-black">{lang === 'ar' ? 'بادل أرينا — رام الله' : 'Padel Arena — Ramallah'}</h2><p className="mt-1 flex items-center gap-1 text-sm text-slate-300"><MapPin className="h-3.5 w-3.5" />{lang === 'ar' ? 'يبعد 8 دقائق' : '8 minutes away'}</p></div><button onClick={() => startBook(FIELDS[0])} className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white text-[#06111d] transition hover:scale-105"><ArrowLeft className="h-5 w-5" /></button></div></div>
                  <div className="absolute -start-6 top-16 hidden rounded-2xl border border-white/15 bg-[#0b1c2c]/90 p-4 shadow-2xl backdrop-blur md:block"><p className="flex items-center gap-2 text-xs text-slate-400"><Timer className="h-4 w-4 text-[#35e3a7]" />{lang === 'ar' ? 'أقرب وقت متاح' : 'Next available'}</p><b className="mt-2 block text-xl">18:30</b></div>
                </motion.div>
              </div>
              <div className="relative mx-auto -mb-12 max-w-6xl px-5">
                <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }} className="grid gap-3 rounded-[2rem] border border-white/10 bg-[#0a1a2a]/95 p-4 shadow-[0_30px_80px_rgba(0,0,0,.4)] backdrop-blur-xl md:grid-cols-[1fr_1fr_1.25fr_auto]">
                  <label className="rounded-2xl bg-white/[.055] px-4 py-3"><span className="block text-[11px] font-bold text-slate-400">{lang === 'ar' ? 'الرياضة' : 'Sport'}</span><select value={homeSport} onChange={e => setHomeSport(e.target.value)} className="booking-input mt-1 w-full bg-transparent py-1 font-bold text-white outline-none"><option className="bg-[#0a1a2a]" value="padel">{lang === 'ar' ? 'بادل' : 'Padel'}</option><option className="bg-[#0a1a2a]" value="football">{lang === 'ar' ? 'كرة قدم' : 'Football'}</option><option className="bg-[#0a1a2a]" value="tennis">{lang === 'ar' ? 'تنس' : 'Tennis'}</option><option className="bg-[#0a1a2a]" value="basketball">{lang === 'ar' ? 'كرة سلة' : 'Basketball'}</option></select></label>
                  <label className="rounded-2xl bg-white/[.055] px-4 py-3"><span className="block text-[11px] font-bold text-slate-400">{lang === 'ar' ? 'التاريخ' : 'Date'}</span><input value={homeDate} onChange={e => setHomeDate(e.target.value)} type="date" className="booking-input mt-1 w-full bg-transparent py-1 font-bold text-white outline-none" /></label>
                  <label className="rounded-2xl bg-white/[.055] px-4 py-3"><span className="block text-[11px] font-bold text-slate-400">{lang === 'ar' ? 'المدينة أو الحي' : 'City or area'}</span><span className="mt-1 flex items-center gap-2 py-1 font-bold"><MapPin className="h-4 w-4 text-[#68a8ff]" />{lang === 'ar' ? 'رام الله' : 'Ramallah'}</span></label>
                  <button onClick={() => { setFilterType(homeSport); setPage('fields'); }} className="rounded-2xl bg-gradient-to-l from-[#35e3a7] to-[#68a8ff] px-7 py-4 font-black text-[#06111d] transition hover:-translate-y-1"><Search className="me-2 inline h-4 w-4" />{lang === 'ar' ? 'بحث' : 'Search'}</button>
                </motion.div>
              </div>
            </section>

            <section className="bg-[#f4f7f8] px-5 pb-24 pt-28 text-[#071624]">
              <div className="mx-auto max-w-7xl">
                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-sm font-black tracking-[.18em] text-[#138b70]">{lang === 'ar' ? 'كل رياضتك في مكان واحد' : 'EVERY SPORT, ONE PLACE'}</p><h2 className="mt-3 text-4xl font-black md:text-5xl">{lang === 'ar' ? 'اختر لعبتك. والباقي علينا.' : 'Choose your game. We handle the rest.'}</h2></div><button onClick={() => setPage('fields')} className="w-fit rounded-xl border border-slate-300 bg-white px-5 py-3 font-bold shadow-sm transition hover:-translate-y-1">{lang === 'ar' ? 'عرض كل الملاعب' : 'View all fields'} <ArrowLeft className="ms-2 inline h-4 w-4" /></button></div>
                <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-8">{FIELD_TYPES.slice(1).map((type,index) => { const SportIcon = [Trophy, Users, Activity, Dumbbell, Crown, Zap, Flame][index] || Trophy; return <motion.button whileHover={{ y: -7 }} key={type.id} onClick={() => { setFilterType(type.id); setPage('fields'); }} className="group rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-[0_12px_35px_rgba(7,22,36,.06)] transition hover:border-[#35e3a7]"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#071624] text-[#35e3a7] transition group-hover:rotate-6"><SportIcon className="h-5 w-5" /></span><b className="mt-4 block text-sm">{lang === 'ar' ? type.ar : type.en}</b></motion.button> })}</div>

                <div className="mt-24 flex items-end justify-between gap-4"><div><p className="text-sm font-black text-[#138b70]">{lang === 'ar' ? 'الأقرب والأفضل تقييماً' : 'NEARBY & TOP RATED'}</p><h2 className="mt-2 text-4xl font-black">{lang === 'ar' ? 'ملاعب جاهزة اليوم' : 'Ready to play today'}</h2></div></div>
                <div className="mt-9 grid gap-6 md:grid-cols-3">{FIELDS.slice(0,3).map((f,i) => <motion.article initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i*.08 }} whileHover={{ y: -9 }} key={f.id} className="overflow-hidden rounded-[1.8rem] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(7,22,36,.09)]"><div className="relative h-56 overflow-hidden"><img src={f.photo} alt={lang === 'ar' ? f.nameAr : f.nameEn} className="h-full w-full object-cover transition duration-700 hover:scale-105" /><span className="absolute start-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-[#071624] backdrop-blur">{f.indoor ? (lang === 'ar' ? 'داخلي' : 'Indoor') : (lang === 'ar' ? 'خارجي' : 'Outdoor')}</span><span className="absolute end-4 top-4 rounded-full bg-[#35e3a7] px-3 py-1 text-xs font-black text-[#071624]">{f.rating}</span></div><div className="p-6"><h3 className="text-xl font-black">{lang === 'ar' ? f.nameAr : f.nameEn}</h3><div className="mt-3 flex items-center justify-between text-sm text-slate-500"><span className="flex items-center gap-1"><MapPin className="h-4 w-4" />رام الله</span><span>{lang === 'ar' ? `من ₪${f.offPeakPrice}` : `From ₪${f.offPeakPrice}`}</span></div><button onClick={() => startBook(f)} className="mt-6 w-full rounded-xl bg-[#071624] py-3.5 font-black text-white transition hover:bg-[#12314c]">{lang === 'ar' ? 'اختر الموعد واحجز' : 'Choose a time & book'}</button></div></motion.article>)}</div>

                <div className="mt-24 grid gap-5 lg:grid-cols-[1.1fr_.9fr]"><div className="rounded-[2rem] bg-[#071624] p-8 text-white md:p-10"><span className="inline-flex rounded-full bg-[#35e3a7]/15 px-3 py-1 text-xs font-black text-[#72f3c5]">{lang === 'ar' ? 'أكثر من مجرد حجز' : 'MORE THAN BOOKING'}</span><h2 className="mt-5 text-4xl font-black">{lang === 'ar' ? 'كوّن فريقك وابدأ البطولة.' : 'Build your team. Start the tournament.'}</h2><p className="mt-4 max-w-xl leading-7 text-slate-300">{lang === 'ar' ? 'أنشئ بطولة خاصة، ادعُ اللاعبين، ابحث عن لاعب ناقص، أو احجز مدرباً ومعدات مع الملعب.' : 'Create a private tournament, invite players, fill a missing spot, or add a coach and equipment.'}</p><div className="mt-8 grid gap-3 sm:grid-cols-3">{[[Trophy,'بطولات خاصة'],[Users,'ابحث عن لاعب'],[BadgeCheck,'مدربون موثّقون']].map(([IdeaIcon,title]: any) => <button key={title} onClick={() => setPage('offers')} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-start transition hover:border-[#35e3a7]/60"><IdeaIcon className="h-5 w-5 text-[#35e3a7]" /><b className="mt-3 block text-sm">{title}</b></button>)}</div></div><div className="rounded-[2rem] bg-gradient-to-br from-[#35e3a7] to-[#68a8ff] p-8 text-[#06111d] md:p-10"><Crown className="h-9 w-9" /><h2 className="mt-8 text-4xl font-black">{lang === 'ar' ? 'عضوية واحدة. كل الملاعب.' : 'One membership. Every field.'}</h2><p className="mt-4 leading-7 text-[#06111d]/75">{lang === 'ar' ? 'أسعار أفضل، أولوية في الأوقات المميزة، نقاط ومكافآت لكل حجز.' : 'Better prices, priority peak times, points and rewards on every booking.'}</p><button onClick={() => setPage('subscriptions')} className="mt-8 rounded-xl bg-[#06111d] px-6 py-3.5 font-black text-white">{lang === 'ar' ? 'قارن العضويات' : 'Compare memberships'}</button></div></div>
              </div>
            </section>
          </motion.div>
        )}

        {/* ── FIELDS ── */}
        {page === 'fields' && (
          <motion.div key="fields" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-7xl px-4 md:px-6 py-10">
              <h1 className="font-serif text-3xl font-bold mb-2">{lang === 'ar' ? 'جميع الملاعب' : 'All Courts'}</h1>
              <p className="text-muted-foreground text-sm mb-6">{lang === 'ar' ? 'اختر ملعبك واحجز مباشرة' : 'Choose your court and book instantly'}</p>

              {/* Filters */}
              <div className="flex gap-2 overflow-x-auto pb-2 mb-8">
                {FIELD_TYPES.map(t => (
                  <button key={t.id} onClick={() => setFilterType(t.id)} className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all" style={filterType === t.id ? { background: COLOR, color: 'white' } : { background: 'hsl(213 38% 21%)', color: 'hsl(213 20% 55%)' }}>
                    {lang === 'ar' ? t.ar : t.en}
                  </button>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredFields.map(f => (
                  <div key={f.id} className="bg-card border border-border rounded-2xl overflow-hidden hover:-translate-y-1 hover:border-green-500/30 transition-all">
                    <div className="h-40 overflow-hidden relative">
                      <img src={f.photo} alt="" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                      <div className="absolute bottom-2 start-2 end-2 flex items-center justify-between">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${f.indoor ? 'bg-blue-500/90 text-white' : 'bg-green-700/90 text-white'}`}>
                          {f.indoor ? (lang === 'ar' ? 'مغلق' : 'Indoor') : (lang === 'ar' ? 'مفتوح' : 'Outdoor')}
                        </span>
                        <span className="text-xs bg-background/80 px-2 py-0.5 rounded-full text-foreground font-medium flex items-center gap-1">
                          <Users className="w-2.5 h-2.5" /> {f.players}
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-foreground mb-1">{lang === 'ar' ? f.nameAr : f.nameEn}</h3>
                      <p className="text-xs text-muted-foreground mb-2">{lang === 'ar' ? f.surfaceAr : f.surfaceEn}</p>

                      <div className="flex items-center gap-1 mb-3 text-xs">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="font-medium text-foreground">{f.rating}</span>
                        <span className="text-muted-foreground">({f.reviews})</span>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {(lang === 'ar' ? f.amenitiesAr : f.amenitiesEn).map(a => (
                          <span key={a} className="text-xs px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">{a}</span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-muted-foreground">{lang === 'ar' ? 'خارج الذروة' : 'Off-peak'} <span className="font-bold text-foreground" style={{ color: COLOR }}>₪{f.offPeakPrice}</span></p>
                          <p className="text-xs text-muted-foreground">{lang === 'ar' ? 'الذروة' : 'Peak'} <span className="font-bold text-foreground" style={{ color: '#f59e0b' }}>₪{f.peakPrice}</span></p>
                        </div>
                        <button onClick={() => startBook(f)} className="px-4 py-2 rounded-xl text-sm font-bold text-white hover:-translate-y-0.5 transition-all" style={{ background: COLOR }}>
                          {lang === 'ar' ? 'احجز' : 'Book'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ── BOOK ── */}
        {page === 'book' && (
          <motion.div key="book" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-4xl px-4 md:px-6 py-10">
              {bookDone ? (
                /* Confirmation */
                <div className="text-center max-w-md mx-auto py-8">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: `${COLOR}20` }}>
                    <CheckCircle className="w-10 h-10" style={{ color: COLOR }} />
                  </div>
                  <h2 className="font-serif text-2xl font-bold mb-2">{lang === 'ar' ? 'تم تأكيد حجزك!' : 'Booking Confirmed!'}</h2>
                  <p className="text-muted-foreground mb-1">{lang === 'ar' ? (bookField?.nameAr || '') : (bookField?.nameEn || '')}</p>
                  <p className="text-muted-foreground text-sm mb-4">{bookDate} — {bookSlots[0]} → {bookSlots[bookSlots.length - 1]}</p>
                  <p className="font-bold text-xl mb-6" style={{ color: COLOR }}>₪{total}</p>

                  {/* QR Code */}
                  <div className="bg-card border border-border rounded-2xl p-5 mb-5">
                    <p className="text-sm font-semibold mb-3">{lang === 'ar' ? 'رمز الدخول QR' : 'Entry QR Code'}</p>
                    <div className="flex justify-center">
                      <QrVisual />
                    </div>
                    <p className="text-xs text-muted-foreground mt-3 font-mono">BK-{Date.now().toString().slice(-6)}</p>
                  </div>

                  <div className="bg-card border border-border rounded-2xl p-4 mb-6 text-sm">
                    <div className="flex items-center gap-2 text-amber-400">
                      <Zap className="w-4 h-4" />
                      <span className="font-semibold">{lang === 'ar' ? `ربحت ${bookSlots.length * 10} نقطة مكافأة!` : `You earned ${bookSlots.length * 10} reward points!`}</span>
                    </div>
                  </div>

                  <div className="flex gap-3 justify-center">
                    <button onClick={() => { setBookDone(false); setBookField(null); setPage('fields'); }} className="px-5 py-2.5 rounded-xl border border-border text-foreground hover:bg-secondary transition-all font-medium">
                      {lang === 'ar' ? 'حجز آخر' : 'Book Again'}
                    </button>
                    <button onClick={() => setPage('my-bookings')} className="px-5 py-2.5 rounded-xl text-white font-semibold" style={{ background: COLOR }}>
                      {lang === 'ar' ? 'حجوزاتي' : 'My Bookings'}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h1 className="font-serif text-3xl font-bold mb-6">{lang === 'ar' ? 'حجز ملعب' : 'Book a Court'}</h1>

                  {/* Step 1: Choose field */}
                  <div className="bg-card border border-border rounded-2xl p-5 mb-5">
                    <h2 className="font-semibold mb-3 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center text-white" style={{ background: COLOR }}>1</span>
                      {lang === 'ar' ? 'اختر الملعب' : 'Choose Court'}
                    </h2>
                    <div className="space-y-2">
                      {FIELDS.map(f => (
                        <button key={f.id} onClick={() => setBookField(f)} className="w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-start" style={bookField?.id === f.id ? { borderColor: COLOR, background: `${COLOR}10` } : { borderColor: 'hsl(213 32% 27%)' }}>
                          <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0">
                            <img src={f.photo} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-sm text-foreground">{lang === 'ar' ? f.nameAr : f.nameEn}</p>
                            <p className="text-xs text-muted-foreground">₪{f.offPeakPrice}–{f.peakPrice} /{lang === 'ar' ? 'ساعة' : 'hr'}</p>
                          </div>
                          {bookField?.id === f.id && <CheckCircle className="w-4 h-4 shrink-0" style={{ color: COLOR }} />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Step 2: Date + time slots */}
                  <div className={`bg-card border rounded-2xl p-5 mb-5 transition-opacity ${bookField ? 'border-border' : 'border-border opacity-50 pointer-events-none'}`}>
                    <h2 className="font-semibold mb-3 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center text-white" style={{ background: COLOR }}>2</span>
                      {lang === 'ar' ? 'اختر التاريخ والوقت' : 'Choose Date & Time'}
                    </h2>

                    <input type="date" value={bookDate} onChange={e => { setBookDate(e.target.value); setBookSlots([]); }} className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground mb-4 focus:outline-none" style={{ colorScheme: 'dark' }} />

                    {bookDate && (
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <p className="text-sm font-medium">{lang === 'ar' ? 'الأوقات المتاحة' : 'Available Times'}</p>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm border border-green-500/60 inline-block" />{lang === 'ar' ? 'متاح' : 'Available'}</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-amber-500/30 inline-block" />{lang === 'ar' ? 'ذروة' : 'Peak'}</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-red-500/30 inline-block" />{lang === 'ar' ? 'محجوز' : 'Taken'}</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                          {TIME_SLOTS.map(slot => {
                            const taken = slotTaken(bookField?.id || 0, bookDate, slot);
                            const selected = bookSlots.includes(slot);
                            const peak = PEAK_HOURS.has(slot);
                            return (
                              <button key={slot} onClick={() => toggleSlot(slot)} disabled={taken} className="py-2 rounded-lg text-xs font-semibold border transition-all" style={
                                taken ? { background: 'hsl(0 40% 20%)', borderColor: 'hsl(0 40% 30%)', color: 'hsl(0 30% 50%)', cursor: 'not-allowed' } :
                                selected ? { background: COLOR, borderColor: COLOR, color: 'white' } :
                                peak ? { background: 'hsl(45 80% 20%)', borderColor: 'hsl(45 60% 35%)', color: 'hsl(45 80% 70%)' } :
                                { borderColor: 'hsl(213 32% 27%)', color: 'hsl(213 20% 60%)' }
                              }>
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                        {bookSlots.length > 0 && (
                          <p className="text-xs mt-3" style={{ color: COLOR }}>
                            {lang === 'ar' ? `${bookSlots.length} ساعة مختارة — ${bookSlots[0]} إلى ${bookSlots[bookSlots.length - 1]}` : `${bookSlots.length} hour(s) selected — ${bookSlots[0]} to ${bookSlots[bookSlots.length - 1]}`}
                            {hasPeak && <span className="text-amber-400 ms-2">({lang === 'ar' ? 'يشمل أوقات الذروة' : 'includes peak hours'})</span>}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Step 3: Add-ons + payment */}
                  <div className={`bg-card border rounded-2xl p-5 mb-5 transition-opacity ${bookSlots.length > 0 ? 'border-border' : 'border-border opacity-50 pointer-events-none'}`}>
                    <h2 className="font-semibold mb-4 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center text-white" style={{ background: COLOR }}>3</span>
                      {lang === 'ar' ? 'الإضافات والدفع' : 'Add-ons & Payment'}
                    </h2>

                    {/* Add-ons */}
                    <div className="space-y-2 mb-5">
                      {[
                        { key: 'coaching', ar: 'جلسة تدريب مع كوتش', en: 'Coaching session', price: 30, state: addCoaching, set: setAddCoaching },
                        { key: 'equipment', ar: 'استئجار معدات رياضية', en: 'Equipment rental', price: 15, state: addEquipment, set: setAddEquipment },
                      ].map(addon => (
                        <button key={addon.key} onClick={() => addon.set(!addon.state)} className="w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-start" style={addon.state ? { borderColor: COLOR, background: `${COLOR}10` } : { borderColor: 'hsl(213 32% 27%)' }}>
                          <div className="w-5 h-5 rounded border-2 flex items-center justify-center transition-all shrink-0" style={addon.state ? { background: COLOR, borderColor: COLOR } : { borderColor: 'hsl(213 32% 40%)' }}>
                            {addon.state && <CheckCircle className="w-3 h-3 text-white" />}
                          </div>
                          <span className="flex-1 text-sm text-foreground">{lang === 'ar' ? addon.ar : addon.en}</span>
                          <span className="text-sm font-semibold" style={{ color: COLOR }}>+₪{addon.price}</span>
                        </button>
                      ))}
                    </div>

                    {/* Offer code */}
                    <div className="mb-5">
                      <p className="text-xs text-muted-foreground mb-2">{lang === 'ar' ? 'لديك كود خصم؟' : 'Have a discount code?'}</p>
                      <div className="flex gap-2">
                        <div className="flex gap-2">
                          {OFFERS.filter(o => o.discount > 0).slice(0, 2).map(o => (
                            <button key={o.id} onClick={() => setActiveOffer(activeOffer?.id === o.id ? null : o)} className="px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all" style={activeOffer?.id === o.id ? { background: `${COLOR}20`, borderColor: COLOR, color: COLOR } : { borderColor: 'hsl(213 32% 27%)', color: 'hsl(213 20% 55%)' }}>
                              <Tag className="w-3 h-3 inline me-1" />
                              -{o.discount}%
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Payment method */}
                    <div className="mb-5">
                      <p className="text-sm font-medium mb-2">{lang === 'ar' ? 'طريقة الدفع' : 'Payment Method'}</p>
                      <div className="grid grid-cols-3 gap-2">
                        {([
                          ['card', CreditCard, lang === 'ar' ? 'بطاقة' : 'Card'],
                          ['cash', Banknote, lang === 'ar' ? 'نقدي' : 'Cash'],
                          ['wallet', Wallet, lang === 'ar' ? 'محفظة' : 'Wallet'],
                        ] as [typeof bookPayment, any, string][]).map(([m, Icon, label]) => (
                          <button key={m} onClick={() => setBookPayment(m)} className="flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-all" style={bookPayment === m ? { background: COLOR, borderColor: COLOR, color: 'white' } : { borderColor: 'hsl(213 32% 27%)', color: 'hsl(213 20% 55%)' }}>
                            <Icon className="w-4 h-4" />
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Summary */}
                    <div className="bg-background rounded-xl p-4 mb-4 space-y-2 text-sm">
                      <div className="flex justify-between text-muted-foreground">
                        <span>{bookSlots.length} {lang === 'ar' ? 'ساعة' : 'hour(s)'} × ₪{pricePerHour}</span>
                        <span>₪{subtotal}</span>
                      </div>
                      {offerDiscount > 0 && <div className="flex justify-between text-green-400"><span>{lang === 'ar' ? 'خصم' : 'Discount'} -{activeOffer?.discount}%</span><span>-₪{offerDiscount}</span></div>}
                      {coachingFee > 0 && <div className="flex justify-between text-muted-foreground"><span>{lang === 'ar' ? 'تدريب' : 'Coaching'}</span><span>+₪{coachingFee}</span></div>}
                      {equipmentFee > 0 && <div className="flex justify-between text-muted-foreground"><span>{lang === 'ar' ? 'معدات' : 'Equipment'}</span><span>+₪{equipmentFee}</span></div>}
                      <div className="flex justify-between font-bold text-base border-t border-border pt-2 mt-2">
                        <span>{lang === 'ar' ? 'الإجمالي' : 'Total'}</span>
                        <span style={{ color: COLOR }}>₪{total}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => { if (bookField && bookDate && bookSlots.length > 0) setBookDone(true); }}
                      disabled={!bookField || !bookDate || bookSlots.length === 0}
                      className="w-full py-4 rounded-xl font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-0.5 transition-all"
                      style={{ background: COLOR }}
                    >
                      {lang === 'ar' ? 'تأكيد الحجز' : 'Confirm Booking'} {total > 0 ? `— ₪${total}` : ''}
                    </button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}

        {/* ── OFFERS ── */}
        {page === 'offers' && (
          <motion.div key="offers" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-5xl px-4 md:px-6 py-10">
              <h1 className="font-serif text-3xl font-bold mb-2">{lang === 'ar' ? 'العروض والباقات' : 'Offers & Deals'}</h1>
              <p className="text-muted-foreground text-sm mb-8">{lang === 'ar' ? 'وفّر أكثر مع عروضنا الحصرية' : 'Save more with our exclusive deals'}</p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {OFFERS.map(offer => (
                  <div key={offer.id} className="bg-card border border-border rounded-2xl overflow-hidden hover:-translate-y-1 transition-all">
                    <div className="h-36 overflow-hidden relative">
                      <img src={offer.photo} alt="" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                      {offer.discount > 0 && (
                        <div className="absolute top-3 end-3 w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-sm" style={{ background: offer.color }}>
                          -{offer.discount}%
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${offer.color}20` }}>
                          <offer.Icon className="w-4 h-4" style={{ color: offer.color }} />
                        </div>
                        <h3 className="font-serif font-bold text-foreground">{lang === 'ar' ? offer.titleAr : offer.titleEn}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{lang === 'ar' ? offer.descAr : offer.descEn}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {lang === 'ar' ? 'حتى' : 'Until'} {offer.validUntil}
                        </span>
                        <button onClick={() => setPage('book')} className="px-4 py-2 rounded-lg text-xs font-bold text-white" style={{ background: offer.color }}>
                          {lang === 'ar' ? 'استفد الآن' : 'Claim Now'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ── SUBSCRIPTIONS ── */}
        {page === 'subscriptions' && (
          <motion.div key="subscriptions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-6xl px-4 md:px-6 py-10">
              {subDone ? (
                <div className="text-center py-16 max-w-md mx-auto">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: `${COLOR}20` }}>
                    <Trophy className="w-10 h-10" style={{ color: COLOR }} />
                  </div>
                  <h2 className="font-serif text-2xl font-bold mb-2">{lang === 'ar' ? 'مرحباً بك في الفريق!' : 'Welcome to the Team!'}</h2>
                  <p className="text-muted-foreground mb-6">{lang === 'ar' ? `تم تفعيل اشتراك ${selectedPlan?.nameAr} بنجاح.` : `Your ${selectedPlan?.nameEn} subscription is now active.`}</p>
                  <div className="bg-card border border-border rounded-2xl p-5 mb-6 text-sm">
                    <div className="flex justify-between mb-2"><span className="text-muted-foreground">{lang === 'ar' ? 'الخطة' : 'Plan'}</span><span className="font-semibold">{lang === 'ar' ? selectedPlan?.nameAr : selectedPlan?.nameEn}</span></div>
                    <div className="flex justify-between mb-2"><span className="text-muted-foreground">{lang === 'ar' ? 'الساعات' : 'Hours'}</span><span className="font-semibold">{selectedPlan?.hoursPerMonth} {lang === 'ar' ? 'ساعة/شهر' : 'hrs/month'}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">{lang === 'ar' ? 'الرسوم' : 'Fee'}</span><span className="font-bold" style={{ color: COLOR }}>₪{selectedPlan?.price}/{lang === 'ar' ? 'شهر' : 'month'}</span></div>
                  </div>
                  <button onClick={() => { setSubDone(false); setSelectedPlan(null); }} className="px-6 py-3 rounded-xl border border-border text-foreground hover:bg-secondary transition-all">{lang === 'ar' ? 'رجوع' : 'Back'}</button>
                </div>
              ) : (
                <>
                  <h1 className="font-serif text-3xl font-bold mb-2">{lang === 'ar' ? 'خطط الاشتراك' : 'Subscription Plans'}</h1>
                  <p className="text-muted-foreground text-sm mb-8">{lang === 'ar' ? 'اشترك وادخل أي وقت بسعر ثابت' : 'Subscribe and play anytime at a fixed rate'}</p>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
                    {SUBSCRIPTIONS.map(plan => (
                      <div key={plan.id} className={`bg-card border rounded-2xl overflow-hidden transition-all hover:-translate-y-1 ${plan.popular ? 'border-green-500/50 ring-2 ring-green-500/20' : 'border-border'}`}>
                        {plan.popular && (
                          <div className="py-1.5 text-center text-xs font-bold text-white" style={{ background: COLOR }}>
                            {lang === 'ar' ? 'الأكثر اشتراكاً' : 'Most Popular'}
                          </div>
                        )}
                        <div className="p-5">
                          <h3 className="font-serif text-xl font-bold text-foreground mb-1">{lang === 'ar' ? plan.nameAr : plan.nameEn}</h3>
                          <p className="text-3xl font-bold mb-1" style={{ color: COLOR }}>₪{plan.price}</p>
                          <p className="text-xs text-muted-foreground mb-4">/{lang === 'ar' ? 'شهر' : 'month'} · {plan.hoursPerMonth} {lang === 'ar' ? 'ساعة' : 'hrs'} · {plan.members} {lang === 'ar' ? (plan.members > 1 ? 'أعضاء' : 'عضو') : (plan.members > 1 ? 'members' : 'member')}</p>

                          <div className="space-y-2 mb-5">
                            {plan.features.map(f => (
                              <div key={f.en} className="flex items-start gap-2 text-xs text-muted-foreground">
                                <CheckCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: COLOR }} />
                                <span>{lang === 'ar' ? f.ar : f.en}</span>
                              </div>
                            ))}
                          </div>

                          <button onClick={() => { setSelectedPlan(plan); setSubDone(true); }} className="w-full py-2.5 rounded-xl text-sm font-bold transition-all hover:-translate-y-px" style={plan.popular ? { background: COLOR, color: 'white' } : { border: `1px solid ${COLOR}`, color: COLOR }}>
                            {lang === 'ar' ? 'اشترك الآن' : 'Subscribe Now'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Features comparison */}
                  <div className="bg-card border border-border rounded-2xl p-6">
                    <h2 className="font-semibold mb-4">{lang === 'ar' ? 'ما تحصل عليه مع كل خطة' : 'What you get with each plan'}</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-sm">
                      {[
                        { ar: 'إلغاء مجاني', en: 'Free Cancellation', basic: false, pro: true, group: true, corp: true },
                        { ar: 'تقارير أداء', en: 'Performance Reports', basic: false, pro: true, group: true, corp: true },
                        { ar: 'حجز بالأولوية', en: 'Priority Booking', basic: false, pro: true, group: true, corp: true },
                        { ar: 'مدير حساب', en: 'Account Manager', basic: false, pro: false, group: false, corp: true },
                      ].map(row => (
                        <div key={row.en} className="bg-background rounded-xl p-3">
                          <p className="text-xs text-muted-foreground mb-2">{lang === 'ar' ? row.ar : row.en}</p>
                          {(['basic', 'pro', 'group', 'corp'] as const).map(plan => (
                            <div key={plan} className="flex items-center justify-between text-xs mb-1">
                              <span className="text-muted-foreground">{SUBSCRIPTIONS.find(s => s.id === plan)?.[lang === 'ar' ? 'nameAr' : 'nameEn']}</span>
                              {(row as any)[plan] ? <CheckCircle className="w-3 h-3" style={{ color: COLOR }} /> : <X className="w-3 h-3 text-muted-foreground/40" />}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}

        {/* ── MY BOOKINGS ── */}
        {page === 'my-bookings' && (
          <motion.div key="my-bookings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-4xl px-4 md:px-6 py-10">
              <div className="flex items-center justify-between mb-6">
                <h1 className="font-serif text-3xl font-bold">{lang === 'ar' ? 'حجوزاتي' : 'My Bookings'}</h1>
                {/* Points */}
                <div className="bg-card border border-border rounded-xl px-4 py-2.5 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <div>
                    <p className="text-xs text-muted-foreground">{lang === 'ar' ? 'نقاط المكافأة' : 'Reward Points'}</p>
                    <p className="font-bold text-amber-400">74 {lang === 'ar' ? 'نقطة' : 'pts'}</p>
                  </div>
                </div>
              </div>

              {/* Upcoming */}
              <h2 className="font-semibold text-sm text-muted-foreground mb-3 uppercase tracking-widest">{lang === 'ar' ? 'القادمة' : 'Upcoming'}</h2>
              <div className="space-y-4 mb-8">
                {MY_BOOKINGS.filter(b => b.status === 'upcoming').map(bk => (
                  <div key={bk.id} className="bg-card border border-border rounded-2xl overflow-hidden">
                    <div className="flex items-start gap-4 p-5">
                      <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                        <img src={bk.field.photo} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-foreground">{lang === 'ar' ? bk.field.nameAr : bk.field.nameEn}</h3>
                            <div className="flex gap-3 mt-1 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {bk.date}</span>
                              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {bk.slots[0]}–{bk.slots[bk.slots.length - 1]}</span>
                            </div>
                          </div>
                          <span className="text-xs px-2 py-1 rounded-full font-semibold" style={{ background: `${COLOR}20`, color: COLOR }}>{lang === 'ar' ? 'مؤكد' : 'Confirmed'}</span>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <p className="font-bold" style={{ color: COLOR }}>₪{bk.total}</p>
                          <div className="flex gap-2">
                            <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="px-3 py-1.5 text-xs rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-border/60 transition-all">{lang === 'ar' ? 'إعادة جدولة' : 'Reschedule'}</button>
                            <button onClick={() => setShowQr(showQr === bk.id ? null : bk.id)} className="flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg border transition-all" style={showQr === bk.id ? { borderColor: COLOR, background: `${COLOR}10`, color: COLOR } : { borderColor: 'hsl(213 32% 27%)', color: 'hsl(213 20% 55%)' }}>
                              <QrCode className="w-3 h-3" /> QR
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    {showQr === bk.id && (
                      <div className="px-5 pb-5 flex items-center gap-5 border-t border-border pt-4">
                        <QrVisual />
                        <div>
                          <p className="font-mono text-xs text-muted-foreground">{bk.id}</p>
                          <p className="text-xs text-muted-foreground mt-1">{lang === 'ar' ? 'أبرز هذا الرمز عند الدخول' : 'Show this code at entry'}</p>
                          <p className="text-xs mt-1 flex items-center gap-1 text-amber-400"><Zap className="w-3 h-3" /> +{bk.points} {lang === 'ar' ? 'نقطة' : 'pts'}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Past */}
              <h2 className="font-semibold text-sm text-muted-foreground mb-3 uppercase tracking-widest">{lang === 'ar' ? 'السابقة' : 'Past'}</h2>
              <div className="space-y-3">
                {MY_BOOKINGS.filter(b => b.status === 'completed').map(bk => (
                  <div key={bk.id} className="flex items-center gap-4 bg-card border border-border rounded-2xl p-4 opacity-70">
                    <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                      <img src={bk.field.photo} alt="" className="w-full h-full object-cover grayscale" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm text-foreground">{lang === 'ar' ? bk.field.nameAr : bk.field.nameEn}</p>
                      <p className="text-xs text-muted-foreground">{bk.date} · {bk.slots[0]}–{bk.slots[bk.slots.length - 1]}</p>
                    </div>
                    <div className="text-end">
                      <p className="font-semibold text-sm text-muted-foreground">₪{bk.total}</p>
                      <p className="text-xs text-amber-400">+{bk.points} pts</p>
                    </div>
                    <button onClick={() => startBook(bk.field)} className="text-xs px-3 py-1.5 rounded-lg border border-border hover:border-green-500/40 text-muted-foreground hover:text-foreground transition-all shrink-0">
                      {lang === 'ar' ? 'احجز مجدداً' : 'Rebook'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {page === 'tournaments' && (
          <motion.div key="tournaments" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-[calc(100vh-112px)] bg-[#06111d] px-4 py-8 text-white sm:px-6 sm:py-12">
            <div className="mx-auto max-w-7xl"><div className="mb-9 max-w-3xl"><span className="rounded-full bg-[#35e3a7]/15 px-3 py-1 text-xs font-black text-[#72f3c5]">{lang === 'ar' ? 'منافسات المجتمع' : 'COMMUNITY COMPETITIONS'}</span><h1 className="mt-5 text-4xl font-black sm:text-5xl">{lang === 'ar' ? 'بطولات لكل مستوى.' : 'Tournaments for every level.'}</h1><p className="mt-4 leading-7 text-slate-300">{lang === 'ar' ? 'سجّل فريقك، تابع المجموعات والنتائج واحجز ملاعب التدريب من نفس المنصة.' : 'Register your team, follow groups and scores, and book training courts from the same platform.'}</p></div>
              <div className="grid gap-5 lg:grid-cols-3">{[
                ['كأس البادل المفتوح','Open Padel Cup','بادل','14–18 سبتمبر','24 فريقاً',S(4),'التسجيل مفتوح'],['دوري كرة القدم 5×5','5-a-side League','كرة قدم','2–30 أكتوبر','16 فريقاً',A(3),'8 أماكن متبقية'],['بطولة تنس المجتمع','Community Tennis Open','تنس','7–9 نوفمبر','32 لاعباً',A(1),'قريباً'],
              ].map(([ar,en,sport,date,teams,photo,status]) => <article key={en} className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b1b2a]"><img src={photo} alt="" className="aspect-[16/10] w-full object-cover" /><div className="p-5"><span className="text-xs font-black text-[#35e3a7]">{sport}</span><h2 className="mt-2 text-xl font-black">{lang === 'ar' ? ar : en}</h2><div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-300"><span className="rounded-full bg-white/5 px-3 py-1.5">{date}</span><span className="rounded-full bg-white/5 px-3 py-1.5">{teams}</span></div><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback', { detail: lang === 'ar' ? 'تم فتح نموذج تسجيل الفريق' : 'Team registration opened' }))} className="mt-5 min-h-11 w-full rounded-xl bg-[#35e3a7] font-black text-[#06111d]">{status}</button></div></article>)}</div>
              <section className="mt-8 rounded-3xl border border-white/10 bg-[#0b1b2a] p-5 sm:p-7"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="text-xl font-black">{lang === 'ar' ? 'النتائج المباشرة' : 'Live results'}</h2><p className="mt-1 text-sm text-slate-400">{lang === 'ar' ? 'دوري الشركات — الجولة الثالثة' : 'Corporate league — round three'}</p></div><span className="inline-flex items-center gap-2 text-xs font-bold text-rose-300"><span className="size-2 animate-pulse rounded-full bg-rose-400" />LIVE</span></div><div className="mt-6 grid gap-3 md:grid-cols-3">{[['فريق الندى','3 — 1','أصدقاء الملعب'],['تك سولوشنز','2 — 2','الأبطال'],['فريق القدس','1 — 0','النخبة']].map(([a,score,b]) => <div key={a} className="rounded-2xl border border-white/8 bg-black/15 p-4 text-center"><div className="flex items-center justify-between gap-2 text-sm"><b>{a}</b><strong className="text-lg text-[#35e3a7]">{score}</strong><b>{b}</b></div></div>)}</div></section>
            </div>
          </motion.div>
        )}

        {page === 'admin' && (
          <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-[calc(100vh-112px)] bg-[#07131e] px-4 py-8 text-white sm:px-6 sm:py-10"><div className="mx-auto max-w-7xl"><div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-black uppercase tracking-[.18em] text-[#35e3a7]">{lang === 'ar' ? 'تشغيل المنشآت الرياضية' : 'Sports venue operations'}</p><h1 className="mt-2 text-3xl font-black sm:text-4xl">{lang === 'ar' ? 'إدارة الملاعب والحجوزات' : 'Fields & booking control'}</h1></div><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="min-h-12 rounded-xl bg-[#35e3a7] px-5 font-black text-[#06111d]">{lang === 'ar' ? 'حجز من الاستقبال' : 'Front-desk booking'}</button></div><div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[[Calendar,'47','حجز اليوم'],[Activity,'78%','نسبة الإشغال'],[Users,'138','لاعباً اليوم'],[Trophy,'3','بطولات نشطة']].map(([Icon,value,label]: any) => <article key={label} className="rounded-2xl border border-white/10 bg-[#0b1b2a] p-5"><Icon className="size-5 text-[#35e3a7]" /><b className="mt-4 block text-2xl">{value}</b><span className="text-xs text-slate-400">{label}</span></article>)}</div><div className="mt-6 grid gap-6 xl:grid-cols-[1.25fr_.75fr]"><section className="rounded-3xl border border-white/10 bg-[#0b1b2a] p-5"><h2 className="text-xl font-black">{lang === 'ar' ? 'حالة الملاعب الآن' : 'Live field status'}</h2><div className="mt-5 grid gap-3 sm:grid-cols-2">{FIELDS.map((field,index) => <article key={field.id} className="flex items-center gap-3 rounded-2xl bg-white/5 p-3"><img src={field.photo} alt="" className="size-14 rounded-xl object-cover" /><div className="min-w-0 flex-1"><b className="block truncate text-sm">{lang === 'ar' ? field.nameAr : field.nameEn}</b><span className="text-xs text-slate-400">{index % 3 === 0 ? (lang === 'ar' ? 'متاح الآن' : 'Available now') : (lang === 'ar' ? 'محجوز حتى 20:00' : 'Booked until 20:00')}</span></div><span className={`size-2.5 rounded-full ${index % 3 === 0 ? 'bg-[#35e3a7]' : 'bg-amber-400'}`} /></article>)}</div></section><aside className="rounded-3xl border border-white/10 bg-[#0b1b2a] p-5"><h2 className="font-black">{lang === 'ar' ? 'التشغيل اليومي' : 'Daily operations'}</h2><div className="mt-5 space-y-4">{[['حجوزات مؤكدة','Confirmed bookings',92],['دفعات مكتملة','Completed payments',86],['جاهزية المعدات','Equipment readiness',97],['النظافة والصيانة','Cleaning & maintenance',74]].map(([ar,en,val]: any) => <div key={en}><div className="mb-1.5 flex justify-between text-xs"><span>{lang === 'ar' ? ar : en}</span><b>{val}%</b></div><div className="h-2 rounded-full bg-white/8"><div className="h-full rounded-full bg-[#35e3a7]" style={{ width: `${val}%` }} /></div></div>)}</div></aside></div></div></motion.div>
        )}

      </AnimatePresence>
    </DemoShell>
  );
}
