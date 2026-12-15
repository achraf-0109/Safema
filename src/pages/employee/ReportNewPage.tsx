import React, { useState } from 'react';
import { ArrowLeft, Camera, PhoneCall, Trash2 } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import {
  REPORT_TYPE_LABELS,
  SEVERITY_LABELS,
  compressImageToDataUrl,
} from '../../lib/labels';
import { useSafemaStore } from '../../stores/useSafemaStore';
import type { ReportType, SeverityLevel } from '../../types';

export const ReportNewPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedZoneId = searchParams.get('zoneId') ?? '';

  const zones = useSafemaStore((s) => s.db.zones);
  const departments = useSafemaStore((s) => s.db.departments);
  const currentUser = useSafemaStore((s) => s.getCurrentUser());
  const submitReport = useSafemaStore((s) => s.submitReport);
  const addToast = useSafemaStore((s) => s.addToast);

  const preselectedZone = zones.find((z) => z.id === preselectedZoneId);

  const [type, setType] = useState<ReportType>('danger');
  const [departmentId, setDepartmentId] = useState(
    preselectedZone?.departmentId ?? currentUser?.departmentId ?? departments[0]?.id ?? ''
  );
  const [zoneId, setZoneId] = useState(preselectedZoneId);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState<SeverityLevel>('elevee');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleZoneChange = (nextZoneId: string) => {
    setZoneId(nextZoneId);
    const z = zones.find((item) => item.id === nextZoneId);
    if (z) {
      setDepartmentId(z.departmentId);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToDataUrl(file);
      setPhotoDataUrl(compressed);
    } catch (err) {
      addToast({
        title: 'Erreur image',
        description: err instanceof Error ? err.message : 'Fichier invalide.',
        variant: 'danger',
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (title.trim().length < 5) {
      setErrorMsg('Veuillez saisir un titre descriptif (au moins 5 caractères).');
      return;
    }
    if (description.trim().length < 10) {
      setErrorMsg('Veuillez décrire la situation (au moins 10 caractères).');
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await submitReport({
        type,
        title,
        description,
        departmentId,
        zoneId: zoneId || undefined,
        severity,
        photoDataUrl,
      });
      navigate(`/app/reports/${created.id}`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erreur lors de l’envoi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link
        to="/app/reports"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#087E8B]"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour à mes signalements
      </Link>

      <div>
        <h1 className="font-heading text-2xl font-bold text-[#102B46]">
          Signaler un danger ou une amélioration
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Votre signalement est transmis immédiatement au responsable HSE pour action.
        </p>
      </div>

      <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50/70 border border-red-200 text-xs text-red-900">
        <PhoneCall className="h-4 w-4 text-[#DC2626] shrink-0 mt-0.5" />
        <p>
          <strong>Rappel d’urgence :</strong> en cas de situation critique immédiate (accident
          corporel, incendie, fuite majeure), utilisez les moyens d’alerte d’urgence de
          l’établissement avant de saisir ce formulaire.
        </p>
      </div>

      <Card>
        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-5">
          {errorMsg && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 font-medium">
              {errorMsg}
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="rep-type"
                className="block text-xs font-semibold text-[#102B46] mb-1.5"
              >
                Type de signalement
              </label>
              <select
                id="rep-type"
                value={type}
                onChange={(e) => setType(e.target.value as ReportType)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-[#102B46] bg-white focus:outline-2 focus:outline-[#087E8B]"
              >
                {(Object.keys(REPORT_TYPE_LABELS) as ReportType[]).map((key) => (
                  <option key={key} value={key}>
                    {REPORT_TYPE_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="rep-severity"
                className="block text-xs font-semibold text-[#102B46] mb-1.5"
              >
                Niveau de gravité
              </label>
              <select
                id="rep-severity"
                value={severity}
                onChange={(e) => setSeverity(e.target.value as SeverityLevel)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-[#102B46] bg-white focus:outline-2 focus:outline-[#087E8B]"
              >
                {(Object.keys(SEVERITY_LABELS) as SeverityLevel[]).map((key) => (
                  <option key={key} value={key}>
                    {SEVERITY_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="rep-zone"
                className="block text-xs font-semibold text-[#102B46] mb-1.5"
              >
                Zone industrielle concernée
              </label>
              <select
                id="rep-zone"
                value={zoneId}
                onChange={(e) => handleZoneChange(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-[#102B46] bg-white focus:outline-2 focus:outline-[#087E8B]"
              >
                <option value="">Zone générale / Autre</option>
                {zones.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="rep-dept"
                className="block text-xs font-semibold text-[#102B46] mb-1.5"
              >
                Département
              </label>
              <select
                id="rep-dept"
                value={departmentId}
                onChange={(e) => setDepartmentId(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-[#102B46] bg-white focus:outline-2 focus:outline-[#087E8B]"
              >
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="rep-title"
              className="block text-xs font-semibold text-[#102B46] mb-1.5"
            >
              Titre du signalement *
            </label>
            <input
              id="rep-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex : Fuite d’eau devant la ligne d’embouteillage"
              className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#102B46] focus:outline-2 focus:outline-[#087E8B]"
            />
          </div>

          <div>
            <label
              htmlFor="rep-desc"
              className="block text-xs font-semibold text-[#102B46] mb-1.5"
            >
              Description détaillée *
            </label>
            <textarea
              id="rep-desc"
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Précisez la localisation exacte, le risque observé et les mesures immédiates éventuellement prises..."
              className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#102B46] focus:outline-2 focus:outline-[#087E8B]"
            />
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#102B46] mb-1.5">
              Photo illustrative (optionnelle)
            </span>
            {!photoDataUrl ? (
              <label className="flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed border-slate-200 hover:border-[#087E8B] cursor-pointer text-sm text-slate-600 bg-[#F1F7FA]/50">
                <Camera className="h-5 w-5 text-[#087E8B]" />
                <span>Ajouter ou prendre une photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => void handlePhotoUpload(e)}
                  className="hidden"
                />
              </label>
            ) : (
              <div className="relative rounded-xl overflow-hidden border border-slate-200">
                <img
                  src={photoDataUrl}
                  alt="Aperçu du signalement"
                  className="w-full max-h-60 object-cover"
                />
                <button
                  type="button"
                  onClick={() => setPhotoDataUrl(undefined)}
                  className="absolute top-2 right-2 p-2 rounded-lg bg-white/90 text-[#DC2626] shadow-sm hover:bg-white cursor-pointer"
                  aria-label="Supprimer la photo"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Link to="/app/reports">
              <Button variant="outline">Annuler</Button>
            </Link>
            <Button type="submit" disabled={isSubmitting} size="lg">
              {isSubmitting ? 'Envoi en cours...' : 'Soumettre le signalement'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
