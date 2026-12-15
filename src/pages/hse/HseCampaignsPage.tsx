import React, { useState } from 'react';
import { Maximize2, Minimize2, Plus, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { SafemaLogo } from '../../components/ui/SafemaLogo';
import { formatDateFr } from '../../lib/labels';
import { useSafemaStore } from '../../stores/useSafemaStore';
import type { SafetyCampaign } from '../../types';

export const HseCampaignsPage: React.FC = () => {
  const campaigns = useSafemaStore((s) => s.db.campaigns);
  const departments = useSafemaStore((s) => s.db.departments);
  const modules = useSafemaStore((s) => s.db.learningModules);
  const createCampaign = useSafemaStore((s) => s.createCampaign);

  const [createOpen, setCreateOpen] = useState(false);
  const [presentationCampaign, setPresentationCampaign] =
    useState<SafetyCampaign | null>(null);

  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('');
  const [description, setDescription] = useState('');
  const [targetDepartmentId, setTargetDepartmentId] = useState<string>('all');
  const [startDate, setStartDate] = useState(new Date().toISOString().slice(0, 10));
  const [endDate, setEndDate] = useState(
    new Date(Date.now() + 14 * 86400 * 1000).toISOString().slice(0, 10)
  );
  const [linkedModuleId, setLinkedModuleId] = useState(modules[0]?.id ?? '');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    await createCampaign({
      title: title.trim(),
      topic: topic.trim() || 'Prévention générale',
      description: description.trim(),
      targetDepartmentId,
      startDate: new Date(startDate).toISOString(),
      endDate: new Date(endDate).toISOString(),
      imageUrl: '/assets/hero/hero-safety.jpg',
      linkedModuleId: linkedModuleId || undefined,
      isActive: true,
    });
    setTitle('');
    setTopic('');
    setDescription('');
    setCreateOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#102B46]">
            Campagnes de sensibilisation
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Lancez des campagnes ciblées et diffusez-les en mode plein écran sur les écrans
            d’atelier.
          </p>
        </div>

        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="h-4 w-4" />
          Nouvelle campagne
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {campaigns.map((camp) => {
          const dept =
            camp.targetDepartmentId === 'all'
              ? 'Tous les départements'
              : departments.find((d) => d.id === camp.targetDepartmentId)?.name ?? '';

          return (
            <Card key={camp.id} padding="none" className="overflow-hidden flex flex-col">
              <img
                src={camp.imageUrl}
                alt={camp.title}
                className="h-40 w-full object-cover"
              />
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#087E8B] uppercase tracking-wider">
                      {camp.topic}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[#16A34A] font-semibold">
                      Active
                    </span>
                  </div>
                  <h2 className="font-heading text-lg font-bold text-[#102B46] mt-1">
                    {camp.title}
                  </h2>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {camp.description}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-2">
                    Cible : <strong>{dept}</strong> • Du {formatDateFr(camp.startDate)} au{' '}
                    {formatDateFr(camp.endDate)}
                  </p>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPresentationCampaign(camp)}
                >
                  <Maximize2 className="h-4 w-4" />
                  Mode présentation écran partagé
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Create Campaign Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Créer une campagne de sécurité"
      >
        <form onSubmit={(e) => void handleCreate(e)} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#102B46] mb-1">
              Titre de la campagne *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex : Semaine zéro risque électrique"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#102B46] mb-1">
              Thème sécurité
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Ex : Consignation & EPI électriques"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#102B46] mb-1">
              Description *
            </label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#102B46] mb-1">
                Département cible
              </label>
              <select
                value={targetDepartmentId}
                onChange={(e) => setTargetDepartmentId(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white"
              >
                <option value="all">Tous les départements</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#102B46] mb-1">
                Module associé
              </label>
              <select
                value={linkedModuleId}
                onChange={(e) => setLinkedModuleId(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white"
              >
                <option value="">Aucun</option>
                {modules.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#102B46] mb-1">Début</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#102B46] mb-1">Fin</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setCreateOpen(false)}>
              Annuler
            </Button>
            <Button type="submit">Publier la campagne</Button>
          </div>
        </form>
      </Modal>

      {/* Fullscreen Presentation Mode */}
      {presentationCampaign && (
        <div className="fixed inset-0 z-50 bg-[#102B46] text-white flex flex-col justify-between p-6 sm:p-12 overflow-y-auto">
          <div className="flex items-center justify-between">
            <SafemaLogo variant="light" />
            <Button
              variant="outline"
              onClick={() => setPresentationCampaign(null)}
              className="border-white/30 bg-white/10 text-white hover:bg-white/20"
            >
              <Minimize2 className="h-4 w-4" />
              Quitter le mode écran
            </Button>
          </div>

          <div className="max-w-5xl mx-auto w-full grid md:grid-cols-12 gap-8 items-center my-8">
            <div className="md:col-span-7 space-y-5">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#21C4C3] text-[#102B46] text-xs font-bold uppercase tracking-wider">
                {presentationCampaign.topic}
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl font-extrabold leading-tight">
                {presentationCampaign.title}
              </h2>
              <p className="text-lg sm:text-xl text-slate-200 leading-relaxed">
                {presentationCampaign.description}
              </p>
              <p className="text-sm text-slate-300">
                Période : du {formatDateFr(presentationCampaign.startDate)} au{' '}
                {formatDateFr(presentationCampaign.endDate)}
              </p>
            </div>

            <div className="md:col-span-5 bg-white text-[#102B46] rounded-2xl p-6 text-center space-y-4 shadow-2xl">
              <img
                src={presentationCampaign.imageUrl}
                alt={presentationCampaign.title}
                className="w-full h-44 object-cover rounded-xl"
              />
              <div className="flex items-center justify-center gap-4 pt-2">
                <QRCodeSVG
                  value={`${window.location.origin}/app/learning/${
                    presentationCampaign.linkedModuleId ?? ''
                  }`}
                  size={104}
                />
                <div className="text-left">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#087E8B] flex items-center gap-1">
                    <QrCode className="h-4 w-4" />
                    Participer
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    Scannez avec Safema pour accéder à l’activité associée.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-slate-400">
            Safema — La sécurité devient une culture.
          </p>
        </div>
      )}
    </div>
  );
};
