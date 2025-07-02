'use client';
import '../i18n';
import { Card } from "@/components/ui/card";
import { useTranslation } from 'react-i18next';

const impactsData = [
  { key: 'years', value: '+20' },
  { key: 'projects', value: '+500' },
  { key: 'clients', value: '+200' },
  { key: 'reports', value: '+100' },
  { key: 'countries', value: '5' },
  { key: 'professionals', value: '+15' },
];

export default function ImpactSection() {
  const { t } = useTranslation('common');
  return (
    <section className="w-full flex flex-col items-center py-12 bg-white">
      <div className="max-w-6xl w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
        {impactsData.map((item, idx) => (
          <Card key={item.key} className="flex flex-col items-center justify-center p-6 shadow-md bg-blue-50 border-blue-100">
            <span className="text-3xl font-extrabold text-blue-800">{item.value}</span>
            <span className="text-sm text-gray-600 text-center mt-2 font-medium">{t(`impact.${item.key}`)}</span>
          </Card>
        ))}
      </div>
    </section>
  );
} 