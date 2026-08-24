import { useI18n } from '@/lib/i18n';
import { getSolutionImage, industries } from '@/data/mock-data';
import { Link } from 'wouter';
import { useState } from 'react';
import * as Icons from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Grid, List, Search } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Solutions() {
  const { lang, t } = useI18n();
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const filteredIndustries = industries.filter(ind => {
    const term = search.toLowerCase();
    return (
      ind.nameAr.toLowerCase().includes(term) ||
      ind.nameEn.toLowerCase().includes(term) ||
      ind.descAr.toLowerCase().includes(term) ||
      ind.descEn.toLowerCase().includes(term)
    );
  });

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          {lang === 'ar' ? 'أنظمة مصممة لكل قطاع' : 'Solutions Built for Every Industry'}
        </h1>
        <p className="text-xl text-muted-foreground">
          {lang === 'ar' 
            ? 'اكتشف الأنظمة المجهزة التي يمكننا تخصيصها وربطها لتناسب احتياجات عملك.'
            : 'Discover pre-architected systems we can customize and connect for your business needs.'}
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder={t('search.placeholder')} 
            className="pl-10 h-12 text-lg rounded-xl"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <ToggleGroup type="single" value={view} onValueChange={(v) => v && setView(v as 'grid'|'list')} className="hidden md:flex">
          <ToggleGroupItem value="grid" aria-label="Grid view">
            <Grid className="h-5 w-5" />
          </ToggleGroupItem>
          <ToggleGroupItem value="list" aria-label="List view">
            <List className="h-5 w-5" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      {filteredIndustries.length === 0 ? (
        <div className="text-center py-24 bg-muted/50 rounded-2xl border border-dashed">
          <Icons.SearchX className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-medium mb-2">{t('search.noResults')}</h3>
          <Button variant="outline" onClick={() => setSearch('')}>
            {lang === 'ar' ? 'مسح البحث' : 'Clear Search'}
          </Button>
        </div>
      ) : (
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className={view === 'grid' 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            : "flex flex-col gap-4"
          }
        >
          {filteredIndustries.map((ind) => {
            const Icon = (Icons as any)[ind.iconName] || Icons.Box;
            return (
              <motion.div key={ind.slug} variants={item}>
                <Link href={`/${lang}/solutions/${ind.slug}`}>
                  <div className={`group bg-card hover:bg-muted/50 border rounded-2xl transition-all duration-300 cursor-pointer overflow-hidden ${
                    view === 'list' ? 'flex items-center p-4 gap-6' : 'flex flex-col h-full'
                  }`}>
                    {view === 'grid' && (
                      <div className="relative h-36 overflow-hidden border-b">
                        <img
                          src={getSolutionImage(ind.slug).src}
                          alt={lang === 'ar' ? getSolutionImage(ind.slug).altAr : getSolutionImage(ind.slug).altEn}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                      </div>
                    )}
                    <div className={view === 'grid' ? 'flex flex-1 flex-col p-6' : 'contents'}>
                    <div className={`flex items-center justify-center rounded-xl bg-secondary text-secondary-foreground group-hover:scale-110 transition-transform duration-300 ${
                      view === 'list' ? 'w-16 h-16 shrink-0' : 'w-14 h-14 mb-6'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                        {lang === 'ar' ? ind.nameAr : ind.nameEn}
                      </h3>
                      <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">
                        {lang === 'ar' ? ind.descAr : ind.descEn}
                      </p>
                    </div>

                    {view === 'list' && (
                      <div className="shrink-0 text-muted-foreground group-hover:text-foreground transition-colors">
                        {lang === 'ar' ? <Icons.ArrowLeft /> : <Icons.ArrowRight />}
                      </div>
                    )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}
