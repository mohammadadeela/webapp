import { useEffect, useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft, ArrowRight, BarChart3, Bell, CalendarDays, Check, ChefHat, ClipboardList,
  Clock3, Download, Heart, Home, LayoutDashboard, MapPinned, MessageCircle, Minus,
  Package, PackageCheck, Plus, RotateCcw, Search, Send, Settings2, ShoppingBag,
  ShoppingCart, Smartphone, Store, Trash2, Truck, UsersRound, Utensils, X,
} from 'lucide-react';
import retailImage from '@assets/generated_images/app-ps-retail.png';
import restaurantImage from '@assets/generated_images/app-ps-restaurant.png';
import sportsImage from '@assets/generated_images/app-ps-sports.png';
import schoolImage from '@assets/generated_images/app-ps-school.png';
import clinicImage from '@assets/generated_images/app-ps-clinic.png';
import ecosystemImage from '@assets/generated_images/app-ps-ecosystem.png';

type Language = 'ar' | 'en';
type Device = 'desktop' | 'tablet' | 'mobile';
type ExperienceId = 'retail' | 'restaurant' | 'school' | 'clinic' | 'sports' | 'realestate' | 'services' | 'chatbot';
type PageId = string;
type ChatMessage = { from: 'bot' | 'visitor'; text: string };

type Page = { id: PageId; ar: string; en: string; icon: typeof LayoutDashboard };
type Experience = {
  id: ExperienceId;
  ar: string;
  en: string;
  descriptionAr: string;
  descriptionEn: string;
  image: string;
  pages: Page[];
};

const page = (id: string, ar: string, en: string, icon: typeof LayoutDashboard): Page => ({ id, ar, en, icon });

const experiences: Experience[] = [
  {
    id: 'retail', ar: 'متجر وتجزئة', en: 'Retail & commerce',
    descriptionAr: 'رحلة المتجر والبيع والمخزون في مساحة واحدة.', descriptionEn: 'Storefront, sales, and inventory in one connected space.',
    image: retailImage,
    pages: [
      page('home', 'نظرة عامة', 'Overview', LayoutDashboard), page('store', 'المتجر', 'Storefront', Store),
      page('product', 'تفاصيل المنتج', 'Product detail', Package), page('cart', 'السلة', 'Cart', ShoppingCart),
      page('orders', 'الطلبات', 'Orders', ClipboardList), page('pos', 'نقطة البيع', 'Point of sale', Smartphone),
      page('inventory', 'المخزون والمستودع', 'Inventory & warehouse', PackageCheck), page('reports', 'التقارير', 'Reports', BarChart3),
    ],
  },
  {
    id: 'restaurant', ar: 'مطعم وطلباته', en: 'Restaurant',
    descriptionAr: 'من قائمة QR إلى المطبخ والتوصيل.', descriptionEn: 'From a QR menu to kitchen and delivery operations.',
    image: restaurantImage,
    pages: [
      page('home', 'نظرة عامة', 'Overview', LayoutDashboard), page('menu', 'قائمة الطعام', 'Menu', Utensils),
      page('order', 'تفاصيل الطلب', 'Order detail', ClipboardList), page('qr', 'رمز QR', 'QR menu', Smartphone),
      page('kitchen', 'شاشة المطبخ', 'Kitchen display', ChefHat), page('delivery', 'التوصيل', 'Delivery', Truck),
      page('reports', 'تقارير المطعم', 'Restaurant reports', BarChart3),
    ],
  },
  {
    id: 'school', ar: 'مدرسة وتعليم', en: 'School & education',
    descriptionAr: 'بوابة الطالب ولوحة المعلم والإدارة.', descriptionEn: 'Student portal, teacher workspace, and administration.',
    image: schoolImage,
    pages: [
      page('home', 'نظرة عامة', 'Overview', LayoutDashboard), page('portal', 'بوابة الطالب', 'Student portal', Home),
      page('attendance', 'الحضور', 'Attendance', Check), page('staff', 'لوحة الفريق', 'Staff workspace', UsersRound),
      page('messages', 'الرسائل', 'Messages', Bell), page('reports', 'تقارير المدرسة', 'School reports', BarChart3),
    ],
  },
  {
    id: 'clinic', ar: 'عيادة', en: 'Clinic',
    descriptionAr: 'حجز ومتابعة المواعيد ومساحة الفريق.', descriptionEn: 'Appointments, patient journey, and staff workspace.',
    image: clinicImage,
    pages: [
      page('home', 'نظرة عامة', 'Overview', LayoutDashboard), page('booking', 'حجز موعد', 'Book appointment', CalendarDays),
      page('patient', 'رحلة المراجع', 'Patient journey', ClipboardList), page('staff', 'لوحة الفريق', 'Staff workspace', UsersRound),
      page('messages', 'التذكيرات', 'Reminders', Bell), page('reports', 'تقارير العيادة', 'Clinic reports', BarChart3),
    ],
  },
  {
    id: 'sports', ar: 'ملاعب وبطولات', en: 'Sports & venues',
    descriptionAr: 'حجز الملاعب والعضويات وإدارة الجدول.', descriptionEn: 'Court booking, memberships, and schedule operations.',
    image: sportsImage,
    pages: [
      page('home', 'نظرة عامة', 'Overview', LayoutDashboard), page('booking', 'حجز ملعب', 'Book a court', CalendarDays),
      page('calendar', 'الجدول', 'Schedule', Clock3), page('members', 'الأعضاء', 'Members', UsersRound),
      page('messages', 'التنبيهات', 'Notifications', Bell), page('reports', 'تقارير الحجوزات', 'Booking reports', BarChart3),
    ],
  },
  {
    id: 'realestate', ar: 'عقارات', en: 'Real estate',
    descriptionAr: 'اكتشاف العقارات وإدارة طلبات المعاينة.', descriptionEn: 'Property discovery and viewing-request management.',
    image: ecosystemImage,
    pages: [
      page('home', 'نظرة عامة', 'Overview', LayoutDashboard), page('listings', 'العروض', 'Listings', Home),
      page('property', 'تفاصيل العقار', 'Property detail', Search), page('leads', 'طلبات المعاينة', 'Viewing requests', UsersRound),
      page('messages', 'الرسائل', 'Messages', MessageCircle), page('reports', 'تقارير العقارات', 'Property reports', BarChart3),
    ],
  },
  {
    id: 'services', ar: 'الخدمات والتوصيل', en: 'Services & delivery',
    descriptionAr: 'طلب خدمة وإسنادها وتتبعها حتى الإغلاق.', descriptionEn: 'Request, dispatch, and track a service to completion.',
    image: ecosystemImage,
    pages: [
      page('home', 'نظرة عامة', 'Overview', LayoutDashboard), page('request', 'طلب خدمة', 'Service request', ClipboardList),
      page('dispatch', 'الإسناد', 'Dispatch', Truck), page('team', 'الفريق والفروع', 'Team & branches', UsersRound),
      page('tracking', 'التتبع', 'Live tracking', MapPinned), page('reports', 'تقارير التوصيل', 'Delivery reports', BarChart3),
    ],
  },
  {
    id: 'chatbot', ar: 'مساعد المحادثة', en: 'Customer chatbot',
    descriptionAr: 'محادثة وأسئلة شائعة وتحويل للفريق وتهيئة الردود.', descriptionEn: 'Conversation, FAQs, team handoff, and response setup.',
    image: ecosystemImage,
    pages: [
      page('home', 'نظرة عامة', 'Overview', LayoutDashboard), page('conversation', 'المحادثة', 'Conversation', MessageCircle),
      page('faq', 'الأسئلة الشائعة', 'FAQs', Bell), page('handoff', 'تحويل للفريق', 'Team handoff', UsersRound),
      page('settings', 'تهيئة الردود', 'Response setup', Settings2), page('reports', 'تقارير المساعد', 'Assistant reports', BarChart3),
    ],
  },
];

