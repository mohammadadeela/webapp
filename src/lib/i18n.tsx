import { createContext, useContext, ReactNode, useEffect } from 'react';
import { useLocation } from 'wouter';

type Language = 'ar' | 'en';

interface I18nContextType {
  lang: Language;
  t: (key: string) => string;
  setLang: (lang: Language) => void;
  dir: 'rtl' | 'ltr';
}

const translations: Record<Language, Record<string, string>> = {
  ar: {
    'nav.solutions': 'ما نبنيه',
    'nav.capabilities': 'القدرات',
    'nav.demos': 'عيش تجربة موقعك',
    'nav.howWeWork': 'كيف نعمل',
    'nav.about': 'من نحن',
    'nav.build': 'راسلنا على إنستغرام',
    'nav.contact': 'تواصل معنا',
    'nav.faq': 'الأسئلة الشائعة',

    'hero.title': 'نبني مواقعك.\nنبني تطبيقاتك.\nنبني مستقبلك.',
    'hero.subtitle': 'استوديو رقمي يصنع مواقع، متاجر، تطبيقات وأنظمة إدارة تعمل معًا بتناغم.',
    'hero.cta': 'راسلنا على إنستغرام',
    'hero.experience': 'عيش تجربة موقعك',

    'search.placeholder': 'ابحث عن مجالات، ميزات...',
    'search.noResults': 'لا توجد نتائج',

    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'الشروط والأحكام',
    'footer.description': 'استوديو webapp.ps — نبني منتجات رقمية تعمل.',
    'footer.tagline': 'نبدأ من فكرتك، نصنع تجربة.',

    'common.demo': 'نموذج توضيحي',
    'common.interactiveDemo': 'عرض تفاعلي',
    'common.saveToProject': 'حفظ في مشروعك',
    'common.backToExperiences': 'العودة إلى التجارب',

    'build.title': 'راسلنا على إنستغرام.',
    'build.intro': 'أجب عن أسئلة قصيرة لنكوّن مخططاً أولياً. لا يُنتج هذا النموذج سعراً أو التزاماً زمنياً.',

    'form.name': 'الاسم',
    'form.email': 'البريد الإلكتروني',
    'form.phone': 'رقم الهاتف',
    'form.message': 'رسالتك',
    'form.submit': 'إرسال (نموذج توضيحي)',
    'form.submitting': 'جاري الإرسال...',
    'form.success': 'تمت تجربة النموذج محلياً ولم تُرسل أي رسالة.',

    'medical.caveat': 'نموذج توضيحي فقط. أي استخدام فعلي يتطلب امتثالاً تاماً للقوانين والأنظمة المحلية.',
    'payment.caveat': 'المدفوعات تتم عبر بوابات معتمدة. هذا النموذج لا يعالج أموالاً حقيقية.',
  },
  en: {
    'nav.solutions': 'What We Build',
    'nav.capabilities': 'Capabilities',
    'nav.demos': 'Live Experiences',
    'nav.howWeWork': 'How We Work',
    'nav.about': 'About',
    'nav.build': 'Message us on Instagram',
    'nav.contact': 'Contact',
    'nav.faq': 'FAQ',

    'hero.title': 'We build your website.\nYour app.\nYour future.',
    'hero.subtitle': 'A digital studio crafting websites, stores, apps, and management systems that work together seamlessly.',
    'hero.cta': 'Message us on Instagram',
    'hero.experience': 'Live Experience',

    'search.placeholder': 'Search solutions, features...',
    'search.noResults': 'No results found',

    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms & Conditions',
    'footer.description': 'webapp.ps studio — We build digital products that work.',
    'footer.tagline': 'Starting from your idea, crafting your experience.',

    'common.demo': 'Interactive Demo',
    'common.interactiveDemo': 'Interactive Demo',
    'common.saveToProject': 'Save to My Project',
    'common.backToExperiences': 'Back to Experiences',

    'build.title': 'Message us on Instagram.',
    'build.intro': 'Answer a few questions and we\'ll shape a starting blueprint. This demo does not create a price or timeline commitment.',

    'form.name': 'Full Name',
    'form.email': 'Email Address',
    'form.phone': 'Phone Number',
    'form.message': 'Your Message',
    'form.submit': 'Submit Request (Demo)',
    'form.submitting': 'Submitting...',
    'form.success': 'The form was submitted locally. No message was sent.',

    'medical.caveat': 'Demo only. Actual usage requires full compliance with local regulations.',
    'payment.caveat': 'Payments processed via authorized gateways. This demo handles no real funds.',
  }
};

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();

  const langMatch = location.match(/^\/(ar|en)(?:\/|$)/);
  const lang: Language = langMatch ? (langMatch[1] as Language) : 'ar';
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;

    const segment = location.split('/').filter(Boolean)[1] || 'home';
    const titles: Record<string, [string, string]> = {
      home: ['webapp.ps — مواقع، تطبيقات وأنظمة رقمية', 'webapp.ps — Websites, Apps & Digital Systems'],
      solutions: ['ما نبنيه | webapp.ps', 'What We Build | webapp.ps'],
      capabilities: ['القدرات | webapp.ps', 'Capabilities | webapp.ps'],
      demos: ['عيش تجربة موقعك | webapp.ps', 'Live Experiences | webapp.ps'],
      experience: ['عيش تجربة موقعك | webapp.ps', 'Live Experiences | webapp.ps'],
      build: ['راسلنا على إنستغرام | webapp.ps', 'Message us on Instagram | webapp.ps'],
      contact: ['تواصل معنا | webapp.ps', 'Contact | webapp.ps'],
      about: ['من نحن | webapp.ps', 'About | webapp.ps'],
      faq: ['الأسئلة الشائعة | webapp.ps', 'FAQ | webapp.ps'],
      'how-we-work': ['كيف نعمل | webapp.ps', 'How We Work | webapp.ps'],
    };
    const [titleAr, titleEn] = titles[segment] ?? titles.home;
    document.title = lang === 'ar' ? titleAr : titleEn;

    document.documentElement.style.setProperty(
      '--app-font-sans',
      lang === 'ar' ? "'Tajawal', sans-serif" : "'Inter', sans-serif"
    );
    document.documentElement.style.setProperty(
      '--app-font-serif',
      lang === 'ar' ? "'Tajawal', sans-serif" : "'Playfair Display', serif"
    );
  }, [lang, dir, location]);

  const t = (key: string) => translations[lang]?.[key] || key;

  const setLang = (newLang: Language) => {
    if (newLang === lang) return;
    const newPath = location.replace(/^\/(ar|en)/, `/${newLang}`);
    setLocation(newPath || `/${newLang}`);
  };

  return (
    <I18nContext.Provider value={{ lang, t, setLang, dir }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
