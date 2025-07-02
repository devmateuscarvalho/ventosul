'use client';
import '../i18n';
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Globe, Map, Leaf, Layers } from "lucide-react";
import { useTranslation } from 'react-i18next';

const servicesData = [
  {
    key: 'topography',
    icon: Map,
  },
  {
    key: 'geology',
    icon: Layers,
  },
  {
    key: 'remote',
    icon: Globe,
  },
  {
    key: 'environment',
    icon: Leaf,
  },
];

export default function ServicesSection() {
  const { t } = useTranslation('common');
  return (
    <section className="w-full flex flex-col items-center py-16 bg-white" id="servicos">
      <h2 className="text-3xl font-bold text-blue-900 mb-8">{t('services.title')}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl">
        {servicesData.map((service, idx) => {
          const Icon = service.icon;
          return (
            <Card key={service.key} className="p-8 flex flex-col gap-4 items-center shadow-md bg-blue-50 border-blue-100">
              <Badge className="mb-2 bg-blue-200 text-blue-800">{t(`services.${service.key}.badge`)} </Badge>
              <Icon className="w-10 h-10 text-blue-700 mb-2" />
              <h3 className="font-semibold text-lg text-blue-800 text-center">{t(`services.${service.key}.title`)}</h3>
              <Separator className="w-8 my-2 bg-blue-200" />
              <p className="text-gray-600 text-sm text-center">{t(`services.${service.key}.desc`)}</p>
            </Card>
          );
        })}
      </div>
    </section>
  );
} 