const productCards = [
  { ar: 'منتج تجريبي 01', en: 'Demo product 01', price: '24.00' },
  { ar: 'منتج تجريبي 02', en: 'Demo product 02', price: '39.00' },
  { ar: 'منتج تجريبي 03', en: 'Demo product 03', price: '58.00' },
];

function DemoNotice({ lang }: { lang: Language }) {
  return <div className="flex items-start gap-3 border-s-2 border-accent bg-accent/5 px-4 py-3 text-xs leading-5 text-muted-foreground">
    <Spark className="mt-0.5 size-4 shrink-0 text-accent" />
    <span>{lang === 'ar' ? 'نموذج توضيحي: البيانات محلية ولا تحفظ أو ترسل إلى خدمة خارجية.' : 'Interactive demo: data is local and is not saved or sent to an external service.'}</span>
  </div>;
}

function Spark({ className }: { className?: string }) {
  return <span className={className}>✦</span>;
}

function Stat({ label, value, detail, accent = false }: { label: string; value: string; detail: string; accent?: boolean }) {
  return <div className={`border p-4 ${accent ? 'border-accent/40 bg-accent/5' : 'bg-background'}`}><p className="text-xs text-muted-foreground">{label}</p><p className="mt-2 text-2xl font-extrabold tracking-tight">{value}</p><p className="mt-1 text-xs text-muted-foreground">{detail}</p></div>;
}

function Panel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`border bg-background p-5 shadow-sm ${className}`}>{children}</div>;
}

function ReportPage({ lang, experience, period, setPeriod, onExport }: { lang: Language; experience: Experience; period: string; setPeriod: (value: string) => void; onExport: () => void }) {
  const reportTitles: Record<ExperienceId, [string, string]> = {
    retail: ['مبيعات المتجر ونقطة البيع', 'Store & POS sales'], restaurant: ['المبيعات وتدفق المطبخ', 'Sales & kitchen flow'],
    school: ['الحضور والتفاعل الدراسي', 'Attendance & learning activity'], clinic: ['المواعيد وحركة العيادة', 'Appointments & clinic flow'],
    sports: ['الحجوزات واستخدام الملاعب', 'Bookings & court usage'], realestate: ['العروض وطلبات المعاينة', 'Listings & viewing requests'],
    services: ['طلبات الخدمة والتوصيل', 'Service & delivery requests'], chatbot: ['محادثات المساعد والتحويلات', 'Conversations & handoffs'],
  };
  const [titleAr, titleEn] = reportTitles[experience.id];
  const bars = [42, 68, 55, 78, 62, 88, 72];
  return <div className="space-y-5">
    <div className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-start sm:justify-between">
      <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">{lang === 'ar' ? 'تقرير توضيحي' : 'Illustrative report'}</p><h2 className="mt-2 text-2xl font-extrabold">{lang === 'ar' ? titleAr : titleEn}</h2><p className="mt-2 text-sm text-muted-foreground">{lang === 'ar' ? 'مؤشرات وفلاتر وجداول قابلة للتخصيص حول احتياج النظام.' : 'Filters, indicators, and tables shaped around the system needs.'}</p></div>
      <div className="flex gap-2"><select value={period} onChange={(event) => setPeriod(event.target.value)} className="h-11 border bg-background px-3 text-sm"><option value="7">{lang === 'ar' ? 'آخر 7 أيام' : 'Last 7 days'}</option><option value="30">{lang === 'ar' ? 'آخر 30 يوماً' : 'Last 30 days'}</option><option value="90">{lang === 'ar' ? 'آخر 90 يوماً' : 'Last 90 days'}</option></select><Button variant="outline" onClick={onExport}><Download className="me-2 size-4" />{lang === 'ar' ? 'تصدير توضيحي' : 'Demo export'}</Button></div>
    </div>
    <DemoNotice lang={lang} />
    <div className="grid gap-3 sm:grid-cols-3"><Stat label={lang === 'ar' ? 'العنصر الرئيسي' : 'Primary signal'} value="128" detail={lang === 'ar' ? 'في الفترة المحددة' : 'In selected period'} accent /><Stat label={lang === 'ar' ? 'معدل الإتمام' : 'Completion rate'} value="74%" detail={lang === 'ar' ? 'مؤشر تجريبي' : 'Illustrative signal'} /><Stat label={lang === 'ar' ? 'بحاجة للمراجعة' : 'Needs review'} value="12" detail={lang === 'ar' ? 'عناصر مفتوحة' : 'Open items'} /></div>
    <Panel><div className="flex items-center justify-between"><div><p className="font-bold">{lang === 'ar' ? 'الاتجاه خلال الفترة' : 'Trend for selected period'}</p><p className="mt-1 text-xs text-muted-foreground">{lang === 'ar' ? 'رسم مبسط لشرح شكل التقرير' : 'A simplified chart showing the report shape'}</p></div><BarChart3 className="size-5 text-accent" /></div><div className="mt-7 flex h-40 items-end gap-2 border-b pb-0 sm:gap-4">{bars.map((height, index) => <div key={index} className="group flex flex-1 flex-col items-center gap-2"><div className="w-full max-w-10 rounded-t-sm bg-accent/70 transition-all group-hover:bg-accent" style={{ height: `${height}%` }} /><span className="text-[10px] text-muted-foreground">{index + 1}</span></div>)}</div></Panel>
    <Panel className="overflow-x-auto p-0"><div className="min-w-[560px]"><div className="grid grid-cols-4 border-b bg-muted/40 px-5 py-3 text-xs font-bold text-muted-foreground"><span>{lang === 'ar' ? 'الفترة' : 'Period'}</span><span>{lang === 'ar' ? 'العنصر' : 'Item'}</span><span>{lang === 'ar' ? 'الحالة' : 'Status'}</span><span>{lang === 'ar' ? 'القيمة' : 'Value'}</span></div>{[1, 2, 3].map((row) => <div key={row} className="grid grid-cols-4 border-b px-5 py-4 text-sm last:border-0"><span>{lang === 'ar' ? `اليوم ${row}` : `Day ${row}`}</span><span>{lang === 'ar' ? `${experience.ar} · سجل ${row}` : `${experience.en} · record ${row}`}</span><span><Badge variant={row === 2 ? 'outline' : 'secondary'}>{row === 2 ? (lang === 'ar' ? 'مراجعة' : 'Review') : (lang === 'ar' ? 'مكتمل' : 'Complete')}</Badge></span><span className="font-bold">{row * 24}</span></div>)}</div></Panel>
  </div>;
}

