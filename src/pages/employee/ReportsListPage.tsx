import React, { useState } from 'react';
import { AlertTriangle, PhoneCall, Plus, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EmptyState } from '../../components/ui/EmptyState';
import {
  REPORT_STATUS_LABELS,
  REPORT_STATUS_STYLES,
  REPORT_TYPE_LABELS,
  SEVERITY_LABELS,
  SEVERITY_STYLES,
  formatDateFr,
} from '../../lib/labels';
import { useSafemaStore } from '../../stores/useSafemaStore';
import type { ReportStatus } from '../../types';

export const ReportsListPage: React.FC = () => {
  const currentUser = useSafemaStore((s) => s.getCurrentUser());
  const reports = useSafemaStore((s) => s.db.reports);
  const departments = useSafemaStore((s) => s.db.departments);
  const zones = useSafemaStore((s) => s.db.zones);

  const [statusFilter, setStatusFilter] = useState<ReportStatus | 'all'>('all');
  const [search, setSearch] = useState('');

  const myReports = reports.filter((r) => r.reporterId === currentUser?.id);
  const filtered = myReports.filter((r) => {
    const matchesStatus = statusFilter === 'all' ? true : r.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.reference.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#102B46]">
            Mes signalements sécurité
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Suivez l’avancement de vos signalements et les actions correctives associées.
          </p>
        </div>
        <Link to="/app/reports/new">
          <Button variant="danger">
            <Plus className="h-4 w-4" />
            Nouveau signalement
          </Button>
        </Link>
      </div>

      {/* Emergency notice */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50/70 border border-red-200 text-xs text-red-900">
        <PhoneCall className="h-4 w-4 text-[#DC2626] shrink-0 mt-0.5" />
        <p>
          <strong>Urgence immédiate :</strong> en cas de danger imminent, d’incendie ou de blessure,
          déclenchez immédiatement les procédures d’urgence et alarmes internes de l’entreprise.
          Safema ne remplace pas les systèmes d’alerte d’urgence.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par titre ou référence (ex: SIG-2026)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-2 focus:outline-[#087E8B]"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as ReportStatus | 'all')}
          className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#102B46] focus:outline-2 focus:outline-[#087E8B]"
        >
          <option value="all">Tous les statuts</option>
          <option value="nouveau">Nouveau</option>
          <option value="en_cours">En cours</option>
          <option value="resolu">Résolu</option>
        </select>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={AlertTriangle}
          title="Aucun signalement trouvé"
          description="Aucun signalement ne correspond à votre recherche ou vous n'avez pas encore soumis de signalement."
          action={
            <Link to="/app/reports/new">
              <Button>Créer un signalement</Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((rep) => {
            const dept = departments.find((d) => d.id === rep.departmentId);
            const zone = zones.find((z) => z.id === rep.zoneId);
            return (
              <Link key={rep.id} to={`/app/reports/${rep.id}`} className="block">
                <Card className="hover:border-[#087E8B]/50 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono font-bold text-[#087E8B]">{rep.reference}</span>
                        <span className="text-slate-400">•</span>
                        <span className="font-medium text-slate-600">
                          {REPORT_TYPE_LABELS[rep.type]}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-500">
                          {zone ? zone.name : dept?.name}
                        </span>
                      </div>
                      <h2 className="font-heading text-base font-bold text-[#102B46] truncate">
                        {rep.title}
                      </h2>
                      <p className="text-xs text-slate-500">
                        Soumis le {formatDateFr(rep.createdAt)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                          SEVERITY_STYLES[rep.severity]
                        }`}
                      >
                        {SEVERITY_LABELS[rep.severity]}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                          REPORT_STATUS_STYLES[rep.status]
                        }`}
                      >
                        {REPORT_STATUS_LABELS[rep.status]}
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};
