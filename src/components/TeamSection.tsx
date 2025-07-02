'use client';
import '../i18n';
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from 'react-i18next';

const teamData = [
  {
    key: 'ana',
    img: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    key: 'carlos',
    img: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    key: 'marina',
    img: "https://randomuser.me/api/portraits/women/68.jpg"
  },
];

export default function TeamSection() {
  const { t } = useTranslation('common');
  return (
    <section className="w-full flex flex-col items-center py-16 bg-gray-50" id="equipe">
      <h2 className="text-3xl font-bold text-blue-900 mb-8">{t('team.title')}</h2>
      <div className="flex flex-wrap gap-8 justify-center w-full max-w-5xl">
        {teamData.map((member, idx) => (
          <Card key={member.key} className="p-8 flex flex-col items-center gap-4 w-72 bg-white/95 shadow-md border-blue-100">
            <Avatar className="w-20 h-20">
              <AvatarImage src={member.img} alt={t(`team.${member.key}.name`)} />
              <AvatarFallback>{t(`team.${member.key}.name`).charAt(0)}</AvatarFallback>
            </Avatar>
            <h3 className="font-semibold text-lg text-blue-800">{t(`team.${member.key}.name`)}</h3>
            <Badge className="bg-green-200 text-green-800 mb-1">{t(`team.${member.key}.role`)}</Badge>
            <p className="text-gray-600 text-sm text-center">{t(`team.${member.key}.desc`)}</p>
          </Card>
        ))}
      </div>
    </section>
  );
} 