function Conversation({ lang, messages, input, setInput, send, transferred, setTransferred }: { lang: Language; messages: ChatMessage[]; input: string; setInput: (value: string) => void; send: (value?: string) => void; transferred: boolean; setTransferred: (value: boolean) => void }) {
  const prompts = lang === 'ar' ? ['ما الذي يمكن بناؤه؟', 'أحتاج نظام حجوزات', 'كيف يبدأ المشروع؟'] : ['What can you build?', 'I need a booking system', 'How does a project start?'];
  return <Panel className="mx-auto max-w-2xl overflow-hidden p-0"><div className="flex items-center justify-between bg-foreground px-5 py-4 text-background"><div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-full bg-accent text-white"><MessageCircle className="size-5" /></span><div><p className="font-bold">{lang === 'ar' ? 'مساعد webapp.ps' : 'webapp.ps assistant'}</p><p className="text-xs text-background/60">{lang === 'ar' ? 'نموذج توضيحي · غير متصل بخدمة خارجية' : 'Frontend demo · no external service'}</p></div></div><Badge className="border-background/20 bg-background/10 text-background">{transferred ? (lang === 'ar' ? 'تم التحويل' : 'Handed off') : (lang === 'ar' ? 'متاح' : 'Available')}</Badge></div><div className="min-h-64 space-y-3 bg-muted/20 p-5">{messages.map((message, index) => <div key={`${message.from}-${index}`} className={`flex ${message.from === 'visitor' ? 'justify-end' : ''}`}><p className={`max-w-[86%] rounded-2xl px-4 py-3 text-sm leading-6 ${message.from === 'visitor' ? 'rounded-ee-sm bg-accent text-white' : 'rounded-es-sm border bg-background'}`}>{message.text}</p></div>)}</div><div className="border-t p-4"><div className="mb-3 flex flex-wrap gap-2">{prompts.map((prompt) => <Button key={prompt} size="sm" variant="outline" className="rounded-full text-xs" onClick={() => send(prompt)}>{prompt}</Button>)}</div><form className="flex gap-2" onSubmit={(event) => { event.preventDefault(); send(); }}><input value={input} onChange={(event) => setInput(event.target.value)} aria-label={lang === 'ar' ? 'رسالتك' : 'Your message'} placeholder={lang === 'ar' ? 'اكتب رسالة تجريبية...' : 'Write a demo message...'} className="h-12 min-w-0 flex-1 rounded-xl border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-accent" /><Button type="submit" size="icon" aria-label={lang === 'ar' ? 'إرسال' : 'Send'}><Send className="size-4" /></Button></form><div className="mt-3 flex justify-center"><Button variant="ghost" size="sm" onClick={() => setTransferred(!transferred)}><UsersRound className="me-2 size-4" />{transferred ? (lang === 'ar' ? 'إعادة المحادثة للمساعد' : 'Return to assistant') : (lang === 'ar' ? 'تحويل للفريق' : 'Hand off to team')}</Button></div></div></Panel>;
}

function PageHeader({ lang, title, description }: { lang: Language; title: string; description: string }) {
  return <div className="border-b pb-5"><p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">{lang === 'ar' ? 'مساحة المنتج' : 'Product space'}</p><h2 className="mt-2 text-2xl font-extrabold">{title}</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{description}</p></div>;
}

function Overview({ lang, experience, goTo }: { lang: Language; experience: Experience; goTo: (page: string) => void }) {
  const primary = experience.id === 'retail' ? ['store', 'orders', 'inventory'] : experience.id === 'restaurant' ? ['menu', 'kitchen', 'delivery'] : experience.id === 'chatbot' ? ['conversation', 'faq', 'settings'] : ['booking', 'staff', 'reports'];
  const labels = primary.map((id) => experience.pages.find((item) => item.id === id)).filter(Boolean) as Page[];
  return <div className="space-y-5"><div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]"><div className="relative min-h-64 overflow-hidden bg-foreground p-6 text-background md:p-8"><img src={experience.image} alt="" className="absolute inset-0 size-full object-cover opacity-25 mix-blend-screen" /><div className="relative max-w-lg"><Badge className="border-background/20 bg-background/10 text-background">{lang === 'ar' ? 'منتج قابل للبناء' : 'Buildable product'}</Badge><h2 className="mt-5 text-3xl font-extrabold">{lang === 'ar' ? `هذه مساحة ${experience.ar}` : `This is a ${experience.en} space`}</h2><p className="mt-4 leading-7 text-background/70">{lang === 'ar' ? 'استكشف الواجهة التي يراها العميل، مساحة الفريق، والتقارير التي تساعد الإدارة على اتخاذ قرار واضح.' : 'Explore the customer interface, team workspace, and reports that help an admin make clear decisions.'}</p></div></div><Panel><p className="text-sm font-bold">{lang === 'ar' ? 'رحلة العمل' : 'Workflow map'}</p><div className="mt-5 space-y-3">{['01', '02', '03'].map((step, index) => <div key={step} className="flex items-center gap-3 border-b pb-3 last:border-0 last:pb-0"><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">{step}</span><span className="text-sm font-semibold">{(lang === 'ar' ? ['واجهة العميل', 'مساحة الموظف', 'قرار الإدارة'] : ['Customer interface', 'Team workspace', 'Admin decision'])[index]}</span></div>)}</div></Panel></div><DemoNotice lang={lang} /><div className="grid gap-3 sm:grid-cols-3"><Stat label={lang === 'ar' ? 'عناصر اليوم' : 'Today items'} value="24" detail={lang === 'ar' ? 'بيانات تجريبية' : 'Demo data'} accent /><Stat label={lang === 'ar' ? 'تحتاج متابعة' : 'Needs attention'} value="06" detail={lang === 'ar' ? 'حالات مفتوحة' : 'Open states'} /><Stat label={lang === 'ar' ? 'حالة النظام' : 'System state'} value={lang === 'ar' ? 'جاهز' : 'Ready'} detail={lang === 'ar' ? 'واجهة توضيحية' : 'Illustrative UI'} /></div><div><div className="mb-3 flex items-center justify-between"><h3 className="font-bold">{lang === 'ar' ? 'ابدأ من مسار' : 'Start with a workflow'}</h3><span className="text-xs text-muted-foreground">{lang === 'ar' ? 'تنقل داخلي' : 'Internal navigation'}</span></div><div className="grid gap-3 sm:grid-cols-3">{labels.map((item) => { const Icon = item.icon; return <button type="button" key={item.id} onClick={() => goTo(item.id)} className="group border bg-background p-4 text-start transition hover:-translate-y-0.5 hover:border-accent hover:shadow-md"><Icon className="size-5 text-accent" /><p className="mt-4 font-bold">{lang === 'ar' ? item.ar : item.en}</p><p className="mt-1 text-xs text-muted-foreground">{lang === 'ar' ? 'فتح الصفحة' : 'Open page'} <ArrowLeft className="ms-1 inline size-3 transition-transform group-hover:-translate-x-1 rtl:rotate-180" /></p></button>; })}</div></div></div>;
}

