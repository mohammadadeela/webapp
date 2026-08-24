import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import DemoShell from './DemoShell';
import { Star, Calendar, Clock, CheckCircle, Heart, Phone, MapPin, Shield, Salad, Droplets, Dumbbell, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const COLOR = '#3b9e7c';

const A = (n: number) => `${import.meta.env.BASE_URL}assets/showcase/clinic-${n}.png`;
const sq = '?auto=format&fit=crop&w=200&h=200&q=80';
const land = '?auto=format&fit=crop&w=600&h=400&q=80';

const DOCTORS = [
  { id: 1, nameAr: 'د. أحمد الشرباتي', nameEn: 'Dr. Ahmad Al-Sharbati', specAr: 'طب عام', specEn: 'General Medicine', rating: 4.9, reviews: 234, photo: A(1), available: true, nextSlot: '10:00', fee: 80 },
  { id: 2, nameAr: 'د. سمية الخالدي', nameEn: 'Dr. Sumaiya Al-Khalidi', specAr: 'طب الأطفال', specEn: 'Pediatrics', rating: 4.8, reviews: 189, photo: A(2), available: true, nextSlot: '11:30', fee: 90 },
  { id: 3, nameAr: 'د. طارق النابلسي', nameEn: 'Dr. Tariq Al-Nabulsi', specAr: 'أمراض القلب', specEn: 'Cardiology', rating: 5.0, reviews: 156, photo: A(3), available: false, nextSlot: '14:00', fee: 120 },
  { id: 4, nameAr: 'د. ريم عبد الله', nameEn: 'Dr. Reem Abdullah', specAr: 'جلدية', specEn: 'Dermatology', rating: 4.7, reviews: 211, photo: A(4), available: true, nextSlot: '09:30', fee: 100 },
  { id: 5, nameAr: 'د. يوسف الحموري', nameEn: 'Dr. Yousef Al-Hammouri', specAr: 'عيون', specEn: 'Ophthalmology', rating: 4.8, reviews: 143, photo: A(1), available: true, nextSlot: '13:00', fee: 95 },
  { id: 6, nameAr: 'د. هنا مصطفى', nameEn: 'Dr. Hana Mustafa', specAr: 'نسائية وتوليد', specEn: 'Gynecology', rating: 4.9, reviews: 178, photo: A(2), available: true, nextSlot: '10:30', fee: 110 },
];

const APPOINTMENTS = [
  { id: 1, doctor: DOCTORS[0], date: '2026-08-25', time: '10:00', status: 'confirmed', typeAr: 'كشف عام', typeEn: 'General Checkup' },
  { id: 2, doctor: DOCTORS[1], date: '2026-09-01', time: '11:30', status: 'pending', typeAr: 'متابعة', typeEn: 'Follow-up' },
];

const TIPS = [
  { icon: Salad, photo: A(3), titleAr: 'التغذية الصحية', titleEn: 'Healthy Nutrition', bodyAr: 'تناول 5 حصص من الخضار والفواكه يومياً للحفاظ على صحة جيدة.', bodyEn: 'Eat 5 servings of vegetables and fruits daily for good health.' },
  { icon: Droplets, photo: A(4), titleAr: 'اشرب الماء', titleEn: 'Stay Hydrated', bodyAr: 'احرص على شرب 8 أكواب من الماء يومياً للحفاظ على رطوبة الجسم.', bodyEn: 'Drink 8 glasses of water daily to keep your body hydrated.' },
  { icon: Dumbbell, photo: A(1), titleAr: 'ممارسة الرياضة', titleEn: 'Exercise Regularly', bodyAr: '30 دقيقة من النشاط البدني يومياً تحمي من كثير من الأمراض.', bodyEn: '30 minutes of daily physical activity protects against many diseases.' },
  { icon: Moon, photo: A(2), titleAr: 'النوم الكافي', titleEn: 'Get Enough Sleep', bodyAr: 'النوم 7-9 ساعات ليلاً ضروري لصحة الجسم والعقل.', bodyEn: 'Sleeping 7-9 hours nightly is essential for physical and mental health.' },
];

const TIME_SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '14:00', '14:30', '15:00', '15:30', '16:00'];

