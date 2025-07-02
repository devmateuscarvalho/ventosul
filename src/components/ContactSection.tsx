'use client';
import '../i18n';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTranslation } from 'react-i18next';

export default function ContactSection() {
  const { t } = useTranslation('common');
  return (
    <section className="w-full flex flex-col items-center py-16 bg-white" id="contato">
      <h2 className="text-3xl font-bold text-blue-900 mb-8">{t('contact.title')}</h2>
      <Card className="p-10 max-w-xl w-full bg-blue-50 shadow flex flex-col gap-8 border-blue-100">
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder={t('contact.namePlaceholder')}
            className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200 bg-white"
            required
          />
          <input
            type="email"
            placeholder={t('contact.emailPlaceholder')}
            className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200 bg-white"
            required
          />
          <textarea
            placeholder={t('contact.messagePlaceholder')}
            className="border rounded px-4 py-2 min-h-[100px] focus:outline-none focus:ring-2 focus:ring-blue-200 bg-white"
            required
          />
          <Button type="submit" className="w-full py-2 text-lg">{t('contact.send')}</Button>
        </form>
        <div className="text-gray-600 text-sm mt-4">
          <p>{t('contact.emailLabel')}: <a href="mailto:contato@ventosulgeo.com" className="underline">contato@ventosulgeo.com</a></p>
          <p>{t('contact.phoneLabel')}: <a href="tel:+5500000000000" className="underline">(00) 00000-0000</a></p>
        </div>
      </Card>
    </section>
  );
} 