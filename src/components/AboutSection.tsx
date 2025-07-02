'use client';
import '../i18n';
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from 'react-i18next';

export default function AboutSection() {
  const { t } = useTranslation('common');
  return (
    <section className="w-full flex justify-center items-center py-16 bg-gray-50" id="sobre">
      <Card className="p-10 max-w-4xl w-full bg-white/95 shadow flex flex-col gap-6">
        <Badge className="self-start mb-2 bg-blue-100 text-blue-700">{t('about.badge')}</Badge>
        <h2 className="text-3xl font-bold text-blue-900">{t('about.title')}</h2>
        <p className="text-gray-700 text-lg">{t('about.description')}</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
          <Card className="p-4 bg-blue-50 border-blue-100">
            <h3 className="font-bold text-blue-800 mb-1">{t('about.mission.title')}</h3>
            <p className="text-gray-600 text-sm">{t('about.mission.text')}</p>
          </Card>
          <Card className="p-4 bg-blue-50 border-blue-100">
            <h3 className="font-bold text-blue-800 mb-1">{t('about.vision.title')}</h3>
            <p className="text-gray-600 text-sm">{t('about.vision.text')}</p>
          </Card>
          <Card className="p-4 bg-blue-50 border-blue-100">
            <h3 className="font-bold text-blue-800 mb-1">{t('about.values.title')}</h3>
            <p className="text-gray-600 text-sm">{t('about.values.text')}</p>
          </Card>
        </div>
      </Card>
    </section>
  );
} 