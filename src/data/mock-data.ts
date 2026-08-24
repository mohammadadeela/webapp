import { z } from "zod";
import retailImage from '@assets/generated_images/app-ps-retail.png';
import restaurantImage from '@assets/generated_images/app-ps-restaurant.png';
import schoolImage from '@assets/generated_images/app-ps-school.png';
import clinicImage from '@assets/generated_images/app-ps-clinic.png';
import sportsImage from '@assets/generated_images/app-ps-sports.png';

export const IndustrySchema = z.object({
  slug: z.string(),
  iconName: z.string(),
  nameAr: z.string(),
  nameEn: z.string(),
  descAr: z.string(),
  descEn: z.string(),
  features: z.array(z.string())
});

export type Industry = z.infer<typeof IndustrySchema>;

export const industries: Industry[] = [
  { slug: 'retail', iconName: 'ShoppingBag', nameAr: 'متاجر التجزئة', nameEn: 'Retail', descAr: 'نقاط بيع ومتاجر إلكترونية متصلة.', descEn: 'Connected POS and e-commerce.', features: ['POS', 'E-commerce', 'Inventory'] },
  { slug: 'restaurant', iconName: 'Utensils', nameAr: 'المطاعم', nameEn: 'Restaurant', descAr: 'قوائم طعام رقمية وتطبيقات توصيل.', descEn: 'Digital menus and delivery apps.', features: ['Digital Menu', 'Order Tracking', 'Kitchen Display'] },
  { slug: 'school', iconName: 'GraduationCap', nameAr: 'المدارس والتعليم', nameEn: 'School', descAr: 'بوابات للطلاب وتتبع العلامات.', descEn: 'Student portals and grade tracking.', features: ['LMS', 'Parent Portal', 'Attendance'] },
  { slug: 'clinic', iconName: 'Stethoscope', nameAr: 'العيادات', nameEn: 'Clinic', descAr: 'إدارة المواعيد والملفات الطبية.', descEn: 'Appointment & patient record management.', features: ['Booking', 'EMR', 'Prescriptions'] },
  { slug: 'real-estate', iconName: 'Building', nameAr: 'العقارات', nameEn: 'Real Estate', descAr: 'عروض العقارات وإدارة الأملاك.', descEn: 'Property listings and management.', features: ['Virtual Tours', 'Contracts', 'Lead Gen'] },
  { slug: 'sports', iconName: 'Trophy', nameAr: 'الرياضة', nameEn: 'Sports', descAr: 'إدارة الملاعب والبطولات.', descEn: 'Venue and tournament management.', features: ['Booking', 'Score Tracking', 'Memberships'] },
  { slug: 'salon', iconName: 'Scissors', nameAr: 'الصالونات', nameEn: 'Salon', descAr: 'حجوزات وإدارة ولاء العملاء.', descEn: 'Bookings and customer loyalty.', features: ['Staff Scheduling', 'Loyalty Points', 'SMS Reminders'] },
  { slug: 'gym', iconName: 'Dumbbell', nameAr: 'النوادي الرياضية', nameEn: 'Gym', descAr: 'اشتراكات، دخول بالباركود وتطبيقات المدربين.', descEn: 'Subscriptions, barcode entry & trainer apps.', features: ['Access Control', 'Workout Plans', 'Billing'] },
  { slug: 'hotel', iconName: 'Hotel', nameAr: 'الفنادق', nameEn: 'Hotel', descAr: 'حجوزات غرف وتسجيل دخول رقمي.', descEn: 'Room bookings and digital check-in.', features: ['Channel Manager', 'Housekeeping', 'Guest App'] },
  { slug: 'events', iconName: 'Ticket', nameAr: 'الفعاليات', nameEn: 'Events', descAr: 'تذاكر وإدارة حضور.', descEn: 'Ticketing and attendance management.', features: ['QR Tickets', 'Seat Selection', 'Analytics'] },
  { slug: 'delivery', iconName: 'Truck', nameAr: 'التوصيل', nameEn: 'Delivery', descAr: 'تتبع السائقين وإدارة الأسطول.', descEn: 'Driver tracking and fleet management.', features: ['Route Optimization', 'Live Tracking', 'Dispatch'] },
  { slug: 'car-rental', iconName: 'Car', nameAr: 'تأجير السيارات', nameEn: 'Car Rental', descAr: 'إدارة الأسطول والعقود.', descEn: 'Fleet and contract management.', features: ['Availability Calendar', 'Damage Tracking', 'Online Payment'] },
  { slug: 'garage', iconName: 'Wrench', nameAr: 'مراكز الصيانة', nameEn: 'Garage', descAr: 'متابعة الصيانة وفواتير قطع الغيار.', descEn: 'Repair tracking and parts billing.', features: ['Estimates', 'Job Cards', 'Inventory'] },
  { slug: 'pharmacy', iconName: 'Pills', nameAr: 'الصيدليات', nameEn: 'Pharmacy', descAr: 'صرف الوصفات وتتبع الصلاحية.', descEn: 'Prescriptions and expiry tracking.', features: ['Expiry Alerts', 'Insurance Integration', 'POS'] },
  { slug: 'wholesale', iconName: 'Package', nameAr: 'تجارة الجملة', nameEn: 'Wholesale', descAr: 'طلبات B2B وأسعار مخصصة.', descEn: 'B2B ordering and custom pricing.', features: ['Bulk Pricing', 'Sales Rep App', 'Credit Limits'] },
  { slug: 'factory', iconName: 'Factory', nameAr: 'المصانع', nameEn: 'Factory', descAr: 'إدارة الإنتاج والمواد الخام.', descEn: 'Production and raw materials management.', features: ['Production Line', 'QC', 'Raw Materials'] },
  { slug: 'home-services', iconName: 'Home', nameAr: 'الخدمات المنزلية', nameEn: 'Home Services', descAr: 'طلب فنيين ومتابعة الخدمة.', descEn: 'Technician dispatch and service tracking.', features: ['Dispatch', 'Quotes', 'Review System'] },
  { slug: 'construction', iconName: 'HardHat', nameAr: 'المقاولات', nameEn: 'Construction', descAr: 'إدارة المشاريع والمقاولين.', descEn: 'Project and subcontractor management.', features: ['Gantt Charts', 'Daily Logs', 'Invoicing'] },
  { slug: 'hr', iconName: 'Users', nameAr: 'الموارد البشرية', nameEn: 'HR', descAr: 'بوابات الموظفين والرواتب.', descEn: 'Employee portals and payroll.', features: ['Leave Requests', 'Payroll', 'Appraisals'] },
  { slug: 'nonprofit', iconName: 'Heart', nameAr: 'الجمعيات الخيرية', nameEn: 'Nonprofit', descAr: 'جمع التبرعات وإدارة المتطوعين.', descEn: 'Donations and volunteer management.', features: ['Campaigns', 'Donor CRM', 'Reports'] },
  { slug: 'professional', iconName: 'Briefcase', nameAr: 'الخدمات المهنية', nameEn: 'Professional Services', descAr: 'مواقع مكاتب محاماة وهندسة واستشارات.', descEn: 'Law, engineering, consulting sites.', features: ['Client Portal', 'Document Sharing', 'Billing'] },
  { slug: 'marketplace', iconName: 'Store', nameAr: 'الأسواق متعددة البائعين', nameEn: 'Marketplace', descAr: 'ربط البائعين بالمشترين بعمولات.', descEn: 'Connecting vendors and buyers with commissions.', features: ['Vendor Dashboard', 'Commission Split', 'Reviews'] },
  { slug: 'tourism', iconName: 'Map', nameAr: 'السياحة والسفر', nameEn: 'Tourism', descAr: 'حجوزات رحلات وبرامج سياحية.', descEn: 'Tour bookings and itineraries.', features: ['Packages', 'Agent Portal', 'Multi-currency'] },
  { slug: 'repair', iconName: 'Wrench', nameAr: 'التصليح', nameEn: 'Repair', descAr: 'متابعة تصليح الأجهزة الإلكترونية.', descEn: 'Electronics repair tracking.', features: ['Status Updates', 'Warranty Tracking', 'Quotes'] },
  { slug: 'library', iconName: 'Book', nameAr: 'المكتبات', nameEn: 'Library', descAr: 'فهرسة الكتب وإدارة الإعارة.', descEn: 'Book cataloging and borrowing management.', features: ['ISBN Scanning', 'Overdue Fines', 'Digital Shelf'] },
  { slug: 'corporate', iconName: 'Building2', nameAr: 'مواقع الشركات', nameEn: 'Corporate Website', descAr: 'واجهة رقمية احترافية للشركات.', descEn: 'Professional digital presence for companies.', features: ['CMS', 'Careers Page', 'Newsroom'] },
  { slug: 'portfolio', iconName: 'Image', nameAr: 'المحافظ الشخصية', nameEn: 'Portfolio', descAr: 'عرض أعمال الفنانين والمستقلين.', descEn: 'Showcasing work for artists & freelancers.', features: ['Galleries', 'Case Studies', 'Contact Forms'] },
  { slug: 'saas', iconName: 'Cloud', nameAr: 'تطبيقات SaaS', nameEn: 'SaaS', descAr: 'بناء منتجات برمجية باشتراكات.', descEn: 'Subscription-based software products.', features: ['Subscription Management', 'Multi-tenant', 'API'] },
  { slug: 'internal', iconName: 'Database', nameAr: 'الأنظمة الداخلية', nameEn: 'Internal Systems', descAr: 'أدوات مخصصة لتسريع عمل فريقك.', descEn: 'Custom tools to accelerate your team.', features: ['Dashboards', 'Automations', 'Role-based Access'] },
  { slug: 'custom', iconName: 'Lightbulb', nameAr: 'أفكار مخصصة', nameEn: 'Custom Ideas', descAr: 'منتجات مبتكرة خارج الصندوق.', descEn: 'Innovative out-of-the-box products.', features: ['Discovery Workshop', 'Prototyping', 'Custom MVP'] }
];

