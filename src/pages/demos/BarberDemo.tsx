import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import DemoShell from './DemoShell';
import {
  Star, CheckCircle, Clock, Calendar, Users, BarChart3,
  Scissors, ChevronRight, Bell, ArrowRight, Phone,
  MessageCircle, CreditCard, Banknote, Wallet,
  TrendingUp, Package, Settings, Crown, Zap, X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const COLOR = '#d4a853';
const A = (n: number) => `${import.meta.env.BASE_URL}assets/showcase/barber-${n}.png`;

const BARBERS = [
  { id: 1, nameAr: 'أحمد الشرباتي', nameEn: 'Ahmad Al-Sharbati', specialtyAr: 'قصة كلاسيكية ولحية', specialtyEn: 'Classic cuts & beard', rating: 4.9, reviews: 287, available: true, photo: A(1), exp: '8 سنوات' },
  { id: 2, nameAr: 'محمد النابلسي', nameEn: 'Mohammed Al-Nabulsi', specialtyAr: 'تشكيل لحية وتدرج', specialtyEn: 'Beard styling & fade', rating: 4.8, reviews: 214, available: true, photo: A(2), exp: '6 سنوات' },
  { id: 3, nameAr: 'خالد الحموري', nameEn: 'Khalid Al-Hamouri', specialtyAr: 'قصات عصرية', specialtyEn: 'Modern cuts', rating: 4.7, reviews: 156, available: false, photo: A(3), exp: '4 سنوات' },
  { id: 4, nameAr: 'يوسف عبدالله', nameEn: 'Yousef Abdullah', specialtyAr: 'قصة أطفال وعروس', specialtyEn: 'Kids & groom cuts', rating: 4.6, reviews: 98, available: true, photo: A(4), exp: '3 سنوات' },
];

const SERVICES = [
  { id: 1, nameAr: 'قصة شعر كلاسيكية', nameEn: 'Classic Haircut', duration: 30, price: 30, Icon: Scissors },
  { id: 2, nameAr: 'تشكيل لحية', nameEn: 'Beard Styling', duration: 20, price: 20, Icon: Scissors },
  { id: 3, nameAr: 'قصة + لحية كاملة', nameEn: 'Cut + Full Beard', duration: 45, price: 45, Icon: Crown },
  { id: 4, nameAr: 'صبغة شعر', nameEn: 'Hair Coloring', duration: 60, price: 80, Icon: Zap },
  { id: 5, nameAr: 'تنظيف وجه', nameEn: 'Face Cleansing', duration: 30, price: 35, Icon: Star },
  { id: 6, nameAr: 'قصة أطفال', nameEn: 'Kids Haircut', duration: 20, price: 25, Icon: Scissors },
];

const TIME_SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '14:00', '14:30', '15:00', '15:30', '16:00', '17:00', '17:30'];
const TAKEN = new Set(['10:00', '11:00', '14:30', '16:00']);

const MY_APTS = [
  { id: 'AP-2841', service: SERVICES[2], barber: BARBERS[0], date: '2026-08-25', time: '11:30', status: 'upcoming', total: 45 },
  { id: 'AP-2840', service: SERVICES[0], barber: BARBERS[1], date: '2026-08-21', time: '15:00', status: 'completed', total: 30 },
  { id: 'AP-2839', service: SERVICES[4], barber: BARBERS[0], date: '2026-08-18', time: '10:30', status: 'completed', total: 35 },
];