function CommercePage({ lang, pageId, cart, setCart, stock, setStock, onAction }: { lang: Language; pageId: string; cart: number; setCart: (value: number) => void; stock: number; setStock: (value: number) => void; onAction: (text: string) => void }) {
  if (pageId === 'store' || pageId === 'product') return <div className="space-y-5"><PageHeader lang={lang} title={lang === 'ar' ? (pageId === 'store' ? 'متجر واضح للعميل' : 'تفاصيل المنتج') : (pageId === 'store' ? 'A clear customer storefront' : 'Product detail')} description={lang === 'ar' ? 'واجهة متجر تجريبية توضّح التصفح والاختيار والإضافة للسلة.' : 'A storefront example showing browsing, selection, and adding to cart.'} /><div className="grid gap-4 sm:grid-cols-3">{productCards.map((item, index) => <Panel key={item.en} className="p-3"><img src={retailImage} alt="" className="aspect-[4/3] w-full object-cover" /><p className="mt-3 font-bold">{lang === 'ar' ? item.ar : item.en}</p><p className="mt-1 text-sm text-muted-foreground">${item.price}</p><Button className="mt-4 w-full" variant={index === 1 ? 'default' : 'outline'} onClick={() => { setCart(cart + 1); onAction(lang === 'ar' ? 'تمت إضافة المنتج إلى السلة' : 'Product added to cart'); }}><Plus className="me-2 size-4" />{lang === 'ar' ? 'أضف للسلة' : 'Add to cart'}</Button></Panel>)}</div><div className="flex items-center justify-between border-s-2 border-accent bg-muted/50 p-4 text-sm"><span>{lang === 'ar' ? `السلة تحتوي على ${cart} عنصر` : `Cart contains ${cart} item(s)`}</span><ShoppingCart className="size-5 text-accent" /></div></div>;
  if (pageId === 'cart') return <div className="space-y-5"><PageHeader lang={lang} title={lang === 'ar' ? 'سلة قابلة للتعديل' : 'An editable cart'} description={lang === 'ar' ? 'حالة فارغة وحالة ممتلئة في نفس المسار.' : 'Empty and filled states are visible in the same flow.'} />{cart === 0 ? <Panel className="py-14 text-center"><ShoppingCart className="mx-auto size-10 text-muted-foreground" /><p className="mt-4 font-bold">{lang === 'ar' ? 'السلة فارغة في النموذج' : 'The demo cart is empty'}</p><Button className="mt-4" onClick={() => setCart(1)}>{lang === 'ar' ? 'إضافة عنصر تجريبي' : 'Add a demo item'}</Button></Panel> : <Panel><div className="flex items-center justify-between gap-4"><div><p className="font-bold">{lang === 'ar' ? 'منتج تجريبي 01' : 'Demo product 01'}</p><p className="mt-1 text-sm text-muted-foreground">$24.00 · {cart} {lang === 'ar' ? 'عنصر' : 'item(s)'}</p></div><Button variant="outline" onClick={() => setCart(0)}><Trash2 className="me-2 size-4" />{lang === 'ar' ? 'حذف' : 'Delete'}</Button></div><Button className="mt-6 w-full" onClick={() => onAction(lang === 'ar' ? 'تم إنشاء طلب توضيحي' : 'Illustrative order created')}>{lang === 'ar' ? 'إتمام الطلب' : 'Place demo order'}</Button></Panel>}</div>;
  if (pageId === 'orders') return <div className="space-y-5"><PageHeader lang={lang} title={lang === 'ar' ? 'لوحة الطلبات' : 'Order workspace'} description={lang === 'ar' ? 'تتبّع الطلب من الاستلام إلى التسليم مع حالات واضحة.' : 'Follow an order from intake to delivery with visible states.'} /><div className="grid gap-4 md:grid-cols-2"><Panel><div className="flex items-center justify-between"><div><p className="font-bold">#104 · {lang === 'ar' ? 'طلب تجريبي' : 'Demo order'}</p><p className="mt-1 text-sm text-muted-foreground">{lang === 'ar' ? 'طلب جديد · يحتاج مراجعة' : 'New order · needs review'}</p></div><Badge>{lang === 'ar' ? 'قيد المراجعة' : 'Review'}</Badge></div><div className="mt-5 flex flex-wrap gap-2">{(lang === 'ar' ? ['جديد', 'قيد التجهيز', 'تم الشحن', 'تم التسليم'] : ['New', 'Preparing', 'Shipped', 'Delivered']).map((status) => <Button key={status} size="sm" variant="outline" onClick={() => onAction(status)}>{status}</Button>)}</div></Panel><div className="grid gap-3 sm:grid-cols-3 md:grid-cols-1"><Stat label={lang === 'ar' ? 'طلبات اليوم' : 'Today'} value="128" detail={lang === 'ar' ? 'توضيحي' : 'Illustrative'} /><Stat label={lang === 'ar' ? 'قيد التنفيذ' : 'In progress'} value="24" detail={lang === 'ar' ? 'حالة مفتوحة' : 'Open state'} /></div></div></div>;
  if (pageId === 'pos') return <div className="space-y-5"><PageHeader lang={lang} title={lang === 'ar' ? 'نقطة البيع' : 'Point of sale'} description={lang === 'ar' ? 'مساحة سريعة للموظف مع تحديث واضح للإجمالي.' : 'A fast staff workspace with a visible running total.'} /><Panel className="mx-auto max-w-md"><div className="flex items-center gap-4"><img src={retailImage} alt="" className="size-20 object-cover" /><div><p className="font-bold">{lang === 'ar' ? 'منتج تجريبي' : 'Demo product'}</p><p className="text-sm text-muted-foreground">$24.00</p></div></div><div className="my-5 flex items-center justify-between border-y py-4"><span>{lang === 'ar' ? 'الكمية' : 'Quantity'}</span><div className="flex items-center gap-3"><Button size="icon" variant="outline" onClick={() => setCart(Math.max(0, cart - 1))}><Minus className="size-4" /></Button><strong>{cart}</strong><Button size="icon" variant="outline" onClick={() => setCart(cart + 1)}><Plus className="size-4" /></Button></div></div><div className="flex justify-between text-lg font-bold"><span>{lang === 'ar' ? 'الإجمالي' : 'Total'}</span><span>${(cart * 24).toFixed(2)}</span></div><Button className="mt-5 w-full" onClick={() => onAction(lang === 'ar' ? 'تم تسجيل البيع في النموذج' : 'Demo sale recorded')}>{lang === 'ar' ? 'إتمام البيع' : 'Complete sale'}</Button></Panel></div>;
  if (pageId === 'inventory') return <div className="space-y-5"><PageHeader lang={lang} title={lang === 'ar' ? 'المخزون والمستودع' : 'Inventory & warehouse'} description={lang === 'ar' ? 'استلام توريد أو إخراج عنصر مع تنبيه عند انخفاض المخزون.' : 'Receive stock or dispatch an item, with a low-stock signal.'} /><div className="grid gap-5 md:grid-cols-[1.1fr_.9fr]"><Panel><div className="flex items-center justify-between"><div><p className="font-bold">{lang === 'ar' ? 'رف تجريبي · A-03' : 'Demo shelf · A-03'}</p><p className="mt-1 text-sm text-muted-foreground">{lang === 'ar' ? 'الحد الأدنى 20 قطعة' : 'Minimum level: 20 units'}</p></div><Badge variant={stock <= 20 ? 'destructive' : 'secondary'}>{stock} {lang === 'ar' ? 'قطعة' : 'units'}</Badge></div><div className="mt-5 h-3 overflow-hidden rounded-full bg-muted"><div className={`h-full transition-all ${stock <= 20 ? 'bg-red-500' : 'bg-accent'}`} style={{ width: `${Math.min(100, stock)}%` }} /></div><div className="mt-6 flex flex-wrap gap-2"><Button variant="outline" onClick={() => { setStock(Math.max(0, stock - 1)); onAction(lang === 'ar' ? 'تم إخراج قطعة للطلب' : 'Item dispatched'); }}><Minus className="me-2 size-4" />{lang === 'ar' ? 'إخراج' : 'Dispatch'}</Button><Button onClick={() => { setStock(stock + 12); onAction(lang === 'ar' ? 'تم استلام توريد' : 'Stock received'); }}><Plus className="me-2 size-4" />{lang === 'ar' ? 'استلام توريد' : 'Receive'}</Button></div></Panel><Panel><p className="font-bold">{lang === 'ar' ? 'آخر الحركات' : 'Recent activity'}</p><div className="mt-5 space-y-4 text-sm"><div className="flex justify-between border-b pb-3"><span>{lang === 'ar' ? 'طلب تجريبي · خرج من الرف' : 'Demo order · picked'}</span><strong className="text-accent">−1</strong></div><div className="flex justify-between"><span>{lang === 'ar' ? 'توريد تجريبي · تم الاستلام' : 'Demo delivery · received'}</span><strong className="text-green-600">+12</strong></div></div></Panel></div></div>;
  return null;
}

