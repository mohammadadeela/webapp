import { useRef } from 'react';
import { Link } from 'wouter';
import { useI18n } from '@/lib/i18n';
import { motion } from 'framer-motion';
import {
  ShoppingBag, Utensils, GraduationCap, Stethoscope, Trophy, Building,
  ShoppingCart, MessageSquare, Package, Layers,
  Play, Dumbbell, Video, Building2, Scissors,
} from 'lucide-react';

const experiences = [
  { slug: 'sports', icon: Dumbbell, ar: 'حجز ملاعب', en: 'Sports Booking', descAr: 'منصة مستقلة لحجز ملاعب البادل وكرة القدم والتنس والسلة، مع البطولات والاشتراكات وإدارة المنشآت.', descEn: 'A complete platform for padel, football, tennis and basketball bookings, tournaments, memberships and venue operations.', pages: ['الرئيسية', 'الملاعب', 'الحجز', 'البطولات', 'الاشتراكات', 'حجوزاتي', 'الإدارة'], color: '#18a86b', category: 'رياضة' },
  { slug: 'store', icon: ShoppingBag, ar: 'ملابس', en: 'Clothing Store', descAr: 'موقع لوسيرن الكامل كما صُمم: متجر، منتجات، سلة، طلبات، إدارة ونقطة بيع.', descEn: 'The complete Lucerne experience: storefront, products, cart, orders, admin and POS.', pages: ['الرئيسية', 'المتجر', 'المنتج', 'السلة', 'الإدارة', 'POS'], color: '#9b7b62', category: 'متجر إلكتروني' },
  { slug: 'restaurant', icon: Utensils, ar: 'مطعم', en: 'Restaurant', descAr: 'قائمة طعام، حجز طاولة، طلب مباشر، تتبع حي ولوحة تشغيل للمطعم.', descEn: 'Menu, table booking, ordering, live tracking and restaurant operations.', pages: ['الرئيسية', 'القائمة', 'حجز طاولة', 'تتبع الطلب', 'الإدارة'], color: '#f06b4f', category: 'طعام' },
  { slug: 'school', icon: GraduationCap, ar: 'مدرسة', en: 'School Portal', descAr: 'بوابة مستقلة للطلاب والأهل والإدارة تشمل الجداول والدرجات والرسائل والحضور.', descEn: 'A dedicated student, parent and administration portal for schedules, grades, messages and attendance.', pages: ['الداشبورد', 'الجدول', 'الدرجات', 'المواد', 'الرسائل', 'الإدارة'], color: '#5797ff', category: 'تعليم' },
  { slug: 'clinic', icon: Stethoscope, ar: 'عيادة', en: 'Clinic', descAr: 'الأطباء، المواعيد، الحجوزات، الملف الطبي ولوحة إدارة العيادة.', descEn: 'Doctors, appointments, bookings, patient records and clinic administration.', pages: ['الأطباء', 'حجز موعد', 'مواعيدي', 'النصائح', 'الإدارة'], color: '#25b892', category: 'صحة' },
  { slug: 'stadium', icon: Trophy, ar: 'فعاليات', en: 'Events', descAr: 'فعاليات ومباريات مع خريطة مقاعد وتذاكر رقمية وتشغيل البوابات.', descEn: 'Events with interactive seating, digital tickets and gate operations.', pages: ['الفعاليات', 'خريطة المقاعد', 'التذاكر', 'الإدارة'], color: '#e2b63f', category: 'تذاكر' },
  { slug: 'realestate', icon: Building, ar: 'عقارات', en: 'Real Estate', descAr: 'بحث متقدم، تفاصيل العقار، المقارنة، العملاء ولوحة إدارة العقارات.', descEn: 'Advanced search, details, comparison, leads and property administration.', pages: ['العقارات', 'التفاصيل', 'المقارنة', 'الإدارة'], color: '#9675f5', category: 'عقارات' },
  { slug: 'pos', icon: ShoppingCart, ar: 'POS', en: 'POS', descAr: 'نقطة بيع عملية مع دفع مختلط ومخزون وتقارير.', descEn: 'Practical checkout, split payments, stock and reports.', pages: ['الكاشير', 'التقارير', 'المخزون'], color: '#ff8a35', category: 'نقطة بيع' },
  { slug: 'chatbot', icon: MessageSquare, ar: 'مساعد ذكي', en: 'AI Assistant', descAr: 'محادثة ذكية مع إعدادات وإحصائيات وسجل كامل.', descEn: 'AI chat with settings, analytics and conversation history.', pages: ['المحادثة', 'الإعدادات', 'الإحصائيات'], color: '#22c6d4', category: 'ذكاء اصطناعي' },
  { slug: 'warehouse', icon: Package, ar: 'مخزون', en: 'Inventory', descAr: 'استقبال وإدارة مخزون وشحن وتقارير تشغيلية.', descEn: 'Receiving, stock control, dispatch and reports.', pages: ['الاستقبال', 'المخزون', 'الشحن', 'التقارير'], color: '#4ba9d8', category: 'إدارة' },
  { slug: 'saas', icon: Layers, ar: 'AIWebVideo', en: 'AIWebVideo', descAr: 'مشروع SaaS الكامل: استوديو فيديو بالذكاء الاصطناعي، مساحة أعمال، أسعار، حساب ولوحة إدارة.', descEn: 'The complete SaaS product: AI video studio, workspace, pricing, account and administration.', pages: ['الرئيسية', 'الاستوديو', 'إنشاء فيديو', 'مساحة العمل', 'الأسعار', 'الحساب', 'الإدارة'], color: '#8c69ef', category: 'SaaS' },
  { slug: 'aivideo', icon: Video, ar: 'فيديو AI', en: 'AI Video', descAr: 'إنشاء فيديو من موقعك مع سكريبت وصوت وتصدير.', descEn: 'Create website videos with scripts, voice and export.', pages: ['الرئيسية', 'إنشاء فيديو', 'مكتبتي', 'الأسعار'], color: '#b05cff', category: 'فيديو' },
  { slug: 'aqari', icon: Building2, ar: 'منصة عقارات', en: 'Property Platform', descAr: 'سوق عقاري مع بحث وإضافة عقار ولوحة مالك.', descEn: 'Property marketplace with search, listing and owner panel.', pages: ['الرئيسية', 'البحث', 'تفاصيل العقار', 'لوحة المالك'], color: '#ff4f6f', category: 'منصة' },
  { slug: 'barber', icon: Scissors, ar: 'حلاق', en: 'Barber', descAr: 'اختيار الخدمة والحلاق والموعد ومتابعة الحجوزات.', descEn: 'Choose a service, barber and appointment.', pages: ['الرئيسية', 'الحجز', 'حجوزاتي', 'الخدمات'], color: '#d8aa54', category: 'حجوزات' },
];