export default function BarberDemo() {
  const { lang } = useI18n();
  const [page, setPage] = useState<'home' | 'services' | 'booking' | 'appointments' | 'barbers' | 'admin'>('home');
  const [adminTab, setAdminTab] = useState<'dashboard' | 'bookings' | 'staff' | 'revenue'>('dashboard');

  // Booking flow
  const [bookService, setBookService] = useState<typeof SERVICES[0] | null>(null);
  const [bookBarber, setBookBarber] = useState<typeof BARBERS[0] | null>(null);
  const [bookDate, setBookDate] = useState('');
  const [bookSlot, setBookSlot] = useState('');
  const [bookStep, setBookStep] = useState<1 | 2 | 3 | 4>(1);
  const [bookPayment, setBookPayment] = useState<'card' | 'cash'>('cash');
  const [bookDone, setBookDone] = useState(false);

  const navItems = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home' },
    { id: 'services', labelAr: 'الخدمات', labelEn: 'Services' },
    { id: 'booking', labelAr: 'احجز موعد', labelEn: 'Book Now' },
    { id: 'appointments', labelAr: 'مواعيدي', labelEn: 'My Bookings' },
    { id: 'barbers', labelAr: 'الحلاقون', labelEn: 'Our Team' },
    { id: 'admin', labelAr: 'الإدارة', labelEn: 'Admin' },
  ];

  const startBook = (s?: typeof SERVICES[0]) => {
    if (s) setBookService(s);
    setBookBarber(null); setBookDate(''); setBookSlot(''); setBookStep(1); setBookDone(false);
    setPage('booking');
  };

  return (
    <DemoShell nameAr="حلاق" nameEn="Barber" navItems={navItems} currentPage={page} onNavigate={p => { setPage(p as any); setBookDone(false); setBookStep(1); }} color={COLOR}>
      <AnimatePresence mode="wait">

        {/* HOME */}
        {page === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <style dangerouslySetInnerHTML={{ __html: `@keyframes pulse-ring { 0% { transform: scale(1); opacity: .8; } 100% { transform: scale(1.45); opacity: 0; } } @keyframes shake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } } .gold-ring { animation: pulse-ring 1.8s ease-out infinite; } .book-shake { animation: shake .5s ease 1.5s both; }` }} />
            <section className="relative flex min-h-screen items-center overflow-hidden bg-[#0a0a0a] text-white" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <img src={A(1)} alt="حلاق" className="absolute inset-0 h-full w-full object-cover opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-l from-[#0a0a0a]/20 via-[#0a0a0a]/65 to-[#0a0a0a]" />
              <div className="relative z-10 mx-auto w-full max-w-7xl px-7 py-20 md:px-12">
                <motion.p initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: .1 }} className="mb-5 text-xs font-bold tracking-[.3em]" style={{ color: COLOR }}>{lang === 'ar' ? 'حلاق — منذ ٢٠١٨' : 'AL-WATAN BARBER — EST. 2018'}</motion.p>
                <motion.h1 initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: .25 }} className="max-w-2xl font-serif text-5xl font-bold leading-tight md:text-7xl" style={{ color: COLOR }}>{lang === 'ar' ? 'أفضل تجربة حلاقة في المدينة' : 'The city’s finest grooming experience'}</motion.h1>
                <motion.div initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: .42 }} className="mt-6 max-w-lg border-s-2 ps-5 text-lg leading-8 text-white/70" style={{ borderColor: COLOR }}>{lang === 'ar' ? 'حرفية دقيقة، أجواء راقية، وإطلالة لا تُنسى.' : 'Precision craft, refined atmosphere, and an unforgettable look.'}</motion.div>
                <motion.div initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: .58 }} className="mt-8 flex gap-7 text-center"><div><b className="block text-2xl" style={{ color: COLOR }}>8</b><span className="text-xs text-white/60">{lang === 'ar' ? 'سنوات خبرة' : 'Years experience'}</span></div><div><b className="block text-2xl" style={{ color: COLOR }}>4.9</b><span className="text-xs text-white/60">{lang === 'ar' ? 'تقييم' : 'Rating'}</span></div><div><b className="block text-2xl" style={{ color: COLOR }}>+2,400</b><span className="text-xs text-white/60">{lang === 'ar' ? 'عميل' : 'Clients'}</span></div></motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .75 }} className="relative mt-10 inline-block"><span className="gold-ring absolute inset-0 rounded-full border" style={{ borderColor: COLOR }} /><button onClick={() => startBook()} className="book-shake relative px-8 py-4 font-bold text-black" style={{ background: COLOR }}>{lang === 'ar' ? 'احجز موعدك الآن ←' : 'Book your appointment now →'}</button></motion.div>
              </div>
            </section>
            <section className="bg-[#111] py-20 text-white" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <div className="mx-auto max-w-7xl px-7 md:px-12"><div className="mb-9 text-center"><p className="text-xs font-bold tracking-[.25em]" style={{ color: COLOR }}>{lang === 'ar' ? 'حرفية بلا تنازل' : 'UNCOMPROMISING CRAFT'}</p><h2 className="mt-3 font-serif text-4xl font-bold">{lang === 'ar' ? 'خدماتنا' : 'Our services'}</h2></div>
                <div className="grid gap-5 md:grid-cols-3">{SERVICES.slice(0, 3).map((s, index) => <motion.button key={s.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }} whileHover={{ y: -8, rotateX: 5, rotateY: index === 1 ? -4 : 4, scale: 1.02 }} onClick={() => startBook(s)} className="border border-white/10 bg-[#0a0a0a] p-7 text-right [transform-style:preserve-3d]">
                  <s.Icon className="h-9 w-9" style={{ color: COLOR }} /><h3 className="mt-7 font-serif text-2xl font-bold">{lang === 'ar' ? s.nameAr : s.nameEn}</h3><div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm"><span className="text-white/55">{s.duration} {lang === 'ar' ? 'دقيقة' : 'minutes'}</span><b style={{ color: COLOR }}>₪{s.price}</b></div>
                </motion.button>)}</div>
                <div className="mb-9 mt-20 text-center"><p className="text-xs font-bold tracking-[.25em]" style={{ color: COLOR }}>{lang === 'ar' ? 'فريقنا' : 'THE TEAM'}</p><h2 className="mt-3 font-serif text-4xl font-bold">{lang === 'ar' ? 'حلّاقونا' : 'Our barbers'}</h2></div>
                <div className="grid gap-9 sm:grid-cols-3">{BARBERS.slice(0, 3).map((b, index) => <motion.button key={b.id} initial={{ opacity: 0, scale: .9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * .1 }} whileHover={{ y: -6 }} onClick={() => { setBookBarber(b); startBook(); }} className="text-center"><img src={b.photo} alt={lang === 'ar' ? b.nameAr : b.nameEn} className="mx-auto h-36 w-36 rounded-full border-2 object-cover" style={{ borderColor: COLOR }} /><h3 className="mt-4 font-serif text-xl font-bold">{lang === 'ar' ? b.nameAr : b.nameEn}</h3><p className="mt-1 text-sm text-white/55">{lang === 'ar' ? b.specialtyAr : b.specialtyEn}</p><span className="mt-2 inline-flex items-center gap-1 text-sm" style={{ color: COLOR }}><Star className="h-4 w-4 fill-current" />{b.rating}</span></motion.button>)}</div>
              </div>
            </section>
          </motion.div>
        )}

        {/* SERVICES */}
        {page === 'services' && (
          <motion.div key="services" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="px-4 py-6">
              <h1 className="font-bold text-2xl text-foreground mb-1 text-right">{lang === 'ar' ? 'خدماتنا' : 'Our Services'}</h1>
              <p className="text-muted-foreground text-sm mb-6 text-right">{lang === 'ar' ? 'جودة احترافية بأفضل الأسعار' : 'Professional quality at the best prices'}</p>
              <div className="space-y-3">
                {SERVICES.map(s => (
                  <div key={s.id} className="flex items-center gap-4 p-4 rounded-2xl border border-border bg-card">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0" style={{ background: `${COLOR}15` }}>
                      <s.Icon className="w-7 h-7" style={{ color: COLOR }} />
                    </div>
                    <div className="flex-1 text-right">
                      <p className="font-semibold text-foreground">{lang === 'ar' ? s.nameAr : s.nameEn}</p>
                      <p className="text-xs text-muted-foreground flex items-center justify-end gap-1">
                        <Clock className="w-3 h-3" /> {s.duration} {lang === 'ar' ? 'دقيقة' : 'min'}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-bold text-lg" style={{ color: COLOR }}>₪{s.price}</p>
                      <button onClick={() => startBook(s)} className="text-xs px-3 py-1.5 rounded-lg font-semibold text-black mt-1" style={{ background: COLOR }}>
                        {lang === 'ar' ? 'احجز' : 'Book'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              {/* Add-ons */}
              <h2 className="font-bold text-foreground mt-6 mb-3 text-right">{lang === 'ar' ? 'إضافات' : 'Add-ons'}</h2>
              <div className="grid grid-cols-2 gap-3">
                {[{ ar: 'عطر فاخر', en: 'Luxury Perfume', price: 10 }, { ar: 'تدليك رأس', en: 'Head Massage', price: 15 }, { ar: 'ماسك شعر', en: 'Hair Mask', price: 20 }, { ar: 'تجفيف شعر', en: 'Blow Dry', price: 12 }].map(a => (
                  <div key={a.ar} className="p-3 rounded-xl border border-border bg-card text-right">
                    <p className="text-sm font-medium text-foreground">{lang === 'ar' ? a.ar : a.en}</p>
                    <p className="text-xs mt-0.5" style={{ color: COLOR }}>+₪{a.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* BOOKING */}
        {page === 'booking' && (
          <motion.div key="booking" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="px-4 py-6">
              {bookDone ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: `${COLOR}20` }}>
                    <CheckCircle className="w-10 h-10" style={{ color: COLOR }} />
                  </div>
                  <h2 className="font-bold text-2xl text-foreground mb-2">{lang === 'ar' ? 'تم تأكيد موعدك!' : 'Booking Confirmed!'}</h2>
                  <p className="text-muted-foreground mb-1">{lang === 'ar' ? (bookService?.nameAr || '') : (bookService?.nameEn || '')}</p>
                  <p className="text-muted-foreground text-sm mb-1">{lang === 'ar' ? (bookBarber?.nameAr || 'أي حلاق متاح') : (bookBarber?.nameEn || 'Any available barber')}</p>
                  <p className="text-muted-foreground text-sm mb-6">{bookDate} · {bookSlot}</p>
                  <p className="font-bold text-2xl mb-6" style={{ color: COLOR }}>₪{bookService?.price || 0}</p>
                  <div className="bg-card border border-border rounded-2xl p-4 mb-6 inline-block">
                    <p className="text-xs text-muted-foreground mb-1">{lang === 'ar' ? 'سيتم إرسال تذكير عبر واتساب' : 'WhatsApp reminder will be sent'}</p>
                    <p className="font-mono font-bold" style={{ color: COLOR }}>AP-{Date.now().toString().slice(-6)}</p>
                  </div>
                  <div className="flex gap-3 justify-center">
                    <button onClick={() => setPage('appointments')} className="px-5 py-2.5 rounded-xl font-bold text-black" style={{ background: COLOR }}>مواعيدي</button>
                    <button onClick={() => { setBookDone(false); setBookStep(1); setPage('home'); }} className="px-5 py-2.5 rounded-xl border border-border text-foreground">رجوع</button>
                  </div>
                </div>
              ) : (
                <>
                  <h1 className="font-bold text-2xl text-foreground mb-2 text-right">{lang === 'ar' ? 'احجز موعداً' : 'Book Appointment'}</h1>
                  <div className="flex gap-1 mb-6">
                    {[1,2,3,4].map(s => <div key={s} className="flex-1 h-1 rounded-full transition-all" style={{ background: s <= bookStep ? COLOR : 'hsl(213 32% 27%)' }} />)}
                  </div>

                  {/* Step 1: Service */}
                  {bookStep === 1 && (
                    <div>
                      <h2 className="font-semibold mb-4 text-right text-foreground">{lang === 'ar' ? 'اختر الخدمة' : 'Choose Service'}</h2>
                      <div className="space-y-2">
                        {SERVICES.map(s => (
                          <button key={s.id} onClick={() => setBookService(s)} className="w-full flex items-center gap-3 p-3 rounded-2xl border transition-all text-right" style={bookService?.id === s.id ? { borderColor: COLOR, background: `${COLOR}10` } : { borderColor: 'hsl(213 32% 27%)' }}>
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${COLOR}15` }}><s.Icon className="w-5 h-5" style={{ color: COLOR }} /></div>
                            <div className="flex-1">
                              <p className="font-semibold text-sm text-foreground">{lang === 'ar' ? s.nameAr : s.nameEn}</p>
                              <p className="text-xs text-muted-foreground">{s.duration} {lang === 'ar' ? 'دقيقة' : 'min'}</p>
                            </div>
                            <p className="font-bold shrink-0" style={{ color: COLOR }}>₪{s.price}</p>
                            {bookService?.id === s.id && <CheckCircle className="w-4 h-4 shrink-0" style={{ color: COLOR }} />}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 2: Barber */}
                  {bookStep === 2 && (
                    <div>
                      <h2 className="font-semibold mb-4 text-right text-foreground">{lang === 'ar' ? 'اختر الحلاق' : 'Choose Barber'}</h2>
                      <div className="space-y-3">
                        <button onClick={() => setBookBarber(null)} className="w-full flex items-center gap-3 p-3 rounded-2xl border transition-all text-right" style={!bookBarber ? { borderColor: COLOR, background: `${COLOR}10` } : { borderColor: 'hsl(213 32% 27%)' }}>
                          <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center shrink-0"><Users className="w-6 h-6 text-muted-foreground" /></div>
                          <div className="flex-1"><p className="font-semibold text-foreground">{lang === 'ar' ? 'أي حلاق متاح' : 'Any Available Barber'}</p></div>
                          {!bookBarber && <CheckCircle className="w-4 h-4 shrink-0" style={{ color: COLOR }} />}
                        </button>
                        {BARBERS.map(b => (
                          <button key={b.id} onClick={() => b.available && setBookBarber(b)} disabled={!b.available} className="w-full flex items-center gap-3 p-3 rounded-2xl border transition-all text-right disabled:opacity-50 disabled:cursor-not-allowed" style={bookBarber?.id === b.id ? { borderColor: COLOR, background: `${COLOR}10` } : { borderColor: 'hsl(213 32% 27%)' }}>
                            <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 relative">
                              <img src={b.photo} alt="" className="w-full h-full object-cover" />
                              <span className={`absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full border-2 border-card ${b.available ? 'bg-green-400' : 'bg-gray-500'}`} />
                            </div>
                            <div className="flex-1">
                              <p className="font-semibold text-sm text-foreground">{lang === 'ar' ? b.nameAr : b.nameEn}</p>
                              <p className="text-xs text-muted-foreground">{lang === 'ar' ? b.specialtyAr : b.specialtyEn}</p>
                              <div className="flex items-center gap-1 mt-0.5">
                                <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                                <span className="text-xs text-muted-foreground">{b.rating} ({b.reviews})</span>
                              </div>
                            </div>
                            {bookBarber?.id === b.id && <CheckCircle className="w-4 h-4 shrink-0" style={{ color: COLOR }} />}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 3: Date + Time */}
                  {bookStep === 3 && (
                    <div>
                      <h2 className="font-semibold mb-4 text-right text-foreground">{lang === 'ar' ? 'اختر التاريخ والوقت' : 'Date & Time'}</h2>
                      <input type="date" value={bookDate} onChange={e => { setBookDate(e.target.value); setBookSlot(''); }} className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm text-foreground mb-4 focus:outline-none" style={{ colorScheme: 'dark' }} />
                      {bookDate && (
                        <div className="grid grid-cols-3 gap-2">
                          {TIME_SLOTS.map(slot => {
                            const taken = TAKEN.has(slot);
                            const selected = bookSlot === slot;
                            return (
                              <button key={slot} disabled={taken} onClick={() => setBookSlot(slot)} className="py-2.5 rounded-xl text-sm font-semibold transition-all border" style={
                                taken ? { background: 'hsl(0 40% 15%)', borderColor: 'hsl(0 30% 20%)', color: 'hsl(0 20% 40%)', cursor: 'not-allowed' } :
                                selected ? { background: COLOR, borderColor: COLOR, color: 'black' } :
                                { borderColor: 'hsl(213 32% 27%)', color: 'hsl(213 20% 60%)' }
                              }>
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Step 4: Payment */}
                  {bookStep === 4 && (
                    <div>
                      <h2 className="font-semibold mb-4 text-right text-foreground">{lang === 'ar' ? 'تأكيد وطريقة الدفع' : 'Confirm & Payment'}</h2>
                      <div className="bg-card border border-border rounded-2xl p-4 mb-4 text-right space-y-2 text-sm">
                        <div className="flex justify-between"><span className="text-muted-foreground">{lang === 'ar' ? 'الخدمة' : 'Service'}</span><span className="font-medium text-foreground">{lang === 'ar' ? (bookService?.nameAr || '') : (bookService?.nameEn || '')}</span></div>
                        <div className="flex justify-between"><span className="text-muted-foreground">{lang === 'ar' ? 'الحلاق' : 'Barber'}</span><span className="font-medium text-foreground">{lang === 'ar' ? (bookBarber?.nameAr || 'أي حلاق') : (bookBarber?.nameEn || 'Any')}</span></div>
                        <div className="flex justify-between"><span className="text-muted-foreground">{lang === 'ar' ? 'التاريخ' : 'Date'}</span><span className="font-medium text-foreground">{bookDate} · {bookSlot}</span></div>
                        <div className="flex justify-between border-t border-border pt-2"><span className="text-muted-foreground font-bold">{lang === 'ar' ? 'الإجمالي' : 'Total'}</span><span className="font-bold text-lg" style={{ color: COLOR }}>₪{bookService?.price || 0}</span></div>
                      </div>
                      <p className="text-sm font-semibold mb-3 text-right text-foreground">{lang === 'ar' ? 'طريقة الدفع' : 'Payment'}</p>
                      <div className="grid grid-cols-3 gap-2 mb-4">
                        {([['card', CreditCard, lang === 'ar' ? 'بطاقة' : 'Card'], ['cash', Banknote, lang === 'ar' ? 'نقدي' : 'Cash'], ['wallet', Wallet, lang === 'ar' ? 'محفظة' : 'Wallet']] as [typeof bookPayment, any, string][]).map(([m, Icon, label]) => (
                          <button key={m} onClick={() => setBookPayment(m as any)} className="flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-medium transition-all" style={bookPayment === m ? { background: COLOR, borderColor: COLOR, color: 'black' } : { borderColor: 'hsl(213 32% 27%)', color: 'hsl(213 20% 55%)' }}>
                            <Icon className="w-4 h-4" />{label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3 mt-6">
                    {bookStep > 1 && <button onClick={() => setBookStep(s => (s - 1) as any)} className="px-5 py-3 rounded-xl border border-border text-foreground font-medium">←</button>}
                    <button onClick={() => {
                      if (bookStep < 4) { if ((bookStep === 1 && bookService) || bookStep === 2 || (bookStep === 3 && bookDate && bookSlot) || bookStep === 4) setBookStep(s => (s + 1) as any); }
                      else setBookDone(true);
                    }} className="flex-1 py-3 rounded-xl font-bold text-black" style={{ background: COLOR }}>
                      {bookStep < 4 ? (lang === 'ar' ? 'التالي' : 'Next') : (lang === 'ar' ? 'تأكيد الحجز' : 'Confirm Booking')}
                    </button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}

        {/* MY APPOINTMENTS */}
        {page === 'appointments' && (
          <motion.div key="appointments" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="px-4 py-6">
              <h1 className="font-bold text-2xl text-foreground mb-6 text-right">{lang === 'ar' ? 'مواعيدي' : 'My Bookings'}</h1>
              <h2 className="text-sm font-semibold text-muted-foreground mb-3 text-right uppercase tracking-wider">{lang === 'ar' ? 'القادمة' : 'Upcoming'}</h2>
              {MY_APTS.filter(a => a.status === 'upcoming').map(a => (
                <div key={a.id} className="bg-card border rounded-2xl p-4 mb-3" style={{ borderColor: `${COLOR}40` }}>
                  <div className="flex items-start gap-3 text-right">
                    <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0"><img src={a.barber.photo} alt="" className="w-full h-full object-cover" /></div>
                    <div className="flex-1">
                      <p className="font-bold text-foreground">{lang === 'ar' ? a.service.nameAr : a.service.nameEn}</p>
                      <p className="text-sm text-muted-foreground">{lang === 'ar' ? a.barber.nameAr : a.barber.nameEn}</p>
                      <p className="text-xs text-muted-foreground flex items-center justify-end gap-2 mt-1">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{a.date}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{a.time}</span>
                      </p>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full font-semibold shrink-0" style={{ background: `${COLOR}20`, color: COLOR }}>مؤكد</span>
                  </div>
                  <div className="flex justify-between items-center mt-3 pt-3 border-t border-border">
                    <p className="font-bold" style={{ color: COLOR }}>₪{a.total}</p>
                    <div className="flex gap-2">
                      <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="text-xs px-3 py-1.5 border border-border rounded-lg text-muted-foreground">{lang === 'ar' ? 'إعادة جدولة' : 'Reschedule'}</button>
                      <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="text-xs px-3 py-1.5 border border-red-500/20 rounded-lg text-red-400">{lang === 'ar' ? 'إلغاء' : 'Cancel'}</button>
                    </div>
                  </div>
                </div>
              ))}

              <h2 className="text-sm font-semibold text-muted-foreground mb-3 mt-5 text-right uppercase tracking-wider">{lang === 'ar' ? 'السابقة' : 'Past'}</h2>
              {MY_APTS.filter(a => a.status === 'completed').map(a => (
                <div key={a.id} className="flex items-center gap-3 p-3 bg-card border border-border rounded-2xl mb-2 opacity-70 text-right">
                  <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0"><img src={a.barber.photo} alt="" className="w-full h-full object-cover grayscale" /></div>
                  <div className="flex-1">
                    <p className="font-medium text-sm text-foreground">{lang === 'ar' ? a.service.nameAr : a.service.nameEn}</p>
                    <p className="text-xs text-muted-foreground">{a.date} · {a.time}</p>
                  </div>
                  <p className="font-semibold text-muted-foreground shrink-0">₪{a.total}</p>
                  <button onClick={() => startBook(a.service)} className="text-xs px-2 py-1.5 rounded-lg border border-border text-muted-foreground shrink-0 hover:text-foreground">{lang === 'ar' ? 'أعد الحجز' : 'Rebook'}</button>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* BARBERS */}
        {page === 'barbers' && (
          <motion.div key="barbers" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="px-4 py-6">
              <h1 className="font-bold text-2xl text-foreground mb-6 text-right">{lang === 'ar' ? 'فريق الحلاقين' : 'Our Barbers'}</h1>
              <div className="space-y-4">
                {BARBERS.map(b => (
                  <div key={b.id} className="bg-card border border-border rounded-2xl p-4 text-right">
                    <div className="flex items-start gap-4">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 relative">
                        <img src={b.photo} alt="" className="w-full h-full object-cover" />
                        <span className={`absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full border-2 border-card ${b.available ? 'bg-green-400' : 'bg-gray-500'}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs px-2 py-0.5 rounded-full" style={b.available ? { background: `${COLOR}20`, color: COLOR } : { background: 'hsl(213 32% 25%)', color: '#666' }}>
                            {b.available ? (lang === 'ar' ? 'متاح' : 'Available') : (lang === 'ar' ? 'مشغول' : 'Busy')}
                          </span>
                          <p className="font-bold text-foreground">{lang === 'ar' ? b.nameAr : b.nameEn}</p>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{lang === 'ar' ? b.specialtyAr : b.specialtyEn}</p>
                        <div className="flex items-center justify-end gap-3 mt-2 text-xs text-muted-foreground">
                          <span>{b.exp} {lang === 'ar' ? 'خبرة' : ''}</span>
                          <span>·</span>
                          <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-amber-400 text-amber-400" />{b.rating} ({b.reviews})</span>
                        </div>
                      </div>
                    </div>
                    {b.available && (
                      <button onClick={() => { setBookBarber(b); startBook(); }} className="w-full mt-3 py-2.5 rounded-xl font-semibold text-black text-sm" style={{ background: COLOR }}>
                        {lang === 'ar' ? 'احجز مع هذا الحلاق' : 'Book this Barber'}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ADMIN */}
        {page === 'admin' && (
          <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-5xl px-4 py-8">
              <div className="flex items-center justify-between mb-6">
                <Settings className="w-5 h-5 text-muted-foreground" />
                <h1 className="font-bold text-xl text-foreground">{lang === 'ar' ? 'لوحة الإدارة' : 'Admin Panel'}</h1>
              </div>
              <div className="flex gap-1 mb-6 bg-card border border-border rounded-xl p-1 flex-wrap">
                {(['dashboard','bookings','staff','revenue'] as const).map(t => (
                  <button key={t} onClick={() => setAdminTab(t)} className="flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all" style={adminTab === t ? { background: COLOR, color: 'black' } : { color: 'hsl(213 20% 55%)' }}>
                    {t === 'dashboard' ? (lang === 'ar' ? 'نظرة عامة' : 'Dashboard') : t === 'bookings' ? (lang === 'ar' ? 'الحجوزات' : 'Bookings') : t === 'staff' ? (lang === 'ar' ? 'الموظفون' : 'Staff') : (lang === 'ar' ? 'الإيرادات' : 'Revenue')}
                  </button>
                ))}
              </div>

              {adminTab === 'dashboard' && (
                <div>
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    {[{ ar: 'حجوزات اليوم', val: '18', Icon: Calendar, c: COLOR }, { ar: 'إيرادات اليوم', val: '₪640', Icon: TrendingUp, c: '#16a34a' }, { ar: 'نسبة الإشغال', val: '87%', Icon: BarChart3, c: '#3b82f6' }, { ar: 'عملاء جدد', val: '5', Icon: Users, c: '#a855f7' }].map(s => (
                      <div key={s.ar} className="bg-card border border-border rounded-2xl p-4 text-right">
                        <s.Icon className="w-4 h-4 mb-1 ms-auto" style={{ color: s.c }} />
                        <p className="font-bold text-2xl text-foreground">{s.val}</p>
                        <p className="text-xs text-muted-foreground">{s.ar}</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-card border border-border rounded-2xl p-4">
                    <h3 className="font-semibold text-right text-foreground mb-3">{lang === 'ar' ? 'الأكثر طلباً اليوم' : 'Top Services Today'}</h3>
                    {SERVICES.slice(0, 3).map((s, i) => (
                      <div key={s.id} className="flex items-center gap-3 mb-2">
                        <span className="text-xs text-muted-foreground w-4">{i + 1}</span>
                        <div className="flex-1">
                          <div className="flex justify-between text-sm mb-1">
                            <span style={{ color: COLOR }}>₪{s.price * (8 - i * 2)}</span>
                            <span className="text-foreground">{lang === 'ar' ? s.nameAr : s.nameEn}</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-secondary"><div className="h-full rounded-full" style={{ width: `${(8 - i * 2) * 10}%`, background: COLOR }} /></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {adminTab === 'bookings' && (
                <div>
                  <div className="flex gap-2 mb-4 overflow-x-auto">
                    {['اليوم', 'غداً', 'هذا الأسبوع'].map(d => (
                      <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} key={d} className="px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap" style={{ background: d === 'اليوم' ? COLOR : 'hsl(213 32% 21%)', color: d === 'اليوم' ? 'black' : 'hsl(213 20% 55%)' }}>{d}</button>
                    ))}
                  </div>
                  <div className="space-y-2">
                    {MY_APTS.concat([{ id: 'AP-2843', service: SERVICES[1], barber: BARBERS[1], date: '2026-08-23', time: '14:00', status: 'upcoming', total: 20 }]).map(a => (
                      <div key={a.id} className="flex items-center gap-3 bg-card border border-border rounded-xl p-3 text-right">
                        <div className="text-right shrink-0 w-12">
                          <p className="font-mono text-xs font-bold" style={{ color: COLOR }}>{a.time}</p>
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm text-foreground">{lang === 'ar' ? a.service.nameAr : a.service.nameEn}</p>
                          <p className="text-xs text-muted-foreground">{lang === 'ar' ? a.barber.nameAr : a.barber.nameEn}</p>
                        </div>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${a.status === 'upcoming' ? '' : 'opacity-50'}`} style={{ background: `${COLOR}20`, color: COLOR }}>{a.status === 'upcoming' ? (lang === 'ar' ? 'قادم' : 'Upcoming') : (lang === 'ar' ? 'مكتمل' : 'Done')}</span>
                        <p className="font-semibold text-muted-foreground shrink-0">₪{a.total}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {adminTab === 'staff' && (
                <div className="space-y-3">
                  {BARBERS.map(b => (
                    <div key={b.id} className="flex items-center gap-4 bg-card border border-border rounded-2xl p-4 text-right">
                      <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0"><img src={b.photo} alt="" className="w-full h-full object-cover" /></div>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">{lang === 'ar' ? b.nameAr : b.nameEn}</p>
                        <p className="text-xs text-muted-foreground">{lang === 'ar' ? b.specialtyAr : b.specialtyEn} · {b.exp}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${b.available ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-500'}`}>{b.available ? (lang === 'ar' ? 'متاح' : 'Available') : (lang === 'ar' ? 'مشغول' : 'Busy')}</span>
                      <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="text-muted-foreground"><Settings className="w-4 h-4" /></button>
                    </div>
                  ))}
                </div>
              )}

              {adminTab === 'revenue' && (
                <div>
                  <div className="bg-card border border-border rounded-2xl p-5 mb-4">
                    <h3 className="font-semibold text-right text-foreground mb-4">{lang === 'ar' ? 'إيرادات الأسبوع' : 'Weekly Revenue'}</h3>
                    <div className="flex items-end gap-2 h-28">
                      {[320, 480, 390, 640, 550, 720, 580].map((h, i) => (
                        <div key={i} className="flex-1 rounded-t-sm transition-all" style={{ height: `${h / 7.2}%`, background: i === 5 ? COLOR : 'hsl(213 32% 27%)' }} />
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      {['أح','اث','ثل','أر','خم','جم','سب'].map(d => <span key={d}>{d}</span>)}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[{ ar: 'هذا الأسبوع', val: '₪3,680', change: '+12%' }, { ar: 'هذا الشهر', val: '₪14,250', change: '+8%' }].map(s => (
                      <div key={s.ar} className="bg-card border border-border rounded-2xl p-4 text-right">
                        <p className="text-xs text-muted-foreground">{s.ar}</p>
                        <p className="font-bold text-2xl text-foreground">{s.val}</p>
                        <p className="text-xs text-green-400">{s.change}</p>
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
