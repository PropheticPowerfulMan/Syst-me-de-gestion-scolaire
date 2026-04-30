import React from 'react';
import { Bell, LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LanguageToggle from '../ui/LanguageToggle';
import { useAuthStore } from '../../store/authStore';
import SchoolLogo from '../ui/SchoolLogo';

const Topbar = () => {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-github-border bg-github-canvas/70 px-4 py-3 backdrop-blur-xl lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <SchoolLogo size="sm" className="lg:hidden" />
        <div className="min-w-0">
        <h1 className="font-display text-lg font-semibold text-slate-100">{t('app.title')}</h1>
        <p className="text-xs text-slate-400">{user?.full_name || user?.username}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <LanguageToggle />
        <button className="rounded-xl border border-github-border bg-slate-900/45 p-2 text-slate-300 backdrop-blur hover:border-kcs-blue/50 hover:text-sky-300">
          <Bell size={16} />
        </button>
        <button
          onClick={clearAuth}
          className="flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/5 px-3 py-2 text-xs font-semibold text-amber-300 backdrop-blur hover:bg-amber-500/10"
        >
          <LogOut size={14} />
          {t('actions.logout')}
        </button>
      </div>
    </header>
  );
};

export default Topbar;
