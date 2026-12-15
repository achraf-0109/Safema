import React from 'react';
import { ArrowLeft, CheckCircle2, Clock, MessageSquare, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import {
  ACTION_STATUS_LABELS,
  ACTION_STATUS_STYLES,
  REPORT_STATUS_LABELS,
  REPORT_STATUS_STYLES,
  REPORT_TYPE_LABELS,
  SEVERITY_LABELS,
  SEVERITY_STYLES,
  formatDateFr,
  formatDateTimeFr,
} from '../../lib/labels';
import { useSafemaStore } from '../../stores/useSafemaStore';

export const ReportDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const db = useSafemaStore((s) => s.db);

  const report = db.reports.find((r) => r.id === id);
  if (!report) {
    return (
      <Card className="text-center py-10">
        <p className="text-sm text-slate-600">Signalement introuvable.</p>
        <Link to="/app/reports" className="mt-4 inline-block">
          <Button variant="outline">Retour</Button>
        </Link>
      </Card>
    );
  }

  const dept = db.departments.find((d) => d.id === report.departmentId);
  const zone = db.zones.find((z) => z.id === report.zoneId);
  const actions = db.correctiveActions.filter((a) => a.reportId === report.id);

  const timelineSteps = [
    {
      label: 'Signalement soumis',
      date: formatDateTimeFr(report.createdAt),
      done: true,
    },
    {
      label: 'Pris en charge par le service HSE',
      date:
        report.status === 'en_cours' || report.status === 'resolu'
          ? formatDateTimeFr(report.updatedAt)
          : 'En attente',
      done: report.status === 'en_cours' || report.status === 'resolu',
    },
    {
      label: 'Résolu & contribution validée',
      date: report.validatedAt ? formatDateTimeFr(report.validatedAt) : 'En attente',
      done: report.status === 'resolu',
    },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link
        to="/app/reports"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#087E8B]"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour à mes signalements
      </Link>

      <Card className="space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#087E8B]">
              <span>{report.reference}</span>
              <span>•</span>
              <span>{REPORT_TYPE_LABELS[report.type]}</span>
            </div>
            <h1 className="font-heading text-xl sm:text-2xl font-bold text-[#102B46] mt-1">
              {report.title}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              {dept?.name}
              {zone ? ` — ${zone.name}` : ''} • Soumis le {formatDateTimeFr(report.createdAt)}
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
            alt="Pièce jointe du signalement"
            className="w-full max-h-72 object-cover rounded-xl border border-slate-200"
          />
        )}

        {report.pointsAwarded && (
          <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-900">
            <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
            <span>
              Contribution validée par {report.validatedBy ?? 'le service HSE'} — points
              attribués à votre profil !
            </span>
          </div>
        )}
      </Card>

      {/* Timeline */}
      <Card>
        <h2 className="font-heading text-base font-bold text-[#102B46] mb-4">
          Suivi de progression
        </h2>
        <div className="space-y-4">
          {timelineSteps.map((step) => (
            <div key={step.label} className="flex items-start gap-3">
              <div
                className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 ${
                  step.done
                    ? 'bg-emerald-100 text-[#16A34A]'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {step.done ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <Clock className="h-4 w-4" />
                )}
              </div>
              <div>
                <p
                  className={`text-sm font-semibold ${
                    step.done ? 'text-[#102B46]' : 'text-slate-400'
                  }`}
                >
                  {step.label}
                </p>
                <p className="text-xs text-slate-500">{step.date}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* HSE Feedback */}
      {report.hseFeedback && (
        <Card className="border-l-4 border-l-[#087E8B]">
          <div className="flex items-start gap-3">
            <MessageSquare className="h-5 w-5 text-[#087E8B] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-heading text-sm font-bold text-[#102B46]">
                Retour du responsable HSE
              </h2>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">{report.hseFeedback}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Corrective Actions */}
      <Card>
        <h2 className="font-heading text-base font-bold text-[#102B46] mb-3">
          Actions correctives associées ({actions.length})
        </h2>
        {actions.length === 0 ? (
          <p className="text-xs text-slate-500">
            Aucune action corrective assignée pour le moment.
          </p>
        ) : (
          <div className="space-y-3">
            {actions.map((act) => (
              <div
                key={act.id}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <p className="text-sm font-bold text-[#102B46]">{act.title}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{act.description}</p>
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
      </Card>
    </div>
  );
};
