"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import ArrowIcon from "@/components/ui/ArrowIcon";

interface Question {
  id: number;
  category: string;
  title: string;
  choices: Array<{ text: string; points: number }>;
}

const questions: Question[] = [
  {
    id: 1,
    category: "Charge Extrinsèque (Sweller)",
    title: "Quel est l'état d'encombrement physique et numérique de votre poste de travail / télétravail ?",
    choices: [
      { text: "Saturé : piles de documents, dizaines d'onglets ouverts et bureau visuellement chargé.", points: 0 },
      { text: "Désordonné : je range ponctuellement mais le chaos revient en quelques jours.", points: 4 },
      { text: "Correct : l'essentiel est rangé mais mes flux documentaires restent perfectibles.", points: 8 },
      { text: "Épuré : mon espace de travail agit comme un exosquelette sans friction visuelle.", points: 12.5 },
    ],
  },
  {
    id: 2,
    category: "Interruptions & Multitâche",
    title: "À quelle fréquence votre concentration est-elle interrompue (emails, messageries, notifications) ?",
    choices: [
      { text: "Toutes les 5 à 10 minutes : je suis en réactivité permanente toute la journée.", points: 0 },
      { text: "Plusieurs fois par heure : impossible de tenir un bloc de travail profond.", points: 4 },
      { text: "Quelques interruptions maîtrisées, sauf en période de forte tension.", points: 8 },
      { text: "Rarement : mes plages de travail focalisé sont sanctuarisées et asynchrones.", points: 12.5 },
    ],
  },
  {
    id: 3,
    category: "Effet Zeigarnik (Boucles Ouvertes)",
    title: "Combien de tâches administratives, dossiers ou décisions en suspens occupent votre esprit en arrière-plan ?",
    choices: [
      { text: "Une accumulation chronique : j'ai le sentiment d'être dépassé par les retards.", points: 0 },
      { text: "Beaucoup : j'y pense encore le soir et le week-end sans réussir à tout clore.", points: 4 },
      { text: "Quelques dossiers en attente mais suivis dans un système clair.", points: 8 },
      { text: "Aucune charge fantôme : chaque tâche est capturée, planifiée ou clôturée.", points: 12.5 },
    ],
  },
  {
    id: 4,
    category: "Fatigue Décisionnelle",
    title: "Observez-vous un brouillard mental ou une chute de lucidité en seconde partie de journée ?",
    choices: [
      { text: "Quotidiennement dès 14 h : procrastination, irritabilité ou erreurs d'inattention.", points: 0 },
      { text: "Souvent : je compense par la caféine ou des heures supplémentaires le soir.", points: 4 },
      { text: "Modérément : quelques baisses de régime gérées par des pauses.", points: 8 },
      { text: "Non : mon niveau de clarté cognitive reste stable jusqu'à la clôture de journée.", points: 12.5 },
    ],
  },
  {
    id: 5,
    category: "Restauration de l'Attention (Kaplan ART)",
    title: "Vos temps de pause et vos soirées permettent-ils réellement à votre cerveau de récupérer ?",
    choices: [
      { text: "Jamais : je reste connecté aux écrans et mes pensées tournent en boucle.", points: 0 },
      { text: "Rarement : même hors travail, la frontière pro/perso reste floue.", points: 4 },
      { text: "Parfois : j'arrive à décrocher le week-end mais peu en semaine.", points: 8 },
      { text: "Oui : j'applique de vrais sas de déconnexion et de récupération attentionnelle.", points: 12.5 },
    ],
  },
  {
    id: 6,
    category: "Organisation & Réunions",
    title: "Quelle part de votre agenda est subie (réunions sans ordre du jour, urgences d'autrui) ?",
    choices: [
      { text: "Plus de 60 % : mon agenda ne m'appartient plus.", points: 0 },
      { text: "Entre 40 et 60 % : je dois travailler tôt ou tard pour avancer sur le fond.", points: 4 },
      { text: "Entre 20 et 40 % : je conserve des marges de manœuvre sur mes priorités.", points: 8 },
      { text: "Moins de 20 % : mes priorités stratégiques dictent la structure de ma semaine.", points: 12.5 },
    ],
  },
  {
    id: 7,
    category: "Sommeil & Régulation du SAR",
    title: "Comment évaluez-vous la qualité de votre sommeil et votre énergie au réveil ?",
    choices: [
      { text: "Épuisement dès le réveil, réveils nocturnes liés aux préoccupations.", points: 0 },
      { text: "Sommeil irrégulier et sensation de dette de repos permanente.", points: 4 },
      { text: "Globalement satisfaisant, avec quelques nuits agitées en période de rush.", points: 8 },
      { text: "Réparateur et régulier, soutenu par une hygiène de vie structurée.", points: 12.5 },
    ],
  },
  {
    id: 8,
    category: "Pilotage & Stabilité",
    title: "Disposez-vous d'une méthode éprouvée pour prévenir la surcharge avant qu'elle ne devienne critique ?",
    choices: [
      { text: "Aucune : j'attends d'être au bord de la rupture pour réagir.", points: 0 },
      { text: "Des astuces ponctuelles qui ne tiennent pas sur la durée.", points: 4 },
      { text: "Quelques bonnes pratiques mais pas de protocole systémique complet.", points: 8 },
      { text: "Oui : un système robuste et auditable garantit ma constance dans le temps.", points: 12.5 },
    ],
  },
];

