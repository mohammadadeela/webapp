import { useRef } from 'react';
import { Link } from 'wouter';
import { useI18n } from '@/lib/i18n';
import { motion } from 'framer-motion';
import {
  ShoppingBag, Utensils, GraduationCap,
  Stethoscope, Building, Trophy, Play,
  ChevronRight, ChevronLeft, ExternalLink, Video, Instagram,
} from 'lucide-react';
import { siteConfig } from '@/data/site-config';

import retailImage from '@assets/generated_images/app-ps-retail.png';
import restaurantImage from '@assets/generated_images/app-ps-restaurant.png';
import clinicImage from '@assets/generated_images/app-ps-clinic.png';
import schoolImage from '@assets/generated_images/app-ps-school.png';
import sportsImage from '@assets/generated_images/app-ps-sports.png';

const DEMOS = [
  { slug: 'store',      icon: ShoppingBag,  ar: 'ملابس',  en: 'Clothing Store', descAr: 'متجر لوسيرن الكامل مع المنتجات والسلة والإدارة', descEn: 'Complete Lucerne store with products, cart and admin', image: '/assets/showcase/clothing-card-v2.jpg', color: '#9b7b62' },
  { slug: 'restaurant', icon: Utensils,     ar: 'مطعم',           en: 'Restaurant',        descAr: 'قائمة، حجز طاولة وتتبع الطلب', descEn: 'Menu, reservation & order tracking', image: restaurantImage, color: '#c97060' },
  { slug: 'school',     icon: GraduationCap,ar: 'بوابة مدرسية',   en: 'School Portal',     descAr: 'جداول، درجات وبيت المواد',     descEn: 'Schedule, grades & materials',       image: schoolImage,     color: '#7090c9' },
  { slug: 'clinic',     icon: Stethoscope,  ar: 'عيادة',          en: 'Clinic',            descAr: 'أطباء، حجز مواعيد وصحتك',     descEn: 'Doctors, bookings & health tips',    image: clinicImage,     color: '#70c9a0' },
  { slug: 'realestate', icon: Building,     ar: 'عقارات',         en: 'Real Estate',       descAr: 'سوق عقاري، بحث وإضافة عقار ولوحة مالك', descEn: 'Property marketplace, search and owner dashboard', image: '/assets/showcase/aqari-1.png', color: '#a870c9' },
  { slug: 'sports',     icon: Trophy,       ar: 'حجز ملاعب رياضية', en: 'Sports Fields',   descAr: 'بادل، كرة قدم وكل الملاعب مع حجز فوري', descEn: 'Padel, football and every court with instant booking', image: sportsImage, color: '#35e3a7' },
];

