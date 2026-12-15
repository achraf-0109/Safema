import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Megaphone,
  QrCode,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import {
  REPORT_STATUS_LABELS,
  REPORT_STATUS_STYLES,
  formatRelativeTimeFr,
} from '../../lib/labels';
import { useSafemaStore } from '../../stores/useSafemaStore';

export const EmployeeDashboardPage: React.FC = () => {
  const currentUser = useSafemaStore((s) => s.getCurrentUser());
  const db = useSafemaStore((s) => s.db);

  if (!currentUser) return null;

  const userDept = db.departments.find((d) => d.id === currentUser.departmentId);

  // Normalized department ranking
  const deptRanking = db.departments
    .map((dept) => {
      const deptEmployees = db.employees.filter((e) => e.departmentId === dept.id);
      const totalPoints = deptEmployees.reduce((sum, e) => sum + e.points, 0);
      const normalizedScore = Math.round((totalPoints / Math.max(dept.memberCount, 1)) * 10);
      return { dept, totalPoints, normalizedScore };
    })
    .sort((a, b) => b.normalizedScore - a.normalizedScore);

  const myDeptRank = deptRanking.findIndex((r) => r.dept.id === currentUser.departmentId) + 1;

  const myReports = db.reports.filter((r) => r.reporterId === currentUser.id);
  const myTransactions = db.pointTransactions
    .filter((t) => t.employeeId === currentUser.id)
    .slice(0, 4);

  const myNotifications = db.notifications
    .filter(
      (n) =>
        n.targetRole === 'employee' &&
        (!n.targetEmployeeId || n.targetEmployeeId === currentUser.id)
    )
    .slice(0, 4);

  const activeCampaigns = db.campaigns.filter(
    (c) =>
      c.isActive &&
      (c.targetDepartmentId === 'all' || c.targetDepartmentId === currentUser.departmentId)
  );

  const completedCount = currentUser.completedModuleIds.length;
  const totalModules = db.learningModules.length;
  const learningPct = Math.round((completedCount / Math.max(totalModules, 1)) * 100);

  const dailyTip = db.dailyTips[0];
  const currentChallenge = db.challenges[0];

  return (
    <div className="space-y-6">
      {/* Welcome + Quick Actions */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#087E8B]/10 text-[#087E8B] text-xs font-semibold mb-2">
            <span>Département {userDept?.name}</span>
            <span>•</span>
            <span>{currentUser.employeeCode}</span>
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#102B46]">
            Bonjour, {currentUser.fullName.split(' ')[0]}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Votre vigilance quotidienne renforce la sécurité de toute l’équipe.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link to="/app/reports/new">
            <Button variant="danger" size="lg">
              <AlertTriangle className="h-5 w-5" />
              Signaler un danger
            </Button>
          </Link>
          <Link to="/app/scan">
            <Button variant="secondary" size="lg">
              <QrCode className="h-5 w-5 text-[#21C4C3]" />
              Scanner un QR code
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card padding="sm">
          <p className="text-xs font-medium text-slate-500">Mes points sécurité</p>
          <p className="font-heading text-2xl font-extrabold text-[#087E8B] mt-1">
            {currentUser.points} pts
          </p>
          <Link to="/app/league" className="text-xs text-[#087E8B] hover:underline mt-1 inline-block">
            Voir la Safety League →
          </Link>
        </Card>

        <Card padding="sm">
          <p className="text-xs font-medium text-slate-500">Classement département</p>
          <p className="font-heading text-2xl font-extrabold text-[#102B46] mt-1">
            #{myDeptRank} / {deptRanking.length}
          </p>
          <p className="text-xs text-slate-500 mt-1">{userDept?.name}</p>
        </Card>

        <Card padding="sm">
          <p className="text-xs font-medium text-slate-500">Progression formation</p>
          <p className="font-heading text-2xl font-extrabold text-[#102B46] mt-1">
            {learningPct}%
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {completedCount} / {totalModules} activités
          </p>
        </Card>

        <Card padding="sm">
          <p className="text-xs font-medium text-slate-500">Mes signalements</p>
          <p className="font-heading text-2xl font-extrabold text-[#102B46] mt-1">
            {myReports.length}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {myReports.filter((r) => r.status === 'resolu').length} résolu(s)
          </p>
        </Card>
      </div>

      {/* Daily Tip + Current Challenge */}
      <div className="grid lg:grid-cols-2 gap-6">
        {dailyTip && (
          <Card className="border-l-4 border-l-[#21C4C3]">
            <div className="flex items-start gap-3.5">
              <div className="h-10 w-10 rounded-xl bg-[#21C4C3]/15 text-[#087E8B] flex items-center justify-center shrink-0">
                <Lightbulb className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#087E8B]">
                    Conseil sécurité du jour
                  </span>
                </div>
                <h2 className="font-heading text-base font-bold text-[#102B46] mt-1">
                  {dailyTip.title}
                </h2>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">{dailyTip.content}</p>
              </div>
            </div>
          </Card>
        )}

        {currentChallenge && (
          <Card className="border-l-4 border-l-[#F59E0B]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-amber-50 text-[#F59E0B] flex items-center justify-center shrink-0">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                    Défi sécurité en cours
                  </span>
                  <h2 className="font-heading text-base font-bold text-[#102B46] mt-1">
                    {currentChallenge.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">{currentChallenge.description}</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold shrink-0">
                +{currentChallenge.pointsReward} pts
              </span>
            </div>
          </Card>
        )}
      </div>

      {/* Active Campaigns */}
      {activeCampaigns.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-[#102B46] flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-[#087E8B]" />
              Campagnes de prévention actives
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeCampaigns.slice(0, 3).map((camp) => (
              <Card key={camp.id} padding="none" className="overflow-hidden flex flex-col">
                <img
                  src={camp.imageUrl}
                  alt={camp.title}
                  className="h-32 w-full object-cover"
                />
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-semibold text-[#087E8B] uppercase tracking-wider">
                      {camp.topic}
                    </span>
                    <h3 className="font-heading text-sm font-bold text-[#102B46] mt-1">
                      {camp.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{camp.description}</p>
                  </div>
                  {camp.linkedModuleId && (
                    <Link
                      to={`/app/learning/${camp.linkedModuleId}`}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#087E8B] hover:underline"
                    >
                      Participer au module <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Grid: Notifications, Report Status, Recent Contributions */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-base font-bold text-[#102B46] flex items-center gap-2">
              <Bell className="h-4 w-4 text-[#087E8B]" />
              Notifications récentes
            </h2>
            <Link to="/app/notifications" className="text-xs font-semibold text-[#087E8B] hover:underline">
              Tout voir
            </Link>
          </div>
          <div className="space-y-2.5">
            {myNotifications.length === 0 ? (
              <p className="text-xs text-slate-500">Aucune notification récente.</p>
            ) : (
              myNotifications.map((notif) => (
                <Link
                  key={notif.id}
                  to={notif.linkTo || '/app/notifications'}
                  className={`block p-3 rounded-lg border text-xs transition-colors ${
                    notif.isRead
                      ? 'border-slate-100 bg-slate-50/50'
                      : 'border-[#087E8B]/20 bg-[#F1F7FA]'
                  }`}
                >
                  <p className="font-semibold text-[#102B46]">{notif.title}</p>
                  <p className="text-slate-600 mt-0.5 line-clamp-2">{notif.message}</p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {formatRelativeTimeFr(notif.createdAt)}
                  </p>
                </Link>
              ))
            )}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-base font-bold text-[#102B46] flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#087E8B]" />
              Suivi de mes signalements
            </h2>
            <Link to="/app/reports" className="text-xs font-semibold text-[#087E8B] hover:underline">
              Historique
            </Link>
          </div>
          <div className="space-y-2.5">
            {myReports.length === 0 ? (
              <p className="text-xs text-slate-500">Aucun signalement soumis pour le moment.</p>
            ) : (
              myReports.slice(0, 4).map((rep) => (
                <Link
                  key={rep.id}
                  to={`/app/reports/${rep.id}`}
                  className="flex items-center justify-between gap-2 p-3 rounded-lg border border-slate-100 hover:border-slate-200 bg-slate-50/50"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#102B46] truncate">{rep.title}</p>
                    <p className="text-[11px] text-slate-500">{rep.reference}</p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border shrink-0 ${
                      REPORT_STATUS_STYLES[rep.status]
                    }`}
                  >
                    {REPORT_STATUS_LABELS[rep.status]}
                  </span>
                </Link>
              ))
            )}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-base font-bold text-[#102B46] flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#087E8B]" />
              Contributions récentes
            </h2>
            <Link to="/app/profile" className="text-xs font-semibold text-[#087E8B] hover:underline">
              Mon profil
            </Link>
          </div>
          <div className="space-y-2.5">
            {myTransactions.length === 0 ? (
              <p className="text-xs text-slate-500">Aucune contribution enregistrée.</p>
            ) : (
              myTransactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-start justify-between gap-2 p-3 rounded-lg border border-slate-100 bg-slate-50/50"
                >
                  <div className="flex items-start gap-2 min-w-0">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />
                    <p className="text-xs text-[#102B46] line-clamp-2">{tx.reason}</p>
                  </div>
                  <span className="text-xs font-bold text-[#087E8B] shrink-0">
                    +{tx.amount} pts
                  </span>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
