'use client';
import '@/i18n';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ClientHeader } from '@/components/Header';

const demoMetrics = [
  { label: 'Áreas Georreferenciadas', value: 128, icon: '🗺️' },
  { label: 'Projetos em Andamento', value: 7, icon: '📍' },
  { label: 'Clientes Ativos', value: 24, icon: '👤' },
  { label: 'Relatórios Emitidos', value: 312, icon: '📄' },
];

export default function AdminDashboard() {
  const { t, i18n } = useTranslation('common');
  const [users, setUsers] = useState([]);
  const [token, setToken] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setToken(localStorage.getItem('token') || '');
  }, []);

  useEffect(() => {
    if (!token) return;
    fetch('/api/users', {
      headers: { Authorization: `Bearer ${token}`, 'accept-language': i18n.language }
    })
      .then(res => res.json())
      .then(data => {
        if (data.users) setUsers(data.users);
        if (data.error) setError(data.error);
      });
  }, [token, message, i18n.language]);

  return (
    <>
      <ClientHeader />
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-green-100 p-4">
        {error && <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">{error}</div>}
        {message && <div className="bg-green-100 text-green-700 px-4 py-2 rounded mb-4">{message}</div>}
        {/* Dashboard demonstrativo */}
        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {demoMetrics.map((m) => (
            <div key={m.label} className="bg-white rounded shadow flex flex-col items-center p-6 border border-blue-100">
              <span className="text-4xl mb-2">{m.icon}</span>
              <span className="text-2xl font-bold text-blue-800">{m.value}</span>
              <span className="text-gray-600 mt-1 text-center">{m.label}</span>
            </div>
          ))}
        </div>
        <div className="w-full max-w-5xl mb-10">
          <div className="bg-white rounded shadow border border-blue-100 overflow-hidden">
            <div className="p-4 font-semibold text-blue-900">Mapa de Áreas Georreferenciadas (demonstração)</div>
            <iframe
              title="Mapa Georreferenciamento"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-51.25%2C-30.05%2C-51.15%2C-29.95&layer=mapnik"
              className="w-full h-80 border-0"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
} 