const experienceImages: Record<string, string> = {
  store: `${import.meta.env.BASE_URL}assets/showcase/clothing-card-v2.jpg`,
  saas: `${import.meta.env.BASE_URL}assets/showcase/aiwebvideo-card.jpg`,
  realestate: `${import.meta.env.BASE_URL}assets/showcase/aqari-1.png`,
  aqari: `${import.meta.env.BASE_URL}assets/showcase/realestate-1.png`,
};

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onMouseMove={(event) => {
        if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const rect = ref.current.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        ref.current.style.transform = `perspective(1100px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-6px)`;
      }}
      onMouseLeave={() => { if (ref.current) ref.current.style.transform = 'perspective(1100px) rotateY(0) rotateX(0) translateY(0)'; }}
      className="h-full transition-transform duration-300 ease-out will-change-transform"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  );
}

export default function Experience() {
  const { lang } = useI18n();
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden pb-14 pt-28 md:pb-20 md:pt-40">
        <div className="absolute inset-0 gradient-mesh" />
        <div className="absolute inset-x-0 top-20 mx-auto h-72 max-w-4xl rounded-full bg-accent/5 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }} className="max-w-4xl">
            <span className="demo-badge mb-6 inline-flex">{lang === 'ar' ? 'مواقع تعمل أمامك' : 'Websites that work in front of you'}</span>
            <h1 className="max-w-3xl text-balance font-serif text-5xl font-black leading-[1.08] md:text-7xl">
              {lang === 'ar' ? 'عيش تجربة موقعك قبل أن نبنيه.' : 'Experience your website before we build it.'}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
              {lang === 'ar' ? 'افتح أي نموذج، تنقّل بين صفحاته وجرّب الأزرار والطلبات والحجوزات كما يفعل العميل الحقيقي.' : 'Open any demo, navigate its pages, and try its booking, ordering and management flows.'}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              return (
                <motion.div key={exp.slug} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: Math.min(index * .045, .4) }}>
                  <TiltCard>
                    <Link href={`/${lang}/experience/${exp.slug}`} className="group block h-full rounded-[1.6rem] focus-visible:outline-none">
                      <article className="relative h-full overflow-hidden rounded-[1.6rem] border bg-card shadow-[0_24px_70px_rgba(0,0,0,.26)] transition-all duration-500 group-hover:shadow-[0_32px_90px_rgba(0,0,0,.4)]" style={{ borderColor: `${exp.color}33` }}>
                        <div className="relative h-48 overflow-hidden">
                          <img src={experienceImages[exp.slug] ?? `${import.meta.env.BASE_URL}assets/showcase/${exp.slug}-1.png`} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-black/5" />
                          <span className="absolute start-4 top-4 rounded-full border border-white/15 bg-black/45 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">{exp.category}</span>
                          <div className="absolute end-4 top-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-black/45 text-white backdrop-blur-md"><Icon className="h-5 w-5" /></div>
                        </div>
                        <div className="relative -mt-4 rounded-t-[1.4rem] bg-card p-6 pt-5">
                          <div className="mb-3 flex items-start justify-between gap-4">
                            <h2 className="text-2xl font-black text-foreground">{lang === 'ar' ? exp.ar : exp.en}</h2>
                            <span className="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: `${exp.color}18`, color: exp.color }}>{exp.pages.length} {lang === 'ar' ? 'صفحات' : 'pages'}</span>
                          </div>
                          <p className="min-h-12 text-sm leading-6 text-muted-foreground">{lang === 'ar' ? exp.descAr : exp.descEn}</p>
                          <div className="mt-5 flex flex-wrap gap-2">
                            {exp.pages.slice(0, 3).map(page => <span key={page} className="rounded-full border border-border/70 bg-background/35 px-2.5 py-1 text-[11px] text-muted-foreground">{page}</span>)}
                            {exp.pages.length > 3 && <span className="rounded-full border border-border/70 bg-background/35 px-2.5 py-1 text-[11px] text-muted-foreground">+{exp.pages.length - 3}</span>}
                          </div>
                          <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/70 pt-4">
                            <span className="text-xs font-semibold text-muted-foreground">
                              {lang === 'ar' ? 'تجربة تفاعلية كاملة' : 'Full interactive demo'}
                            </span>
                            <span
                              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-black transition-all duration-300 group-hover:-translate-y-0.5 group-hover:brightness-110 group-active:translate-y-0 group-active:scale-[.98]"
                              style={{
                                background: exp.color,
                                color: '#07111a',
                                boxShadow: `0 10px 28px ${exp.color}35`,
                              }}
                            >
                              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-black/10">
                                <Play className="h-3.5 w-3.5 fill-current" />
                              </span>
                              <span>{lang === 'ar' ? 'ابدأ التجربة' : 'Open demo'}</span>
                            </span>
                          </div>
                        </div>
                      </article>
                    </Link>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
