import { useI18n } from '@/lib/i18n';
import { useRoute } from 'wouter';
import { industries } from '@/data/mock-data';
import NotFound from './not-found';
import * as Icons from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { siteConfig } from '@/data/site-config';

const arabicFeatureLabels: Record<string, string> = {
  'POS': 'نقطة البيع', 'E-commerce': 'متجر إلكتروني', 'Inventory': 'المخزون',
  'Digital Menu': 'قائمة رقمية', 'Order Tracking': 'تتبع الطلبات', 'Kitchen Display': 'شاشة المطبخ',
  'LMS': 'منصة تعليمية', 'Parent Portal': 'بوابة ولي الأمر', 'Attendance': 'الحضور',
  'Booking': 'الحجوزات', 'EMR': 'السجل الطبي الإلكتروني', 'Prescriptions': 'الوصفات الطبية',
  'Virtual Tours': 'جولات افتراضية', 'Contracts': 'العقود', 'Lead Gen': 'جمع الطلبات',
  'Score Tracking': 'تتبع النتائج', 'Memberships': 'العضويات', 'Staff Scheduling': 'جدولة الفريق',
  'Loyalty Points': 'نقاط الولاء', 'SMS Reminders': 'تذكيرات الرسائل النصية', 'Access Control': 'التحكم بالدخول',
  'Workout Plans': 'خطط التمرين', 'Billing': 'الفوترة', 'Channel Manager': 'إدارة القنوات',
  'Housekeeping': 'إدارة التجهيز', 'Guest App': 'تطبيق الضيف', 'QR Tickets': 'تذاكر QR',
  'Seat Selection': 'اختيار المقاعد', 'Analytics': 'التحليلات', 'Route Optimization': 'تحسين المسارات',
  'Live Tracking': 'تتبع مباشر', 'Dispatch': 'الإسناد', 'Availability Calendar': 'تقويم التوفر',
  'Damage Tracking': 'تتبع الأضرار', 'Online Payment': 'الدفع الإلكتروني', 'Estimates': 'التقديرات',
  'Job Cards': 'بطاقات العمل', 'Expiry Alerts': 'تنبيهات الصلاحية', 'Insurance Integration': 'ربط التأمين',
  'Bulk Pricing': 'أسعار الجملة', 'Sales Rep App': 'تطبيق المندوب', 'Credit Limits': 'حدود الائتمان',
  'Production Line': 'خط الإنتاج', 'QC': 'ضبط الجودة', 'Raw Materials': 'المواد الخام',
  'Quotes': 'عروض الأسعار', 'Review System': 'نظام المراجعات', 'Gantt Charts': 'مخططات جانت',
  'Daily Logs': 'السجلات اليومية', 'Invoicing': 'الفواتير', 'Leave Requests': 'طلبات الإجازة',
  'Payroll': 'الرواتب', 'Appraisals': 'التقييمات', 'Campaigns': 'الحملات',
  'Donor CRM': 'إدارة المتبرعين', 'Reports': 'التقارير', 'Client Portal': 'بوابة العميل',
  'Document Sharing': 'مشاركة المستندات', 'Vendor Dashboard': 'لوحة البائع',
  'Commission Split': 'تقسيم العمولات', 'Reviews': 'المراجعات', 'Packages': 'الباقات',
  'Agent Portal': 'بوابة الوكيل', 'Multi-currency': 'عملات متعددة', 'Status Updates': 'تحديثات الحالة',
  'Warranty Tracking': 'تتبع الضمان', 'ISBN Scanning': 'مسح ISBN', 'Overdue Fines': 'غرامات التأخير',
  'Digital Shelf': 'رف رقمي', 'CMS': 'إدارة المحتوى', 'Careers Page': 'صفحة الوظائف',
  'Newsroom': 'غرفة الأخبار', 'Galleries': 'المعارض', 'Case Studies': 'دراسات الحالة',
  'Contact Forms': 'نماذج التواصل', 'Subscription Management': 'إدارة الاشتراكات',
  'Multi-tenant': 'مساحات متعددة', 'API': 'واجهة برمجة التطبيقات', 'Dashboards': 'لوحات المعلومات',
  'Automations': 'الأتمتة', 'Role-based Access': 'صلاحيات حسب الدور',
  'Discovery Workshop': 'جلسة اكتشاف', 'Prototyping': 'نماذج أولية', 'Custom MVP': 'نسخة أولية مخصصة',
};

