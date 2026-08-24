import { Link, useLocation } from 'wouter';
import { Check, ChevronDown, CircleDot, ShieldCheck, Instagram } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import ecosystemImage from '@assets/generated_images/app-ps-ecosystem.png';
import { siteConfig } from '@/data/site-config';

const capabilityGroups = [
  {
    ar: 'الطلبات والحجوزات',
    en: 'Orders & bookings',
    itemsAr: ['سلة وطلبات', 'تقويم مواعيد', 'تتبع الحالات', 'إسناد للموظفين', 'إلغاء وإعادة جدولة'],
    itemsEn: ['Carts & orders', 'Booking calendar', 'Status tracking', 'Staff assignment', 'Cancellations & rescheduling'],
  },
  {
    ar: 'الإدارة والعمليات',
    en: 'Operations & administration',
    itemsAr: ['لوحة تحكم مخصصة', 'صلاحيات وأدوار', 'فروع متعددة', 'نقطة بيع للفروع والمتاجر', 'مخزون ومستودعات متصلة', 'إدارة محتوى ومنتجات', 'سجل نشاط'],
    itemsEn: ['Custom dashboard', 'Roles & permissions', 'Multiple branches', 'POS for shops and branches', 'Connected inventory & warehouse', 'Content & catalog management', 'Activity history'],
  },
  {
    ar: 'التواصل والمدفوعات',
    en: 'Communication & payments',
    itemsAr: ['قوالب واتساب قابلة للتخصيص', 'رسائل SMS والبريد الإلكتروني والإشعارات', 'تأكيدات الحجوزات والطلبات', 'تنبيهات تغيّر حالة الطلب', 'رسائل تلقائية أو يحددها المدير', 'فواتير وروابط دفع', 'تنبيهات المخزون'],
    itemsEn: ['Customizable WhatsApp templates', 'SMS, email, and push messages', 'Reservation and order confirmations', 'Order status change alerts', 'Automated or admin-defined messages', 'Invoices & payment links', 'Back-in-stock alerts'],
  },
  {
    ar: 'الذكاء الاصطناعي والتقارير',
    en: 'AI & reporting',
    itemsAr: ['تحسين صور المنتجات', 'اقتراح أوصاف وفئات', 'إدخال بيانات من جداول', 'ملخصات تقارير', 'بحث ومساعدة العملاء', 'مساعدات محادثة مخصصة'],
    itemsEn: ['Product-image enhancement', 'Descriptions & categories', 'Spreadsheet data entry', 'Report summaries', 'Search & support assistance', 'Custom customer chatbots'],
  },
];

const faq = [
  ['هل يمكنكم بناء نظام مخصص بالكامل؟', 'Can you build a completely custom system?', 'نعم. نبدأ بفهم طريقة العمل ونصمم المكونات والواجهات والتكاملات حولها، دون افتراض أن مشروعك يشبه مشروعاً آخر.', 'Yes. We start with your workflow and shape the components, interfaces, and integrations around it instead of assuming your business fits a template.'],
  ['هل يمكن ربط موقع وتطبيق ونقطة بيع ولوحة تحكم؟', 'Can a website, app, POS, and dashboard work together?', 'نعم. يمكن أن تشترك التجارب في نفس الطلبات والحجوزات والمنتجات والإشعارات وفق احتياجات المشروع.', 'Yes. These experiences can share orders, bookings, products, and notifications according to the project’s needs.'],
  ['هل يمكنني إدارة المحتوى بنفسي؟', 'Can I manage the content myself?', 'يمكن تصميم لوحة إدارة واضحة حسب ما تحتاج لتحديثه: المنتجات أو الحجوزات أو الموظفين أو الصفحات.', 'We can design a clear administration area around what you need to update: products, bookings, staff, or pages.'],
  ['هل يمكن إضافة واتساب وSMS والدفع الإلكتروني؟', 'Can you add WhatsApp, SMS, and online payments?', 'يمكن دراسة القنوات المناسبة وربطها حسب بلد النشاط ونوعه ومتطلبات المشروع. مزود الدفع المتاح يعتمد على البلد وطبيعة النشاط.', 'We can evaluate the right channels and connect them around your country, business type, and project needs. The available payment provider depends on the country and business requirements.'],
  ['هل تبنون مساعدين للمحادثة؟', 'Can you build chatbots?', 'نعم. يمكن بناء مساعد محادثة يجيب عن الأسئلة المتكررة، يوجّه العميل، يجمع الطلب أو الحجز، ويحيل المحادثة للفريق عند الحاجة.', 'Yes. We can build a chatbot that answers common questions, guides visitors, collects an order or booking, and hands the conversation to your team when needed.'],
  ['هل النماذج هنا مشاريع عملاء حقيقية؟', 'Are these real customer projects?', 'لا. التجارب المعروضة هنا نماذج توضيحية تشرح ما يمكن لـ webapp.ps بناؤه وتخصيصه.', 'No. The experiences here are concept demonstrations showing what webapp.ps can build and customize.'],
];