export default function AuditClient() {
  const [step, setStep] = useState<"intro" | "quiz" | "result">("intro");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const totalScore = Math.round(answers.reduce((acc, v) => acc + v, 0));

  const handleChoice = (points: number) => {
    const next = [...answers, points];
    setAnswers(next);
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setStep("result");
    }
  };

  const reset = () => {
    setStep("intro");
    setCurrentIdx(0);
    setAnswers([]);
  };

  const diagnosis =
    totalScore < 40
      ? {
          level: "Zone Rouge — Surcharge Cognitive Critique",
          color: "text-[#C2410C] dark:text-orange-400",
          summary:
            "Votre mémoire de travail subit une charge extrinsèque élevée (entropie, boucles ouvertes Zeigarnik, hyperconnexion). Le risque d'épuisement professionnel ou de blocage opérationnel est élevé.",
          reco: "Déploiement recommandé : Niveau 1 (Audit & Quick Wins) immédiat ou Protocole Life-Reset individuel (audit initial 100 % déduit en cas de poursuite C.O.M.E.S.).",
        }
      : totalScore < 75
      ? {
          level: "Zone Orange — Tension Attentionnelle & Friction",
          color: "text-amber-700 dark:text-[#E2BA6E]",
          summary:
            "Votre organisation fonctionne au prix d'une dépense d'énergie excessive. Sans exosquelette logistique et hygiène numérique, la fatigue décisionnelle finit par rogner vos marges de performance.",
          reco: "Déploiement recommandé : Niveau 2 (Exosquelette Logistique — 3 mois, déductible OETH 30 %).",
        }
      : {
          level: "Zone Verte — Souveraineté Cognitive Consolidée",
          color: "text-[#087B53] dark:text-[#34D399]",
          summary:
            "Vous disposez déjà de bases solides de gestion attentionnelle. Un audit ciblé (Niveau 3 / QAI ou déploiement collectif équipe) permet d'ancrer ce niveau d'excellence à l'échelle de votre organisation.",
          reco: "Déploiement recommandé : Niveau 3 (Programme Premium & QAI) ou déploiement collectif DRH.",
        };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {step === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/15 shadow-lg space-y-6 text-center"
            >
              <span className="inline-flex px-3.5 py-1 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399] font-mono text-[11px] font-bold uppercase tracking-wider">
                AUTO-DIAGNOSTIC C.O.M.E.S. · 2 MINUTES
              </span>
              <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
                Évaluez votre Indice de Souveraineté Cognitive
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto">
                8 questions issues de la neuro-ergonomie (Sweller, Kaplan ART, Effet Zeigarnik) pour mesurer instantanément votre niveau de charge cognitive extrinsèque et identifier vos leviers prioritaires.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setStep("quiz")}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md cursor-pointer"
                >
                  <span>Démarrer l&apos;auto-évaluation</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === "quiz" && (
            <motion.div
              key={`q-${currentIdx}`}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/15 shadow-lg space-y-6"
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-[#087B53] dark:text-[#34D399] uppercase">
                  {questions[currentIdx].category}
                </span>
                <span className="text-slate-500">
                  Question {currentIdx + 1} / {questions.length}
                </span>
              </div>

              <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#087B53] transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
                />
              </div>

              <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white leading-snug">
                {questions[currentIdx].title}
              </h2>

              <div className="space-y-3">
                {questions[currentIdx].choices.map((c, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleChoice(c.points)}
                    className="w-full p-4 rounded-xl border-2 border-slate-200 dark:border-white/15 hover:border-[#087B53] bg-slate-50 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 text-left text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 transition-all cursor-pointer"
                  >
                    {c.text}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === "result" && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#0D1B2A] border-2 border-[#087B53] shadow-xl space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-6">
                <div>
                  <span className="text-xs font-mono uppercase font-bold text-slate-500 block">
                    Votre Indice de Souveraineté Cognitive
                  </span>
                  <h2 className={`font-heading font-extrabold text-xl sm:text-2xl mt-1 ${diagnosis.color}`}>
                    {diagnosis.level}
                  </h2>
                </div>
                <div className="text-4xl sm:text-5xl font-heading font-black text-[#087B53] dark:text-[#34D399]">
                  {totalScore} %
                </div>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {diagnosis.summary}
              </p>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                {diagnosis.reco}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/rendez-vous"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md"
                >
                  <span>Réserver mon audit (100 % déductible)</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/oeth#simulateur"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-slate-300 dark:border-white/20 text-slate-900 dark:text-white text-xs font-heading font-bold uppercase tracking-wider"
                >
                  <span>Simuler ma déduction OETH</span>
                </Link>
                <button
                  type="button"
                  onClick={reset}
                  className="px-4 py-3 text-xs font-mono text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  Refaire le test
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
