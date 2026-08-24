import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import DemoShell from './DemoShell';
import { BookOpen, Calendar, BarChart3, MessageSquare, Clock, User, ChevronRight, Calculator, Globe, FlaskConical, Landmark, Trophy, GraduationCap, Download } from 'lucide-react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const COLOR = '#5c6bc0';
const A = (n: number) => `${import.meta.env.BASE_URL}assets/showcase/school-${n}.png`;

type LucideIcon = React.ComponentType<{ className?: string; style?: React.CSSProperties }>;

const SUBJECTS: { id: string; ar: string; en: string; teacher: { ar: string; en: string }; grade: number; maxGrade: number; Icon: LucideIcon; color: string }[] = [
  { id: 'math', ar: 'الرياضيات', en: 'Mathematics', teacher: { ar: 'أ. خالد محمود', en: 'Mr. Khalid' }, grade: 88, maxGrade: 100, Icon: Calculator, color: '#5c6bc0' },
  { id: 'arabic', ar: 'اللغة العربية', en: 'Arabic Language', teacher: { ar: 'أ. سمر النابلسي', en: 'Ms. Samar' }, grade: 92, maxGrade: 100, Icon: BookOpen, color: '#c9a870' },
  { id: 'english', ar: 'اللغة الإنجليزية', en: 'English Language', teacher: { ar: 'أ. ليلى حسن', en: 'Ms. Layla' }, grade: 85, maxGrade: 100, Icon: Globe, color: '#70c990' },
  { id: 'science', ar: 'العلوم', en: 'Sciences', teacher: { ar: 'أ. عمر القدومي', en: 'Mr. Omar' }, grade: 90, maxGrade: 100, Icon: FlaskConical, color: '#c97060' },
  { id: 'history', ar: 'التاريخ', en: 'History', teacher: { ar: 'أ. رنا الشرباتي', en: 'Ms. Rana' }, grade: 78, maxGrade: 100, Icon: Landmark, color: '#a870c9' },
  { id: 'pe', ar: 'التربية الرياضية', en: 'Physical Education', teacher: { ar: 'أ. بلال صفدي', en: 'Mr. Bilal' }, grade: 95, maxGrade: 100, Icon: Trophy, color: '#70c9c9' },
];

const SCHEDULE: Record<string, { ar: string; en: string; time: string; room: string }[]> = {
  sun: [
    { ar: 'الرياضيات', en: 'Math', time: '08:00 - 08:45', room: 'B-204' },
    { ar: 'اللغة العربية', en: 'Arabic', time: '08:50 - 09:35', room: 'A-101' },
    { ar: 'العلوم', en: 'Science', time: '09:50 - 10:35', room: 'Lab-1' },
    { ar: 'اللغة الإنجليزية', en: 'English', time: '10:40 - 11:25', room: 'A-103' },
  ],
  mon: [
    { ar: 'التاريخ', en: 'History', time: '08:00 - 08:45', room: 'C-301' },
    { ar: 'الرياضيات', en: 'Math', time: '08:50 - 09:35', room: 'B-204' },
    { ar: 'التربية الرياضية', en: 'PE', time: '09:50 - 10:35', room: 'Gym' },
    { ar: 'اللغة الإنجليزية', en: 'English', time: '10:40 - 11:25', room: 'A-103' },
  ],
  tue: [
    { ar: 'اللغة العربية', en: 'Arabic', time: '08:00 - 08:45', room: 'A-101' },
    { ar: 'العلوم', en: 'Science', time: '08:50 - 09:35', room: 'Lab-1' },
    { ar: 'الرياضيات', en: 'Math', time: '09:50 - 10:35', room: 'B-204' },
    { ar: 'التاريخ', en: 'History', time: '10:40 - 11:25', room: 'C-301' },
  ],
  wed: [
    { ar: 'اللغة الإنجليزية', en: 'English', time: '08:00 - 08:45', room: 'A-103' },
    { ar: 'التربية الرياضية', en: 'PE', time: '08:50 - 09:35', room: 'Gym' },
    { ar: 'اللغة العربية', en: 'Arabic', time: '09:50 - 10:35', room: 'A-101' },
    { ar: 'العلوم', en: 'Science', time: '10:40 - 11:25', room: 'Lab-1' },
  ],
  thu: [
    { ar: 'الرياضيات', en: 'Math', time: '08:00 - 08:45', room: 'B-204' },
    { ar: 'التاريخ', en: 'History', time: '08:50 - 09:35', room: 'C-301' },
    { ar: 'اللغة العربية', en: 'Arabic', time: '09:50 - 10:35', room: 'A-101' },
    { ar: 'التربية الرياضية', en: 'PE', time: '10:40 - 11:25', room: 'Gym' },
  ],
};

