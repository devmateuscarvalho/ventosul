'use client';
import '@/i18n';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast, Toaster } from 'sonner';

export default function RegisterPage() {
  const { t, i18n } = useTranslation('common');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, lang: i18n.language }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || t('register.success'));
        setName('');
        setEmail('');
        setPassword('');
      } else {
        toast.error(data.error || t('register.error'));
      }
    } catch (err) {
      toast.error(t('register.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-100">
      <Toaster position="top-center" richColors />
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-full max-w-md flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-blue-900 text-center">{t('register.title')}</h1>
        <input
          type="text"
          placeholder={t('register.namePlaceholder')}
          value={name}
          onChange={e => setName(e.target.value)}
          className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
          required
        />
        <input
          type="email"
          placeholder={t('register.emailPlaceholder')}
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
          required
        />
        <input
          type="password"
          placeholder={t('register.passwordPlaceholder')}
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
          required
        />
        <Button type="submit" className="w-full py-2 text-lg" disabled={loading}>
          {loading ? t('register.loading') : t('register.button')}
        </Button>
        <p className="text-center text-sm text-gray-600">
          {t('register.haveAccount')}{' '}
          <a href="/login" className="text-blue-700 hover:underline">{t('register.login')}</a>
        </p>
      </form>
    </div>
  );
} 