export default function ClinicDemo() {
  const { lang } = useI18n();
  const [page, setPage] = useState<'home' | 'doctors' | 'book' | 'appointments' | 'tips' | 'admin'>('home');
  const [selectedDoctor, setSelectedDoctor] = useState<(typeof DOCTORS)[0] | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [bookingDone, setBookingDone] = useState(false);
  const [filterSpec, setFilterSpec] = useState('all');

  const navItems = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home' },
    { id: 'doctors', labelAr: 'الأطباء', labelEn: 'Doctors' },
    { id: 'book', labelAr: 'احجز موعد', labelEn: 'Book Appointment' },
    { id: 'appointments', labelAr: 'مواعيدي', labelEn: 'My Appointments' },
    { id: 'tips', labelAr: 'نصائح صحية', labelEn: 'Health Tips' },
    { id: 'admin', labelAr: 'إدارة العيادة', labelEn: 'Clinic Admin' },
  ];

  const specs = ['all', ...Array.from(new Set(DOCTORS.map(d => lang === 'ar' ? d.specAr : d.specEn)))];
  const filteredDoctors = DOCTORS.filter(d => filterSpec === 'all' || (lang === 'ar' ? d.specAr : d.specEn) === filterSpec);

  return (
    <DemoShell
      nameAr="عيادة"
      nameEn="Clinic"
      navItems={navItems}
      currentPage={page}
      onNavigate={p => { setPage(p as any); if (p !== 'book') { setBookingDone(false); setSelectedDoctor(null); } }}
      color={COLOR}
    >
      <AnimatePresence mode="wait">
        {page === 'home' && (
          <motion.section key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-[#f8fafb]" dir="rtl">
            <style dangerouslySetInnerHTML={{ __html: '@keyframes heartbeat { 0%,100% { transform: scale(1) } 50% { transform: scale(1.1) } }' }} />
            <div className="mx-auto grid min-h-[620px] max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2">
              <motion.div initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="order-2 lg:order-1">
                <p className="font-bold tracking-wider text-[#00b09b]">عيادة</p><h1 className="mt-4 text-5xl font-black leading-tight text-slate-900 md:text-6xl"><span style={{ background: 'linear-gradient(135deg,#00b09b,#096c5f)', WebkitBackgroundClip: 'text', color: 'transparent' }}>صحتك</span> أولويتنا.</h1>
                <p className="mt-6 max-w-lg text-lg leading-8 text-slate-500">رعاية طبية متكاملة تجمع بين خبرات أطبائنا وأحدث التقنيات، لتكون دائماً بخير.</p>
                <div className="mt-8 flex flex-wrap gap-3"><button onClick={() => setPage('book')} className="rounded-xl bg-[#00a990] px-7 py-4 font-bold text-white" style={{ animation: 'heartbeat 2s infinite' }}>احجز موعدك</button><button onClick={() => setPage('doctors')} className="rounded-xl border-2 border-[#00a990] px-7 py-4 font-bold text-[#096c5f]">تعرّف على أطبائنا</button></div>
                <div className="mt-10 flex flex-wrap gap-4 text-sm font-medium text-slate-600">{['أطباء معتمدون', 'حجز فوري', 'متابعة مستمرة'].map((text, i) => <motion.div initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: .25 + i * .15 }} key={text} className="flex items-center gap-1"><CheckCircle className="h-4 w-4 text-[#00a990]" />{text}</motion.div>)}</div>
              </motion.div>
              <motion.div initial={{ scale: .94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: .7 }} className="relative order-1 lg:order-2"><div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-[#00b09b]/20 to-[#096c5f]/5" /><img src="/assets/showcase/clinic-3.png" alt="طبيبة في مركز الشفاء" className="relative h-[430px] w-full rounded-[2rem] object-cover shadow-xl" /></motion.div>
            </div>
            <div className="bg-white px-6 py-20"><div className="mx-auto max-w-6xl"><h2 className="text-center text-3xl font-black text-slate-800">خدماتنا الطبية</h2><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{[{ Icon: Heart, name: 'طب عام' }, { Icon: Star, name: 'طب أسنان' }, { Icon: Shield, name: 'طب أطفال' }, { Icon: CheckCircle, name: 'نساء وتوليد' }].map(({ Icon, name }, i) => <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} whileHover={{ y: -8 }} transition={{ delay: i * .1 }} viewport={{ once: true }} key={name} className="rounded-2xl border border-slate-100 p-6 shadow-sm"><Icon className="h-8 w-8 text-[#00a990]" /><h3 className="mt-5 font-bold text-slate-800">{name}</h3><p className="mt-2 text-sm text-slate-500">رعاية متخصصة بأعلى المعايير</p></motion.div>)}</div></div></div>
            <div className="mx-auto grid max-w-5xl grid-cols-2 gap-7 px-6 py-14 text-center md:grid-cols-4">{[['200+', 'طبيب متخصص'], ['50,000+', 'مريض'], ['15', 'سنة خبرة'], ['98%', 'نسبة رضا']].map(([number, text]) => <div key={text}><p className="text-3xl font-black text-[#096c5f]">{number}</p><p className="mt-1 text-sm text-slate-500">{text}</p></div>)}</div>
            <div className="mx-6 mb-12 rounded-3xl px-6 py-16 text-center text-white" style={{ background: 'linear-gradient(135deg,#00b09b,#096c5f)' }}><h2 className="text-3xl font-black">احجز موعدك الآن</h2><p className="mt-3 text-white/80">صحتك لا تنتظر، وفريقنا هنا من أجلك</p><button onClick={() => setPage('book')} className="mt-7 rounded-xl bg-white px-7 py-3 font-bold text-[#096c5f]">ابدأ الحجز</button></div>
          </motion.section>
        )}

        {/* DOCTORS */}
        {page === 'doctors' && (
          <motion.div key="doctors" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Hero */}
            <div className="relative h-48 overflow-hidden flex items-center" style={{ background: 'linear-gradient(135deg, #0a2d1f 0%, #1a4a35 50%, #0d2219 100%)' }}>
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #3b9e7c 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
              <div className="relative z-10 mx-auto max-w-6xl px-6 w-full">
                <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: COLOR }}>
                  {lang === 'ar' ? 'عيادة' : 'Clinic'}
                </p>
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mb-2">
                  {lang === 'ar' ? 'فريق من أمهر الأطباء' : 'A Team of Expert Physicians'}
                </h1>
                <p className="text-sm text-gray-400">{lang === 'ar' ? 'احجز موعدك الآن وتلقَّ أفضل رعاية طبية' : 'Book your appointment and receive the best medical care'}</p>
              </div>
            </div>

            <div className="mx-auto max-w-6xl px-4 md:px-6 py-10">
              {/* Specialty filter */}
              <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
                {specs.map(spec => (
                  <button key={spec} onClick={() => setFilterSpec(spec)} className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all" style={filterSpec === spec ? { background: COLOR, color: 'white' } : { background: 'hsl(213 38% 21%)', color: 'hsl(213 20% 55%)' }}>
                    {spec === 'all' ? (lang === 'ar' ? 'الكل' : 'All') : spec}
                  </button>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredDoctors.map(doc => (
                  <div key={doc.id} className="bg-card border border-border rounded-2xl overflow-hidden hover:border-emerald-500/30 transition-all hover:-translate-y-0.5">
                    <div className="flex items-start gap-4 p-5">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0">
                        <img src={doc.photo} alt={lang === 'ar' ? doc.nameAr : doc.nameEn} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-foreground">{lang === 'ar' ? doc.nameAr : doc.nameEn}</h3>
                            <p className="text-sm text-muted-foreground">{lang === 'ar' ? doc.specAr : doc.specEn}</p>
                          </div>
                          <div className={`w-2.5 h-2.5 rounded-full mt-1 shrink-0`} style={{ background: doc.available ? COLOR : '#c97060' }} />
                        </div>
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                            <span className="text-xs font-medium text-foreground">{doc.rating}</span>
                            <span className="text-xs text-muted-foreground">({doc.reviews})</span>
                          </div>
                          <span className="text-border">·</span>
                          <span className="text-xs text-muted-foreground">₪{doc.fee}</span>
                        </div>
                      </div>
                    </div>
                    <div className="px-5 pb-5 flex items-center justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground">{lang === 'ar' ? 'أقرب موعد' : 'Next available'}</p>
                        <p className="text-sm font-semibold" style={{ color: COLOR }}>{doc.nextSlot}</p>
                      </div>
                      <button
                        onClick={() => { setSelectedDoctor(doc); setPage('book'); }}
                        className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all hover:-translate-y-px"
                        style={{ background: COLOR }}
                      >
                        {lang === 'ar' ? 'احجز' : 'Book'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* BOOK */}
        {page === 'book' && (
          <motion.div key="book" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-2xl px-4 md:px-6 py-10">
              {bookingDone ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: `${COLOR}20` }}>
                    <CheckCircle className="w-10 h-10" style={{ color: COLOR }} />
                  </div>
                  <h2 className="font-serif text-2xl font-bold mb-3">{lang === 'ar' ? 'تم تأكيد موعدك!' : 'Appointment Confirmed!'}</h2>
                  <p className="text-muted-foreground mb-2">{lang === 'ar' ? `مع ${selectedDoctor?.nameAr}` : `With ${selectedDoctor?.nameEn}`}</p>
                  <p className="text-muted-foreground mb-8">{selectedDate} — {selectedTime}</p>
                  <div className="flex gap-3 justify-center">
                    <button onClick={() => setPage('appointments')} className="px-5 py-2.5 rounded-xl font-semibold text-white" style={{ background: COLOR }}>
                      {lang === 'ar' ? 'مواعيدي' : 'My Appointments'}
                    </button>
                    <button onClick={() => { setBookingDone(false); setSelectedDoctor(null); setPage('doctors'); }} className="px-5 py-2.5 rounded-xl border border-border text-foreground font-medium hover:bg-secondary transition-all">
                      {lang === 'ar' ? 'حجز آخر' : 'Book Another'}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h1 className="font-serif text-3xl font-bold mb-6">{lang === 'ar' ? 'حجز موعد' : 'Book Appointment'}</h1>

                  {/* Doctor selector */}
                  <div className="bg-card border border-border rounded-2xl p-5 mb-5">
                    <label className="text-sm font-semibold block mb-3">{lang === 'ar' ? 'اختر طبيباً' : 'Select Doctor'}</label>
                    <div className="space-y-2">
                      {DOCTORS.filter(d => d.available).map(doc => (
                        <button key={doc.id} onClick={() => setSelectedDoctor(doc)} className={`w-full text-start flex items-center gap-3 p-3 rounded-xl border transition-all ${selectedDoctor?.id === doc.id ? '' : 'border-border hover:border-emerald-500/30'}`} style={selectedDoctor?.id === doc.id ? { borderColor: COLOR, background: `${COLOR}10` } : {}}>
                          <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0">
                            <img src={doc.photo} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-sm text-foreground">{lang === 'ar' ? doc.nameAr : doc.nameEn}</p>
                            <p className="text-xs text-muted-foreground">{lang === 'ar' ? doc.specAr : doc.specEn} · ₪{doc.fee}</p>
                          </div>
                          {selectedDoctor?.id === doc.id && <CheckCircle className="w-4 h-4 shrink-0" style={{ color: COLOR }} />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date */}
                  <div className="bg-card border border-border rounded-2xl p-5 mb-5">
                    <label className="text-sm font-semibold block mb-3">{lang === 'ar' ? 'التاريخ' : 'Date'}</label>
                    <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground focus:outline-none" style={{ colorScheme: 'dark' }} />
                  </div>

                  {/* Time */}
                  <div className="bg-card border border-border rounded-2xl p-5 mb-6">
                    <label className="text-sm font-semibold block mb-3">{lang === 'ar' ? 'الوقت' : 'Time'}</label>
                    <div className="grid grid-cols-4 gap-2">
                      {TIME_SLOTS.map(t => (
                        <button key={t} onClick={() => setSelectedTime(t)} className="py-2 rounded-lg text-sm font-medium border transition-all" style={selectedTime === t ? { background: COLOR, borderColor: COLOR, color: 'white' } : { borderColor: 'hsl(213 32% 27%)', color: 'hsl(213 20% 55%)' }}>
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => { if (selectedDoctor && selectedDate && selectedTime) setBookingDone(true); }}
                    disabled={!selectedDoctor || !selectedDate || !selectedTime}
                    className="w-full py-4 rounded-xl font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-0.5 transition-all"
                    style={{ background: COLOR }}
                  >
                    {lang === 'ar' ? 'تأكيد الموعد' : 'Confirm Appointment'}
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}

        {/* APPOINTMENTS */}
        {page === 'appointments' && (
          <motion.div key="appointments" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-3xl px-4 md:px-6 py-10">
              <h1 className="font-serif text-3xl font-bold mb-8">{lang === 'ar' ? 'مواعيدي' : 'My Appointments'}</h1>
              <div className="space-y-4">
                {APPOINTMENTS.map(appt => (
                  <div key={appt.id} className="bg-card border border-border rounded-2xl p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden shrink-0">
                        <img src={appt.doctor.photo} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-foreground">{lang === 'ar' ? appt.doctor.nameAr : appt.doctor.nameEn}</h3>
                            <p className="text-sm text-muted-foreground">{lang === 'ar' ? appt.doctor.specAr : appt.doctor.specEn}</p>
                          </div>
                          <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${appt.status === 'confirmed' ? '' : 'bg-amber-500/20 text-amber-400'}`} style={appt.status === 'confirmed' ? { background: `${COLOR}20`, color: COLOR } : {}}>
                            {appt.status === 'confirmed' ? (lang === 'ar' ? 'مؤكد' : 'Confirmed') : (lang === 'ar' ? 'قيد الانتظار' : 'Pending')}
                          </span>
                        </div>
                        <div className="flex gap-4 mt-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {appt.date}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {appt.time}</span>
                        </div>
                        <p className="text-sm mt-1" style={{ color: COLOR }}>{lang === 'ar' ? appt.typeAr : appt.typeEn}</p>
                      </div>
                    </div>
                    <div className="flex gap-3 mt-4 pt-4 border-t border-border">
                      <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="px-4 py-2 rounded-lg text-sm border border-border text-foreground hover:bg-secondary transition-all">{lang === 'ar' ? 'إعادة جدولة' : 'Reschedule'}</button>
                      <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="px-4 py-2 rounded-lg text-sm border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all">{lang === 'ar' ? 'إلغاء' : 'Cancel'}</button>
                    </div>
                  </div>
                ))}
                <button onClick={() => setPage('book')} className="w-full py-4 rounded-2xl border-2 border-dashed border-border text-muted-foreground hover:border-emerald-500/40 hover:text-foreground transition-all font-medium">
                  + {lang === 'ar' ? 'احجز موعداً جديداً' : 'Book New Appointment'}
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* TIPS */}
        {page === 'tips' && (
          <motion.div key="tips" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-4xl px-4 md:px-6 py-10">
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-6 h-6" style={{ color: COLOR }} />
                <h1 className="font-serif text-3xl font-bold">{lang === 'ar' ? 'نصائح صحية' : 'Health Tips'}</h1>
              </div>
              <div className="p-4 rounded-xl border mb-8 flex items-center gap-3" style={{ borderColor: `${COLOR}30`, background: `${COLOR}08` }}>
                <Shield className="w-5 h-5 shrink-0" style={{ color: COLOR }} />
                <p className="text-sm text-muted-foreground">
                  {lang === 'ar' ? 'هذه النصائح للتوعية العامة فقط وليست بديلاً عن استشارة طبيب متخصص.' : 'These tips are for general awareness only and not a substitute for professional medical advice.'}
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                {TIPS.map(tip => (
                  <div key={tip.titleEn} className="bg-card border border-border rounded-2xl overflow-hidden hover:border-emerald-500/30 transition-all">
                    <div className="h-40 overflow-hidden">
                      <img src={tip.photo} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${COLOR}20` }}>
                          <tip.icon className="w-4 h-4" style={{ color: COLOR }} />
                        </div>
                        <h3 className="font-serif font-bold text-lg text-foreground">{lang === 'ar' ? tip.titleAr : tip.titleEn}</h3>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{lang === 'ar' ? tip.bodyAr : tip.bodyEn}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {page === 'admin' && (
          <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-[calc(100vh-112px)] bg-[#f3faf7] px-4 py-8 text-[#16342b] sm:px-6 sm:py-10">
            <div className="mx-auto max-w-7xl">
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-black uppercase tracking-[.18em]" style={{ color: COLOR }}>{lang === 'ar' ? 'لوحة التشغيل الطبية' : 'Clinical operations'}</p><h1 className="mt-2 font-serif text-3xl font-black sm:text-4xl">{lang === 'ar' ? 'إدارة العيادة' : 'Clinic administration'}</h1><p className="mt-2 text-sm text-[#56776d]">{lang === 'ar' ? 'متابعة الطابور، المواعيد، الأطباء والملفات بدون مغادرة الشاشة.' : 'Monitor the queue, appointments, clinicians and records in one focused workspace.'}</p></div><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback', { detail: lang === 'ar' ? 'تم تسجيل مريض جديد' : 'New patient registered' }))} className="min-h-12 rounded-xl px-5 font-black text-white" style={{ background: COLOR }}>{lang === 'ar' ? 'تسجيل مريض' : 'Register patient'}</button></div>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[[Calendar,'26','مواعيد اليوم','Today appointments'],[Clock,'9 د','متوسط الانتظار','Average wait'],[CheckCircle,'18','تمت معاينتهم','Completed visits'],[Shield,'4','ملفات تحتاج مراجعة','Records to review']].map(([Icon,value,ar,en]: any) => <article key={en} className="rounded-2xl border border-[#dbece5] bg-white p-4 shadow-sm sm:p-5"><Icon className="size-5" style={{ color: COLOR }} /><b className="mt-4 block text-2xl">{value}</b><span className="text-xs text-[#678078]">{lang === 'ar' ? ar : en}</span></article>)}</div>
              <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_.8fr]">
                <section className="rounded-3xl border border-[#dbece5] bg-white p-4 shadow-sm sm:p-6"><div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-black">{lang === 'ar' ? 'طابور المرضى' : 'Patient queue'}</h2><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">{lang === 'ar' ? 'تحديث مباشر' : 'Live updates'}</span></div><div className="space-y-3">{[
                  ['A-014','سارة منصور','طب الأطفال','10:00','داخل العيادة'],['A-015','محمود خليل','طب عام','10:15','بانتظار الطبيب'],['A-016','ليان عودة','جلدية','10:30','تم تسجيل الوصول'],['A-017','عمر أبو عيشة','عيون','10:45','لم يصل'],
                ].map(([code,name,specialty,time,status],index) => <article key={code} className="grid gap-3 rounded-2xl border border-[#e6f0ec] bg-[#f9fcfb] p-4 sm:grid-cols-[auto_1fr_auto] sm:items-center"><span className="flex size-10 items-center justify-center rounded-full text-xs font-black text-white" style={{ background: index === 0 ? COLOR : '#85a79b' }}>{code.slice(-2)}</span><div><b className="text-sm">{name}</b><p className="mt-1 text-xs text-[#678078]">{specialty} · {status}</p></div><div className="flex items-center justify-between gap-2 sm:flex-col sm:items-end"><b className="text-sm">{time}</b><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="rounded-lg border border-[#dbece5] bg-white px-3 py-1.5 text-xs font-bold">{lang === 'ar' ? 'فتح الملف' : 'Open record'}</button></div></article>)}</div></section>
                <aside className="space-y-6"><section className="rounded-3xl border border-[#dbece5] bg-white p-5 shadow-sm"><h2 className="font-black">{lang === 'ar' ? 'الأطباء الآن' : 'Clinicians now'}</h2><div className="mt-4 space-y-3">{DOCTORS.slice(0,4).map((doctor,index) => <div key={doctor.id} className="flex items-center gap-3"><img src={doctor.photo} alt="" className="size-11 rounded-xl object-cover" /><div className="min-w-0 flex-1"><b className="block truncate text-sm">{lang === 'ar' ? doctor.nameAr : doctor.nameEn}</b><span className="text-xs text-[#678078]">{lang === 'ar' ? doctor.specAr : doctor.specEn}</span></div><span className={`size-2.5 rounded-full ${index === 2 ? 'bg-amber-400' : 'bg-emerald-500'}`} /></div>)}</div></section><section className="rounded-3xl bg-[#16342b] p-5 text-white"><h2 className="font-black">{lang === 'ar' ? 'تنبيهات اليوم' : 'Today alerts'}</h2><div className="mt-4 space-y-3 text-xs text-emerald-50/75"><p>• {lang === 'ar' ? '3 نتائج مختبر جاهزة للمراجعة' : '3 lab results ready for review'}</p><p>• {lang === 'ar' ? 'مخزون اللقاحات أقل من الحد' : 'Vaccine stock below threshold'}</p><p>• {lang === 'ar' ? 'موعدان يحتاجان تأكيداً' : '2 appointments need confirmation'}</p></div></section></aside>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </DemoShell>
  );
}
