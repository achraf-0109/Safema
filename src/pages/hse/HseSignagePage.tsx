import React, { useState } from 'react';
import {
  AlertTriangle,
  Download,
  Edit3,
  ExternalLink,
  HardHat,
  Plus,
  Printer,
  ShieldAlert,
} from 'lucide-react';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { SafemaLogo } from '../../components/ui/SafemaLogo';
import { useSafemaStore } from '../../stores/useSafemaStore';
import type { IndustrialZone } from '../../types';

export const HseSignagePage: React.FC = () => {
  const zones = useSafemaStore((s) => s.db.zones);
  const departments = useSafemaStore((s) => s.db.departments);
  const upsertZone = useSafemaStore((s) => s.upsertZone);

  const [editingZone, setEditingZone] = useState<IndustrialZone | null>(null);
  const [isNewZone, setIsNewZone] = useState(false);
  const [printZone, setPrintZone] = useState<IndustrialZone | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [departmentId, setDepartmentId] = useState(departments[0]?.id ?? '');
  const [description, setDescription] = useState('');
  const [hazardsText, setHazardsText] = useState('');
  const [ppeText, setPpeText] = useState('');
  const [prohibitedText, setProhibitedText] = useState('');
  const [emergencyProcedure, setEmergencyProcedure] = useState('');

  const baseUrl = window.location.origin;

  const openCreateModal = () => {
    setIsNewZone(true);
    setEditingZone({
      id: `zone-${Date.now()}`,
      name: '',
      departmentId: departments[0]?.id ?? '',
      imageUrl: '/assets/zones/zone-production.jpg',
      description: '',
      hazards: [],
      mandatoryPpe: [],
      instructions: [
        {
          id: `inst-${Date.now()}`,
          title: 'Respecter le balisage et les EPI obligatoires',
          description: 'Vérifiez votre équipement avant toute intervention.',
          category: 'procedure',
        },
      ],
      prohibitedActions: [],
      emergencyProcedure: '',
      qrPath: '',
      updatedAt: new Date().toISOString(),
    });
    setName('');
    setDepartmentId(departments[0]?.id ?? '');
    setDescription('');
    setHazardsText('');
    setPpeText('');
    setProhibitedText('');
    setEmergencyProcedure('');
  };

  const openEditModal = (zone: IndustrialZone) => {
    setIsNewZone(false);
    setEditingZone(zone);
    setName(zone.name);
    setDepartmentId(zone.departmentId);
    setDescription(zone.description);
    setHazardsText(zone.hazards.join('\n'));
    setPpeText(zone.mandatoryPpe.join('\n'));
    setProhibitedText(zone.prohibitedActions.join('\n'));
    setEmergencyProcedure(zone.emergencyProcedure);
  };

  const handleSaveZone = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingZone || !name.trim()) return;

    const splitLines = (txt: string) =>
      txt
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);

    await upsertZone({
      ...editingZone,
      name: name.trim(),
      departmentId,
      description: description.trim(),
      hazards: splitLines(hazardsText),
      mandatoryPpe: splitLines(ppeText),
      prohibitedActions: splitLines(prohibitedText),
      emergencyProcedure: emergencyProcedure.trim(),
    });
    setEditingZone(null);
  };

  const downloadQrPng = (zone: IndustrialZone) => {
    const canvas = document.getElementById(`qr-canvas-${zone.id}`) as HTMLCanvasElement | null;
    if (!canvas) return;
    const pngUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = `safema-qr-${zone.id}.png`;
    link.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#102B46]">
            Signalétique QR & zones industrielles
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Configurez les consignes par zone, téléchargez les QR codes et imprimez les panneaux
            d’entrée.
          </p>
        </div>

        <Button onClick={openCreateModal}>
          <Plus className="h-4 w-4" />
          Nouvelle zone
        </Button>
      </div>

      {/* Zones Grid */}
      <div className="grid md:grid-cols-2 gap-5 no-print">
        {zones.map((zone) => {
          const dept = departments.find((d) => d.id === zone.departmentId);
          const fullQrUrl = `${baseUrl}/zones/${zone.id}`;

          return (
            <Card key={zone.id} className="flex flex-col justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-white border border-slate-200 rounded-xl shrink-0">
                  <QRCodeSVG value={fullQrUrl} size={92} />
                  {/* Hidden high-res canvas for PNG export */}
                  <div className="hidden">
                    <QRCodeCanvas
                      id={`qr-canvas-${zone.id}`}
                      value={fullQrUrl}
                      size={512}
                      includeMargin
                    />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#087E8B]">
                    {dept?.name}
                  </span>
                  <h2 className="font-heading text-lg font-bold text-[#102B46]">
                    {zone.name}
                  </h2>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{zone.description}</p>
                  <p className="text-[11px] font-mono text-slate-400 mt-2 truncate">
                    {fullQrUrl}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
                <Button size="sm" variant="outline" onClick={() => openEditModal(zone)}>
                  <Edit3 className="h-3.5 w-3.5" />
                  Modifier
                </Button>
                <Button size="sm" variant="outline" onClick={() => downloadQrPng(zone)}>
                  <Download className="h-3.5 w-3.5" />
                  PNG
                </Button>
                <Button size="sm" variant="secondary" onClick={() => setPrintZone(zone)}>
                  <Printer className="h-3.5 w-3.5" />
                  Imprimer panneau
                </Button>
                <Link to={`/zones/${zone.id}`} className="ml-auto">
                  <Button size="sm" variant="ghost">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Aperçu
                  </Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Create / Edit Zone Modal */}
      <Modal
        open={Boolean(editingZone)}
        onClose={() => setEditingZone(null)}
        title={isNewZone ? 'Créer une zone industrielle' : `Modifier : ${editingZone?.name}`}
        maxWidthClass="max-w-2xl"
      >
        <form onSubmit={(e) => void handleSaveZone(e)} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#102B46] mb-1">
                Nom de la zone *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#102B46] mb-1">
                Département associé
              </label>
              <select
                value={departmentId}
                onChange={(e) => setDepartmentId(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white"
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
            <label className="block text-xs font-semibold text-[#102B46] mb-1">Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#102B46] mb-1">
                Risques principaux (1 par ligne)
              </label>
              <textarea
                rows={4}
                value={hazardsText}
                onChange={(e) => setHazardsText(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#102B46] mb-1">
                EPI obligatoires (1 par ligne)
              </label>
              <textarea
                rows={4}
                value={ppeText}
                onChange={(e) => setPpeText(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#102B46] mb-1">
              Actions interdites (1 par ligne)
            </label>
            <textarea
              rows={3}
              value={prohibitedText}
              onChange={(e) => setProhibitedText(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#102B46] mb-1">
              Procédure d’urgence
            </label>
            <textarea
              rows={2}
              value={emergencyProcedure}
              onChange={(e) => setEmergencyProcedure(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setEditingZone(null)}>
              Annuler
            </Button>
            <Button type="submit">Enregistrer la zone</Button>
          </div>
        </form>
      </Modal>

      {/* Printable Safety Sign Overlay */}
      {printZone && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8 border-4 border-[#102B46] space-y-6">
            <div className="flex items-center justify-between border-b-2 border-slate-200 pb-4">
              <SafemaLogo />
              <span className="px-3 py-1 rounded-full bg-[#102B46] text-white text-xs font-bold uppercase tracking-wider">
                Signalétique Sécurité
              </span>
            </div>

            <div className="text-center space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#087E8B]">
                {departments.find((d) => d.id === printZone.departmentId)?.name}
              </p>
              <h2 className="font-heading text-3xl font-extrabold text-[#102B46]">
                {printZone.name}
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                <AlertTriangle className="h-7 w-7 text-[#F59E0B] mx-auto mb-1" />
                <p className="text-xs font-bold text-[#102B46]">
                  {printZone.hazards.length} risque(s) identifié(s)
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#F1F7FA] border border-[#087E8B]/30">
                <HardHat className="h-7 w-7 text-[#087E8B] mx-auto mb-1" />
                <p className="text-xs font-bold text-[#102B46]">
                  {printZone.mandatoryPpe.length} EPI obligatoire(s)
                </p>
              </div>
              <div className="p-3 rounded-xl bg-red-50 border border-red-200">
                <ShieldAlert className="h-7 w-7 text-[#DC2626] mx-auto mb-1" />
                <p className="text-xs font-bold text-[#102B46]">Consignes strictes</p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[#F1F7FA] border-2 border-[#087E8B]">
              <QRCodeSVG
                value={`${baseUrl}/zones/${printZone.id}`}
                size={210}
                includeMargin
              />
              <p className="font-heading text-base font-bold text-[#102B46] mt-4 text-center">
                Scannez pour consulter les consignes de sécurité de cette zone.
              </p>
            </div>

            <div className="flex justify-end gap-3 no-print">
              <Button variant="outline" onClick={() => setPrintZone(null)}>
                Fermer
              </Button>
              <Button onClick={() => window.print()}>
                <Printer className="h-4 w-4" />
                Imprimer ce panneau
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
