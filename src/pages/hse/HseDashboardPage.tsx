import React from 'react';
import {
  AlertTriangle,
  Bell,
  CheckCheck,
  CheckCircle2,
  Clock,
  Info,
  QrCode,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import {
  REPORT_STATUS_LABELS,
  REPORT_STATUS_STYLES,
  SEVERITY_LABELS,
  SEVERITY_STYLES,
  formatRelativeTimeFr,
} from '../../lib/labels';
import { useSafemaStore } from '../../stores/useSafemaStore';

const SEVERITY_COLORS: Record<string, string> = {
  faible: '#64748B',
  moyenne: '#F59E0B',
  elevee: '#EA580C',
  critique: '#DC2626',
};

export const HseDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const db = useSafemaStore((s) => s.db);
  const markNotificationRead = useSafemaStore((s) => s.markNotificationRead);
  const markAllNotificationsRead = useSafemaStore((s) => s.markAllNotificationsRead);

  const employeeList = db.employees.filter((e) => e.role === 'employee');
  const activeReporters = new Set(db.reports.map((r) => r.reporterId));
  const participationRate = Math.round(
    (activeReporters.size / Math.max(employeeList.length, 1)) * 100
  );

  const totalPossibleCompletions = employeeList.length * db.learningModules.length;
  const actualCompletions = employeeList.reduce(
    (sum, e) => sum + e.completedModuleIds.length,
    0
  );
  const trainingRate = Math.round(
    (actualCompletions / Math.max(totalPossibleCompletions, 1)) * 100
  );

  const hazardsCount = db.reports.filter((r) => r.type === 'danger').length;
  const nearMissCount = db.reports.filter((r) => r.type === 'presque_accident').length;
  const completedActions = db.correctiveActions.filter((a) => a.status === 'terminee').length;
  const actionCompletionRate = Math.round(
    (completedActions / Math.max(db.correctiveActions.length, 1)) * 100
  );

  const resolvedReports = db.reports.filter((r) => r.status === 'resolu');
  const avgResolutionDays =
    resolvedReports.length === 0
      ? 0
      : Number(
          (
            resolvedReports.reduce((sum, r) => {
              const diff =
                (new Date(r.updatedAt).getTime() - new Date(r.createdAt).getTime()) /
                (1000 * 3600 * 24);
              return sum + Math.max(diff, 0.5);
            }, 0) / resolvedReports.length
          ).toFixed(1)
        );

  const hseNotifications = db.notifications.filter((n) => n.targetRole === 'hse');
  const unreadHse = hseNotifications.filter((n) => !n.isRead).length;

  const deptEngagementData = db.departments.map((dept) => {
    const members = db.employees.filter((e) => e.departmentId === dept.id);
    const pts = members.reduce((sum, e) => sum + e.points, 0);
    return {
      name: dept.name,
      score: Math.round((pts / Math.max(dept.memberCount, 1)) * 10),
    };
  });

  const severityData = (['faible', 'moyenne', 'elevee', 'critique'] as const).map((sev) => ({
    name: SEVERITY_LABELS[sev],
    value: db.reports.filter((r) => r.severity === sev).length,
    color: SEVERITY_COLORS[sev],
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#102B46]">
            Tableau de bord Responsable HSE
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Pilotage consolidé de la prévention, des signalements et des actions correctives.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link to="/hse/reports">
            <Button variant="primary" size="sm">
              <AlertTriangle className="h-4 w-4" />
              Gérer les signalements
            </Button>
          </Link>
          <Link to="/hse/signage">
            <Button variant="outline" size="sm">
              <QrCode className="h-4 w-4" />
              Signalétique QR
            </Button>
          </Link>
        </div>
      </div>

      {/* Demo Data Notice */}
      <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-600">
        <Info className="h-4 w-4 text-[#087E8B] shrink-0" />
        <span>
          <strong>Indicateurs de démonstration :</strong> les KPI et graphiques sont calculés en
          temps réel à partir des données locales de démonstration.
        </span>
      </div>

      {/* 8 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card padding="sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Participation collaborateurs</span>
            <TrendingUp className="h-4 w-4 text-[#087E8B]" />
          </div>
          <p className="font-heading text-2xl font-extrabold text-[#102B46] mt-1">
            {participationRate}%
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {activeReporters.size} contributeur(s) actif(s)
          </p>
        </Card>

        <Card padding="sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Complétion formations</span>
            <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
          </div>
          <p className="font-heading text-2xl font-extrabold text-[#102B46] mt-1">
            {trainingRate}%
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {actualCompletions} modules validés
          </p>
        </Card>

        <Card padding="sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Dangers signalés</span>
            <ShieldAlert className="h-4 w-4 text-[#DC2626]" />
          </div>
          <p className="font-heading text-2xl font-extrabold text-[#DC2626] mt-1">
            {hazardsCount}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Sur {db.reports.length} signalements totaux
          </p>
        </Card>

        <Card padding="sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Presque-accidents</span>
            <AlertTriangle className="h-4 w-4 text-[#F59E0B]" />
          </div>
          <p className="font-heading text-2xl font-extrabold text-[#F59E0B] mt-1">
            {nearMissCount}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">Prévention proactive</p>
        </Card>

        <Card padding="sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Actions terminées</span>
            <CheckCircle2 className="h-4 w-4 text-[#087E8B]" />
          </div>
          <p className="font-heading text-2xl font-extrabold text-[#087E8B] mt-1">
            {actionCompletionRate}%
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {completedActions} / {db.correctiveActions.length} actions
          </p>
        </Card>

        <Card padding="sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Délai moyen résolution</span>
            <Clock className="h-4 w-4 text-[#102B46]" />
          </div>
          <p className="font-heading text-2xl font-extrabold text-[#102B46] mt-1">
            {avgResolutionDays} j
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Sur {resolvedReports.length} dossiers résolus
          </p>
        </Card>

        <Card padding="sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Validations consignes QR</span>
            <QrCode className="h-4 w-4 text-[#087E8B]" />
          </div>
          <p className="font-heading text-2xl font-extrabold text-[#102B46] mt-1">
            {db.acknowledgments.length}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Dont {db.acknowledgments.filter((a) => a.isCrossDepartment).length} inter-départements
          </p>
        </Card>

        <Card padding="sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Taux d’engagement</span>
            <TrendingUp className="h-4 w-4 text-[#16A34A]" />
          </div>
          <p className="font-heading text-2xl font-extrabold text-[#16A34A] mt-1">
            {Math.min(100, Math.round((participationRate + trainingRate) / 2))}%
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">Indice global démo</p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="font-heading text-base font-bold text-[#102B46] mb-4">
            Indice d’engagement par département
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptEngagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#102B46' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip />
                <Bar dataKey="score" name="Indice normalisé" fill="#087E8B" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="font-heading text-base font-bold text-[#102B46] mb-4">
            Répartition des signalements par gravité
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={severityData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={88}
                  paddingAngle={4}
                >
                  {severityData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-xs mt-2">
            {severityData.map((item) => (
              <span key={item.name} className="inline-flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.name} ({item.value})
              </span>
            ))}
          </div>
        </Card>
      </div>

      {/* HSE Notifications + Latest Reports */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-base font-bold text-[#102B46] flex items-center gap-2">
              <Bell className="h-4 w-4 text-[#087E8B]" />
              Alertes HSE ({unreadHse} non lue{unreadHse > 1 ? 's' : ''})
            </h2>
            {unreadHse > 0 && (
              <button
                type="button"
                onClick={() => void markAllNotificationsRead('hse')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#087E8B] hover:underline cursor-pointer"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Tout lire
              </button>
            )}
          </div>
          <div className="space-y-2.5">
            {hseNotifications.slice(0, 5).map((n) => (
              <div
                key={n.id}
                onClick={() => {
                  void markNotificationRead(n.id);
                  if (n.linkTo) navigate(n.linkTo);
                }}
                className={`p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                  n.isRead
                    ? 'border-slate-100 bg-slate-50/60'
                    : 'border-amber-200 bg-amber-50/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold text-[#102B46]">{n.title}</p>
                  <span className="text-[11px] text-slate-400 shrink-0">
                    {formatRelativeTimeFr(n.createdAt)}
                  </span>
                </div>
                <p className="text-slate-600 mt-0.5">{n.message}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-base font-bold text-[#102B46]">
              Derniers signalements reçus
            </h2>
            <Link to="/hse/reports" className="text-xs font-semibold text-[#087E8B] hover:underline">
              Voir tous
            </Link>
          </div>
          <div className="space-y-2.5">
            {db.reports.slice(0, 5).map((rep) => (
              <Link
                key={rep.id}
                to={`/hse/reports/${rep.id}`}
                className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-100 hover:border-[#087E8B]/40 bg-slate-50/50"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#102B46] truncate">{rep.title}</p>
                  <p className="text-[11px] text-slate-500">
                    {rep.reference} • {rep.reporterName}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                      SEVERITY_STYLES[rep.severity]
                    }`}
                  >
                    {SEVERITY_LABELS[rep.severity]}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                      REPORT_STATUS_STYLES[rep.status]
                    }`}
                  >
                    {REPORT_STATUS_LABELS[rep.status]}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