function PageHero({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  const { lang } = useI18n();
  return (
    <section className="relative overflow-hidden border-b bg-muted/40">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800b_1px,transparent_1px),linear-gradient(to_bottom,#8080800b_1px,transparent_1px)] bg-[size:30px_30px]" />
      <div className="container relative mx-auto px-4 py-20 md:px-6 md:py-28">
        <p className="mb-5 flex items-center gap-2 text-sm font-bold tracking-wide text-accent">
          <CircleDot className="size-4" /> {eyebrow}
        </p>
        <h1 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">{body}</p>
        <span className="mt-8 inline-flex rounded-full border bg-background px-3 py-1 text-xs font-bold text-muted-foreground">
          {lang === 'ar' ? 'نموذج توضيحي · قابل للتخصيص' : 'Interactive Demo · Fully customizable'}
        </span>
      </div>
    </section>
  );
}

export function Capabilities() {
  const { lang, dir } = useI18n();
  return (
    <div>
      <PageHero
        eyebrow={lang === 'ar' ? 'مكوّنات مرنة' : 'Flexible building blocks'}
        title={lang === 'ar' ? 'قدرات تختار منها ما يحتاجه عملك.' : 'Capabilities selected around the way you work.'}
        body={lang === 'ar' ? 'لا نبيع قائمة ميزات جامدة. نركّب الواجهات والعمليات والرسائل والتقارير في تجربة واضحة لعملائك وفريقك.' : 'We do not sell a fixed checklist. We combine interfaces, workflows, messaging, and reporting into a clear experience for customers and teams.'}
      />
      <section className="container mx-auto grid gap-5 px-4 py-16 md:grid-cols-2 md:px-6">
        {capabilityGroups.map((group, index) => (
          <details key={group.en} className="group border bg-card p-6 open:shadow-sm">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold">
              <span>{lang === 'ar' ? group.ar : group.en}</span>
              <ChevronDown className="size-5 transition-transform group-open:rotate-180" />
            </summary>
            <ul className="mt-6 grid gap-3 border-t pt-5 sm:grid-cols-2">
              {(lang === 'ar' ? group.itemsAr : group.itemsEn).map((item) => (
                <li className="flex items-start gap-2 text-sm text-muted-foreground" key={item}>
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" /> {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-muted-foreground">
              {index === 2
                ? lang === 'ar'
                  ? 'مزود الدفع المتاح يعتمد على البلد ونوع النشاط ومتطلبات المشروع.'
                  : 'The available payment provider depends on the customer’s country, business type, and project requirements.'
                : lang === 'ar'
                  ? 'هذه أمثلة على مكوّنات يمكن إضافتها عند ملاءمتها للمشروع.'
                  : 'These are examples of components that can be added where they fit the project.'}
            </p>
          </details>
        ))}
      </section>
      <section className="bg-foreground py-16 text-background">
        <div className="container mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 px-4 md:flex-row md:items-center md:px-6">
          <div><p className="text-accent">{lang === 'ar' ? 'فكرة مختلفة؟' : 'A different idea?'}</p><h2 className="mt-2 text-3xl font-bold">{lang === 'ar' ? 'نبنيها حسب طريقة عملك.' : 'We’ll build it around the way you work.'}</h2></div>
          <a href={siteConfig.social.instagramMessages} target="_blank" rel="noopener noreferrer"><Button className="bg-accent text-accent-foreground hover:bg-accent/90"><Instagram className="me-2 size-4" />{lang === 'ar' ? 'راسلنا على إنستغرام' : 'Message us on Instagram'}</Button></a>
        </div>
      </section>
    </div>
  );
}

export function HowWeWork() {
  const { lang } = useI18n();
  const steps = lang === 'ar'
    ? ['نفهم الفكرة وطريقة العمل', 'نحدد الصفحات والميزات والمستخدمين والتكاملات', 'نصمم التجربة واللغة البصرية', 'نطوّر الموقع أو التطبيق أو المنصة المتصلة', 'نختبر الأجهزة والتدفقات والحالات المختلفة', 'نطلق ونواصل تحسين المنتج']
    : ['Understand the idea and workflow', 'Define pages, features, users, and integrations', 'Design the experience and visual language', 'Develop the website, app, or connected platform', 'Test devices, flows, and edge cases', 'Launch and keep improving the product'];
  return <div>
    <PageHero eyebrow={lang === 'ar' ? 'طريقة العمل' : 'How we work'} title={lang === 'ar' ? 'مسار واضح من الفكرة إلى منتج يعمل.' : 'A clear path from an idea to a working product.'} body={lang === 'ar' ? 'كل مشروع يبدأ بأسئلة جيدة، ثم يتحول إلى قرارات واضحة وتجربة قابلة للنمو. لا نعد بوقت ثابت قبل فهم المشروع.' : 'Every project begins with good questions, then becomes clear decisions and an experience ready to grow. We do not promise a fixed timeline before understanding the work.'} />
    <section className="container mx-auto max-w-5xl px-4 py-16 md:px-6">
      <ol className="relative grid gap-5 before:absolute before:bottom-6 before:top-6 before:w-px before:bg-border md:grid-cols-2 md:before:left-1/2">
        {steps.map((step, index) => <li key={step} className="relative flex gap-5 border bg-card p-6"><span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-foreground font-bold text-background">{String(index + 1).padStart(2, '0')}</span><p className="pt-2 text-lg font-semibold">{step}</p></li>)}
      </ol>
    </section>
  </div>;
}

export function About() {
  const { lang } = useI18n();
  return <div>
    <PageHero eyebrow={lang === 'ar' ? 'عن webapp.ps' : 'About webapp.ps'} title={lang === 'ar' ? 'نصمم منتجات رقمية تتصل بطريقة عملك.' : 'We design digital products that connect to the way you work.'} body={lang === 'ar' ? 'webapp.ps استوديو رقمي متخصص في تصميم وتطوير المواقع، تطبيقات الهاتف والأنظمة الرقمية المخصصة. نحوّل احتياجات المشاريع إلى تجارب سهلة للعملاء وأدوات عملية للإدارة.' : 'webapp.ps is a digital studio focused on designing and developing websites, mobile applications, and custom digital systems. We turn business needs into simple customer experiences and practical management tools.'} />
    <section className="container mx-auto grid items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-6">
      <img src={ecosystemImage} alt={lang === 'ar' ? 'أجهزة ومنتجات رقمية متصلة' : 'Connected digital products and devices'} className="aspect-[4/3] w-full object-cover" loading="lazy" />
      <div><p className="text-sm font-bold text-accent">{lang === 'ar' ? 'من فكرة واحدة' : 'From one idea'}</p><h2 className="mt-3 text-3xl font-bold">{lang === 'ar' ? 'إلى تجربة سهلة للعميل وأدوات عملية للفريق.' : 'To a simple customer experience and practical team tools.'}</h2><p className="mt-5 leading-8 text-muted-foreground">{lang === 'ar' ? 'يمكن ربط الطلبات والحجوزات والدفع والإشعارات والذكاء الاصطناعي ضمن نظام واحد عندما يحتاج المشروع إلى ذلك — دون إضافة تعقيد لا يخدم العمل.' : 'Orders, bookings, payments, notifications, and AI can connect within one system when a project needs it — without adding complexity that does not serve the business.'}</p></div>
    </section>
  </div>;
}

export function Faq() {
  const { lang } = useI18n();
  return <div>
    <PageHero eyebrow={lang === 'ar' ? 'أسئلة شائعة' : 'FAQ'} title={lang === 'ar' ? 'إجابات واضحة قبل أن نبدأ.' : 'Clear answers before we begin.'} body={lang === 'ar' ? 'هذه النقاط تساعد في توضيح ما يمكن تخصيصه وما يحتاج إلى اكتشافه معاً في بداية المشروع.' : 'These notes clarify what can be customized and what we will discover together at the start of a project.'} />
    <section className="container mx-auto max-w-4xl px-4 py-16 md:px-6">
      {faq.map(([arQuestion, enQuestion, arAnswer, enAnswer]) => <details key={enQuestion} className="group border-b py-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-bold"><span>{lang === 'ar' ? arQuestion : enQuestion}</span><ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" /></summary><p className="mt-4 max-w-3xl leading-8 text-muted-foreground">{lang === 'ar' ? arAnswer : enAnswer}</p></details>)}
    </section>
  </div>;
}

export function Legal() {
  const { lang } = useI18n();
  const [location] = useLocation();
  const isPrivacy = location.includes('privacy');
  const title = isPrivacy
    ? lang === 'ar' ? 'خصوصية هذه التجربة' : 'Privacy for this experience'
    : lang === 'ar' ? 'شروط استخدام النموذج' : 'Demo terms of use';
  const body = isPrivacy
    ? lang === 'ar' ? 'هذه نسخة عرض أمامية. لا تحفظ نماذج الاتصال أو التجارب بيانات شخصية ولا ترسلها إلى خدمة خارجية.' : 'This is a frontend demonstration. Contact forms and interactions do not store personal data or send it to an external service.'
    : lang === 'ar' ? 'المحتوى والنماذج هنا لشرح الإمكانات الممكنة لـ webapp.ps، وليست وعداً بنطاق ثابت أو سعر أو وقت تسليم.' : 'The content and demos explain what webapp.ps can potentially build; they are not a promise of a fixed scope, price, or delivery time.';
  return <div><PageHero eyebrow={lang === 'ar' ? 'معلومات قانونية' : 'Legal information'} title={title} body={body} /><section className="container mx-auto max-w-3xl px-4 py-16 md:px-6"><div className="border bg-card p-8"><ShieldCheck className="size-8 text-accent" /><h2 className="mt-5 text-2xl font-bold">{lang === 'ar' ? 'ملاحظة مهمة' : 'Important note'}</h2><p className="mt-4 leading-8 text-muted-foreground">{lang === 'ar' ? 'أي موقع أو تطبيق فعلي يحتاج إلى سياسة خصوصية وشروط ملائمة للبلد ونوع البيانات وطبيعة الخدمة قبل إطلاقه.' : 'Any live site or application needs privacy and terms appropriate to its country, data type, and service before launch.'}</p></div></section></div>;
}
