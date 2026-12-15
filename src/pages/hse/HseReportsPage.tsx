import React, { useState } from 'react';
import { AlertTriangle, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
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
import type { ReportStatus, ReportType, SeverityLevel } from '../../types';

export const HseReportsPage: React.FC = () => {
  const reports = useSafemaStore((s) => s.db.reports);
  const departments = useSafemaStore((s) => s.db.departments);
  const zones = useSafemaStore((s) => s.db.zones);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ReportStatus | 'all'>('all');
  const [severityFilter, setSeverityFilter] = useState<SeverityLevel | 'all'>('all');
  const [deptFilter, setDeptFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<ReportType | 'all'>('all');

  const filtered = reports.filter((r) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.reference.toLowerCase().includes(q) ||
      r.reporterName.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
    const matchesSev = severityFilter === 'all' || r.severity === severityFilter;
    const matchesDept = deptFilter === 'all' || r.departmentId === deptFilter;
    const matchesType = typeFilter === 'all' || r.type === typeFilter;
    return matchesSearch && matchesStatus && matchesSev && matchesDept && matchesType;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-[#102B46]">
          Gestion des signalements ({filtered.length})
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Analysez les remontées terrain, assignez des actions correctives et validez les
          contributions.
        </p>
      </div>

      {/* Filters */}
      <Card padding="sm">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative lg:col-span-2">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher (titre, référence, auteur)..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-2 focus:outline-[#087E8B]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as ReportStatus | 'all')}
            className="px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white"
          >
            <option value="all">Tous statuts</option>
            <option value="nouveau">Nouveau</option>
            <option value="en_cours">En cours</option>
            <option value="resolu">Résolu</option>
          </select>

          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value as SeverityLevel | 'all')}
            className="px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white"
          >
            <option value="all">Toutes gravités</option>
            {(Object.keys(SEVERITY_LABELS) as SeverityLevel[]).map((s) => (
              <option key={s} value={s}>
                {SEVERITY_LABELS[s]}
              </option>
            ))}
          </select>

          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white"
          >
            <option value="all">Tous départements</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100 overflow-x-auto">
          <button
            type="button"
            onClick={() => setTypeFilter('all')}
            className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
              typeFilter === 'all'
                ? 'bg-[#102B46] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Tous types
          </button>
          {(Object.keys(REPORT_TYPE_LABELS) as ReportType[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
                typeFilter === t
                  ? 'bg-[#102B46] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {REPORT_TYPE_LABELS[t]}
            </button>
          ))}
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          icon={AlertTriangle}
          title="Aucun signalement correspondant"
          description="Modifiez vos filtres pour afficher d'autres signalements."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((rep) => {
            const dept = departments.find((d) => d.id === rep.departmentId);
            const zone = zones.find((z) => z.id === rep.zoneId);
            return (
              <Link key={rep.id} to={`/hse/reports/${rep.id}`} className="block">
                <Card className="hover:border-[#087E8B] transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono font-bold text-[#087E8B]">{rep.reference}</span>
                        <span className="text-slate-400">•</span>
                        <span className="font-semibold text-slate-700">
                          {REPORT_TYPE_LABELS[rep.type]}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-500">
                          {dept?.name}
                          {zone ? ` (${zone.name})` : ''}
                        </span>
                      </div>
                      <h2 className="font-heading text-base font-bold text-[#102B46] truncate">
                        {rep.title}
                      </h2>
                      <p className="text-xs text-slate-500">
                        Par {rep.reporterName} • {formatDateFr(rep.createdAt)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {rep.pointsAwarded && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[#16A34A] border border-emerald-200 text-[11px] font-semibold">
                          Validé
                        </span>
                      )}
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