function AcademyStat({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const timer = window.setInterval(() => {
      start += Math.max(1, Math.ceil(value / 35));
      if (start >= value) { setCount(value); window.clearInterval(timer); } else setCount(start);
    }, 28);
    return () => window.clearInterval(timer);
  }, [visible, value]);
  return <div ref={ref}><p className="text-3xl font-black text-[#302b63]">{count}+</p><p className="mt-1 text-sm text-slate-500">{label}</p></div>;
}

const MESSAGES = [
  { id: 1, from: { ar: 'أ. خالد محمود', en: 'Mr. Khalid' }, subject: { ar: 'اختبار الرياضيات', en: 'Math Test' }, body: { ar: 'تذكير: اختبار الفصل الثاني يوم الأحد القادم. راجع الوحدات 5-8.', en: 'Reminder: Second semester exam next Sunday. Review units 5-8.' }, time: '10:30', read: false },
  { id: 2, from: { ar: 'إدارة المدرسة', en: 'School Admin' }, subject: { ar: 'إشعار بالغياب', en: 'Absence Notice' }, body: { ar: 'تم تسجيل غيابكم يوم الاثنين. يرجى إرفاق عذر رسمي.', en: 'Your absence on Monday has been recorded. Please submit an official excuse.' }, time: 'أمس', read: true },
  { id: 3, from: { ar: 'أ. سمر النابلسي', en: 'Ms. Samar' }, subject: { ar: 'مشروع العربية', en: 'Arabic Project' }, body: { ar: 'الموعد النهائي لتسليم مشروع الإنشاء هو الخميس القادم.', en: 'The deadline for the writing project is next Thursday.' }, time: '2 أيام', read: true },
];

const MATERIALS = [
  { id: 1, subject: 'math', title: { ar: 'كتاب الرياضيات - الوحدة 6', en: 'Math Textbook - Unit 6' }, type: 'PDF', size: '2.4 MB' },
  { id: 2, subject: 'arabic', title: { ar: 'قراءات عربية - الفصل الثاني', en: 'Arabic Readings - Ch.2' }, type: 'PDF', size: '1.8 MB' },
  { id: 3, subject: 'science', title: { ar: 'مختبر العلوم - التجربة 4', en: 'Science Lab - Experiment 4' }, type: 'PDF', size: '3.1 MB' },
  { id: 4, subject: 'english', title: { ar: 'Grammar Exercises - Level B2', en: 'Grammar Exercises - Level B2' }, type: 'PDF', size: '1.2 MB' },
  { id: 5, subject: 'history', title: { ar: 'أطلس التاريخ', en: 'History Atlas' }, type: 'PDF', size: '5.7 MB' },
];

const DAYS = [
  { id: 'sun', ar: 'الأحد', en: 'Sun' },
  { id: 'mon', ar: 'الاثنين', en: 'Mon' },
  { id: 'tue', ar: 'الثلاثاء', en: 'Tue' },
  { id: 'wed', ar: 'الأربعاء', en: 'Wed' },
  { id: 'thu', ar: 'الخميس', en: 'Thu' },
];

