import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  BarChart3,
  Building2,
  CheckSquare,
  LayoutDashboard,
  LogOut,
  Megaphone,
  QrCode,
  RotateCcw,
} from 'lucide-react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useSafemaStore } from '../../stores/useSafemaStore';
import { Avatar } from '../ui/Avatar';
import { ConfirmDialog } from '../ui/Modal';
import { SafemaLogo } from '../ui/SafemaLogo';

const HSE_NAV_ITEMS = [
  { to: '/hse', label: "Vue d'ensemble", icon: LayoutDashboard, end: true },
  { to: '/hse/reports', label: 'Signalements', icon: AlertTriangle },
  { to: '/hse/actions', label: 'Actions correctives', icon: CheckSquare },
  { to: '/hse/campaigns', label: 'Campagnes', icon: Megaphone },
  { to: '/hse/departments', label: 'Départements', icon: Building2 },
  { to: '/hse/signage', label: 'Signalétique QR', icon: QrCode },
  { to: '/hse/analytics', label: 'Statistiques', icon: BarChart3 },
];

export const HseLayout: React.FC = () => {
  const navigate = useNavigate();
  const currentUser = useSafemaStore((s) => s.getCurrentUser());
  const notifications = useSafemaStore((s) => s.db.notifications);
  const loginAsRole = useSafemaStore((s) => s.loginAsRole);
  const logout = useSafemaStore((s) => s.logout);
  const resetDemoData = useSafemaStore((s) => s.resetDemoData);

  const [confirmReset, setConfirmReset] = useState(false);

  const hseUnread = notifications.filter((n) => !n.isRead && n.targetRole === 'hse').length;

  const handleSwitchToEmployee = () => {
    loginAsRole('employee', 'emp-karim');
    navigate('/app');
  };

  return (
    <div className="min-h-screen bg-[#F1F7FA] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-[#102B46] text-white z-30 no-print">
        <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
          <Link to="/" className="focus:outline-none">
            <SafemaLogo variant="light" />
          </Link>
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#21C4C3]/20 text-[#21C4C3]">
            HSE
          </span>
        </div>

        <div className="px-4 py-4 border-b border-white/10">
          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5">
            <Avatar name={currentUser?.fullName ?? 'Responsable HSE'} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white truncate">
                {currentUser?.fullName}
              </p>
              <p className="text-xs text-slate-300 truncate">Responsable HSE</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {HSE_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#087E8B] text-white shadow-xs'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.to === '/hse/reports' && hseUnread > 0 && (
                  <span className="px-1.5 py-0.5 text-[11px] font-bold rounded-full bg-[#DC2626] text-white">
                    {hseUnread}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10">
          <button
            type="button"
            onClick={handleSwitchToEmployee}
            className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-lg bg-white/10 text-xs font-medium text-white hover:bg-white/20 cursor-pointer"
          >
            <ArrowLeftRight className="h-3.5 w-3.5 text-[#21C4C3]" />
            <span>Basculer vers Espace Collaborateur</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between no-print">
          <div className="flex items-center gap-3 lg:hidden">
            <Link to="/">
              <SafemaLogo variant="compact" />
            </Link>
            <div>
              <p className="text-sm font-bold text-[#102B46] leading-tight">Pilotage HSE</p>
              <p className="text-[11px] text-slate-500">{currentUser?.fullName}</p>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-xs text-slate-500">
            <span className="inline-block h-2 w-2 rounded-full bg-[#21C4C3]" />
            <span>Espace Responsable HSE — Démonstration interactive</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSwitchToEmployee}
              className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-[#102B46] hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeftRight className="h-3.5 w-3.5 text-[#087E8B]" />
              <span>Collaborateur</span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              title="Réinitialiser la démonstration"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Réinitialiser</span>
            </button>

            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/login');
              }}
              title="Déconnexion démo"
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#DC2626] cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-10 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav
        aria-label="Navigation mobile HSE"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#102B46] text-white px-2 py-1.5 flex items-center justify-around no-print"
      >
        {[
          { to: '/hse', label: 'Synthèse', icon: LayoutDashboard, end: true },
          { to: '/hse/reports', label: 'Signalements', icon: AlertTriangle },
          { to: '/hse/actions', label: 'Actions', icon: CheckSquare },
          { to: '/hse/signage', label: 'QR Zones', icon: QrCode },
          { to: '/hse/analytics', label: 'Stats', icon: BarChart3 },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[11px] font-medium ${
                  isActive ? 'text-[#21C4C3]' : 'text-slate-300'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <ConfirmDialog
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        onConfirm={() => {
          void resetDemoData();
        }}
        title="Réinitialiser les données de démonstration ?"
        description="Tous les signalements, points, actions correctives et validations créés pendant la démonstration seront remplacés par le jeu de données initial."
        confirmLabel="Réinitialiser la démo"
      />
    </div>
  );
};
