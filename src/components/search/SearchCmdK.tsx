import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { useI18n } from '@/lib/i18n';
import { industries, searchSynonyms } from '@/data/mock-data';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import * as Icons from 'lucide-react';

interface SearchCmdKProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchCmdK({ open, onOpenChange }: SearchCmdKProps) {
  const { lang, t } = useI18n();
  const [, setLocation] = useLocation();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(true);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [onOpenChange]);

  const handleSelect = (slug: string) => {
    onOpenChange(false);
    setLocation(`/${lang}/solutions/${slug}`);
  };

  // Basic synonym matching: if query matches a synonym key, add its values to search text
  const expandedQuery = query.toLowerCase();
  let searchTerms = [expandedQuery];
  Object.entries(searchSynonyms).forEach(([key, values]) => {
    if (expandedQuery.includes(key)) {
      searchTerms = [...searchTerms, ...values];
    }
  });
  
  const matchesFilter = (item: any, search: string) => {
    const searchableText = `${item.nameAr} ${item.nameEn} ${item.descAr} ${item.descEn}`.toLowerCase();
    return searchTerms.some(term => searchableText.includes(term));
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput 
        placeholder={t('search.placeholder')} 
        value={query} 
        onValueChange={setQuery} 
      />
      <CommandList>
        <CommandEmpty>{t('search.noResults')}</CommandEmpty>
        <CommandGroup heading={t('nav.solutions')}>
          {industries
            .filter(item => !query || matchesFilter(item, query))
            .slice(0, 8)
            .map((industry) => {
              const Icon = (Icons as any)[industry.iconName] || Icons.Box;
              return (
                <CommandItem
                  key={industry.slug}
                  value={industry.slug}
                  onSelect={() => handleSelect(industry.slug)}
                  className="flex items-center gap-3 py-3"
                >
                  <div className="w-8 h-8 rounded bg-muted flex items-center justify-center text-foreground">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium">
                      {lang === 'ar' ? industry.nameAr : industry.nameEn}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {lang === 'ar' ? industry.descAr : industry.descEn}
                    </span>
                  </div>
                </CommandItem>
              );
            })}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
