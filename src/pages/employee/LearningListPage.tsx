import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Clock, Info, PlayCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useSafemaStore } from '../../stores/useSafemaStore';

export const LearningListPage: React.FC = () => {
  const modules = useSafemaStore((s) => s.db.learningModules);
  const currentUser = useSafemaStore((s) => s.getCurrentUser());
  const [filterKind, setFilterKind] = useState<'all' | 'module' | 'simulation'>('all');

  const completedIds = currentUser?.completedModuleIds ?? [];
  const filtered = modules.filter((m) => (filterKind === 'all' ? true : m.kind === filterKind));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#102B46]">
            Safety Learning — Sensibilisation interactive
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Modules courts et mises en situation pour ancrer les bons réflexes au quotidien.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200">
          {[
            { id: 'all' as const, label: 'Tous' },
            { id: 'simulation' as const, label: 'Simulations' },
            { id: 'module' as const, label: 'Modules' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterKind(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                filterKind === tab.id
                  ? 'bg-[#087E8B] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Illustrative content disclaimer */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200 text-xs text-slate-600">
        <Info className="h-4 w-4 text-[#087E8B] shrink-0 mt-0.5" />
        <p>
          <strong>Contenu de démonstration :</strong> les modules, quiz et simulations ci-dessous
          sont des contenus illustratifs devant être validés par votre service HSE avant toute
          utilisation en production.
        </p>
      </div>

      {/* Progress bar */}
      <Card padding="sm">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="font-semibold text-[#102B46]">Progression globale</span>
          <span className="font-bold text-[#087E8B]">
            {completedIds.length} / {modules.length} activités complétées
          </span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-[#087E8B] rounded-full transition-all duration-300"
            style={{
              width: `${Math.round((completedIds.length / Math.max(modules.length, 1)) * 100)}%`,
            }}
          />
        </div>
      </Card>

      {/* Modules Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((mod) => {
          const isCompleted = completedIds.includes(mod.id);
          return (
            <Card key={mod.id} padding="none" className="overflow-hidden flex flex-col">
              <div className="relative h-36 bg-slate-100">
                <img
                  src={mod.imageUrl}
                  alt={mod.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      mod.kind === 'simulation'
                        ? 'bg-[#102B46] text-white'
                        : 'bg-white/95 text-[#087E8B]'
                    }`}
                  >
                    {mod.kind === 'simulation' ? 'Simulation terrain' : 'Module court'}
                  </span>
                </div>
                {isCompleted && (
                  <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#16A34A] text-white text-[11px] font-bold flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    Validé
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs font-semibold text-[#087E8B]">{mod.topic}</p>
                  <h2 className="font-heading text-base font-bold text-[#102B46] mt-1">
                    {mod.title}
                  </h2>
                  <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">{mod.summary}</p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {mod.durationMinutes} min
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#087E8B]">
                      <Sparkles className="h-3.5 w-3.5" />+{mod.pointsReward} pts
                    </span>
                  </div>

                  <Link to={`/app/learning/${mod.id}`} className="block">
                    <Button
                      variant={isCompleted ? 'outline' : 'primary'}
                      className="w-full"
                      size="sm"
                    >
                      {mod.kind === 'simulation' ? (
                        <PlayCircle className="h-4 w-4" />
                      ) : (
                        <BookOpen className="h-4 w-4" />
                      )}
                      {isCompleted ? 'Revoir l’activité' : 'Démarrer'}
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
