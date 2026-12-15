import React from 'react';
import { Award, Flag, GraduationCap, Info, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { Avatar } from '../../components/ui/Avatar';
import { Card } from '../../components/ui/Card';
import { POINTS_CONFIG, formatDateFr } from '../../lib/labels';
import { useSafemaStore } from '../../stores/useSafemaStore';

const BADGE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Flag,
  Award,
  GraduationCap,
  ShieldCheck,
  Sparkles,
};

export const LeaguePage: React.FC = () => {
  const db = useSafemaStore((s) => s.db);
  const currentUser = useSafemaStore((s) => s.getCurrentUser());

  const deptLeaderboard = db.departments
    .map((dept) => {
      const members = db.employees.filter((e) => e.departmentId === dept.id);
      const rawPoints = members.reduce((sum, e) => sum + e.points, 0);
      const normalizedScore = Math.round((rawPoints / Math.max(dept.memberCount, 1)) * 10);
      return { dept, rawPoints, normalizedScore, activeMembers: members.length };
    })
    .sort((a, b) => b.normalizedScore - a.normalizedScore);

  const monthlyChampions = [...db.employees]
    .sort((a, b) => b.points - a.points)
    .slice(0, 4);

  const myTransactions = db.pointTransactions.filter(
    (t) => t.employeeId === currentUser?.id
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-[#102B46]">
          Safety Champions League
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Challenge collectif valorisant l’engagement positif en prévention, normalisé selon la
          taille de chaque département.
        </p>
      </div>

      {/* Positive safety culture notice */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200 text-xs text-slate-600">
        <Info className="h-4 w-4 text-[#087E8B] shrink-0 mt-0.5" />
        <p>
          <strong>Éthique de prévention :</strong> les points récompensent exclusivement les
          contributions positives (formations, simulations, signalements validés et propositions
          d’amélioration) — jamais l’absence d’accidents déclarés.
        </p>
      </div>

      {/* Department Leaderboard + Scoring Rules */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-lg font-bold text-[#102B46] flex items-center gap-2">
              <Trophy className="h-5 w-5 text-[#F59E0B]" />
              Classement des départements (score normalisé)
            </h2>
          </div>

          <div className="space-y-3">
            {deptLeaderboard.map((entry, idx) => {
              const isMyDept = entry.dept.id === currentUser?.departmentId;
              const maxScore = Math.max(deptLeaderboard[0]?.normalizedScore ?? 1, 1);
              const pct = Math.round((entry.normalizedScore / maxScore) * 100);

              return (
                <div
                  key={entry.dept.id}
                  className={`p-4 rounded-xl border ${
                    isMyDept
                      ? 'border-[#087E8B] bg-[#F1F7FA]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold ${
                          idx === 0
                            ? 'bg-amber-100 text-amber-800'
                            : idx === 1
                            ? 'bg-slate-200 text-slate-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        #{idx + 1}
                      </span>
                      <div>
                        <p className="font-heading text-sm font-bold text-[#102B46]">
                          {entry.dept.name}{' '}
                          {isMyDept && (
                            <span className="text-xs font-semibold text-[#087E8B]">
                              (Votre équipe)
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-slate-500">
                          Effectif : {entry.dept.memberCount} collab. • {entry.rawPoints} pts bruts
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-heading text-lg font-extrabold text-[#087E8B]">
                        {entry.normalizedScore}
                      </p>
                      <p className="text-[10px] uppercase tracking-wider text-slate-400">
                        Indice / 10 collab.
                      </p>
                    </div>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#087E8B] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <h2 className="font-heading text-base font-bold text-[#102B46] mb-3">
              Barème des points
            </h2>
            <div className="space-y-2.5 text-sm">
              {[
                { label: 'Formation complétée', pts: POINTS_CONFIG.learning },
                { label: 'Simulation terrain réussie', pts: POINTS_CONFIG.simulation },
                { label: 'Signalement de danger validé', pts: POINTS_CONFIG.report },
                { label: "Proposition d'amélioration approuvée", pts: POINTS_CONFIG.improvement },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-[#F1F7FA] text-xs"
                >
                  <span className="font-medium text-[#102B46]">{row.label}</span>
                  <span className="font-bold text-[#087E8B]">+{row.pts} pts</span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="font-heading text-base font-bold text-[#102B46] mb-3">
              Champions du mois
            </h2>
            <div className="space-y-2.5">
              {monthlyChampions.map((emp, idx) => {
                const dept = db.departments.find((d) => d.id === emp.departmentId);
                return (
                  <div key={emp.id} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-xs font-bold text-slate-400 w-4">
                        {idx + 1}.
                      </span>
                      <Avatar name={emp.fullName} size="sm" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#102B46] truncate">
                          {emp.fullName}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">{dept?.name}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#087E8B] shrink-0">
                      {emp.points} pts
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>

      {/* Achievement Badges */}
      <Card>
        <h2 className="font-heading text-lg font-bold text-[#102B46] mb-4">
          Badges & distinctions
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {db.badges.map((badge) => {
            const unlocked = currentUser?.badgeIds.includes(badge.id) ?? false;
            const Icon = BADGE_ICONS[badge.iconName] ?? Award;
            return (
              <div
                key={badge.id}
                className={`p-4 rounded-xl border text-center space-y-2 ${
                  unlocked
                    ? 'border-[#087E8B]/40 bg-[#F1F7FA]'
                    : 'border-slate-200 bg-slate-50/60 opacity-60'
                }`}
              >
                <div
                  className="h-11 w-11 rounded-full mx-auto flex items-center justify-center text-white"
                  style={{ backgroundColor: unlocked ? badge.color : '#94A3B8' }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <p className="font-heading text-sm font-bold text-[#102B46]">{badge.name}</p>
                <p className="text-[11px] text-slate-600">{badge.description}</p>
                <span className="inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                  {unlocked ? 'Débloqué' : badge.criteria}
                </span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Personal History */}
      <Card>
        <h2 className="font-heading text-base font-bold text-[#102B46] mb-3">
          Mon historique de points ({currentUser?.points ?? 0} pts)
        </h2>
        {myTransactions.length === 0 ? (
          <p className="text-xs text-slate-500">Aucune transaction enregistrée.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {myTransactions.map((tx) => (
              <div key={tx.id} className="py-2.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-[#102B46]">{tx.reason}</p>
                  <p className="text-xs text-slate-400">{formatDateFr(tx.createdAt)}</p>
                </div>
                <span className="text-sm font-bold text-[#16A34A] shrink-0">
                  +{tx.amount} pts
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
