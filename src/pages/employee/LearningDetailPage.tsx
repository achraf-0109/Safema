import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Info, Sparkles, XCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useSafemaStore } from '../../stores/useSafemaStore';

export const LearningDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const modules = useSafemaStore((s) => s.db.learningModules);
  const currentUser = useSafemaStore((s) => s.getCurrentUser());
  const completeLearningModule = useSafemaStore((s) => s.completeLearningModule);

  const mod = modules.find((m) => m.id === id);

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);
  const [awardedPoints, setAwardedPoints] = useState<number | null>(null);

  if (!mod) {
    return (
      <Card className="text-center py-10">
        <p className="text-sm text-slate-600">Module introuvable.</p>
        <Link to="/app/learning" className="mt-4 inline-block">
          <Button variant="outline">Retour à la formation</Button>
        </Link>
      </Card>
    );
  }

  const alreadyCompleted = currentUser?.completedModuleIds.includes(mod.id) ?? false;
  const questions = mod.quiz.questions;
  const allAnswered = questions.every((q) => selectedAnswers[q.id] !== undefined);
  const score = questions.reduce(
    (acc, q) => (selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (selectedAnswers[questionId] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleComplete = async () => {
    const res = await completeLearningModule(mod.id, score, questions.length);
    setAwardedPoints(res.pointsAwarded);
    setFinished(true);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link
        to="/app/learning"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#087E8B]"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux modules
      </Link>

      <Card padding="none" className="overflow-hidden">
        <img src={mod.imageUrl} alt={mod.title} className="w-full h-48 object-cover" />
        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#087E8B]">
              {mod.topic}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#087E8B]/10 text-[#087E8B] text-xs font-bold">
              <Sparkles className="h-3.5 w-3.5" />
              {alreadyCompleted ? 'Points déjà acquis' : `+${mod.pointsReward} points à la validation`}
            </span>
          </div>

          <h1 className="font-heading text-2xl font-bold text-[#102B46]">{mod.title}</h1>
          <p className="text-sm text-slate-600 leading-relaxed">{mod.summary}</p>

          <div className="bg-[#F1F7FA] rounded-xl p-4 border border-slate-200/70">
            <p className="text-xs font-bold uppercase tracking-wider text-[#102B46] mb-2">
              Points clés à retenir
            </p>
            <ul className="space-y-1.5">
              {mod.keyTakeaways.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-[#087E8B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-600">
        <Info className="h-4 w-4 text-[#087E8B] shrink-0 mt-0.5" />
        <span>
          Contenu illustratif de démonstration. Toute procédure officielle doit être validée par
          le responsable HSE de l’entreprise.
        </span>
      </div>

      {/* Interactive Questions */}
      <div className="space-y-4">
        {questions.map((q, qIdx) => {
          const chosen = selectedAnswers[q.id];
          const isAnswered = chosen !== undefined;
          const isCorrect = chosen === q.correctIndex;

          return (
            <Card key={q.id} className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Question {qIdx + 1} / {questions.length}
              </p>
              <h2 className="font-heading text-base font-bold text-[#102B46]">{q.prompt}</h2>

              <div className="space-y-2.5">
                {q.options.map((opt, optIdx) => {
                  const isThisChosen = chosen === optIdx;
                  const isThisCorrect = optIdx === q.correctIndex;

                  let style =
                    'border-slate-200 bg-white hover:border-[#087E8B] text-[#102B46]';
                  if (isAnswered) {
                    if (isThisCorrect) {
                      style = 'border-[#16A34A] bg-emerald-50 text-emerald-950';
                    } else if (isThisChosen) {
                      style = 'border-[#DC2626] bg-red-50 text-red-950';
                    } else {
                      style = 'border-slate-100 bg-slate-50 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`w-full text-left p-3.5 rounded-xl border text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${style}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && isThisCorrect && (
                        <CheckCircle2 className="h-5 w-5 text-[#16A34A] shrink-0" />
                      )}
                      {isAnswered && isThisChosen && !isThisCorrect && (
                        <XCircle className="h-5 w-5 text-[#DC2626] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`p-3.5 rounded-xl text-xs leading-relaxed border ${
                    isCorrect
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                      : 'bg-amber-50/70 border-amber-200 text-amber-950'
                  }`}
                >
                  <p className="font-bold mb-1">
                    {isCorrect ? 'Bonne réponse !' : 'À retenir :'}
                  </p>
                  <p>{q.explanation}</p>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Completion Action */}
      <Card className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {!finished ? (
          <>
            <p className="text-sm text-slate-600">
              {allAnswered
                ? `Score obtenu : ${score} / ${questions.length}. Validez l’activité pour enregistrer votre progression.`
                : 'Répondez à toutes les questions pour valider cette activité.'}
            </p>
            <Button
              disabled={!allAnswered}
              onClick={() => void handleComplete()}
              size="lg"
            >
              Valider l’activité
            </Button>
          </>
        ) : (
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-emerald-100 text-[#16A34A] flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <p className="font-heading text-base font-bold text-[#102B46]">
                  Activité terminée ({score}/{questions.length})
                </p>
                <p className="text-xs text-slate-600">
                  {awardedPoints && awardedPoints > 0
                    ? `+${awardedPoints} points ajoutés à votre profil et à votre département.`
                    : 'Activité révisée (points déjà attribués précédemment).'}
                </p>
              </div>
            </div>
            <Link to="/app/learning">
              <Button variant="outline">Retour aux modules</Button>
            </Link>
          </div>
        )}
      </Card>
    </div>
  );
};
