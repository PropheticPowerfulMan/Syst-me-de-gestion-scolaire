import React from 'react';
import { NavLink } from 'react-router-dom';
import { BarChart3, CalendarClock, GraduationCap, LayoutDashboard, MessageSquare, UserRoundCheck, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import SchoolLogo from '../ui/SchoolLogo';

const Sidebar = ({ role = 'admin' }) => {
  const { t } = useTranslation();

  const links = [
    { to: '/dashboard', icon: LayoutDashboard, label: t('nav.dashboard') },
    { to: '/students', icon: Users, label: t('nav.students') },
    { to: '/parents', icon: UserRoundCheck, label: t('nav.parents') },
    { to: '/teachers', icon: GraduationCap, label: t('nav.teachers') },
    { to: '/timetable', icon: CalendarClock, label: t('nav.timetable') },
    { to: '/communication', icon: MessageSquare, label: t('nav.communication') },
    { to: '/analytics', icon: BarChart3, label: t('nav.analytics') },
  ];

  return (
    <aside className="hidden w-72 flex-col border-r border-github-border bg-github-canvas/70 backdrop-blur-xl lg:flex">
      <div className="px-6 py-6">
        <SchoolLogo withText />
        <p className="mt-4 text-xs uppercase tracking-[0.2em] text-slate-500">{role}</p>
      </div>

      <nav className="flex-1 space-y-1 px-3 pb-4">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl border px-3 py-2 text-sm transition ${
                  isActive
                    ? 'border-kcs-blue/40 bg-kcs-blue/15 text-sky-200 shadow-glass'
                    : 'border-transparent text-slate-300 hover:border-github-border hover:bg-slate-800/55 hover:text-slate-100'
                }`
              }
            >
              <Icon size={16} />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