export default function SchoolDemo() {
  const { lang } = useI18n();
  const [page, setPage] = useState<'home' | 'dashboard' | 'schedule' | 'grades' | 'materials' | 'messages' | 'admin'>('home');
  const [selectedDay, setSelectedDay] = useState('sun');
  const [selectedMsg, setSelectedMsg] = useState<(typeof MESSAGES)[0] | null>(null);

  const navItems = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home' },
    { id: 'dashboard', labelAr: 'الرئيسية', labelEn: 'Dashboard' },
    { id: 'schedule', labelAr: 'الجدول', labelEn: 'Schedule' },
    { id: 'grades', labelAr: 'الدرجات', labelEn: 'Grades' },
    { id: 'materials', labelAr: 'المواد', labelEn: 'Materials' },
    { id: 'messages', labelAr: `الرسائل (${MESSAGES.filter(m => !m.read).length})`, labelEn: `Messages (${MESSAGES.filter(m => !m.read).length})` },
    { id: 'admin', labelAr: 'إدارة المدرسة', labelEn: 'School Admin' },
  ];

  const avg = Math.round(SUBJECTS.reduce((s, sub) => s + sub.grade, 0) / SUBJECTS.length);

  return (
    <DemoShell
      nameAr="مدرسة"
      nameEn="School"
      navItems={navItems}
      currentPage={page}
      onNavigate={p => setPage(p as any)}
      color={COLOR}
    >
      <AnimatePresence mode="wait">
        {page === 'home' && (
          <motion.section key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="overflow-hidden bg-white" dir="rtl">
            <style dangerouslySetInnerHTML={{ __html: '@keyframes glow-pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(79,195,247,.55), 0 0 28px rgba(79,195,247,.35) } 50% { box-shadow: 0 0 0 13px rgba(79,195,247,0), 0 0 42px rgba(79,195,247,.75) } }' }} />
            <div className="relative min-h-screen overflow-hidden flex items-center" style={{ background: 'linear-gradient(135deg, #0f0c29, #302b63 53%, #24243e)' }}>
              <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${A(1)})` }} />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg,rgba(15,12,41,.92),rgba(48,43,99,.78),rgba(36,36,62,.88))' }} />
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 15% 20%, #4FC3F7 0, transparent 22%), radial-gradient(circle at 80% 80%, #8b5cf6 0, transparent 28%)' }} />
              <motion.div animate={{ y: [0, -15, 0], rotateY: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute top-28 right-[8%] hidden md:block w-48 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur" style={{ transformStyle: 'preserve-3d' }}>
                <Calculator className="mb-3 text-[#4FC3F7]" /><p className="font-bold text-white">الرياضيات</p><p className="text-xs text-blue-200">معادلات المستقبل</p>
              </motion.div>
              <motion.div animate={{ y: [0, -15, 0], rotateY: [0, -8, 0] }} transition={{ duration: 5.8, repeat: Infinity, delay: .8 }} className="absolute bottom-24 right-[16%] hidden lg:block w-44 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur" style={{ transformStyle: 'preserve-3d' }}>
                <FlaskConical className="mb-3 text-[#4FC3F7]" /><p className="font-bold text-white">العلوم</p><p className="text-xs text-blue-200">اكتشف وابتكر</p>
              </motion.div>
              <motion.div animate={{ y: [0, -15, 0], rotateY: [0, 8, 0] }} transition={{ duration: 6.3, repeat: Infinity, delay: 1.2 }} className="absolute bottom-32 left-[9%] hidden md:block w-44 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur" style={{ transformStyle: 'preserve-3d' }}>
                <Globe className="mb-3 text-[#4FC3F7]" /><p className="font-bold text-white">اللغات</p><p className="text-xs text-blue-200">نافذتك للعالم</p>
              </motion.div>
              <div className="relative z-10 mx-auto max-w-4xl px-6 py-28 text-center">
                <div className="mb-10 flex justify-center items-center gap-3 text-[#4FC3F7]"><GraduationCap className="h-9 w-9" /><span className="text-2xl font-black tracking-wide">مدرسة</span></div>
                <h1 className="text-5xl font-black leading-tight text-white md:text-7xl">تعلّم <span className="text-[#4FC3F7]">بلا حدود.</span></h1>
                <p className="mx-auto mt-6 max-w-xl text-lg text-indigo-100 md:text-xl">منهج متكامل، أساتذة خبراء، شهادات معتمدة</p>
                <button onClick={() => setPage('dashboard')} className="mt-10 rounded-2xl bg-[#4FC3F7] px-8 py-4 font-bold text-[#0f0c29] transition-transform hover:scale-105" style={{ animation: 'glow-pulse 2s infinite' }}>ابدأ رحلتك التعليمية</button>
              </div>
            </div>
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-7 px-6 py-14 text-center md:grid-cols-4">
              <AcademyStat value={500} label="طالب وطالبة" /><AcademyStat value={50} label="مادة تعليمية" /><AcademyStat value={95} label="نسبة نجاح" /><AcademyStat value={10} label="سنوات من التميز" />
            </div>
            <div className="bg-slate-50 px-6 py-20">
              <div className="mx-auto max-w-6xl"><h2 className="text-center text-3xl font-black text-[#302b63]">موادنا الدراسية</h2><p className="mt-3 text-center text-slate-500">مسارات معرفية تبني مهارات الغد</p>
                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{SUBJECTS.map(subject => <motion.div whileHover={{ y: -6 }} key={subject.id} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"><div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: `${subject.color}20` }}><subject.Icon style={{ color: subject.color }} /></div><h3 className="font-bold text-slate-800">{subject.ar}</h3><p className="mt-1 text-sm text-slate-500">{subject.teacher.ar}</p></motion.div>)}</div>
              </div>
            </div>
            <div className="px-6 py-16 text-center text-white" style={{ background: 'linear-gradient(135deg, #302b63, #5b4bb7)' }}><h2 className="text-3xl font-black">ابدأ اليوم</h2><p className="mt-3 text-indigo-100">خطوتك الأولى نحو مستقبل أكثر إشراقاً</p><button onClick={() => setPage('dashboard')} className="mt-7 rounded-xl bg-[#4FC3F7] px-7 py-3 font-bold text-[#0f0c29]">انضم إلى الأكاديمية</button></div>
          </motion.section>
        )}

        {/* DASHBOARD */}
        {page === 'dashboard' && (
          <motion.div key="dash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Hero banner */}
            <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1f3a 0%, #232b5c 50%, #1a1f3a 100%)', minHeight: '160px' }}>
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #5c6bc0 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
              <div className="relative z-10 mx-auto max-w-6xl px-6 py-10 flex items-center gap-5">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-white/10 border border-white/20">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">{lang === 'ar' ? 'مرحباً،' : 'Welcome back,'}</p>
                  <h1 className="font-serif text-2xl font-bold text-white">{lang === 'ar' ? 'محمد أحمد السيد' : 'Mohammed Ahmed'}</h1>
                  <p className="text-sm text-gray-400">{lang === 'ar' ? 'الصف العاشر أ — العام الدراسي 2025/2026' : 'Grade 10A — Academic Year 2025/2026'}</p>
                </div>
              </div>
            </div>

            <div className="mx-auto max-w-6xl px-4 md:px-6 py-8">
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { Icon: BarChart3, ar: 'المعدل العام', en: 'GPA', val: `${avg}%`, color: COLOR },
                  { Icon: BookOpen, ar: 'المواد', en: 'Subjects', val: '6', color: '#c9a870' },
                  { Icon: Calendar, ar: 'الحصص هذا الأسبوع', en: 'Classes This Week', val: '20', color: '#70c990' },
                  { Icon: MessageSquare, ar: 'رسائل جديدة', en: 'New Messages', val: '1', color: '#c97060' },
                ].map(({ Icon, ar, en, val, color }) => (
                  <div key={en} className="bg-card border border-border rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${color}15` }}>
                        <Icon className="w-4 h-4" style={{ color }} />
                      </div>
                      <span className="text-2xl font-bold text-foreground">{val}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{lang === 'ar' ? ar : en}</p>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Today's schedule */}
                <div className="bg-card border border-border rounded-2xl p-5">
                  <h3 className="font-semibold mb-4">{lang === 'ar' ? "جدول اليوم" : "Today's Classes"}</h3>
                  <div className="space-y-3">
                    {SCHEDULE.sun.map((cls, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-background">
                        <div className="w-1.5 h-12 rounded-full" style={{ background: i === 0 ? COLOR : `${COLOR}40` }} />
                        <div className="flex-1">
                          <p className="font-medium text-sm text-foreground">{lang === 'ar' ? cls.ar : cls.en}</p>
                          <p className="text-xs text-muted-foreground">{cls.time}</p>
                        </div>
                        <span className="text-xs bg-secondary px-2 py-1 rounded-md text-muted-foreground">{cls.room}</span>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setPage('schedule')} className="w-full mt-3 text-sm font-medium py-2 text-center rounded-lg hover:bg-secondary transition-colors" style={{ color: COLOR }}>
                    {lang === 'ar' ? 'عرض الجدول الكامل' : 'View Full Schedule'} →
                  </button>
                </div>

                {/* Grade overview */}
                <div className="bg-card border border-border rounded-2xl p-5">
                  <h3 className="font-semibold mb-4">{lang === 'ar' ? 'نظرة على الدرجات' : 'Grade Overview'}</h3>
                  <div className="space-y-3">
                    {SUBJECTS.map(sub => (
                      <div key={sub.id} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${sub.color}20` }}>
                          <sub.Icon className="w-4 h-4" style={{ color: sub.color }} />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <span className="text-sm font-medium text-foreground">{lang === 'ar' ? sub.ar : sub.en}</span>
                            <span className="text-sm font-bold" style={{ color: sub.grade >= 90 ? '#70c990' : sub.grade >= 75 ? COLOR : '#c97060' }}>{sub.grade}%</span>
                          </div>
                          <div className="h-1.5 bg-secondary rounded-full">
                            <div className="h-full rounded-full transition-all" style={{ width: `${sub.grade}%`, background: sub.color }} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* SCHEDULE */}
        {page === 'schedule' && (
          <motion.div key="schedule" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-4xl px-4 md:px-6 py-10">
              <h1 className="font-serif text-3xl font-bold mb-6">{lang === 'ar' ? 'الجدول الأسبوعي' : 'Weekly Schedule'}</h1>
              <div className="flex gap-2 overflow-x-auto pb-2 mb-8">
                {DAYS.map(day => (
                  <button key={day.id} onClick={() => setSelectedDay(day.id)} className="px-5 py-2.5 rounded-xl font-semibold whitespace-nowrap text-sm transition-all" style={selectedDay === day.id ? { background: COLOR, color: 'white' } : { background: 'hsl(213 38% 21%)', color: 'hsl(213 20% 55%)' }}>
                    {lang === 'ar' ? day.ar : day.en}
                  </button>
                ))}
              </div>
              <div className="space-y-4">
                {(SCHEDULE[selectedDay] || []).map((cls, i) => (
                  <div key={i} className="flex items-center gap-4 bg-card border border-border rounded-2xl p-5">
                    <div className="text-center w-20 shrink-0">
                      <p className="text-xs text-muted-foreground">{cls.time.split(' - ')[0]}</p>
                      <div className="h-10 w-0.5 bg-border mx-auto my-1" />
                      <p className="text-xs text-muted-foreground">{cls.time.split(' - ')[1]}</p>
                    </div>
                    <div className="w-0.5 h-16 rounded-full shrink-0" style={{ background: COLOR }} />
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{lang === 'ar' ? cls.ar : cls.en}</h3>
                      <p className="text-sm text-muted-foreground">{cls.room}</p>
                    </div>
                    <Clock className="w-4 h-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* GRADES */}
        {page === 'grades' && (
          <motion.div key="grades" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-4xl px-4 md:px-6 py-10">
              <div className="flex items-center justify-between mb-8">
                <h1 className="font-serif text-3xl font-bold">{lang === 'ar' ? 'درجاتي' : 'My Grades'}</h1>
                <div className="bg-card border border-border rounded-xl px-5 py-3 text-center">
                  <p className="text-xs text-muted-foreground">{lang === 'ar' ? 'المعدل العام' : 'Overall GPA'}</p>
                  <p className="font-serif text-2xl font-bold" style={{ color: COLOR }}>{avg}%</p>
                </div>
              </div>

              {/* Grade bar chart */}
              <div className="bg-card border border-border rounded-2xl p-6 mb-6">
                <h3 className="font-semibold mb-4 text-sm text-muted-foreground">{lang === 'ar' ? 'مقارنة الدرجات' : 'Grade Comparison'}</h3>
                <div className="flex items-end gap-4 h-32">
                  {SUBJECTS.map(sub => (
                    <div key={sub.id} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-xs font-semibold" style={{ color: sub.color }}>{sub.grade}%</span>
                      <div className="w-full rounded-t-lg transition-all" style={{ height: `${(sub.grade / 100) * 80}%`, background: sub.color, opacity: 0.8 }} />
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${sub.color}20` }}>
                        <sub.Icon className="w-3.5 h-3.5" style={{ color: sub.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subject details */}
              <div className="grid sm:grid-cols-2 gap-4">
                {SUBJECTS.map(sub => (
                  <div key={sub.id} className="bg-card border border-border rounded-2xl p-5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${sub.color}20` }}>
                        <sub.Icon className="w-6 h-6" style={{ color: sub.color }} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{lang === 'ar' ? sub.ar : sub.en}</h3>
                        <p className="text-xs text-muted-foreground">{lang === 'ar' ? sub.teacher.ar : sub.teacher.en}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">{lang === 'ar' ? 'الدرجة' : 'Grade'}</span>
                      <span className="font-bold text-lg" style={{ color: sub.color }}>{sub.grade}/{sub.maxGrade}</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full">
                      <div className="h-full rounded-full" style={{ width: `${sub.grade}%`, background: sub.color }} />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>0</span><span>100</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* MATERIALS */}
        {page === 'materials' && (
          <motion.div key="materials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-4xl px-4 md:px-6 py-10">
              <h1 className="font-serif text-3xl font-bold mb-8">{lang === 'ar' ? 'المواد التعليمية' : 'Learning Materials'}</h1>
              <div className="space-y-3">
                {MATERIALS.map(mat => {
                  const sub = SUBJECTS.find(s => s.id === mat.subject);
                  return (
                    <div key={mat.id} className="flex items-center gap-4 bg-card border border-border rounded-2xl p-5 hover:border-indigo-500/30 transition-all">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${sub?.color || COLOR}15` }}>
                        {sub && <sub.Icon className="w-6 h-6" style={{ color: sub.color }} />}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">{lang === 'ar' ? mat.title.ar : mat.title.en}</p>
                        <p className="text-xs text-muted-foreground">{mat.type} · {mat.size}</p>
                      </div>
                      <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-border text-foreground hover:bg-secondary transition-all">
                        <Download className="w-4 h-4" />
                        {lang === 'ar' ? 'تحميل' : 'Download'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* MESSAGES */}
        {page === 'messages' && (
          <motion.div key="messages" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-4xl px-4 md:px-6 py-10">
              <h1 className="font-serif text-3xl font-bold mb-8">{lang === 'ar' ? 'الرسائل' : 'Messages'}</h1>
              {selectedMsg ? (
                <div>
                  <button onClick={() => setSelectedMsg(null)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
                    <ChevronRight className="w-4 h-4 rotate-180" />
                    {lang === 'ar' ? 'العودة للرسائل' : 'Back to messages'}
                  </button>
                  <div className="bg-card border border-border rounded-2xl p-6">
                    <h2 className="font-semibold text-lg mb-1">{lang === 'ar' ? selectedMsg.subject.ar : selectedMsg.subject.en}</h2>
                    <p className="text-sm text-muted-foreground mb-6">{lang === 'ar' ? `من: ${selectedMsg.from.ar}` : `From: ${selectedMsg.from.en}`} · {selectedMsg.time}</p>
                    <p className="leading-relaxed text-muted-foreground">{lang === 'ar' ? selectedMsg.body.ar : selectedMsg.body.en}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {MESSAGES.map(msg => (
                    <button key={msg.id} onClick={() => setSelectedMsg(msg)} className="w-full text-start flex items-start gap-4 p-5 rounded-2xl border border-border bg-card transition-all hover:border-indigo-500/30">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: `${COLOR}15` }}>
                        <User className="w-5 h-5" style={{ color: COLOR }} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-semibold text-sm text-foreground">{lang === 'ar' ? msg.from.ar : msg.from.en}</p>
                          <div className="flex items-center gap-2">
                            <p className="text-xs text-muted-foreground">{msg.time}</p>
                            {!msg.read && <div className="w-2 h-2 rounded-full" style={{ background: COLOR }} />}
                          </div>
                        </div>
                        <p className="font-medium text-sm text-foreground mb-0.5">{lang === 'ar' ? msg.subject.ar : msg.subject.en}</p>
                        <p className="text-xs text-muted-foreground line-clamp-1">{lang === 'ar' ? msg.body.ar : msg.body.en}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {page === 'admin' && (
          <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-[calc(100vh-112px)] bg-[#f5f7ff] px-4 py-8 text-[#1e2440] sm:px-6 sm:py-10">
            <div className="mx-auto max-w-7xl">
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-black uppercase tracking-[.18em]" style={{ color: COLOR }}>{lang === 'ar' ? 'نظام الإدارة الأكاديمية' : 'Academic operations'}</p><h1 className="mt-2 font-serif text-3xl font-black sm:text-4xl">{lang === 'ar' ? 'إدارة المدرسة' : 'School administration'}</h1><p className="mt-2 text-sm text-slate-500">{lang === 'ar' ? 'الحضور والصفوف والمعلمون والنتائج في مساحة مخصصة للإدارة.' : 'Attendance, classrooms, teachers and performance in a dedicated administrative space.'}</p></div><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback', { detail: lang === 'ar' ? 'تم تصدير تقرير اليوم' : 'Today report exported' }))} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 font-black text-white" style={{ background: COLOR }}><Download className="size-4" />{lang === 'ar' ? 'تقرير اليوم' : 'Today report'}</button></div>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[[GraduationCap,'684','الطلاب','Students'],[User,'42','المعلمون','Teachers'],[Calendar,'93%','حضور اليوم','Today attendance'],[BarChart3,'86.4','المعدل العام','School average']].map(([Icon,value,ar,en]: any) => <article key={en} className="rounded-2xl border border-indigo-100 bg-white p-4 shadow-sm sm:p-5"><Icon className="size-5" style={{ color: COLOR }} /><b className="mt-4 block text-2xl">{value}</b><span className="text-xs text-slate-500">{lang === 'ar' ? ar : en}</span></article>)}</div>
              <div className="mt-6 grid gap-6 xl:grid-cols-[1.25fr_.75fr]">
                <section className="overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-sm"><div className="flex items-center justify-between border-b border-indigo-50 p-5"><h2 className="text-xl font-black">{lang === 'ar' ? 'متابعة الصفوف' : 'Classroom overview'}</h2><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="text-xs font-bold" style={{ color: COLOR }}>{lang === 'ar' ? 'إدارة الجداول' : 'Manage schedules'}</button></div><div className="overflow-x-auto"><table className="w-full min-w-[650px] text-sm"><thead className="bg-indigo-50/60 text-slate-500"><tr>{(lang === 'ar' ? ['الصف','المربي','الطلاب','الحضور','المعدل','إجراء'] : ['Class','Teacher','Students','Attendance','Average','Action']).map(label => <th key={label} className="px-5 py-3 text-start text-xs font-bold">{label}</th>)}</tr></thead><tbody>{[
                  ['السابع أ','سمر النابلسي','31','96%','88'],['الثامن ب','خالد محمود','29','91%','84'],['التاسع أ','ليلى حسن','32','94%','87'],['العاشر علمي','عمر القدومي','27','89%','90'],
                ].map(row => <tr key={row[0]} className="border-t border-indigo-50">{row.map((cell,i) => <td key={i} className={`px-5 py-4 ${i === 0 ? 'font-black' : 'text-slate-600'}`}>{cell}</td>)}<td className="px-5 py-4"><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="rounded-lg border border-indigo-100 px-3 py-1.5 text-xs font-bold">{lang === 'ar' ? 'فتح' : 'Open'}</button></td></tr>)}</tbody></table></div></section>
                <aside className="space-y-6"><section className="rounded-3xl border border-indigo-100 bg-white p-5 shadow-sm"><h2 className="font-black">{lang === 'ar' ? 'الحضور حسب المرحلة' : 'Attendance by stage'}</h2><div className="mt-5 space-y-4">{[['الأساسية الدنيا','Primary',96],['الأساسية العليا','Middle',92],['الثانوية','Secondary',89]].map(([ar,en,val]: any) => <div key={en}><div className="mb-1.5 flex justify-between text-xs"><span>{lang === 'ar' ? ar : en}</span><b>{val}%</b></div><div className="h-2 rounded-full bg-indigo-50"><div className="h-full rounded-full" style={{ width: `${val}%`, background: COLOR }} /></div></div>)}</div></section><section className="rounded-3xl bg-[#202752] p-5 text-white"><BookOpen className="size-6 text-indigo-300" /><h2 className="mt-4 font-black">{lang === 'ar' ? 'مهام الإدارة' : 'Admin tasks'}</h2><div className="mt-4 space-y-3 text-xs text-indigo-100/75"><p>• {lang === 'ar' ? 'مراجعة 7 طلبات تسجيل جديدة' : 'Review 7 new enrollments'}</p><p>• {lang === 'ar' ? 'اعتماد نتائج الصف التاسع' : 'Approve ninth-grade results'}</p><p>• {lang === 'ar' ? 'إرسال كشف الحضور للأهالي' : 'Send attendance summary to parents'}</p></div></section></aside>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </DemoShell>
  );
}
