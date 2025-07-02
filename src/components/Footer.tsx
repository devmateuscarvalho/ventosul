'use client';
import '../i18n';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation('common');
  return (
    <footer className="w-full bg-blue-900 py-8 mt-16">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center px-4 gap-4">
        <div className="flex flex-col items-center sm:items-start">
          <span className="font-bold text-white text-lg">Ventosul</span>
          <span className="text-blue-200 text-sm">{t('footer.slogan')}</span>
        </div>
        <ul className="flex gap-6 text-blue-100 text-sm">
          <li><a href="#sobre" className="hover:underline">{t('footer.about')}</a></li>
          <li><a href="#servicos" className="hover:underline">{t('footer.services')}</a></li>
          <li><a href="#equipe" className="hover:underline">{t('footer.team')}</a></li>
          <li><a href="#contato" className="hover:underline">{t('footer.contact')}</a></li>
        </ul>
        <div className="flex gap-4">
          <a href="#" className="text-blue-200 hover:text-white">{t('footer.linkedin')}</a>
          <a href="#" className="text-blue-200 hover:text-white">{t('footer.instagram')}</a>
        </div>
      </div>
      <div className="text-center text-blue-300 text-xs mt-4">© {new Date().getFullYear()} Ventosul - {t('footer.rights')}</div>
    </footer>
  );
} 