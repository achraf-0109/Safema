import React, { useState } from 'react';
import { ArrowRight, Info, ShieldCheck, UserCheck } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { SafemaLogo } from '../../components/ui/SafemaLogo';
import { useSafemaStore } from '../../stores/useSafemaStore';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTarget = searchParams.get('redirect');

  const employees = useSafemaStore((s) => s.db.employees);
  const departments = useSafemaStore((s) => s.db.departments);
  const loginAsRole = useSafemaStore((s) => s.loginAsRole);

  const employeeAccounts = employees.filter((e) => e.role === 'employee');
  const hseAccounts = employees.filter((e) => e.role === 'hse');

  const [selectedEmployeeId, setSelectedEmployeeId] = useState(
    employeeAccounts[0]?.id ?? 'emp-karim'
  );

  const handleEmployeeLogin = () => {
    loginAsRole('employee', selectedEmployeeId);
    navigate(redirectTarget || '/app');
  };

  const handleHseLogin = () => {
    loginAsRole('hse', hseAccounts[0]?.id);
    navigate('/hse');
  };

  return (
    <div className="min-h-screen bg-[#F1F7FA] flex flex-col">
      <header className="h-16 bg-white border-b border-slate-200/80 px-4 sm:px-8 flex items-center justify-between">
        <Link to="/">
          <SafemaLogo />
        </Link>
        <Link to="/" className="text-sm font-medium text-slate-600 hover:text-[#087E8B]">
          ← Retour à l’accueil
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="max-w-4xl w-full space-y-6">
          <div className="text-center space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#087E8B]/10 text-[#087E8B] text-xs font-semibold">
              Environnement de démonstration
            </span>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#102B46]">
              Accéder à la plateforme Safema
            </h1>
            <p className="text-sm text-slate-600 max-w-xl mx-auto">
              Sélectionnez un profil pour tester l’expérience collaborateur ou l’espace de pilotage
              HSE sans identifiants requis.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Employee Demo Access */}
            <Card className="flex flex-col justify-between border-t-4 border-t-[#087E8B]">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-xl bg-[#087E8B]/10 text-[#087E8B] flex items-center justify-center">
                    <UserCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-heading text-lg font-bold text-[#102B46]">
                      Espace collaborateur
                    </h2>
                    <p className="text-xs text-slate-500">
                      Formation, scan QR, signalements & Safety League
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <label
                    htmlFor="demo-employee-select"
                    className="block text-xs font-semibold text-slate-600 uppercase tracking-wider"
                  >
                    Profil collaborateur de démonstration
                  </label>
                  <select
                    id="demo-employee-select"
                    value={selectedEmployeeId}
                    onChange={(e) => setSelectedEmployeeId(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#102B46] focus:outline-2 focus:outline-[#087E8B]"
                  >
                    {employeeAccounts.map((emp) => {
                      const dept = departments.find((d) => d.id === emp.departmentId);
                      return (
                        <option key={emp.id} value={emp.id}>
                          {emp.fullName} — {dept?.name} ({emp.points} pts)
                        </option>
                      );
                    })}
                  </select>
                </div>

                {(() => {
                  const chosen = employeeAccounts.find((e) => e.id === selectedEmployeeId);
                  const dept = departments.find((d) => d.id === chosen?.departmentId);
                  if (!chosen) return null;
                  return (
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F1F7FA] border border-slate-200/70">
                      <Avatar name={chosen.fullName} />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#102B46]">{chosen.fullName}</p>
                        <p className="text-xs text-slate-500">
                          {chosen.jobTitle} • {dept?.name} ({chosen.employeeCode})
                        </p>
                      </div>
                    </div>
                  );
                })()}
              </div>

              <Button onClick={handleEmployeeLogin} className="w-full mt-6" size="lg">
                Entrer en mode Collaborateur
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Card>

            {/* HSE Manager Demo Access */}
            <Card className="flex flex-col justify-between border-t-4 border-t-[#102B46]">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-xl bg-[#102B46]/10 text-[#102B46] flex items-center justify-center">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-heading text-lg font-bold text-[#102B46]">
                      Espace responsable HSE
                    </h2>
                    <p className="text-xs text-slate-500">
                      Suivi des incidents, actions correctives, QR & KPIs
                    </p>
                  </div>
                </div>

                {hseAccounts[0] && (
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F1F7FA] border border-slate-200/70 mt-4">
                    <Avatar name={hseAccounts[0].fullName} />
                    <div>
                      <p className="text-sm font-bold text-[#102B46]">
                        {hseAccounts[0].fullName}
                      </p>
                      <p className="text-xs text-slate-500">
                        {hseAccounts[0].jobTitle} ({hseAccounts[0].employeeCode})
                      </p>
                    </div>
                  </div>
                )}

                <ul className="text-xs text-slate-600 space-y-1.5 pt-1">
                  <li>• Traitement et validation des signalements terrain</li>
                  <li>• Assignation et suivi des actions correctives</li>
                  <li>• Gestion des zones, QR codes imprimables et campagnes</li>
                </ul>
              </div>

              <Button
                onClick={handleHseLogin}
                variant="secondary"
                className="w-full mt-6"
                size="lg"
              >
                Entrer en mode Responsable HSE
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Card>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200 text-xs text-slate-600">
            <Info className="h-4 w-4 text-[#087E8B] shrink-0 mt-0.5" />
            <p>
              <strong>Accès de démonstration :</strong> cette interface simule les rôles sans
              authentification serveur. En production, l’accès est sécurisé par authentification
              nominative (ex. Supabase Auth) et contrôle d’accès par rôle (RLS). Les données
              modifiées sont conservées localement dans votre navigateur.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};
