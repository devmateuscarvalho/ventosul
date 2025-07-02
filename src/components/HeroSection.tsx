'use client';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from 'react-i18next';

export default function HeroSection() {
  const { t } = useTranslation('common');
  return (
    <section className="w-full flex justify-center items-center min-h-[60vh] pt-32 pb-12 bg-gradient-to-br from-blue-900 via-blue-700 to-gray-100">
      <div className="flex flex-col items-center gap-6 max-w-2xl px-4">
        <Badge className="mb-2 text-base px-4 py-2 bg-gradient-to-r from-blue-500 to-green-400 text-white shadow">{t('hero.badge')}</Badge>
        <h1 className="text-5xl font-extrabold text-white text-center drop-shadow-lg">{t('hero.title')}</h1>
        <p className="text-xl text-blue-100 text-center max-w-xl">{t('hero.subtitle')}</p>
        <Button className="mt-4 px-8 py-3 text-lg shadow-lg" asChild>
          <a href="#contato">{t('hero.cta')}</a>
        </Button>
      </div>
    </section>
  );
} 