const FEATURED_WORK = [
  {
    slug: 'store',
    icon: ShoppingBag,
    ar: 'لوسيرن — ملابس',
    en: 'Lucerne — Clothing',
    typeAr: 'متجر إلكتروني متكامل',
    typeEn: 'Complete ecommerce experience',
    descAr: 'متجر أزياء حقيقي متعدد الصفحات مع المنتجات، البحث، السلة، الحساب، الطلبات، نقطة البيع ولوحة الإدارة.',
    descEn: 'A real multi-page fashion store with products, search, cart, accounts, orders, POS and administration.',
    image: '/assets/showcase/clothing-card-v2.jpg',
    live: 'https://lucerne-boutique.com/',
    domain: 'lucerne-boutique.com',
    color: '#b89a79',
  },
  {
    slug: 'saas',
    icon: Video,
    ar: 'AIWebVideo',
    en: 'AIWebVideo',
    typeAr: 'منصة SaaS للذكاء الاصطناعي',
    typeEn: 'AI video SaaS platform',
    descAr: 'منتج SaaS كامل لإنشاء الفيديو بالذكاء الاصطناعي مع الاستوديو، مساحة العمل، خطط الأسعار، الحساب ولوحة الإدارة.',
    descEn: 'A complete AI video SaaS product with a creation studio, workspace, pricing, account and admin control center.',
    image: '/assets/showcase/aiwebvideo-card.jpg',
    live: 'https://aiwebvideo.com/',
    domain: 'aiwebvideo.com',
    color: '#a779ff',
  },
  {
    slug: 'aqari',
    icon: Building,
    ar: 'عقار',
    en: 'Aqar',
    typeAr: 'منصة عقارات',
    typeEn: 'Property marketplace',
    descAr: 'منصة عقارية مستقلة للبحث المتقدم، تفاصيل العقارات، التواصل مع الوكلاء، إضافة الإعلانات ولوحة المالك.',
    descEn: 'An independent property marketplace for advanced search, rich listings, agent contact, submissions and owner management.',
    image: '/assets/showcase/realestate-1.png',
    live: null,
    domain: null,
    color: '#ff5977',
  },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Home() {
  const { lang, dir } = useI18n();
  const ChevronFwd   = dir === 'rtl' ? ChevronLeft : ChevronRight;

  return (
    <div className="flex flex-col min-h-screen">

      {/* ── 1. EXPERIENCE HERO — first, full-screen ── */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
        {/* Soft background */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 120% 80% at 50% 0%, hsl(213 50% 22% / 0.6) 0%, hsl(213 40% 13%) 70%)' }} />
        {/* Subtle grid */}
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'linear-gradient(hsl(38 48% 76%) 1px, transparent 1px), linear-gradient(90deg, hsl(38 48% 76%) 1px, transparent 1px)', backgroundSize: '64px 64px' }} />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 md:px-6 pt-20 pb-16">

          {/* Eyebrow + headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 flex items-center gap-3"
          >
            <span className="demo-badge">
              {lang === 'ar' ? 'تجارب تفاعلية حقيقية' : 'Real Interactive Demos'}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif font-bold leading-tight text-balance mb-4"
            style={{ fontSize: 'clamp(2.4rem, 6vw, 5rem)' }}
          >
            {lang === 'ar' ? 'عيش تجربة موقعك.' : 'Live-experience your website.'}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="text-lg text-muted-foreground max-w-xl leading-relaxed mb-10"
          >
            {lang === 'ar'
              ? 'اختر مجالاً وادخل موقعه كما سيراه عملاؤك — قبل أن تبني أي شيء.'
              : 'Pick an industry and walk through its site as your customers would — before building anything.'}
          </motion.p>

          {/* Demo cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {DEMOS.map((demo, i) => {
              const Icon = demo.icon;
              return (
                <motion.div
                  key={demo.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link href={`/${lang}/experience/${demo.slug}`}>
                    <div className="relative overflow-hidden rounded-2xl border border-white/8 group cursor-pointer" style={{ aspectRatio: '4/3' }}>
                      {/* Photo */}
                      <img
                        src={demo.image}
                        alt={lang === 'ar' ? demo.ar : demo.en}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        style={{ filter: 'brightness(0.55)' }}
                        loading="lazy"
                      />
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent" />

                      {/* Top badge */}
                      <div className="absolute top-4 start-4">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${demo.color}25`, border: `1px solid ${demo.color}50` }}>
                          <Icon className="w-4 h-4" style={{ color: demo.color }} />
                        </div>
                      </div>

                      {/* Bottom content */}
                      <div className="absolute bottom-0 inset-x-0 p-5">
                        <h3 className="font-serif font-bold text-xl text-foreground mb-1">
                          {lang === 'ar' ? demo.ar : demo.en}
                        </h3>
                        <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                          {lang === 'ar' ? demo.descAr : demo.descEn}
                        </p>
                        <div className="flex items-center gap-1.5 text-sm font-medium opacity-100 transition-all sm:opacity-0 sm:group-hover:opacity-100" style={{ color: demo.color }}>
                          <Play className="w-3 h-3 fill-current" />
                          <span>{lang === 'ar' ? 'ادخل التجربة' : 'Enter experience'}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* See all link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex items-center justify-center"
          >
            <Link href={`/${lang}/experience`}>
              <span className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                {lang === 'ar' ? 'كل التجارب التفاعلية' : 'All interactive experiences'}
                <ChevronFwd className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" style={{ transform: dir === 'rtl' ? 'scaleX(-1)' : undefined }} />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── 2. BRAND PITCH — soft, elegant ── */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">

            <motion.div {...fade()}>
              <span className="demo-badge mb-6 inline-flex">
                {lang === 'ar' ? 'استوديو webapp.ps' : 'webapp.ps studio'}
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-balance mb-6">
                {lang === 'ar'
                  ? <>نبني مواقعك.<br />تطبيقاتك.<br /><span className="text-accent">مستقبلك.</span></>
                  : <>We build your website.<br />Your app.<br /><span className="text-accent">Your future.</span></>}
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-md">
                {lang === 'ar'
                  ? 'نصنع مواقع، متاجر، تطبيقات وأنظمة إدارة تعمل معًا بتناغم — كل واحدة مصمّمة لطريقة عملك.'
                  : 'We craft websites, stores, apps, and management systems that work together seamlessly — each shaped around the way you work.'}
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={siteConfig.social.instagramMessages} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-base font-bold text-accent-foreground shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 hover:bg-accent/90">
                  <Instagram className="size-4" />
                  {lang === 'ar' ? 'راسلنا على إنستغرام' : 'Message us on Instagram'}
                </a>
                <Link href={`/${lang}/how-we-work`}>
                  <button className="flex items-center gap-2 px-7 py-3.5 rounded-xl border border-border text-foreground font-medium text-base hover:bg-secondary transition-all">
                    {lang === 'ar' ? 'كيف نعمل' : 'How We Work'}
                  </button>
                </Link>
              </div>
            </motion.div>

            {/* Stats / trust signals */}
            <motion.div {...fade(0.15)} className="grid grid-cols-2 gap-4">
              {[
                { num: '10+', ar: 'قطاع مدعوم', en: 'Industries supported' },
                { num: '6', ar: 'تجارب تفاعلية', en: 'Live experiences' },
                { num: '∞', ar: 'تخصيص كامل', en: 'Full customisation' },
                { num: '1', ar: 'فريق متكامل', en: 'Integrated team' },
              ].map(({ num, ar, en }) => (
                <div key={num + en} className="bg-card border border-border rounded-2xl p-6">
                  <p className="font-serif text-4xl font-bold text-accent mb-1">{num}</p>
                  <p className="text-sm text-muted-foreground">{lang === 'ar' ? ar : en}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 3. WHAT WE BUILD — condensed showcases ── */}
      <section className="py-24 md:py-32 bg-card/50">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <motion.div {...fade()} className="mb-14">
            <p className="demo-badge mb-4 inline-flex">{lang === 'ar' ? 'ما نبنيه' : 'What we build'}</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-balance max-w-2xl">
              {lang === 'ar' ? 'مبني لكل قطاع.' : 'Built for every industry.'}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                icon: ShoppingBag, color: '#c9a870',
                ar: 'متجر متصل بالكامل',  en: 'A fully connected store',
                bodyAr: 'نقطة بيع داخل المتجر متصلة بمتجرك الإلكتروني ومخزونك. كل عملية بيع تنعكس فورًا.',
                bodyEn: 'In-store POS directly connected to your online store and inventory. Every sale reflects instantly.',
                slug: 'store', image: retailImage,
              },
              {
                icon: Utensils, color: '#c97060',
                ar: 'تجربة طعام رقمية',  en: 'A digital dining experience',
                bodyAr: 'قوائم طعام رقمية، حجوزات الطاولات، تتبع الطلبات وشاشات المطبخ — كلها مترابطة.',
                bodyEn: 'Digital menus, table reservations, order tracking, and kitchen displays — all connected.',
                slug: 'restaurant', image: restaurantImage,
              },
              {
                icon: Stethoscope, color: '#70c9a0',
                ar: 'إدارة عيادة ذكية',  en: 'Smart clinic management',
                bodyAr: 'حجوزات المواعيد، ملفات المرضى الإلكترونية والتذكيرات التلقائية في نظام واحد.',
                bodyEn: 'Appointment booking, electronic patient files, and automatic reminders in one system.',
                slug: 'clinic', image: clinicImage,
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.slug} {...fade(i * 0.1)}>
                  <div className="bg-card border border-border rounded-2xl overflow-hidden h-full flex flex-col group hover:border-white/15 transition-colors">
                    {/* Photo */}
                    <div className="h-44 overflow-hidden">
                      <img src={item.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-75" loading="lazy" />
                    </div>
                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: `${item.color}18`, border: `1px solid ${item.color}35` }}>
                        <Icon className="w-5 h-5" style={{ color: item.color }} />
                      </div>
                      <h3 className="font-serif text-xl font-bold mb-3">{lang === 'ar' ? item.ar : item.en}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{lang === 'ar' ? item.bodyAr : item.bodyEn}</p>
                      <Link href={`/${lang}/experience/${item.slug}`}>
                        <span className="flex items-center gap-1.5 text-sm font-medium transition-colors hover:opacity-80" style={{ color: item.color }}>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          {lang === 'ar' ? 'جرّب الآن' : 'Try it now'}
                        </span>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* More industries */}
          <motion.div {...fade(0.3)} className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: GraduationCap, color: '#7090c9', ar: 'مدارس وتعليم',   en: 'Schools',      slug: 'school'     },
              { icon: Trophy,        color: '#35e3a7', ar: 'ملاعب رياضية',  en: 'Sports Fields', slug: 'sports'     },
              { icon: Building,      color: '#a870c9', ar: 'عقارات',         en: 'Real Estate',  slug: 'realestate' },
              { icon: ShoppingBag,   color: '#70c9c9', ar: 'مستودعات وPOS',  en: 'POS & Warehouse', slug: 'pos'     },
            ].map(({ icon: Icon, color, ar, en, slug }) => (
              <Link key={slug} href={`/${lang}/experience/${slug}`}>
                <div className="bg-card border border-border rounded-xl p-4 flex items-center gap-3 hover:border-white/15 hover:-translate-y-0.5 transition-all group cursor-pointer">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${color}18` }}>
                    <Icon className="w-4 h-4" style={{ color }} />
                  </div>
                  <span className="text-sm font-medium text-foreground">{lang === 'ar' ? ar : en}</span>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── 4. FEATURED WORK ── */}
      <section id="our-work" className="relative overflow-hidden border-y border-border/70 py-20 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,hsl(38_49%_61%/.09),transparent_42%)]" />
        <div className="relative mx-auto max-w-7xl px-4 md:px-6">
          <motion.div {...fade()} className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="demo-badge mb-4 inline-flex">{lang === 'ar' ? 'أعمالنا' : 'Our Work'}</p>
              <h2 className="max-w-3xl text-balance font-serif text-4xl font-bold md:text-6xl">
                {lang === 'ar' ? 'منتجات حقيقية، وليست مجرد صور.' : 'Real products, not static mockups.'}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-muted-foreground md:text-base">
              {lang === 'ar' ? 'افتح التجربة الكاملة داخل المعرض، أو انتقل مباشرة إلى المواقع المنشورة المتاحة.' : 'Open the complete experience in our gallery, or visit the available published websites directly.'}
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-3">
            {FEATURED_WORK.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.article key={project.slug} {...fade(index * .09)} className="group flex min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-[0_22px_70px_rgba(0,0,0,.22)]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={project.image} alt={lang === 'ar' ? project.ar : project.en} className="size-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-black/10" />
                    <span className="absolute start-4 top-4 inline-flex max-w-[58%] items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                      <Icon className="size-3.5 shrink-0" />
                      <span className="truncate">{lang === 'ar' ? project.typeAr : project.typeEn}</span>
                    </span>
                    {project.live && (
                      <span className="absolute end-4 top-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-950/75 px-3 py-1.5 text-xs font-black text-emerald-200 backdrop-blur-md">
                        <span className="size-2 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,.9)]" />
                        {lang === 'ar' ? 'موقع مباشر' : 'Live website'}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="mb-4 h-1 w-16 rounded-full" style={{ background: project.color }} />
                    <h3 className="font-serif text-2xl font-black">{lang === 'ar' ? project.ar : project.en}</h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">{lang === 'ar' ? project.descAr : project.descEn}</p>
                    <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                      <Link href={`/${lang}/experience/${project.slug}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-black transition hover:-translate-y-0.5" style={{ background: project.color, color: '#07111a' }}>
                        <Play className="size-4 fill-current" />
                        {lang === 'ar' ? 'فتح التجربة' : 'Open experience'}
                      </Link>
                      {project.live ? (
                        <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${lang === 'ar' ? 'فتح الموقع المباشر' : 'Open live website'}: ${project.domain}`} className="inline-flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-xl border border-border bg-background/50 px-4 text-sm font-bold transition hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-secondary">
                          <ExternalLink className="size-4" />
                          <span className="truncate">{project.domain}</span>
                        </a>
                      ) : (
                        <span className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border bg-background/30 px-4 text-center text-xs font-semibold text-muted-foreground">
                          {lang === 'ar' ? 'نموذج متكامل داخل المعرض' : 'Complete gallery experience'}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. CTA ── */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <motion.div
            {...fade()}
            className="relative overflow-hidden rounded-3xl border border-accent/15 p-12 md:p-20 text-center"
            style={{ background: 'radial-gradient(ellipse at center, hsl(38 49% 61% / 0.07) 0%, hsl(213 40% 15%) 65%)' }}
          >
            {/* Soft grid overlay */}
            <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(hsl(38 48% 76%) 1px, transparent 1px), linear-gradient(90deg, hsl(38 48% 76%) 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
            <div className="relative z-10">
              <span className="demo-badge mb-6 inline-flex mx-auto">
                {lang === 'ar' ? 'جاهز تبني؟' : 'Ready to build?'}
              </span>
              <h2 className="font-serif text-4xl md:text-6xl font-bold mb-5 text-balance">
                {lang === 'ar' ? 'نحوّل فكرتك إلى منتج.' : 'We turn your idea into a product.'}
              </h2>
              <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
                {lang === 'ar'
                  ? 'نبدأ بفهم طريقة عملك ونبني منتجاً رقمياً يخدم أعمالك لسنوات.'
                  : "We start by understanding how you work, then build a digital product that serves your business for years."}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a href={siteConfig.social.instagramMessages} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl bg-accent px-10 py-4 text-lg font-bold text-accent-foreground shadow-xl shadow-accent/20 transition-all hover:-translate-y-0.5 hover:bg-accent/90">
                  <Instagram className="size-5" />
                  {lang === 'ar' ? 'راسلنا على إنستغرام' : 'Message us on Instagram'}
                </a>
                <Link href={`/${lang}/experience`}>
                  <button className="flex items-center gap-2 px-8 py-4 rounded-xl border border-border text-foreground font-medium text-base hover:bg-secondary transition-all">
                    {lang === 'ar' ? 'عيش تجربة موقعك' : 'Live Experience'}
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