export default function SolutionDetail() {
  const { lang, t, dir } = useI18n();
  const [match, params] = useRoute('/:lang/solutions/:slug');
  
  if (!match || !params.slug) return <NotFound />;
  
  const industry = industries.find(i => i.slug === params.slug);
  if (!industry) return <NotFound />;

  const Icon = (Icons as any)[industry.iconName] || Icons.Box;

  return (
    <div className="pb-24">
      {/* Hero */}
      <div className="bg-muted border-b">
        <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
          <Link href={`/${lang}/solutions`} className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-8">
            {dir === 'rtl' ? <Icons.ArrowRight className="w-4 h-4 me-2" /> : <Icons.ArrowLeft className="w-4 h-4 me-2" />}
            {lang === 'ar' ? 'العودة إلى مجالات العمل' : 'Back to Solutions'}
          </Link>
          
          <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
            <div className="max-w-2xl">
              <div className="w-16 h-16 bg-background rounded-2xl border shadow-sm flex items-center justify-center mb-6 text-foreground">
                <Icon className="w-8 h-8" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {lang === 'ar' ? industry.nameAr : industry.nameEn}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {lang === 'ar' ? industry.descAr : industry.descEn}
              </p>
            </div>
            
            <div className="flex flex-col gap-3 w-full md:w-auto shrink-0 bg-background p-6 rounded-2xl border shadow-sm">
              <Button size="lg" className="w-full text-md">
                {t('common.saveToProject')}
              </Button>
              <a href={siteConfig.social.instagramMessages} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="lg" className="w-full text-md">
                  <Icons.Instagram className="me-2 size-4" />
                  {lang === 'ar' ? 'راسلنا لتطويره' : 'Message us to build it'}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-16">
        <Tabs defaultValue="features" className="w-full">
          <TabsList className="w-full justify-start h-auto p-1 bg-muted/50 overflow-x-auto flex-nowrap rounded-xl mb-8">
            <TabsTrigger value="features" className="text-base px-6 py-3 rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm">
              {lang === 'ar' ? 'الميزات' : 'Features'}
            </TabsTrigger>
            <TabsTrigger value="demo" className="text-base px-6 py-3 rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm">
              {t('common.interactiveDemo')}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="features" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {industry.features.map((feature, idx) => (
                <div key={idx} className="bg-card border rounded-2xl p-6 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center mb-4">
                    <Icons.Check className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{lang === 'ar' ? (arabicFeatureLabels[feature] ?? 'ميزة مخصصة') : feature}</h3>
                  <p className="text-muted-foreground text-sm">
                    {lang === 'ar' 
                      ? 'ميزة أساسية مدمجة بالكامل ضمن النظام مع لوحة تحكم مخصصة.'
                      : 'Core feature fully integrated into the system with custom admin controls.'}
                  </p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="demo" className="mt-0">
            <div className="bg-card border rounded-2xl p-8 text-center min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute top-4 left-4">
                <Badge variant="outline" className="bg-background">
                  <span className="pulse-dot me-2"></span>
                  {t('common.interactiveDemo')}
                </Badge>
              </div>
              
              <Icons.MonitorSmartphone className="w-16 h-16 text-muted-foreground mb-6 opacity-20" />
              <h3 className="text-2xl font-bold mb-2">
                {lang === 'ar' ? 'نموذج واجهة المستخدم' : 'UI Interactive Demo'}
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-8">
                {lang === 'ar' 
                  ? 'اختر تطوير هذا النظام في أداة البناء لرؤية نموذج تفاعلي حي للميزات الخاصة بهذا القطاع.'
                  : 'Customize this solution in the builder tool to see a live interactive demo of industry-specific features.'}
              </p>
              
              <Link href={`/${lang}/demos`}>
                <Button>
                  {lang === 'ar' ? 'الذهاب لمختبر العروض' : 'Go to Demo Lab'}
                </Button>
              </Link>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