function BookingPage({ lang, experience, selectedTime, setSelectedTime, onAction }: { lang: Language; experience: Experience; selectedTime: string | null; setSelectedTime: (value: string) => void; onAction: (text: string) => void }) {
  const times = ['09:00', '10:00', '11:00', '13:00', '15:00', '16:00'];
  const isClinic = experience.id === 'clinic';
  return <div className="space-y-5"><PageHeader lang={lang} title={lang === 'ar' ? (isClinic ? 'حجز موعد العيادة' : 'حجز ملعب') : (isClinic ? 'Book a clinic appointment' : 'Book a court')} description={lang === 'ar' ? 'اختيار موعد وتأكيده في مسار واضح للعميل.' : 'A clear customer flow to choose and confirm a time.'} /><div className="grid gap-5 md:grid-cols-[.8fr_1.2fr]"><Panel><img src={isClinic ? clinicImage : sportsImage} alt="" className="aspect-[4/3] w-full object-cover" /><p className="mt-4 font-bold">{lang === 'ar' ? (isClinic ? 'موعد تجريبي · عيادة عامة' : 'ملعب تجريبي · ساعة واحدة') : (isClinic ? 'Demo appointment · General clinic' : 'Demo court · One hour')}</p><p className="mt-1 text-sm text-muted-foreground">{lang === 'ar' ? 'السبت · نموذج توضيحي' : 'Saturday · illustrative demo'}</p></Panel><Panel><div className="flex items-center justify-between"><div><p className="font-bold">{lang === 'ar' ? 'الأوقات المتاحة' : 'Available times'}</p><p className="mt-1 text-sm text-muted-foreground">{lang === 'ar' ? 'اضغط لاختيار وقت' : 'Select a time'}</p></div><CalendarDays className="size-5 text-accent" /></div><div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">{times.map((time) => <Button key={time} variant={selectedTime === time ? 'default' : 'outline'} onClick={() => setSelectedTime(time)}>{time}</Button>)}</div>{selectedTime && <div className="mt-5 flex items-center gap-2 border-s-2 border-accent bg-muted p-4 text-sm"><Check className="size-4 text-accent" />{lang === 'ar' ? `تم تثبيت ${selectedTime} في النموذج.` : `${selectedTime} is reserved in this demo.`}</div>}<Button className="mt-5 w-full" disabled={!selectedTime} onClick={() => onAction(lang === 'ar' ? 'تم تأكيد الحجز توضيحياً' : 'Illustrative booking confirmed')}>{lang === 'ar' ? 'تأكيد الحجز' : 'Confirm booking'}</Button></Panel></div></div>;
}

