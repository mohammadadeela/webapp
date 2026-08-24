import { Search } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export default function NotFound() {
  const { lang, t } = useI18n();
  // Safe default if used outside context (e.g. root router catch-all without Lang wrapper)
  const safeLang = lang || 'ar';
  
  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center bg-background text-foreground">
      <div className="text-center px-4">
        <h1 className="text-8xl font-bold mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-6">
          {safeLang === 'ar' ? 'الصفحة غير موجودة' : 'Page not found'}
        </h2>
        <p className="mt-2 text-muted-foreground mb-8 max-w-sm mx-auto">
          {safeLang === 'ar' 
            ? 'عذراً، لم نتمكن من العثور على الصفحة التي تبحث عنها. هل تبحث عن نظام مناسب؟' 
            : 'Sorry, we couldn\'t find the page you\'re looking for. Looking for specific solutions?'}
        </p>
        <div className="flex gap-4 justify-center">
          <Link href={`/${safeLang}`}>
            <Button size="lg">
              {safeLang === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
            </Button>
          </Link>
          <Link href={`/${safeLang}/solutions`}>
            <Button variant="outline" size="lg">
              {safeLang === 'ar' ? 'استكشف ما يمكننا تطويره' : 'Explore Solutions'}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
