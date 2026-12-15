import React, { useState } from 'react';
import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  HardHat,
  Info,
  PhoneCall,
  QrCode,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { SafemaLogo } from '../../components/ui/SafemaLogo';
import { useSafemaStore } from '../../stores/useSafemaStore';

export const ZonePublicPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const zones = useSafemaStore((s) => s.db.zones);
  const departments = useSafemaStore((s) => s.db.departments);
  const currentUser = useSafemaStore((s) => s.getCurrentUser());
  const acknowledgeZone = useSafemaStore((s) => s.acknowledgeZone);
  const addToast = useSafemaStore((s) => s.addToast);

  const [acknowledgedNow, setAcknowledgedNow] = useState(false);

  const zone = zones.find((z) => z.id === id);
  const zoneDept = departments.find((d) => d.id === zone?.departmentId);
  const userDept = departments.find((d) => d.id === currentUser?.departmentId);

  const isCrossDepartment =
    Boolean(currentUser) &&
    Boolean(zone) &&
    currentUser?.departmentId !== zone?.departmentId;

  if (!zone) {
    return (
      <div className="min-h-screen bg-[#F1F7FA] flex flex-col items-center justify-center p-6 text-center">
        <Card className="max-w-md w-full space-y-4">
          <div className="h-12 w-12 rounded-full bg-red-50 text-[#DC2626] flex items-center justify-center mx-auto">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="font-heading text-xl font-bold text-[#102B46]">
            Zone industrielle introuvable
          </h1>
          <p className="text-sm text-slate-600">
            Ce QR code ne correspond à aucune zone enregistrée dans Safema.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link to="/">
              <Button variant="outline">Accueil</Button>
            </Link>
            <Link to="/app/scan">
              <Button>Scanner un autre QR</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  const handleAcknowledge = async () => {
    if (!currentUser) {
      addToast({
        title: 'Connexion démo requise',
        description: 'Connectez-vous à un profil collaborateur pour enregistrer votre validation.',
        variant: 'info',
      });
      navigate(`/login?redirect=/zones/${zone.id}`);
      return;
    }
    await acknowledgeZone(zone.id);
    setAcknowledgedNow(true);
  };

  const handleReportHazard = () => {
    if (!currentUser) {
      navigate(`/login?redirect=/app/reports/new?zoneId=${zone.id}`);
      return;
    }
    navigate(`/app/reports/new?zoneId=${zone.id}`);
  };

  return (
    <div className="min-h-screen bg-[#F1F7FA] pb-12">
      <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between">
        <Link to={currentUser ? '/app' : '/'}>
          <SafemaLogo />
        </Link>
        <div className="flex items-center gap-2">
          {currentUser ? (
            <Link to="/app">
              <Button variant="outline" size="sm">
                Mon tableau de bord
              </Button>
            </Link>
          ) : (
            <Link to={`/login?redirect=/zones/${zone.id}`}>
              <Button size="sm">Connexion démo</Button>
            </Link>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Cross-department prominent alert */}
        {isCrossDepartment && (
          <div
            role="alert"
            className="rounded-xl bg-amber-50 border-2 border-[#F59E0B] p-4 sm:p-5 flex items-start gap-3.5 shadow-sm"
          >
            <AlertTriangle className="h-6 w-6 text-[#F59E0B] shrink-0 mt-0.5" />
            <div>
              <p className="font-heading text-sm sm:text-base font-bold text-amber-950">
                Vigilance inter-départements ({userDept?.name} → {zoneDept?.name})
              </p>
              <p className="text-sm text-amber-900 mt-1">
                Vous entrez dans une zone différente de votre département habituel. Veuillez prendre
                connaissance des consignes de sécurité spécifiques à cette zone.
              </p>
            </div>
          </div>
        )}

        {/* Zone Header Card */}
        <Card padding="none" className="overflow-hidden">
          <div className="relative h-52 sm:h-64 bg-slate-200">
            <img
              src={zone.imageUrl}
              alt={zone.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102B46]/85 via-[#102B46]/30 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#21C4C3] text-[#102B46] text-xs font-bold mb-2">
                  <QrCode className="h-3.5 w-3.5" />
                  Département : {zoneDept?.name}
                </span>
                <h1 className="font-heading text-2xl sm:text-3xl font-extrabold">
                  {zone.name}
                </h1>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-4">
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {zone.description}
            </p>

            {/* Authorization disclaimer */}
            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#F1F7FA] border border-slate-200 text-xs text-slate-600">
              <Info className="h-4 w-4 text-[#087E8B] shrink-0 mt-0.5" />
              <span>
                La consultation de ces consignes ne vaut pas autorisation d’accès aux zones
                réglementées ou soumises à habilitation.
              </span>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap gap-3 pt-1">
              <Button
                onClick={() => void handleAcknowledge()}
                variant={acknowledgedNow ? 'secondary' : 'primary'}
                size="lg"
              >
                <CheckCircle2 className="h-5 w-5" />
                {acknowledgedNow
                  ? 'Consignes validées'
                  : "J'ai pris connaissance des consignes"}
              </Button>
              <Button onClick={handleReportHazard} variant="danger" size="lg">
                <AlertTriangle className="h-5 w-5" />
                Signaler un danger
              </Button>
            </div>
          </div>
        </Card>

        {/* Grid: Hazards & Mandatory PPE */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-9 w-9 rounded-lg bg-amber-50 text-[#F59E0B] flex items-center justify-center">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <h2 className="font-heading text-lg font-bold text-[#102B46]">
                Risques principaux
              </h2>
            </div>
            <ul className="space-y-2.5">
              {zone.hazards.map((hazard) => (
                <li
                  key={hazard}
                  className="flex items-start gap-2.5 text-sm text-slate-700 bg-amber-50/50 p-2.5 rounded-lg border border-amber-100"
                >
                  <AlertTriangle className="h-4 w-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>{hazard}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-9 w-9 rounded-lg bg-[#087E8B]/10 text-[#087E8B] flex items-center justify-center">
                <HardHat className="h-5 w-5" />
              </div>
              <h2 className="font-heading text-lg font-bold text-[#102B46]">
                EPI obligatoires
              </h2>
            </div>
            <ul className="space-y-2.5">
              {zone.mandatoryPpe.map((ppe) => (
                <li
                  key={ppe}
                  className="flex items-start gap-2.5 text-sm text-[#102B46] bg-[#F1F7FA] p-2.5 rounded-lg border border-slate-200/70"
                >
                  <ShieldCheck className="h-4 w-4 text-[#087E8B] shrink-0 mt-0.5" />
                  <span>{ppe}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Instructions & Prohibitions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <h2 className="font-heading text-lg font-bold text-[#102B46] mb-4">
              Consignes de sécurité
            </h2>
            <div className="space-y-3">
              {zone.instructions.map((inst) => (
                <div
                  key={inst.id}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60"
                >
                  <p className="text-sm font-bold text-[#102B46]">{inst.title}</p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {inst.description}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-9 w-9 rounded-lg bg-red-50 text-[#DC2626] flex items-center justify-center">
                <Ban className="h-5 w-5" />
              </div>
              <h2 className="font-heading text-lg font-bold text-[#102B46]">
                Actions interdites
              </h2>
            </div>
            <ul className="space-y-2.5">
              {zone.prohibitedActions.map((act) => (
                <li
                  key={act}
                  className="flex items-start gap-2.5 text-sm text-red-900 bg-red-50/60 p-2.5 rounded-lg border border-red-100"
                >
                  <Ban className="h-4 w-4 text-[#DC2626] shrink-0 mt-0.5" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Emergency Procedure */}
        <Card className="border-l-4 border-l-[#DC2626] bg-red-50/30">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-lg bg-[#DC2626] text-white flex items-center justify-center shrink-0">
              <PhoneCall className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-heading text-base font-bold text-[#102B46]">
                Procédure d’urgence de la zone
              </h2>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                {zone.emergencyProcedure}
              </p>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
};
