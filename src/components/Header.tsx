'use client';
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../i18n';

const LANGUAGES = [
  { code: 'pt-BR', label: 'Português (Brasil)', flag: '/br.svg' },
  { code: 'en-US', label: 'English (US)', flag: '/us.svg' },
];

export default function Header() {
  const { t, i18n } = useTranslation('common');
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  const currentLang = LANGUAGES.find(l => l.code === i18n.language) || LANGUAGES[0];
  const otherLang = LANGUAGES.find(l => l.code !== i18n.language);

  const links = [
    { label: t('header.home'), href: "/" },
    { label: t('header.about'), href: "/#sobre" },
    { label: t('header.services'), href: "/#servicos" },
    { label: t('header.team'), href: "/#equipe" },
    { label: t('header.contact'), href: "/#contato" },
    { label: t('header.map'), href: "/map" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur border-b border-gray-200 shadow-md">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-2">
          <span className="font-extrabold text-2xl text-blue-800 tracking-tight">Ventosul</span>
          <div className="flex flex-col">
            <span className="font-semibold text-xs text-gray-500">Consultoria</span>
            <span className="font-semibold text-xs text-gray-500">Geoambiental</span>
          </div>
        </div>
        <ul className="flex gap-2 sm:gap-6 items-center">
          {links.map((link) => (
            <li key={link.href}>
              <Button asChild variant="ghost" className="text-base px-4 py-2 font-medium hover:bg-blue-50 hover:text-blue-700 transition">
                <Link href={link.href}>{link.label}</Link>
              </Button>
            </li>
          ))}
          <li>
            <Button asChild variant="outline" className="ml-2">
              <Link href="/login">{t('header.clientArea')}</Link>
            </Button>
          </li>
        </ul>
        <div className="relative ml-4">
          <button
            className="flex items-center gap-2 px-2 py-1 rounded hover:bg-blue-50 transition"
            onClick={() => setOpen((v) => !v)}
            aria-label={currentLang.label}
          >
            <Image src={currentLang.flag} alt={currentLang.label} width={28} height={20} />
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
          </button>
          {open && otherLang && (
            <div className="absolute right-0 mt-2 w-36 bg-white border rounded shadow-lg z-50">
              <button
                className="flex items-center gap-2 w-full px-3 py-2 hover:bg-blue-100 transition"
                onClick={() => { i18n.changeLanguage(otherLang.code); setOpen(false); }}
                aria-label={otherLang.label}
              >
                <Image src={otherLang.flag} alt={otherLang.label} width={28} height={20} />
                <span className="text-sm">{otherLang.label}</span>
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export function ClientHeader() {
  const { t, i18n } = useTranslation('common');
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const currentLang = LANGUAGES.find(l => l.code === i18n.language) || LANGUAGES[0];
  const otherLang = LANGUAGES.find(l => l.code !== i18n.language);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur border-b border-gray-200 shadow-md">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-2">
          <span className="font-extrabold text-2xl text-blue-800 tracking-tight">Ventosul</span>
          <div className="flex flex-col">
            <span className="font-semibold text-xs text-gray-500">Consultoria</span>
            <span className="font-semibold text-xs text-gray-500">Geoambiental</span>
          </div>
        </div>
        <div className="flex items-center gap-4 ml-auto">
          <div className="relative">
            <button
              className="flex items-center gap-2 px-2 py-1 rounded hover:bg-blue-50 transition"
              onClick={() => setOpen((v) => !v)}
              aria-label={currentLang.label}
            >
              <Image src={currentLang.flag} alt={currentLang.label} width={28} height={20} />
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </button>
            {open && otherLang && (
              <div className="absolute right-0 mt-2 w-36 bg-white border rounded shadow-lg z-50">
                <button
                  className="flex items-center gap-2 w-full px-3 py-2 hover:bg-blue-100 transition"
                  onClick={() => { i18n.changeLanguage(otherLang.code); setOpen(false); }}
                  aria-label={otherLang.label}
                >
                  <Image src={otherLang.flag} alt={otherLang.label} width={28} height={20} />
                  <span className="text-sm">{otherLang.label}</span>
                </button>
              </div>
            )}
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition font-semibold"
          >
            {t('admin.logout')}
          </button>
        </div>
      </nav>
    </header>
  );
} 