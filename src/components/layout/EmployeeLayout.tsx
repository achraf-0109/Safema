import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  Bell,
  BookOpen,
  LayoutDashboard,
  LogOut,
  QrCode,
  RotateCcw,
  ShieldCheck,
  Trophy,
  User,
} from 'lucide-react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useSafemaStore } from '../../stores/useSafemaStore';
import { Avatar } from '../ui/Avatar';
import { ConfirmDialog } from '../ui/Modal';
import { SafemaLogo } from '../ui/SafemaLogo';

const NAV_ITEMS = [
  { to: '/app', label: 'Tableau de bord', icon: LayoutDashboard, end: true },
  { to: '/app/learning', label: 'Formation', icon: BookOpen },
  { to: '/app/reports', label: 'Signalements', icon: AlertTriangle },
  { to: '/app/league', label: 'Safety League', icon: Trophy },
  { to: '/app/zones', label: 'Consignes de sécurité', icon: ShieldCheck },
  { to: '/app/notifications', label: 'Notifications', icon: Bell },
  { to: '/app/profile', label: 'Mon profil', icon: User },
];

export const EmployeeLayout: React.FC = () => {
  const navigate = useNavigate();
  const currentUser = useSafemaStore((s) => s.getCurrentUser());
  const departments = useSafemaStore((s) => s.db.departments);
  const notifications = useSafemaStore((s) => s.db.notifications);
  const loginAsRole = useSafemaStore((s) => s.loginAsRole);
  const logout = useSafemaStore((s) => s.logout);
  const resetDemoData = useSafemaStore((s) => s.resetDemoData);

  const [confirmReset, setConfirmReset] = useState(false);

  const dept = departments.find((d) => d.id === currentUser?.departmentId);
  const unreadCount = notifications.filter(
    (n) =>
      !n.isRead &&
      n.targetRole === 'employee' &&
      (!n.targetEmployeeId || n.targetEmployeeId === currentUser?.id)
  ).length;

  const handleSwitchToHse = () => {
    loginAsRole('hse');
    navigate('/hse');
  };

  return (
    <div className="min-h-screen bg-[#F1F7FA] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-slate-200/80 z-30 no-print">
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-100">
          <Link to="/" className="focus:outline-none">
            <SafemaLogo />
          </Link>
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#087E8B]/10 text-[#087E8B]">
            Démo
          </span>
        </div>

        <div className="px-4 py-4 border-b border-slate-100">
          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F1F7FA]/80">
            <Avatar name={currentUser?.fullName ?? 'Collaborateur'} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#102B46] truncate">
                {currentUser?.fullName}
              </p>
              <p className="text-xs text-slate-500 truncate">{dept?.name}</p>
            </div>
            <span className="text-xs font-bold text-[#087E8B] bg-white px-2 py-0.5 rounded-md border border-slate-200">
              {currentUser?.points ?? 0} pts
            </span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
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
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#102B46]'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.to === '/app/notifications' && unreadCount > 0 && (
                  <span className="px-1.5 py-0.5 text-[11px] font-bold rounded-full bg-[#DC2626] text-white">
                    {unreadCount}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-100 space-y-2">
          <Link
            to="/app/scan"
            className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-lg bg-[#102B46] text-white text-sm font-medium hover:bg-[#193d61] transition-colors"
          >
            <QrCode className="h-4 w-4 text-[#21C4C3]" />
            <span>Scanner un QR code</span>
          </Link>
          <button
            type="button"
            onClick={handleSwitchToHse}
            className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-lg border border-slate-200 text-xs font-medium text-[#102B46] hover:bg-slate-50 cursor-pointer"
          >
            <ArrowLeftRight className="h-3.5 w-3.5 text-[#087E8B]" />
            <span>Basculer vers Espace HSE</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between no-print">
          <div className="flex items-center gap-3 lg:hidden">
            <Link to="/">
              <SafemaLogo variant="compact" />
            </Link>
            <div>
              <p className="text-sm font-bold text-[#102B46] leading-tight">
                {currentUser?.fullName}
              </p>
              <p className="text-[11px] text-slate-500">{dept?.name}</p>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-xs text-slate-500">
            <span className="inline-block h-2 w-2 rounded-full bg-[#16A34A]" />
            <span>Mode démonstration collaborateur (données locales)</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSwitchToHse}
              className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-[#102B46] hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeftRight className="h-3.5 w-3.5 text-[#087E8B]" />
              <span>HSE</span>
            </button>
            <Link
              to="/app/notifications"
              className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 h-4 min-w-4 px-1 rounded-full bg-[#DC2626] text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Link>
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
              title="Changer de compte"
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

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navigation mobile collaborateur"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 px-2 py-1.5 flex items-center justify-around no-print"
      >
        {[
          { to: '/app', label: 'Accueil', icon: LayoutDashboard, end: true },
          { to: '/app/learning', label: 'Formation', icon: BookOpen },
          { to: '/app/scan', label: 'Scanner', icon: QrCode },
          { to: '/app/reports', label: 'Signaler', icon: AlertTriangle },
          { to: '/app/league', label: 'League', icon: Trophy },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[11px] font-medium ${
                  isActive ? 'text-[#087E8B]' : 'text-slate-500'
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