function ChatbotPage({ lang, pageId, messages, input, setInput, send, transferred, setTransferred, onAction }: { lang: Language; pageId: string; messages: ChatMessage[]; input: string; setInput: (value: string) => void; send: (value?: string) => void; transferred: boolean; setTransferred: (value: boolean) => void; onAction: (text: string) => void }) {
  if (pageId === 'conversation') return <div className="space-y-5"><PageHeader lang={lang} title={lang === 'ar' ? 'محادثة ذات سياق' : 'Context-aware conversation'} description={lang === 'ar' ? 'أسئلة سريعة ورسائل وردود قابلة للتحويل للفريق.' : 'Quick prompts, messages, and a clear team handoff.'} /><Conversation lang={lang} messages={messages} input={input} setInput={setInput} send={send} transferred={transferred} setTransferred={setTransferred} /></div>;
  if (pageId === 'faq') return <div className="space-y-5"><PageHeader lang={lang} title={lang === 'ar' ? 'الأسئلة الشائعة' : 'Frequently asked questions'} description={lang === 'ar' ? 'محتوى يمكن ترتيبه ليصل العميل إلى الإجابة قبل التحويل.' : 'Organized content that answers visitors before a handoff.'} /><div className="grid gap-3">{(lang === 'ar' ? ['ما الخدمات التي يمكن بناؤها؟', 'هل يمكن تخصيص النظام؟', 'كيف تبدأ مرحلة الاكتشاف؟'] : ['What can be built?', 'Can the system be customized?', 'How does discovery start?']).map((question) => <details key={question} className="group border bg-background p-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold"><span>{question}</span><Plus className="size-4 transition group-open:rotate-45" /></summary><p className="mt-4 border-t pt-4 text-sm leading-7 text-muted-foreground">{lang === 'ar' ? 'إجابة تجريبية قابلة للتحرير توضّح كيف يمكن أن تظهر المعلومات داخل المساعد.' : 'An editable demo answer showing how information can appear inside the assistant.'}</p></details>)}</div></div>;
  if (pageId === 'handoff') return <div className="space-y-5"><PageHeader lang={lang} title={lang === 'ar' ? 'تحويل المحادثة للفريق' : 'Team handoff'} description={lang === 'ar' ? 'حالة واضحة قبل التحويل وبعده مع تنبيه أن الإرسال غير فعلي.' : 'A clear before-and-after state, with no real message being sent.'} /><Panel><div className="flex items-center justify-between gap-4"><div><p className="font-bold">{lang === 'ar' ? 'محادثة تجريبية #07' : 'Demo conversation #07'}</p><p className="mt-1 text-sm text-muted-foreground">{transferred ? (lang === 'ar' ? 'تم تحويلها إلى الفريق' : 'Handed off to team') : (lang === 'ar' ? 'بانتظار قرار الموظف' : 'Waiting for staff decision')}</p></div><Badge variant={transferred ? 'secondary' : 'outline'}>{transferred ? (lang === 'ar' ? 'محولة' : 'Handed off') : (lang === 'ar' ? 'مفتوحة' : 'Open')}</Badge></div><Button className="mt-6" onClick={() => { setTransferred(!transferred); onAction(transferred ? (lang === 'ar' ? 'أعيدت للمساعد' : 'Returned to assistant') : (lang === 'ar' ? 'تم التحويل في النموذج' : 'Handed off in demo')); }}>{transferred ? (lang === 'ar' ? 'إعادة للمساعد' : 'Return to assistant') : (lang === 'ar' ? 'تحويل للفريق' : 'Hand off to team')}</Button></Panel></div>;
  if (pageId === 'settings') return <div className="space-y-5"><PageHeader lang={lang} title={lang === 'ar' ? 'تهيئة الردود' : 'Response setup'} description={lang === 'ar' ? 'تصور عام لمصادر الردود واللغة وقواعد التحويل.' : 'A general setup for response sources, tone, and handoff rules.'} /><div className="grid gap-3">{(lang === 'ar' ? ['الرد على الأسئلة الشائعة', 'اقتراح صفحة مناسبة', 'جمع تفاصيل الطلب', 'إتاحة التحويل للفريق'] : ['Answer common questions', 'Suggest a relevant page', 'Collect request details', 'Allow team handoff']).map((label, index) => <label key={label} className="flex items-center justify-between gap-4 border bg-background p-5"><span><span className="block font-bold">{label}</span><span className="mt-1 block text-xs text-muted-foreground">{lang === 'ar' ? 'إعداد محلي توضيحي' : 'Local illustrative setting'}</span></span><input type="checkbox" defaultChecked={index !== 2} className="size-5 accent-[hsl(var(--accent))]" /></label>)}</div><DemoNotice lang={lang} /></div>;
  return null;
}