export const searchSynonyms: Record<string, string[]> = {
  'مبيعات': ['retail', 'pos', 'e-commerce', 'wholesale'],
  'sales': ['retail', 'pos', 'e-commerce', 'wholesale'],
  'تطبيق': ['saas', 'custom', 'mobile', 'app'],
  'app': ['saas', 'custom', 'mobile', 'app'],
  'موعد': ['clinic', 'salon', 'home-services'],
  'booking': ['clinic', 'salon', 'home-services'],
  'حجز': ['hotel', 'events', 'sports'],
  'reservation': ['hotel', 'events', 'sports']
};

export const solutionImages: Record<string, { src: string; altAr: string; altEn: string }> = {
  retail: { src: retailImage, altAr: 'نقطة بيع داخل متجر حديث', altEn: 'Point of sale in a modern retail shop' },
  restaurant: { src: restaurantImage, altAr: 'جهاز لوحي لنظام طلبات داخل مطعم', altEn: 'Tablet ordering system inside a restaurant' },
  school: { src: schoolImage, altAr: 'بوابة تعليمية رقمية في مساحة تعلم حديثة', altEn: 'Digital learning portal in a modern study space' },
  clinic: { src: clinicImage, altAr: 'تقويم حجوزات داخل عيادة حديثة', altEn: 'Booking calendar in a modern clinic' },
  sports: { src: sportsImage, altAr: 'حجز ملعب بادل عبر الهاتف', altEn: 'Padel-court booking on a phone' },
};

export function getSolutionImage(slug: string) {
  if (solutionImages[slug]) return solutionImages[slug];
  const industry = industries.find(item => item.slug === slug);
  return {
    src: `${import.meta.env.BASE_URL}assets/showcase/solutions/solution-${slug}.jpg`,
    altAr: `حل رقمي مخصص لقطاع ${industry?.nameAr ?? slug}`,
    altEn: `Purpose-built digital solution for ${industry?.nameEn ?? slug}`,
  };
}
