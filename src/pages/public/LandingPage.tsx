import React from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  QrCode,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { SafemaLogo } from '../../components/ui/SafemaLogo';

const MODULES = [
  {
    title: 'Safety Learning',
    description:
      'Sensibilisation interactive par micro-modules, quiz commentés et mises en situation concrètes.',
    icon: BookOpen,
    color: 'bg-[#087E8B]/10 text-[#087E8B]',
  },
  {
    title: 'Safety Report',
    description:
      'Signalement digital en quelques secondes des dangers, anomalies, presque-accidents et idées d’amélioration.',
    icon: AlertTriangle,
    color: 'bg-amber-50 text-[#F59E0B]',
  },
  {
    title: 'Safety Champions League',
    description:
      'Gamification saine entre départements valorisant exclusivement les actions positives de prévention.',
    icon: Trophy,
    color: 'bg-emerald-50 text-[#16A34A]',
  },
  {
    title: 'Smart Safety Signage',
    description:
      'Signalétique QR intelligente donnant un accès instantané aux consignes et EPI spécifiques de chaque zone.',
    icon: QrCode,
    color: 'bg-sky-50 text-[#087E8B]',
  },
  {
    title: 'HSE Dashboard',
    description:
      'Pilotage temps réel des indicateurs, actions correctives, campagnes de prévention et engagements.',
    icon: BarChart3,
    color: 'bg-[#102B46]/10 text-[#102B46]',
  },
];

const WORKFLOW_STEPS = [
  { step: '01', title: 'Sensibiliser', desc: 'Former chaque collaborateur aux bons réflexes.' },
  { step: '02', title: 'Identifier', desc: 'Repérer les risques grâce à la signalétique QR.' },
  { step: '03', title: 'Signaler', desc: 'Remonter dangers et presque-accidents en 30 secondes.' },
  { step: '04', title: 'Agir', desc: 'Assigner et suivre chaque action corrective.' },
  { step: '05', title: 'Améliorer', desc: 'Mesurer la progression collective durablement.' },
];

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F1F7FA] text-[#102B46]">
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" aria-label="Accueil Safema">
            <SafemaLogo />
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#accueil" className="hover:text-[#087E8B] transition-colors">
              Accueil
            </a>
            <a href="#fonctionnalites" className="hover:text-[#087E8B] transition-colors">
              Fonctionnalités
            </a>
            <a href="#comment-ca-marche" className="hover:text-[#087E8B] transition-colors">
              Comment ça marche
            </a>
            <a href="#a-propos" className="hover:text-[#087E8B] transition-colors">
              À propos
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="primary" size="sm">
                Connexion
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="accueil" className="relative overflow-hidden bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#087E8B]/10 text-[#087E8B] text-xs font-semibold">
              <ShieldCheck className="h-4 w-4" />
              <span>La sécurité devient une culture.</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102B46] leading-[1.15]">
              Ensemble, faisons de la sécurité une culture.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Safema accompagne les entreprises dans la prévention des risques professionnels grâce
              à une plateforme interactive qui sensibilise, engage et protège chaque collaborateur.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href="#fonctionnalites">
                <Button size="lg" variant="primary">
                  Découvrir Safema
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <Link to="/login">
                <Button size="lg" variant="outline">
                  Accéder à la démonstration
                </Button>
              </Link>
            </div>

            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-slate-100 max-w-lg">
              <div>
                <p className="font-heading text-xl font-bold text-[#102B46]">5 modules</p>
                <p className="text-xs text-slate-500">Prévention intégrée</p>
              </div>
              <div>
                <p className="font-heading text-xl font-bold text-[#087E8B]">QR Zones</p>
                <p className="text-xs text-slate-500">Consignes instantanées</p>
              </div>
              <div>
                <p className="font-heading text-xl font-bold text-[#102B46]">100 %</p>
                <p className="text-xs text-slate-500">Engagement positif</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100">
              <img
                src="/assets/hero/hero-safety.jpg"
                alt="Collaborateurs équipés de leurs EPI collaborant en sécurité dans un environnement industriel moderne"
                className="w-full h-[320px] sm:h-[420px] object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-xl p-4 border border-slate-200/80 shadow-sm flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-[#087E8B]/10 text-[#087E8B] flex items-center justify-center shrink-0">
                    <QrCode className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#102B46]">
                      Signalétique QR & Prévention terrain
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Accès immédiat aux consignes et signalement en un clic
                    </p>
                  </div>
                </div>
                <Link
                  to="/zones/zone-embouteillage"
                  className="text-xs font-semibold text-[#087E8B] hover:underline shrink-0"
                >
                  Voir exemple →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="fonctionnalites" className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-[#087E8B] mb-2">
              Plateforme modulaire
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#102B46]">
              Cinq piliers pour transformer la sécurité au travail
            </h2>
            <p className="text-slate-600 mt-3">
              Conçue pour les réalités industrielles comme tertiaires, Safema relie le terrain et
              le pilotage HSE sans friction.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-xs hover:border-[#087E8B]/40 transition-colors"
                >
                  <div
                    className={`h-11 w-11 rounded-xl flex items-center justify-center mb-4 ${mod.color}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#102B46] mb-2">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{mod.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="comment-ca-marche" className="py-16 lg:py-20 bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-[#087E8B] mb-2">
              Boucle d’amélioration continue
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#102B46]">
              Comment fonctionne Safema au quotidien ?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {WORKFLOW_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="relative bg-[#F1F7FA] rounded-xl p-5 border border-slate-200/80"
              >
                <span className="inline-block text-xs font-bold text-[#087E8B] mb-2">
                  {item.step}
                </span>
                <h3 className="font-heading text-base font-bold text-[#102B46] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#087E8B] bg-white rounded-full p-0.5 border border-slate-200 z-10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Vision */}
      <section id="a-propos" className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#087E8B]">
              À propos de Safema
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#102B46]">
              Une prévention mesurable, collaborative et orientée terrain
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Safema place chaque collaborateur au cœur de la démarche de prévention. La plateforme
              modernise la signalétique, récompense uniquement les contributions positives et offre
              aux responsables HSE une traçabilité claire des actions correctives.
            </p>
            <ul className="space-y-2.5 pt-2">
              {[
                'Zéro incitation décourageant le signalement : seules les actions positives sont valorisées.',
                'Scores départementaux normalisés selon la taille des équipes.',
                'Compatible multi-secteurs : industrie, logistique, maintenance, tertiaire.',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-[#102B46]">
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#102B46] text-white rounded-2xl p-8 sm:p-10 space-y-5">
            <h3 className="font-heading text-2xl font-bold">
              Prêt à tester Safema en direct ?
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Explorez le parcours complet collaborateur et responsable HSE dans notre environnement
              de démonstration interactif : scan QR, signalement, actions correctives et classement.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/login">
                <Button size="lg" className="bg-[#21C4C3] text-[#102B46] hover:bg-[#1bb2b1]">
                  Lancer la démonstration
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/zones/zone-embouteillage">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-transparent text-white hover:bg-white/10"
                >
                  Consulter une fiche zone QR
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SafemaLogo />
            <span className="text-xs text-slate-500">— La sécurité devient une culture.</span>
          </div>
          <p className="text-xs text-slate-500 text-center sm:text-right">
            Version de démonstration interactive • Contenus sécurité illustratifs soumis à validation
            HSE avant mise en production.
          </p>
        </div>
      </footer>
    </div>
  );
};