function GenericPage({ lang, experience, pageId, selectedTime, setSelectedTime, onAction, goTo }: { lang: Language; experience: Experience; pageId: string; selectedTime: string | null; setSelectedTime: (value: string) => void; onAction: (text: string) => void; goTo: (page: string) => void }) {
  const [adminState, setAdminState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const demonstrateState = (result: 'success' | 'error') => {
    setAdminState('loading');
    window.setTimeout(() => setAdminState(result), 500);
  };
  const titles: Record<string, [string, string]> = {
    portal: ['بوابة العميل / الطالب', 'Customer / student portal'], attendance: ['سجل الحضور', 'Attendance workspace'], staff: ['لوحة الفريق', 'Staff workspace'], messages: ['مركز الرسائل والتنبيهات', 'Messages & notifications'],
    menu: ['قائمة الطعام', 'Digital menu'], order: ['تفاصيل الطلب', 'Order detail'], qr: ['قائمة QR', 'QR menu'], kitchen: ['شاشة المطبخ', 'Kitchen display'], delivery: ['مساحة التوصيل', 'Delivery workspace'],
    listings: ['العروض العقارية', 'Property listings'], property: ['تفاصيل العقار', 'Property detail'], leads: ['طلبات المعاينة', 'Viewing requests'], request: ['طلب خدمة', 'Service request'], dispatch: ['إسناد الطلبات', 'Dispatch workspace'], team: ['الفريق والفروع', 'Team & branches'], tracking: ['تتبع الطلب', 'Live tracking'], calendar: ['جدول الحجوزات', 'Booking schedule'], members: ['الأعضاء', 'Members'],
  };
  const [ar, en] = titles[pageId] ?? [experience.ar, experience.en];
  if (['booking'].includes(pageId)) return <BookingPage lang={lang} experience={experience} selectedTime={selectedTime} setSelectedTime={setSelectedTime} onAction={onAction} />;
  const image = experience.id === 'restaurant' ? restaurantImage : experience.id === 'school' ? schoolImage : experience.id === 'clinic' ? clinicImage : experience.id === 'sports' ? sportsImage : experience.image;
  const isEmpty = pageId === 'leads';
  return <div className="space-y-5"><PageHeader lang={lang} title={lang === 'ar' ? ar : en} description={lang === 'ar' ? 'واجهة قابلة للتخصيص توضّح رحلة العميل ومساحة الموظف وحالات الإدارة.' : 'A customizable interface showing customer flow, staff workspace, and admin states.'} /><div className="grid gap-5 md:grid-cols-[.9fr_1.1fr]"><Panel className="overflow-hidden p-0"><img src={image} alt="" className="aspect-[16/9] w-full object-cover" /><div className="p-5"><Badge variant="outline">{lang === 'ar' ? 'واجهة العميل' : 'Customer view'}</Badge><h3 className="mt-3 text-xl font-bold">{lang === 'ar' ? 'رحلة بسيطة بخطوات واضحة' : 'A simple journey with clear steps'}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{lang === 'ar' ? 'تظهر المعلومات الأساسية أولاً، ثم ينتقل العميل إلى الإجراء المناسب دون تشتيت.' : 'The key information comes first, then the customer moves to the right action without distraction.'}</p><Button className="mt-5" onClick={() => onAction(lang === 'ar' ? 'تم تنفيذ الإجراء في النموذج' : 'Demo action completed')}>{lang === 'ar' ? 'جرّب الإجراء' : 'Try the action'} <ArrowRight className="ms-2 size-4" /></Button></div></Panel><Panel>{isEmpty ? <div className="flex min-h-64 flex-col items-center justify-center text-center"><UsersRound className="size-10 text-muted-foreground" /><h3 className="mt-4 font-bold">{lang === 'ar' ? 'لا توجد طلبات معاينة بعد' : 'No viewing requests yet'}</h3><p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{lang === 'ar' ? 'حالة فارغة مقصودة توضّح كيف يمكن أن تبدو الإدارة قبل وصول أول طلب.' : 'An intentional empty state showing what the admin sees before the first request arrives.'}</p><Button variant="outline" className="mt-5" onClick={() => onAction(lang === 'ar' ? 'تم إنشاء طلب تجريبي' : 'Demo request created')}>{lang === 'ar' ? 'إنشاء طلب تجريبي' : 'Create demo request'}</Button></div> : <><div className="flex items-center justify-between"><div><p className="font-bold">{lang === 'ar' ? 'مساحة الموظف والإدارة' : 'Staff & admin workspace'}</p><p className="mt-1 text-sm text-muted-foreground">{lang === 'ar' ? 'حالات تعديل وحذف ونجاح واضحة.' : 'Clear edit, delete, and success states.'}</p></div><Settings2 className="size-5 text-accent" /></div><div className="mt-5 space-y-3">{['01', '02', '03'].map((item, index) => <div key={item} className="flex items-center justify-between gap-3 border-b pb-3 last:border-0 last:pb-0"><div className="flex items-center gap-3"><span className="flex size-8 items-center justify-center rounded-full bg-muted text-xs font-bold">{item}</span><span className="text-sm">{lang === 'ar' ? `سجل توضيحي ${index + 1}` : `Illustrative record ${index + 1}`}</span></div><div className="flex gap-1"><Button size="icon" variant="ghost" aria-label={lang === 'ar' ? 'تعديل' : 'Edit'} onClick={() => { demonstrateState('success'); onAction(lang === 'ar' ? 'تم تفعيل التعديل' : 'Edit state enabled'); }}><Settings2 className="size-4" /></Button><Button size="icon" variant="ghost" aria-label={lang === 'ar' ? 'حذف' : 'Delete'} onClick={() => { demonstrateState('success'); onAction(lang === 'ar' ? 'تمت محاكاة الحذف' : 'Delete state simulated'); }}><Trash2 className="size-4 text-destructive" /></Button></div></div>)}</div></>}</Panel></div><Panel><div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-bold">{lang === 'ar' ? 'حالات العملية' : 'Operation states'}</p><p role="status" className={`mt-1 text-sm ${adminState === 'error' ? 'text-destructive' : adminState === 'success' ? 'text-green-700' : 'text-muted-foreground'}`}>{adminState === 'loading' ? (lang === 'ar' ? 'جارٍ تنفيذ عملية توضيحية...' : 'Running an illustrative operation...') : adminState === 'success' ? (lang === 'ar' ? 'تمت العملية بنجاح في النموذج.' : 'The operation succeeded in this demo.') : adminState === 'error' ? (lang === 'ar' ? 'مثال على حالة فشل قابلة للمراجعة.' : 'An example failure state ready for review.') : (lang === 'ar' ? 'جرّب حالات التحميل والنجاح والفشل.' : 'Try loading, success, and failure states.')}</p></div><div className="flex flex-wrap gap-2"><Button size="sm" variant="outline" onClick={() => demonstrateState('success')}>{lang === 'ar' ? 'تشغيل تحميل ونجاح' : 'Run loading + success'}</Button><Button size="sm" variant="outline" onClick={() => demonstrateState('error')}>{lang === 'ar' ? 'إظهار فشل' : 'Show failure'}</Button></div></div></Panel><div className="grid gap-3 sm:grid-cols-3"><Stat label={lang === 'ar' ? 'العنصر الرئيسي' : 'Primary item'} value="24" detail={lang === 'ar' ? 'توضيحي' : 'Illustrative'} accent /><Stat label={lang === 'ar' ? 'قيد المتابعة' : 'In progress'} value="06" detail={lang === 'ar' ? 'توضيحي' : 'Illustrative'} /><Stat label={lang === 'ar' ? 'آخر تحديث' : 'Last update'} value={lang === 'ar' ? 'الآن' : 'Now'} detail={lang === 'ar' ? 'حالة محلية' : 'Local state'} /></div>{pageId === 'tracking' && <div className="border-s-2 border-accent bg-accent/5 p-4 text-sm">{lang === 'ar' ? 'خريطة التتبع هنا تمثيلية فقط، ولا تتصل بسائق أو موقع فعلي.' : 'This tracking map is illustrative and does not connect to a driver or live location.'}</div>}</div>;
}

export default function DemoStudio() {
  const { lang, dir } = useI18n();
  const { toast } = useToast();
  const [activeExperience, setActiveExperience] = useState<ExperienceId | null>(null);
  const [activePage, setActivePage] = useState<PageId>('home');
  const [device, setDevice] = useState<Device>('desktop');
  const [cart, setCart] = useState(0);
  const [stock, setStock] = useState(84);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [reportPeriod, setReportPeriod] = useState('7');
  const [input, setInput] = useState('');
  const [transferred, setTransferred] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([{ from: 'bot', text: lang === 'ar' ? 'أهلاً، كيف يمكنني مساعدتك اليوم؟' : 'Hi, how can I help today?' }]);

  const experience = useMemo(() => experiences.find((item) => item.id === activeExperience) ?? null, [activeExperience]);
  const text = lang === 'ar' ? { title: 'مختبر المنتجات التفاعلي', subtitle: 'افتح نظاماً كاملاً، تنقّل بين واجهة العميل ومساحة الفريق والتقارير، ثم بدّل حجم العرض لترى الفكرة على كل شاشة.', count: 'تجارب مستقلة قابلة للتنقل', choose: 'اختر تجربة لفتح المنتج', back: 'العودة إلى مكتبة التجارب', reset: 'إعادة ضبط', demo: 'نموذج توضيحي', sizes: { desktop: 'مكتب', tablet: 'لوحي', mobile: 'هاتف' } } : { title: 'Interactive product lab', subtitle: 'Open a complete system, move between customer, team, and reporting views, then switch the preview size for every screen.', count: 'independent navigable experiences', choose: 'Choose an experience to open', back: 'Back to demo library', reset: 'Reset', demo: 'Interactive demo', sizes: { desktop: 'Desktop', tablet: 'Tablet', mobile: 'Mobile' } };
  useEffect(() => {
    setInput('');
    setTransferred(false);
    setMessages([{ from: 'bot', text: lang === 'ar' ? 'أهلاً، كيف يمكنني مساعدتك اليوم؟' : 'Hi, how can I help today?' }]);
  }, [lang]);
  const open = (id: ExperienceId) => { setActiveExperience(id); setActivePage('home'); setSelectedTime(null); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const action = (description: string) => toast({ title: lang === 'ar' ? 'تم تحديث النموذج' : 'Demo updated', description });
  const reset = () => { setCart(0); setStock(84); setSelectedTime(null); setReportPeriod('7'); setTransferred(false); setInput(''); setMessages([{ from: 'bot', text: lang === 'ar' ? 'أهلاً، كيف يمكنني مساعدتك اليوم؟' : 'Hi, how can I help today?' }]); action(lang === 'ar' ? 'يمكنك تجربة المسار من جديد.' : 'You can try the flow again.'); };
  const send = (value = input) => { const message = value.trim(); if (!message) return; const reply = lang === 'ar' ? (message.includes('حجز') || message.includes('موعد') ? 'يمكنني عرض الأوقات المتاحة وتثبيت الموعد في هذا النموذج.' : 'أستطيع إرشادك للصفحة المناسبة أو تحويل المحادثة إلى الفريق.') : (message.toLowerCase().includes('book') || message.toLowerCase().includes('appointment') ? 'I can show available times and reserve one in this demo.' : 'I can guide you to the right page or hand the conversation to your team.'); setMessages((current) => [...current, { from: 'visitor', text: message }, { from: 'bot', text: reply }]); setInput(''); };
  const renderPage = () => {
    if (!experience) return null;
    if (activePage === 'home') return <Overview lang={lang} experience={experience} goTo={setActivePage} />;
    if (activePage === 'reports') return <ReportPage lang={lang} experience={experience} period={reportPeriod} setPeriod={setReportPeriod} onExport={() => action(lang === 'ar' ? 'تم تجهيز ملف توضيحي للتصدير' : 'Illustrative export prepared')} />;
    if (experience.id === 'retail') return <CommercePage lang={lang} pageId={activePage} cart={cart} setCart={setCart} stock={stock} setStock={setStock} onAction={action} />;
    if (experience.id === 'chatbot') return <ChatbotPage lang={lang} pageId={activePage} messages={messages} input={input} setInput={setInput} send={send} transferred={transferred} setTransferred={setTransferred} onAction={action} />;
    return <GenericPage lang={lang} experience={experience} pageId={activePage} selectedTime={selectedTime} setSelectedTime={setSelectedTime} onAction={action} goTo={setActivePage} />;
  };

  return <div className="min-h-screen bg-background">
    <div className="container mx-auto px-4 pb-20 pt-10 md:px-6 md:pt-16">
      {!experience ? <><div className="mx-auto max-w-3xl text-center"><Badge variant="outline" className="border-accent/30 bg-accent/5 text-accent"><span className="pulse-dot me-2" />{text.demo}</Badge><h1 className="mt-5 text-4xl font-extrabold tracking-tight md:text-6xl">{text.title}</h1><p className="mt-5 text-lg leading-8 text-muted-foreground">{text.subtitle}</p></div><section className="mt-12 border-y border-border/70 py-10 md:mt-16"><div className="mb-7 flex items-end justify-between gap-4"><div><p className="text-sm font-bold text-accent">{experiences.length} {text.count}</p><h2 className="mt-2 text-2xl font-bold md:text-3xl">{text.choose}</h2></div><p className="hidden max-w-xs text-sm leading-6 text-muted-foreground md:block">{lang === 'ar' ? 'كل تجربة تحتوي على صفحات مستقلة ومسار عودة واضح. البيانات المعروضة محلية ومقصودة للشرح فقط.' : 'Every experience has internal pages and a clear return path. All displayed data is local and illustrative.'}</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{experiences.map((item) => <button type="button" key={item.id} onClick={() => open(item.id)} className="group overflow-hidden rounded-2xl border border-border/70 bg-card text-start shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent/70 hover:shadow-xl"><div className="relative aspect-[16/9] overflow-hidden"><img src={item.image} alt="" className="size-full object-cover transition duration-700 group-hover:scale-110" /><div className="absolute inset-0 bg-gradient-to-t from-[#101823]/85 via-transparent to-transparent" /><Badge className="absolute bottom-3 start-3 border-white/20 bg-background/85 text-foreground">{item.pages.length} {lang === 'ar' ? 'صفحات' : 'pages'}</Badge></div><div className="flex items-start justify-between gap-3 p-4"><div><h3 className="text-base font-bold">{lang === 'ar' ? item.ar : item.en}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{lang === 'ar' ? item.descriptionAr : item.descriptionEn}</p></div>{dir === 'rtl' ? <ArrowLeft className="mt-1 size-4 shrink-0 text-accent transition-transform group-hover:-translate-x-1" /> : <ArrowRight className="mt-1 size-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" />}</div></button>)}</div></section></> : <section><div className="mb-7 flex flex-col gap-4 border-b border-border/70 pb-6"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><Button variant="ghost" className="-ms-3 mb-2 gap-2 text-muted-foreground hover:text-foreground" onClick={() => setActiveExperience(null)}>{dir === 'rtl' ? <ArrowRight className="size-4" /> : <ArrowLeft className="size-4" />}{text.back}</Button><p className="text-sm font-bold text-accent">{text.demo}</p><h1 className="mt-1 text-3xl font-extrabold md:text-4xl">{lang === 'ar' ? experience.ar : experience.en}</h1></div><div className="flex gap-2 rounded-full border bg-card p-1">{(['desktop', 'tablet', 'mobile'] as Device[]).map((option) => <Button key={option} size="sm" variant={device === option ? 'default' : 'ghost'} className="rounded-full px-3" onClick={() => setDevice(option)}>{text.sizes[option]}</Button>)}</div></div><DemoNotice lang={lang} /></div><div className={`mx-auto w-full overflow-hidden rounded-[2rem] border border-border/80 bg-card shadow-2xl transition-all duration-500 ${device === 'mobile' ? 'max-w-[375px]' : device === 'tablet' ? 'max-w-[720px]' : 'max-w-none'}`}><div className="flex items-center justify-between border-b bg-muted/30 px-5 py-4"><div className="flex items-center gap-3"><div className="flex size-8 items-center justify-center rounded-lg bg-foreground text-background"><span className="font-bold">A</span><span className="text-accent">·</span></div><div><p className="text-sm font-bold">{lang === 'ar' ? experience.ar : experience.en}</p><p className="text-xs text-muted-foreground">{lang === 'ar' ? 'مساحة منتج تجريبية' : 'Illustrative product space'}</p></div></div><Button variant="ghost" size="icon" onClick={reset} aria-label={text.reset}><RotateCcw className="size-4" /></Button></div><div className="border-b bg-background px-3 py-3"><div className="flex gap-2 overflow-x-auto pb-1">{experience.pages.map((item) => { const Icon = item.icon; return <button type="button" key={item.id} onClick={() => setActivePage(item.id)} className={`flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-xs font-bold transition ${activePage === item.id ? 'bg-foreground text-background' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}><Icon className="size-3.5" />{lang === 'ar' ? item.ar : item.en}{item.id === 'cart' && <span className="rounded-full bg-accent px-1.5 text-[10px] text-white">{cart}</span>}</button>; })}</div></div><div className="min-h-[650px] p-5 sm:p-8">{renderPage()}</div></div></section>}
    </div>
  </div>;
}