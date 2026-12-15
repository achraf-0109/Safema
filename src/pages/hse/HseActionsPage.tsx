import React, { useState } from 'react';
import { CheckSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EmptyState } from '../../components/ui/EmptyState';
import {
  ACTION_STATUS_LABELS,
  ACTION_STATUS_STYLES,
  formatDateFr,
} from '../../lib/labels';
import { useSafemaStore } from '../../stores/useSafemaStore';
import type { CorrectiveActionStatus } from '../../types';

export const HseActionsPage: React.FC = () => {
  const actions = useSafemaStore((s) => s.db.correctiveActions);
  const reports = useSafemaStore((s) => s.db.reports);
  const departments = useSafemaStore((s) => s.db.departments);
  const updateCorrectiveActionStatus = useSafemaStore(
    (s) => s.updateCorrectiveActionStatus
  );

  const [statusFilter, setStatusFilter] = useState<CorrectiveActionStatus | 'all'>('all');

  const filtered = actions.filter((a) =>
    statusFilter === 'all' ? true : a.status === statusFilter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#102B46]">
            Actions correctives ({filtered.length})
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Suivez l’exécution des plans d’action et mettez à jour leur avancement.
          </p>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as CorrectiveActionStatus | 'all')}
          className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm text-[#102B46]"
        >
          <option value="all">Tous les statuts</option>
          <option value="a_faire">À faire</option>
          <option value="en_cours">En cours</option>
          <option value="terminee">Terminée</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={CheckSquare}
          title="Aucune action corrective"
          description="Assignez des actions correctives depuis la fiche d'un signalement."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((act) => {
            const linkedReport = reports.find((r) => r.id === act.reportId);
            const dept = departments.find((d) => d.id === act.departmentId);

            return (
              <Card key={act.id}>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      {linkedReport && (
                        <Link
                          to={`/hse/reports/${linkedReport.id}`}
                          className="font-mono font-bold text-[#087E8B] hover:underline"
                        >
                          {linkedReport.reference}
                        </Link>
                      )}
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-600 font-medium">{dept?.name}</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-500">
                        Échéance : {formatDateFr(act.dueDate)}
                      </span>
                    </div>
                    <h2 className="font-heading text-base font-bold text-[#102B46]">
                      {act.title}
                    </h2>
                    <p className="text-xs text-slate-600">{act.description}</p>
                    <p className="text-xs text-slate-500">
                      Responsable : <strong>{act.assigneeName}</strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                        ACTION_STATUS_STYLES[act.status]
                      }`}
                    >
                      {ACTION_STATUS_LABELS[act.status]}
                    </span>
                    {(['a_faire', 'en_cours', 'terminee'] as CorrectiveActionStatus[]).map((st) => (
                      <Button
                        key={st}
                        size="sm"
                        variant={act.status === st ? 'secondary' : 'outline'}
                        onClick={() => void updateCorrectiveActionStatus(act.id, st)}
                      >
                        {ACTION_STATUS_LABELS[st]}
                      </Button>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
