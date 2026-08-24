import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import DemoShell from './DemoShell';
import {
  Video, Clapperboard, Play, CheckCircle, Upload, Globe, Zap,
  Users, BarChart3, Settings, Shield, Clock, Star, ArrowRight,
  Film, Image, Mic, Download, Eye, Loader2, ChevronRight,
  CreditCard, Crown, AlertTriangle, Activity, Database,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const COLOR = '#8B5CF6';
const A = (n: number) => `${import.meta.env.BASE_URL}assets/showcase/aivideo-${n}.png`;

const PLANS = [
  { id: 'starter', nameAr: 'ستارتر', nameEn: 'Starter', price: 29, credits: 100, features: [{ ar: '100 كريديت/شهر', en: '100 credits/month' }, { ar: 'فيديو 1080p', en: '1080p video' }, { ar: 'استوديو الذكاء الاصطناعي', en: 'AI Studio' }, { ar: 'دعم بريد إلكتروني', en: 'Email support' }] },
  { id: 'pro', nameAr: 'برو', nameEn: 'Pro', price: 79, credits: 400, popular: true, features: [{ ar: '400 كريديت/شهر', en: '400 credits/month' }, { ar: 'فيديو 4K', en: '4K video' }, { ar: 'جميع مولّدات الاستوديو', en: 'All Studio generators' }, { ar: 'أولوية في المعالجة', en: 'Priority processing' }, { ar: 'دعم مباشر', en: 'Live chat support' }] },
  { id: 'studio', nameAr: 'ستوديو', nameEn: 'Studio', price: 199, credits: 1500, features: [{ ar: '1500 كريديت/شهر', en: '1,500 credits/month' }, { ar: 'مسارات مخصصة', en: 'Custom pipelines' }, { ar: 'API احترافي', en: 'Pro API access' }, { ar: 'مدير حساب خاص', en: 'Dedicated manager' }, { ar: 'SLA مضمون', en: 'SLA guarantee' }] },
];

const PROJECTS = [
  { id: 1, nameAr: 'حملة مطعم', nameEn: 'Al-Firdaus Campaign', url: 'firdaus.ps', status: 'done', videos: 3, thumb: A(1), created: '2026-08-20' },
  { id: 2, nameAr: 'ترويج المتجر الذكي', nameEn: 'SmartStore Promo', url: 'smartstore.ps', status: 'generating', progress: 67, videos: 0, thumb: A(2), created: '2026-08-22' },
  { id: 3, nameAr: 'عرض عقارات', nameEn: 'Real Estate', url: 'beytak.ps', status: 'done', videos: 2, thumb: A(3), created: '2026-08-18' },
  { id: 4, nameAr: 'إعلان مدرسة', nameEn: 'School Ad', url: 'alraid.edu.ps', status: 'pending', videos: 0, thumb: A(4), created: '2026-08-23' },
];

const ADMIN_USERS = [
  { id: 1, name: 'Ahmad Nabulsi', email: 'ahmad@example.ps', plan: 'Pro', videos: 42, joined: '2026-06-01', admin: false },
  { id: 2, name: 'Sara Khalidi', email: 'sara@example.ps', plan: 'Studio', videos: 128, joined: '2026-04-15', admin: true },
  { id: 3, name: 'Mohammed Jarrar', email: 'mj@example.ps', plan: 'Starter', videos: 7, joined: '2026-08-01', admin: false },
  { id: 4, name: 'Layla Hamouri', email: 'layla@example.ps', plan: 'Pro', videos: 63, joined: '2026-05-20', admin: false },
];

const FEATURES = [
  { Icon: Globe, ar: 'التقاط متعدد الصفحات', en: 'Multi-page Capture', ar2: 'نلتقط كل صفحة في موقعك تلقائياً', en2: 'We capture every page of your site automatically' },
  { Icon: Clapperboard, ar: 'سيناريو بالذكاء الاصطناعي', en: 'AI Storyboard', ar2: 'الذكاء يخطط حملتك كاملاً', en2: 'AI plans your entire campaign' },
  { Icon: Mic, ar: 'تعليق صوتي', en: 'AI Narration', ar2: 'أصوات احترافية عربية وإنجليزية', en2: 'Professional AR & EN voices' },
  { Icon: Film, ar: 'تصدير 4K', en: '4K Export', ar2: 'جودة بث احترافية', en2: 'Broadcast-quality output' },
  { Icon: Image, ar: 'صور منتجات AI', en: 'AI Product Photos', ar2: 'صوّر منتجاتك احترافياً', en2: 'Professional product photography' },
  { Icon: Download, ar: 'تنزيل فوري', en: 'Instant Download', ar2: 'MP4، GIF، WebM', en2: 'MP4, GIF, WebM formats' },
];

export default function AiVideoDemo() {
  const { lang } = useI18n();
  const [page, setPage] = useState<'home' | 'studio' | 'dashboard' | 'admin'>('home');
  const [adminTab, setAdminTab] = useState<'overview' | 'users' | 'productions' | 'providers' | 'audit'>('overview');
  const [urlInput, setUrlInput] = useState('');
  const [generating, setGenerating] = useState(false);
  const [genDone, setGenDone] = useState(false);
  const [studioType, setStudioType] = useState<string | null>(null);

  const startGenerate = () => {
    if (!urlInput) return;
    setGenerating(true);
    setTimeout(() => { setGenerating(false); setGenDone(true); }, 2200);
  };

  const navItems = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home' },
    { id: 'studio', labelAr: 'الاستوديو', labelEn: 'Studio' },
    { id: 'dashboard', labelAr: 'لوحة العمل', labelEn: 'Dashboard' },
    { id: 'admin', labelAr: 'الإدارة', labelEn: 'Admin' },
  ];

  return (
    <DemoShell nameAr="فيديو AI" nameEn="AI Video" navItems={navItems} currentPage={page} onNavigate={p => { setPage(p as any); setGenDone(false); setStudioType(null); }} color={COLOR}>
      <AnimatePresence mode="wait">

        {/* HOME */}
        {page === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ background: '#080808' }} dir="rtl">
            <style dangerouslySetInnerHTML={{ __html: `
              @keyframes shimmer-gradient { from { background-position: -200% center; } to { background-position: 200% center; } }
              @keyframes video-float { 0%,100% { transform: translateY(0) rotate(var(--r)); } 50% { transform: translateY(-18px) rotate(var(--r)); } }
              @keyframes dot-pulse { 0%,100% { opacity:.2; transform:scale(.7) } 50% { opacity:1; transform:scale(1) } }
              .av-input:focus { box-shadow: 0 0 0 4px rgba(139,92,246,.2), 0 0 28px rgba(139,92,246,.3); border-color:#8b5cf6!important; }
            ` }} />
            <section className="relative min-h-screen overflow-hidden flex items-center bg-black">
              <div className="absolute inset-0 opacity-60" style={{ background: 'radial-gradient(circle at 50% 42%, rgba(139,92,246,.21), transparent 31%), radial-gradient(circle at 85% 15%, rgba(236,72,153,.16), transparent 24%)' }} />
              <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-20 pb-14 text-center">
                <div className="absolute top-8 right-6 text-xl font-black tracking-tight" style={{ background: 'linear-gradient(90deg,#8b5cf6,#ec4899)', WebkitBackgroundClip: 'text', color: 'transparent' }}>فيديو AI</div>
                <motion.div initial={{ y: 25, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .8 }} className="max-w-3xl mx-auto">
                  <p className="text-xs tracking-[.25em] uppercase mb-5 text-violet-300">Creative intelligence, made cinematic</p>
                  <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.08] text-white mb-6">موقعك يستحق <span style={{ background: 'linear-gradient(90deg,#8b5cf6,#ec4899)', WebkitBackgroundClip: 'text', color: 'transparent' }}>حملة</span>.<br />ليس قالباً.</h1>
                  <p className="text-base md:text-lg text-zinc-400 mb-8">أدخل رابط موقعك — يولّد الذكاء الاصطناعي فيديو وصور احترافية تلقائياً</p>
                  {genDone ? <div className="max-w-xl mx-auto rounded-2xl border border-violet-500/40 p-4 text-violet-100 bg-violet-500/10"><CheckCircle className="inline w-5 h-5 ms-2 text-pink-400" />تم توليد حملتك بنجاح — 3 فيديوهات و12 صورة</div> : (
                    <div className="max-w-2xl mx-auto p-2 rounded-2xl border border-white/10 bg-white/5 flex gap-2">
                      <input value={urlInput} onChange={e => setUrlInput(e.target.value)} placeholder="https://yourwebsite.com" className="av-input min-w-0 flex-1 bg-transparent px-4 text-sm text-white outline-none rounded-xl border border-transparent transition-all" dir="ltr" />
                      <button onClick={startGenerate} disabled={generating} className="shrink-0 px-5 md:px-7 py-3 rounded-xl text-sm font-bold text-white disabled:opacity-60" style={{ background: 'linear-gradient(110deg,#8b5cf6 20%,#ec4899 48%,#8b5cf6 76%)', backgroundSize: '200% auto', animation: 'shimmer-gradient 2.8s linear infinite' }}>{generating ? <Loader2 className="w-4 h-4 animate-spin inline" /> : 'ابدأ الآن ←'}</button>
                    </div>
                  )}
                  <div className="flex flex-wrap justify-center gap-3 mt-10 text-xs text-zinc-300">{['100+ عميل', '1,000+ فيديو', '4.9 تقييم'].map(x => <span key={x} className="px-4 py-2 rounded-full border border-white/10 bg-white/5">{x}</span>)}</div>
                </motion.div>
              </div>
              {[photo1, photo2, photo3].map((photo, i) => <div key={photo} className={`hidden lg:block absolute overflow-hidden rounded-xl border border-white/20 shadow-2xl ${i === 0 ? 'top-[24%] right-[6%] w-44' : i === 1 ? 'bottom-[12%] left-[5%] w-52' : 'top-[58%] right-[15%] w-36'}`} style={{ '--r': `${[-10, 9, -5][i]}deg`, animation: `video-float ${[5, 6.5, 4.5][i]}s ease-in-out ${i * -.9}s infinite` } as any}><img src={photo} alt="" className="aspect-video w-full object-cover opacity-80" /><Play className="absolute inset-0 m-auto text-white w-8 h-8" /></div>)}
            </section>
            <section className="max-w-6xl mx-auto px-6 py-24">
              <h2 className="text-3xl font-bold text-white text-center mb-14">كيف يعمل؟</h2>
              <div className="grid md:grid-cols-3 gap-8 relative">{[{ n: '01', t: 'أدخل رابطك', d: 'موقعك هو نقطة البداية' }, { n: '02', t: 'الذكاء يحلل', d: 'يستخرج قصتك ومنتجاتك' }, { n: '03', t: 'احصل على الفيديو', d: 'حملة جاهزة للنشر' }].map((s, i) => <div key={s.n} className="relative text-center"><span className="text-5xl font-black text-violet-500/30">{s.n}</span><h3 className="text-lg font-bold text-white mt-3">{s.t}</h3><p className="text-sm text-zinc-500 mt-2">{s.d}</p>{i < 2 && <div className="hidden md:flex absolute top-7 -left-10 w-20 justify-around">{[0, 1, 2].map(d => <i key={d} className="w-2 h-2 rounded-full bg-pink-400" style={{ animation: `dot-pulse 1.5s ${d * .2}s infinite` }} />)}</div>}</div>)}</div>
            </section>
            <section className="px-6 py-20 bg-[#0b0b0b]"><div className="max-w-6xl mx-auto"><h2 className="text-3xl font-bold text-white text-center mb-10">قدراتنا</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{[{ Icon: Clapperboard, t: 'سكريبت تلقائي' }, { Icon: Mic, t: 'تعليق صوتي AI' }, { Icon: Film, t: 'تصدير 4K' }, { Icon: Zap, t: 'نشر فوري' }].map(({ Icon, t }) => <div key={t} className="rounded-2xl p-6 border border-white/10 bg-[#111] hover:border-violet-500/60 transition-colors"><Icon className="w-6 h-6 text-violet-400 mb-8" /><h3 className="font-bold text-white">{t}</h3><p className="text-sm text-zinc-500 mt-2">مصمم لنتائج استثنائية</p></div>)}</div></div></section>
            <section className="px-6 py-24"><div className="max-w-5xl mx-auto"><h2 className="text-3xl font-bold text-white text-center mb-12">اختر إيقاعك</h2><div className="grid md:grid-cols-3 gap-5">{PLANS.map(plan => <div key={plan.id} className="rounded-2xl p-6 border relative" style={{ background: plan.popular ? 'linear-gradient(145deg,#24133d,#161019)' : '#0d0d0d', borderColor: plan.popular ? '#8b5cf6' : '#27272a' }}>{plan.popular && <span className="absolute -top-3 right-6 px-3 py-1 rounded-full text-xs text-white bg-violet-500">الأكثر شيوعاً</span>}<h3 className="text-xl font-bold text-white">{lang === 'ar' ? plan.nameAr : plan.nameEn}</h3><p className="text-4xl font-bold text-white mt-5">${plan.price}<small className="text-xs font-normal text-zinc-500"> / شهر</small></p><div className="my-6 space-y-3">{plan.features.map(f => <p key={f.en} className="text-sm text-zinc-400"><CheckCircle className="inline w-4 h-4 ms-2 text-pink-400" />{lang === 'ar' ? f.ar : f.en}</p>)}</div><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="w-full py-3 rounded-xl font-bold text-sm" style={plan.popular ? { background: 'linear-gradient(90deg,#8b5cf6,#ec4899)', color: 'white' } : { border: '1px solid #8b5cf6', color: '#c4b5fd' }}>ابدأ الآن</button></div>)}</div></div></section>
          </motion.div>
        )}

        {/* STUDIO */}
        {page === 'studio' && (
          <motion.div key="studio" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ background: '#140F27', minHeight: '100vh' }}>
            <div className="mx-auto max-w-5xl px-6 py-12">
              <h1 className="text-3xl font-bold mb-2" style={{ color: '#F5F3FF' }}>{lang === 'ar' ? 'استوديو الذكاء الاصطناعي' : 'AI Studio'}</h1>
              <p className="mb-8" style={{ color: '#A79FC9' }}>{lang === 'ar' ? 'اختر نوع المحتوى الذي تريد توليده' : 'Choose the type of content you want to generate'}</p>

              {!studioType ? (
                <div className="grid sm:grid-cols-3 gap-5">
                  {[
                    { id: 'website', Icon: Globe, ar: 'حملة موقع إلكتروني', en: 'Website Campaign', ar2: 'أدخل رابط موقعك ونحوّله إلى محتوى', en2: 'Enter your URL, we turn it into a campaign', color: '#8B5CF6' },
                    { id: 'product', Icon: Image, ar: 'صور منتجات', en: 'Product Photos', ar2: 'ارفع صور منتجك، نجعلها احترافية', en2: 'Upload product images, we make them pro', color: '#34D9C4' },
                    { id: 'idea', Icon: Clapperboard, ar: 'فيديو فكرة', en: 'Idea Video', ar2: 'صف فكرتك، نصنع الفيديو من الصفر', en2: 'Describe an idea, we create the video', color: '#EC4899' },
                  ].map(t => (
                    <button key={t.id} onClick={() => setStudioType(t.id)} className="p-6 rounded-2xl border text-start hover:-translate-y-1 transition-all" style={{ background: '#1E1A3B', borderColor: '#2D2760' }}>
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: `${t.color}20` }}>
                        <t.Icon className="w-6 h-6" style={{ color: t.color }} />
                      </div>
                      <h3 className="font-bold text-lg mb-2" style={{ color: '#F5F3FF' }}>{lang === 'ar' ? t.ar : t.en}</h3>
                      <p className="text-sm" style={{ color: '#A79FC9' }}>{lang === 'ar' ? t.ar2 : t.en2}</p>
                      <div className="flex items-center gap-1 mt-4 text-sm font-medium" style={{ color: t.color }}>
                        {lang === 'ar' ? 'ابدأ' : 'Start'} <ChevronRight className="w-4 h-4" />
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="max-w-lg">
                  <button onClick={() => setStudioType(null)} className="text-sm mb-6 flex items-center gap-1" style={{ color: COLOR }}>
                    ← {lang === 'ar' ? 'رجوع' : 'Back'}
                  </button>
                  <div className="p-6 rounded-2xl border" style={{ background: '#1E1A3B', borderColor: '#2D2760' }}>
                    {studioType === 'website' && (
                      <>
                        <h2 className="font-bold text-lg mb-4" style={{ color: '#F5F3FF' }}>{lang === 'ar' ? 'حملة موقع إلكتروني' : 'Website Campaign'}</h2>
                        <input placeholder="https://yoursite.com" className="w-full px-4 py-3 rounded-xl text-sm border mb-3 focus:outline-none" style={{ background: '#140F27', borderColor: `${COLOR}40`, color: '#F5F3FF' }} />
                        <p className="text-xs mb-4" style={{ color: '#7A72A3' }}>{lang === 'ar' ? 'سنزور كل صفحة في موقعك تلقائياً' : "We'll visit every page of your site automatically"}</p>
                      </>
                    )}
                    {studioType === 'product' && (
                      <>
                        <h2 className="font-bold text-lg mb-4" style={{ color: '#F5F3FF' }}>{lang === 'ar' ? 'صور المنتج' : 'Product Photos'}</h2>
                        <div className="border-2 border-dashed rounded-xl p-8 text-center mb-3" style={{ borderColor: '#2D2760' }}>
                          <Upload className="w-8 h-8 mx-auto mb-2" style={{ color: '#7A72A3' }} />
                          <p className="text-sm" style={{ color: '#A79FC9' }}>{lang === 'ar' ? 'ارفع صور منتجك' : 'Upload product images'}</p>
                        </div>
                      </>
                    )}
                    {studioType === 'idea' && (
                      <>
                        <h2 className="font-bold text-lg mb-4" style={{ color: '#F5F3FF' }}>{lang === 'ar' ? 'فيديو فكرة' : 'Idea Video'}</h2>
                        <textarea rows={4} placeholder={lang === 'ar' ? 'صف فكرتك بالتفصيل...' : 'Describe your idea in detail...'} className="w-full px-4 py-3 rounded-xl text-sm border mb-3 focus:outline-none resize-none" style={{ background: '#140F27', borderColor: `${COLOR}40`, color: '#F5F3FF' }} />
                      </>
                    )}
                    <div className="space-y-2 mb-4">
                      {['60 ثانية / 60 seconds', '30 ثانية / 30 seconds', '15 ثانية / 15 seconds'].map(d => (
                        <label key={d} className="flex items-center gap-2 text-sm cursor-pointer" style={{ color: '#A79FC9' }}>
                          <input type="radio" name="duration" className="accent-purple-500" /> {d}
                        </label>
                      ))}
                    </div>
                    <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="w-full py-3 rounded-xl font-bold text-white" style={{ background: `linear-gradient(135deg, #8B5CF6, #EC4899)` }}>
                      <Clapperboard className="w-4 h-4 inline me-2" />{lang === 'ar' ? 'توليد المحتوى — 10 كريديت' : 'Generate — 10 Credits'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* DASHBOARD */}
        {page === 'dashboard' && (
          <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ background: '#140F27', minHeight: '100vh' }}>
            <div className="mx-auto max-w-6xl px-6 py-12">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-2xl font-bold" style={{ color: '#F5F3FF' }}>{lang === 'ar' ? 'لوحة العمل' : 'Workspace'}</h1>
                  <p className="text-sm" style={{ color: '#7A72A3' }}>{lang === 'ar' ? 'أهلاً، أحمد 👋' : 'Welcome back, Ahmad 👋'}</p>
                </div>
                <button onClick={() => setPage('studio')} className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white flex items-center gap-2" style={{ background: COLOR }}>
                  <Clapperboard className="w-4 h-4" />{lang === 'ar' ? 'مشروع جديد' : 'New Project'}
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { ar: 'كريديت متبقٍ', en: 'Credits Left', val: '840', Icon: Zap, color: '#FBBF24' },
                  { ar: 'مشاريع نشطة', en: 'Active Projects', val: '4', Icon: Film, color: COLOR },
                  { ar: 'فيديوهات مولَّدة', en: 'Videos Generated', val: '47', Icon: Video, color: '#34D9C4' },
                  { ar: 'ساعات موفَّرة', en: 'Hours Saved', val: '120+', Icon: Clock, color: '#EC4899' },
                ].map(s => (
                  <div key={s.en} className="p-4 rounded-2xl border" style={{ background: '#1E1A3B', borderColor: '#2D2760' }}>
                    <div className="flex items-center gap-2 mb-2">
                      <s.Icon className="w-4 h-4" style={{ color: s.color }} />
                      <span className="text-xs" style={{ color: '#7A72A3' }}>{lang === 'ar' ? s.ar : s.en}</span>
                    </div>
                    <p className="text-2xl font-bold" style={{ color: '#F5F3FF' }}>{s.val}</p>
                  </div>
                ))}
              </div>

              {/* Projects */}
              <h2 className="font-semibold mb-4" style={{ color: '#F5F3FF' }}>{lang === 'ar' ? 'مشاريعك' : 'Your Projects'}</h2>
              <div className="space-y-3">
                {PROJECTS.map(p => (
                  <div key={p.id} className="flex items-center gap-4 p-4 rounded-2xl border" style={{ background: '#1E1A3B', borderColor: '#2D2760' }}>
                    <div className="w-20 h-14 rounded-lg overflow-hidden shrink-0">
                      <img src={p.thumb} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium" style={{ color: '#F5F3FF' }}>{lang === 'ar' ? p.nameAr : p.nameEn}</p>
                      <p className="text-xs" style={{ color: '#7A72A3' }}>{p.url}</p>
                      {p.status === 'generating' && (
                        <div className="mt-1.5">
                          <div className="h-1 rounded-full" style={{ background: '#241F45' }}>
                            <div className="h-full rounded-full" style={{ width: `${p.progress}%`, background: `linear-gradient(90deg, #8B5CF6, #34D9C4)` }} />
                          </div>
                          <p className="text-xs mt-0.5" style={{ color: '#7A72A3' }}>{p.progress}%</p>
                        </div>
                      )}
                    </div>
                    <div className="text-end">
                      <span className="text-xs px-2 py-1 rounded-full font-semibold" style={
                        p.status === 'done' ? { background: '#34D9C420', color: '#34D9C4' } :
                        p.status === 'generating' ? { background: `${COLOR}20`, color: COLOR } :
                        { background: '#2D2760', color: '#7A72A3' }
                      }>
                        {p.status === 'done' ? (lang === 'ar' ? 'مكتمل' : 'Done') : p.status === 'generating' ? (lang === 'ar' ? 'يولِّد' : 'Generating') : (lang === 'ar' ? 'في الانتظار' : 'Pending')}
                      </span>
                      {p.videos > 0 && <p className="text-xs mt-1" style={{ color: '#7A72A3' }}>{p.videos} {lang === 'ar' ? 'فيديو' : 'videos'}</p>}
                    </div>
                    {p.status === 'done' && (
                      <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="px-3 py-2 rounded-lg text-sm" style={{ background: `${COLOR}20`, color: COLOR }}>
                        <Download className="w-4 h-4" />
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
          <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ background: '#140F27', minHeight: '100vh' }}>
            <div className="mx-auto max-w-7xl px-6 py-10">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-5 h-5" style={{ color: COLOR }} />
                <h1 className="text-2xl font-bold" style={{ color: '#F5F3FF' }}>{lang === 'ar' ? 'لوحة الإدارة' : 'Admin Panel'}</h1>
                <span className="text-xs px-2 py-1 rounded-full font-bold" style={{ background: `${COLOR}20`, color: COLOR }}>Administrator</span>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 mb-6 bg-white/5 rounded-xl p-1 w-fit flex-wrap">
                {(['overview','users','productions','providers','audit'] as const).map(t => (
                  <button key={t} onClick={() => setAdminTab(t)} className="px-4 py-2 rounded-lg text-sm font-medium transition-all" style={adminTab === t ? { background: COLOR, color: 'white' } : { color: '#7A72A3' }}>
                    {t === 'overview' ? (lang === 'ar' ? 'نظرة عامة' : 'Overview') : t === 'users' ? (lang === 'ar' ? 'المستخدمون' : 'Users') : t === 'productions' ? (lang === 'ar' ? 'الإنتاجات' : 'Productions') : t === 'providers' ? (lang === 'ar' ? 'المزودون' : 'Providers') : (lang === 'ar' ? 'سجل الأنشطة' : 'Audit Log')}
                  </button>
                ))}
              </div>

              {adminTab === 'overview' && (
                <div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                      { ar: 'إجمالي المستخدمين', en: 'Total Users', val: '2,847', Icon: Users, color: COLOR },
                      { ar: 'فيديوهات مولَّدة', en: 'Videos Generated', val: '18,432', Icon: Video, color: '#34D9C4' },
                      { ar: 'الإيرادات الشهرية', en: 'Monthly Revenue', val: '$12,450', Icon: CreditCard, color: '#FBBF24' },
                      { ar: 'التخزين المستخدم', en: 'Storage Used', val: '4.2 TB', Icon: Database, color: '#EC4899' },
                    ].map(s => (
                      <div key={s.en} className="p-5 rounded-2xl border" style={{ background: '#1E1A3B', borderColor: '#2D2760' }}>
                        <s.Icon className="w-5 h-5 mb-2" style={{ color: s.color }} />
                        <p className="text-2xl font-bold" style={{ color: '#F5F3FF' }}>{s.val}</p>
                        <p className="text-xs" style={{ color: '#7A72A3' }}>{lang === 'ar' ? s.ar : s.en}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-5 rounded-2xl border" style={{ background: '#1E1A3B', borderColor: '#2D2760' }}>
                    <h3 className="font-semibold mb-4" style={{ color: '#F5F3FF' }}>{lang === 'ar' ? 'نشاط الأسبوع' : 'Weekly Activity'}</h3>
                    <div className="flex items-end gap-2 h-24">
                      {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                        <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${h}%`, background: `linear-gradient(to top, #8B5CF6, #34D9C4)`, opacity: 0.7 + i * 0.04 }} />
                      ))}
                    </div>
                    <div className="flex justify-between text-xs mt-2" style={{ color: '#7A72A3' }}>
                      {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <span key={d}>{d}</span>)}
                    </div>
                  </div>
                </div>
              )}

              {adminTab === 'users' && (
                <div className="rounded-2xl border overflow-hidden" style={{ borderColor: '#2D2760' }}>
                  <table className="w-full text-sm">
                    <thead>
                      <tr style={{ background: '#1E1A3B' }}>
                        {[lang === 'ar' ? 'المستخدم' : 'User', lang === 'ar' ? 'الخطة' : 'Plan', lang === 'ar' ? 'فيديوهات' : 'Videos', lang === 'ar' ? 'انضم' : 'Joined', lang === 'ar' ? 'الصلاحية' : 'Role'].map(h => (
                          <th key={h} className="px-4 py-3 text-start font-medium" style={{ color: '#7A72A3' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {ADMIN_USERS.map((u, i) => (
                        <tr key={u.id} style={{ background: i % 2 === 0 ? '#140F27' : '#1E1A3B', borderTop: '1px solid #2D2760' }}>
                          <td className="px-4 py-3">
                            <p className="font-medium" style={{ color: '#F5F3FF' }}>{u.name}</p>
                            <p className="text-xs" style={{ color: '#7A72A3' }}>{u.email}</p>
                          </td>
                          <td className="px-4 py-3"><span className="text-xs px-2 py-1 rounded-full" style={{ background: `${COLOR}20`, color: COLOR }}>{u.plan}</span></td>
                          <td className="px-4 py-3" style={{ color: '#A79FC9' }}>{u.videos}</td>
                          <td className="px-4 py-3" style={{ color: '#7A72A3' }}>{u.joined}</td>
                          <td className="px-4 py-3">
                            {u.admin ? <Crown className="w-4 h-4 text-amber-400" /> : <span className="text-xs" style={{ color: '#7A72A3' }}>User</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {adminTab === 'productions' && (
                <div className="space-y-3">
                  {PROJECTS.concat([{ id: 5, nameAr: 'موقع الصيدلية', nameEn: 'Pharmacy Site', url: 'pharma.ps', status: 'done', videos: 4, thumb: A(1), created: '2026-08-21' }]).map(p => (
                    <div key={p.id} className="flex items-center gap-4 p-4 rounded-xl border" style={{ background: '#1E1A3B', borderColor: '#2D2760' }}>
                      <Activity className="w-4 h-4 shrink-0" style={{ color: p.status === 'done' ? '#34D9C4' : p.status === 'generating' ? COLOR : '#7A72A3' }} />
                      <div className="flex-1">
                        <p className="font-medium text-sm" style={{ color: '#F5F3FF' }}>{lang === 'ar' ? p.nameAr : p.nameEn}</p>
                        <p className="text-xs" style={{ color: '#7A72A3' }}>{p.url} · {p.created}</p>
                      </div>
                      <span className="text-xs px-2 py-1 rounded-full" style={{ background: '#241F45', color: '#A79FC9' }}>{p.status}</span>
                    </div>
                  ))}
                </div>
              )}

              {adminTab === 'providers' && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { name: 'OpenAI GPT-4o', status: 'healthy', latency: '320ms', calls: '14,230' },
                    { name: 'Replicate (Video)', status: 'healthy', latency: '8.2s', calls: '3,840' },
                    { name: 'ElevenLabs (TTS)', status: 'degraded', latency: '1.1s', calls: '6,120' },
                    { name: 'Cloudinary CDN', status: 'healthy', latency: '45ms', calls: '48,900' },
                  ].map(p => (
                    <div key={p.name} className="p-4 rounded-xl border" style={{ background: '#1E1A3B', borderColor: '#2D2760' }}>
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium" style={{ color: '#F5F3FF' }}>{p.name}</p>
                        <span className="flex items-center gap-1 text-xs" style={{ color: p.status === 'healthy' ? '#34D9C4' : '#FBBF24' }}>
                          {p.status === 'degraded' && <AlertTriangle className="w-3 h-3" />}
                          {p.status}
                        </span>
                      </div>
                      <p className="text-xs" style={{ color: '#7A72A3' }}>Latency: {p.latency} · Calls today: {p.calls}</p>
                    </div>
                  ))}
                </div>
              )}

              {adminTab === 'audit' && (
                <div className="space-y-2">
                  {[
                    { msg: 'User sara@example.ps granted admin role', time: '10:32 AM', level: 'warn' },
                    { msg: 'Production BK-8824 completed — 3 videos generated', time: '10:15 AM', level: 'info' },
                    { msg: 'Stripe webhook received — $79 Pro subscription', time: '09:48 AM', level: 'info' },
                    { msg: 'ElevenLabs provider latency spike detected', time: '09:12 AM', level: 'warn' },
                    { msg: 'New user registered: mj@example.ps', time: '08:55 AM', level: 'info' },
                  ].map((e, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg text-sm" style={{ background: '#1E1A3B' }}>
                      <span className="mt-0.5 w-2 h-2 rounded-full shrink-0" style={{ background: e.level === 'warn' ? '#FBBF24' : '#34D9C4' }} />
                      <span className="flex-1 font-mono text-xs" style={{ color: '#A79FC9' }}>{e.msg}</span>
                      <span className="text-xs shrink-0" style={{ color: '#7A72A3' }}>{e.time}</span>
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

const photo1 = A(2);
const photo2 = A(3);
const photo3 = A(4);
