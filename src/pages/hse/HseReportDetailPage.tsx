import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Plus, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import {
  ACTION_STATUS_LABELS,
  ACTION_STATUS_STYLES,
  POINTS_CONFIG,
  REPORT_STATUS_LABELS,
  REPORT_STATUS_STYLES,
  REPORT_TYPE_LABELS,
  SEVERITY_LABELS,
  SEVERITY_STYLES,
  formatDateFr,
  formatDateTimeFr,
} from '../../lib/labels';
import { useSafemaStore } from '../../stores/useSafemaStore';
import type { ReportStatus } from '../../types';

export const HseReportDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const db = useSafemaStore((s) => s.db);
  const assignCorrectiveAction = useSafemaStore((s) => s.assignCorrectiveAction);
  const updateReportStatus = useSafemaStore((s) => s.updateReportStatus);
  const validateAndResolveReport = useSafemaStore((s) => s.validateAndResolveReport);

  const report = db.reports.find((r) => r.id === id);

  const [feedback, setFeedback] = useState(report?.hseFeedback ?? '');
  const [actionTitle, setActionTitle] = useState('');
  const [actionDesc, setActionDesc] = useState('');
  const [assigneeName, setAssigneeName] = useState('Rachid Berrada');
  const [actionDeptId, setActionDeptId] = useState(
    report?.departmentId ?? db.departments[0]?.id ?? ''
  );
  const [dueDate, setDueDate] = useState(
    new Date(Date.now() + 3 * 86400 * 1000).toISOString().slice(0, 10)
  );

  if (!report) {
    return (
      <Card className="text-center py-10">
        <p className="text-sm text-slate-600">Signalement introuvable.</p>
        <Link to="/hse/reports" className="mt-4 inline-block">
          <Button variant="outline">Retour</Button>
        </Link>
      </Card>
    );
  }

  const dept = db.departments.find((d) => d.id === report.departmentId);
  const zone = db.zones.find((z) => z.id === report.zoneId);
  const actions = db.correctiveActions.filter((a) => a.reportId === report.id);
  const pointsValue =
    report.type === 'amelioration' ? POINTS_CONFIG.improvement : POINTS_CONFIG.report;

  const handleAssignAction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actionTitle.trim()) return;
    await assignCorrectiveAction({
      reportId: report.id,
      title: actionTitle,
      description: actionDesc || actionTitle,
      assigneeName,
      departmentId: actionDeptId,
      dueDate: new Date(dueDate).toISOString(),
    });
    setActionTitle('');
    setActionDesc('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link
        to="/hse/reports"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#087E8B]"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux signalements
      </Link>

      <Card className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#087E8B]">
              <span>{report.reference}</span>
              <span>•</span>
              <span>{REPORT_TYPE_LABELS[report.type]}</span>
            </div>
            <h1 className="font-heading text-2xl font-bold text-[#102B46] mt-1">
              {report.title}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Soumis par <strong>{report.reporterName}</strong> • {dept?.name}
              {zone ? ` (${zone.name})` : ''} • {formatDateTimeFr(report.createdAt)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                SEVERITY_STYLES[report.severity]
              }`}
            >
              {SEVERITY_LABELS[report.severity]}
            </span>
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                REPORT_STATUS_STYLES[report.status]
              }`}
            >
              {REPORT_STATUS_LABELS[report.status]}
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed bg-[#F1F7FA] p-4 rounded-xl border border-slate-200/70">
          {report.description}
        </p>

        {report.photoDataUrl && (
          <img
            src={report.photoDataUrl}
            alt="Photo jointe"
            className="w-full max-h-80 object-cover rounded-xl border border-slate-200"
          />
        )}
      </Card>

      {/* HSE Status, Feedback & Validation */}
      <Card className="space-y-4">
        <h2 className="font-heading text-base font-bold text-[#102B46]">
          Traitement HSE & validation
        </h2>

        <div>
          <label
            htmlFor="hse-feedback"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Retour / commentaire HSE pour le collaborateur
          </label>
          <textarea
            id="hse-feedback"
            rows={3}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Ex : Intervention effectuée, zone sécurisée. Merci pour votre vigilance !"
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-2 focus:outline-[#087E8B]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            {(['nouveau', 'en_cours', 'resolu'] as ReportStatus[]).map((st) => (
              <Button
                key={st}
                size="sm"
                variant={report.status === st ? 'secondary' : 'outline'}
                onClick={() => void updateReportStatus(report.id, st, feedback)}
              >
                {REPORT_STATUS_LABELS[st]}
              </Button>
            ))}
          </div>

          <Button
            variant="primary"
            onClick={() => void validateAndResolveReport(report.id, feedback)}
          >
            <ShieldCheck className="h-4 w-4" />
            {report.pointsAwarded
              ? 'Clôturer comme résolu (points déjà attribués)'
              : `Résoudre et valider (+${pointsValue} pts)`}
          </Button>
        </div>

        {report.pointsAwarded && (
          <p className="text-xs text-[#16A34A] font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4" />
            Contribution déjà validée ({report.validatedBy}). Aucun doublon de points possible.
          </p>
        )}
      </Card>

      {/* Assign Corrective Action */}
      <Card className="space-y-4">
        <h2 className="font-heading text-base font-bold text-[#102B46]">
          Actions correctives associées ({actions.length})
        </h2>

        {actions.length > 0 && (
          <div className="space-y-2.5">
            {actions.map((act) => (
              <div
                key={act.id}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <p className="text-sm font-bold text-[#102B46]">{act.title}</p>
                  <p className="text-xs text-slate-600">{act.description}</p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Responsable : {act.assigneeName} • Échéance : {formatDateFr(act.dueDate)}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold border shrink-0 ${
                    ACTION_STATUS_STYLES[act.status]
                  }`}
                >
                  {ACTION_STATUS_LABELS[act.status]}
                </span>
              </div>
            ))}
          </div>
        )}

        <form
          onSubmit={(e) => void handleAssignAction(e)}
          className="pt-4 border-t border-slate-100 space-y-3"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-[#087E8B]">
            Assigner une nouvelle action corrective
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={actionTitle}
              onChange={(e) => setActionTitle(e.target.value)}
              placeholder="Intitulé de l'action (ex : Réparer le joint de vanne)"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm sm:col-span-2"
            />
            <input
              type="text"
              required
              value={assigneeName}
              onChange={(e) => setAssigneeName(e.target.value)}
              placeholder="Responsable assigné"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
            <input
              type="date"
              required
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
            <select
              value={actionDeptId}
              onChange={(e) => setActionDeptId(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white sm:col-span-2"
            >
              {db.departments.map((d) => (
                <option key={d.id} value={d.id}>
                  Département : {d.name}
                </option>
              ))}
            </select>
            <textarea
              rows={2}
              value={actionDesc}
              onChange={(e) => setActionDesc(e.target.value)}
              placeholder="Précisions techniques (optionnel)..."
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm sm:col-span-2"
            />
          </div>
          <Button type="submit" size="sm">
            <Plus className="h-4 w-4" />
            Assigner l’action corrective
          </Button>
        </form>
      </Card>
    </div>
  );
};
