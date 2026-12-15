import React from 'react';
import { Award, BookOpen, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Avatar } from '../../components/ui/Avatar';
import { Card } from '../../components/ui/Card';
import { formatDateFr } from '../../lib/labels';
import { useSafemaStore } from '../../stores/useSafemaStore';

export const ProfilePage: React.FC = () => {
  const currentUser = useSafemaStore((s) => s.getCurrentUser());
  const db = useSafemaStore((s) => s.db);

  if (!currentUser) return null;

  const dept = db.departments.find((d) => d.id === currentUser.departmentId);
  const completedModules = db.learningModules.filter((m) =>
    currentUser.completedModuleIds.includes(m.id)
  );
  const myBadges = db.badges.filter((b) => currentUser.badgeIds.includes(b.id));
  const myTransactions = db.pointTransactions.filter(
    (t) => t.employeeId === currentUser.id
  );
  const myAcks = db.acknowledgments.filter((a) => a.employeeId === currentUser.id);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar name={currentUser.fullName} size="lg" />
          <div>
            <h1 className="font-heading text-2xl font-bold text-[#102B46]">
              {currentUser.fullName}
            </h1>
            <p className="text-sm text-slate-600">{currentUser.jobTitle}</p>
            <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-slate-500">
              <span className="px-2.5 py-0.5 rounded-full bg-[#F1F7FA] border border-slate-200 font-semibold text-[#102B46]">
                {dept?.name}
              </span>
              <span>Matricule : {currentUser.employeeCode}</span>
              <span>•</span>
              <span>Membre depuis le {formatDateFr(currentUser.joinedAt)}</span>
            </div>
          </div>
        </div>

        <div className="bg-[#087E8B]/10 border border-[#087E8B]/20 rounded-xl px-5 py-3 text-center">
          <p className="text-xs font-semibold text-[#087E8B]">Points sécurité</p>
          <p className="font-heading text-2xl font-extrabold text-[#102B46]">
            {currentUser.points} pts
          </p>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <h2 className="font-heading text-base font-bold text-[#102B46] mb-3 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-[#087E8B]" />
            Activités de formation complétées ({completedModules.length})
          </h2>
          {completedModules.length === 0 ? (
            <p className="text-xs text-slate-500">Aucun module complété pour le moment.</p>
          ) : (
            <ul className="space-y-2">
              {completedModules.map((mod) => (
                <li
                  key={mod.id}
                  className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#F1F7FA] text-xs font-medium text-[#102B46]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" />
                  <span>{mod.title}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <h2 className="font-heading text-base font-bold text-[#102B46] mb-3 flex items-center gap-2">
            <Award className="h-4 w-4 text-[#F59E0B]" />
            Badges obtenus ({myBadges.length})
          </h2>
          {myBadges.length === 0 ? (
            <p className="text-xs text-slate-500">Aucun badge débloqué pour le moment.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {myBadges.map((b) => (
                <span
                  key={b.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: b.color }}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {b.name}
                </span>
              ))}
            </div>
          )}

          <div className="mt-5 pt-4 border-t border-slate-100">
            <p className="text-xs font-semibold text-slate-500">
              Validations de consignes QR enregistrées :{' '}
              <strong className="text-[#102B46]">{myAcks.length}</strong>
            </p>
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="font-heading text-base font-bold text-[#102B46] mb-3">
          Historique des contributions
        </h2>
        {myTransactions.length === 0 ? (
          <p className="text-xs text-slate-500">Aucune contribution enregistrée.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {myTransactions.map((tx) => (
              <div key={tx.id} className="py-2.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-[#102B46]">{tx.reason}</p>
                  <p className="text-xs text-slate-400">{formatDateFr(tx.createdAt)}</p>
                </div>
                <span className="text-sm font-bold text-[#087E8B]">+{tx.amount} pts</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
