"use client";

import { useState, useMemo, useRef } from "react";
import Image from "next/image";

const MONTHS_DATA = [
  {
    key: "dec-2026",
    label: "décembre 2026",
    year: 2026,
    monthIdx: 11,
    daysInMonth: 31,
    firstDayOffset: 1,
    fillRate: 70,
    availableDays: [4, 7, 8, 9, 10, 11, 14, 15, 16, 17, 18, 21, 22, 23, 28, 29, 30],
  },
  {
    key: "jan-2027",
    label: "janvier 2027",
    year: 2027,
    monthIdx: 0,
    daysInMonth: 31,
    firstDayOffset: 4,
    fillRate: 30,
    availableDays: [4, 5, 6, 7, 8, 11, 12, 13, 14, 15, 18, 19, 20, 21, 22, 25, 26, 27, 28, 29],
  },
  {
    key: "feb-2027",
    label: "février 2027",
    year: 2027,
    monthIdx: 1,
    daysInMonth: 28,
    firstDayOffset: 0,
    fillRate: 25,
    availableDays: [1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 15, 16, 17, 18, 19, 22, 23, 24, 25, 26],
  },
];

const SLOTS = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];

type FormatType = "b2b" | "b2g" | "individuel";

const FORMAT_DETAILS: Record<
  FormatType,
  {
    title: string;
    badge: string;
    duration: string;
    priceLabel: string;
    location: string;
    description: string;
  }
> = {
  b2b: {
    title: "Audit & Cadrage Stratégique B2B / OETH",
    badge: "Entreprises · DRH / DAF",
    duration: "45 min",
    priceLabel: "Payant — 100 % déduit si poursuite C.O.M.E.S.",
    location: "Visioconférence / Téléphone",
    description:
      "Diagnostic initial de votre charge cognitive collective, cadrage C.O.M.E.S. et chiffrage exact de votre déduction OETH de 30 % (Art. D5212-22).",
  },
  b2g: {
    title: "Cadrage Partenariat Institutionnel (B2G)",
    badge: "France Travail / Collectivités",
    duration: "45 min",
    priceLabel: "Sur devis — déduit du déploiement cohorte",
    location: "Visioconférence / Téléphone",
    description:
      "Étude de déploiement en cohortes Niveau 1 (Clarifier & Organiser) pour lever les freins cognitifs et périphériques à l'emploi.",
  },
  individuel: {
    title: "Audit Stratégique d'Immersion — Particulier & Dirigeant",
    badge: "Individuel · 8 Piliers",
    duration: "60 min",
    priceLabel: "Payant (60 €) — 100 % déduit si poursuite C.O.M.E.S.",
    location: "Domicile (Grand Reims) ou Visioconférence",
    description:
      "Cartographie complète de vos 8 Piliers Life-Reset et feuille de route opérationnelle. Montant intégralement déduit si vous poursuivez avec la méthode C.O.M.E.S.",
  },
};

export default function AgendaDoctolib() {
  const containerRef = useRef<HTMLDivElement>(null);

  const [screen, setScreen] = useState<"select" | "calendar" | "form" | "confirmed">("select");
  const [format, setFormat] = useState<FormatType>("b2b");
  const [monthIndex, setMonthIndex] = useState(0);
  const currentMonth = MONTHS_DATA[monthIndex] || MONTHS_DATA[0];

  const [selectedDay, setSelectedDay] = useState<number>(currentMonth.availableDays[0] || 4);
  const [selectedSlot, setSelectedSlot] = useState<string>("10:30");

  const [nom, setNom] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [imgError, setImgError] = useState(false);

  const details = FORMAT_DETAILS[format];
  const dayNamesShort = ["LUN.", "MAR.", "MER.", "JEU.", "VEN.", "SAM.", "DIM."];

  const selectedDayDateObj = useMemo(() => {
    return new Date(currentMonth.year, currentMonth.monthIdx, selectedDay);
  }, [currentMonth, selectedDay]);

  const selectedDayFormatted = useMemo(() => {
    return selectedDayDateObj.toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }, [selectedDayDateObj]);

  const shortDayLabel = useMemo(() => {
    return selectedDayDateObj.toLocaleDateString("fr-FR", {
      weekday: "short",
      day: "numeric",
    });
  }, [selectedDayDateObj]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/rendez-vous", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom,
          email,
          telephone,
          adresse: organisation || "Non précisé",
          format: format === "individuel" ? "presentiel" : "tel",
          date: selectedDayFormatted,
          creneau: selectedSlot,
          motif: `${details.title}${organisation ? ` — ${organisation}` : ""}`,
          notes,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Impossible d'enregistrer votre rendez-vous.");
      }

      setScreen("confirmed");
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue. Vous pouvez nous joindre au 06 15 17 77 02."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div ref={containerRef} className="w-full max-w-6xl mx-auto transition-all duration-300">
      
      {/* ÉTAPE 1 : CHOIX DU TYPE DE RENDEZ-VOUS */}
      {screen === "select" && (
        <div className="bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/15 rounded-2xl p-6 sm:p-8 shadow-lg space-y-6">
          <div className="flex items-center justify-between pb-6 border-b-2 border-slate-200 dark:border-white/10">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#087B53]/40 shrink-0 bg-[#0D1B2A] flex items-center justify-center font-heading font-extrabold text-[#E2BA6E] text-base select-none">
                {!imgError ? (
                  <Image
                    src="/images/mounir-byar-fondateur.jpg"
                    alt="Mounir BYAR"
                    fill
                    className="object-cover object-top"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <span>MB</span>
                )}
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                  Mounir BYAR
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium font-sans">
                  Briser les Frontières · Ingénierie de la Souveraineté Cognitive · Méthode propriétaire C.O.M.E.S.
                </p>
              </div>
            </div>

            <div className="hidden sm:inline-flex text-[11px] font-mono text-[#087B53] dark:text-[#34D399] bg-[#087B53]/10 px-3.5 py-1.5 rounded-full font-bold border border-[#087B53]/30">
              ✓ Audit déduit si poursuite C.O.M.E.S.
            </div>
          </div>

          <div className="space-y-3.5">
            {(["b2b", "b2g", "individuel"] as FormatType[]).map((key) => {
              const item = FORMAT_DETAILS[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setFormat(key);
                    setScreen("calendar");
                  }}
                  className="w-full p-5 sm:p-6 rounded-xl border-2 border-slate-300 dark:border-white/15 hover:border-[#087B53] dark:hover:border-[#E2BA6E] bg-slate-50 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 transition-all cursor-pointer text-left group shadow-xs hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-heading font-bold text-base text-slate-900 dark:text-white group-hover:text-[#087B53] dark:group-hover:text-[#E2BA6E] transition-colors">
                        {item.title}
                      </span>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#087B53] dark:text-[#34D399] bg-[#087B53]/10 px-2.5 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    </div>
                    <span className="text-base font-heading font-bold text-slate-500 group-hover:text-[#087B53] dark:group-hover:text-[#E2BA6E] transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </div>

                  <p className="text-xs text-slate-700 dark:text-slate-300 font-sans leading-relaxed mb-3 font-medium">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-700 dark:text-slate-300 font-semibold">
                    <span>⏱ {item.duration}</span>
                    <span className="font-extrabold text-[#087B53] dark:text-[#34D399]">
                      ✓ {item.priceLabel}
                    </span>
                    <span className="hidden sm:inline">📍 {item.location}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ÉTAPE 2 : CALENDRIER & CRÉNEAUX 3 COLONNES */}
      {screen === "calendar" && (
        <div className="bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/15 rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-white/10">
            
            {/* COLONNE GAUCHE */}
            <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between space-y-6 bg-slate-50/70 dark:bg-white/[0.02]">
              <div>
                <button
                  type="button"
                  onClick={() => setScreen("select")}
                  className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors mb-4 cursor-pointer"
                >
                  <span>←</span>
                  <span>Changer le motif</span>
                </button>

                <span className="text-[10.5px] font-mono uppercase font-bold text-[#087B53] dark:text-[#34D399]">
                  {details.badge}
                </span>
                <h4 className="font-heading font-extrabold text-base text-slate-900 dark:text-white leading-snug mt-1 mb-3">
                  {details.title}
                </h4>

                <div className="space-y-2.5 text-xs font-sans text-slate-700 dark:text-slate-300 pt-3 border-t-2 border-slate-200 dark:border-white/10 font-medium">
                  <div>⏱ <strong className="text-slate-900 dark:text-white">{details.duration}</strong></div>
                  <div>📍 {details.location}</div>
                  <div className="font-mono font-extrabold text-[#087B53] dark:text-[#34D399]">
                    ✓ {details.priceLabel}
                  </div>
                  <div>🌐 Europe/Paris</div>
                </div>
              </div>

              <div className="pt-3 border-t-2 border-slate-200 dark:border-white/10 text-[11px] font-mono text-slate-600 dark:text-slate-400">
                Réponse et confirmation garanties sous 24 h ouvrées.
              </div>
            </div>

            {/* COLONNE CENTRALE */}
            <div className="lg:col-span-5 p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-heading font-extrabold text-base text-slate-900 dark:text-white capitalize">
                  {currentMonth.label}
                </h4>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (monthIndex > 0) {
                        setMonthIndex(monthIndex - 1);
                        setSelectedDay(MONTHS_DATA[monthIndex - 1].availableDays[0] || 1);
                      }
                    }}
                    disabled={monthIndex === 0}
                    className="w-8 h-8 rounded-lg border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-zinc-800 flex items-center justify-center text-xs font-bold text-slate-800 dark:text-white disabled:opacity-30 cursor-pointer"
                    aria-label="Mois précédent"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (monthIndex < MONTHS_DATA.length - 1) {
                        setMonthIndex(monthIndex + 1);
                        setSelectedDay(MONTHS_DATA[monthIndex + 1].availableDays[0] || 1);
                      }
                    }}
                    disabled={monthIndex >= MONTHS_DATA.length - 1}
                    className="w-8 h-8 rounded-lg border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-zinc-800 flex items-center justify-center text-xs font-bold text-slate-800 dark:text-white disabled:opacity-30 cursor-pointer"
                    aria-label="Mois suivant"
                  >
                    ›
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center">
                {dayNamesShort.map((d) => (
                  <span key={d} className="text-[10px] font-mono font-bold text-slate-700 dark:text-slate-300 py-1">
                    {d}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {Array.from({ length: currentMonth.firstDayOffset }).map((_, i) => (
                  <div key={`empty-${i}`} className="h-9" />
                ))}
                {Array.from({ length: currentMonth.daysInMonth }).map((_, i) => {
                  const dayNum = i + 1;
                  const isAvailable = currentMonth.availableDays.includes(dayNum);
                  const isSelected = selectedDay === dayNum;
                  if (!isAvailable) {
                    return (
                      <div key={dayNum} className="h-9 flex items-center justify-center text-xs text-slate-300 dark:text-zinc-600 select-none">
                        {dayNum}
                      </div>
                    );
                  }
                  return (
                    <button
                      key={dayNum}
                      type="button"
                      onClick={() => setSelectedDay(dayNum)}
                      className={`h-9 w-full rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#087B53] text-white shadow-md ring-2 ring-[#087B53]/40"
                          : "bg-slate-100 hover:bg-emerald-50 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-900 dark:text-zinc-100 border-2 border-slate-200 dark:border-zinc-700"
                      }`}
                    >
                      {dayNum}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* COLONNE DROITE (CRÉNEAUX) */}
            <div className="lg:col-span-3 p-6 sm:p-7 space-y-3 bg-slate-50/40 dark:bg-white/[0.02]">
              <div className="pb-2 border-b-2 border-slate-200 dark:border-white/10">
                <span className="font-heading font-extrabold text-sm text-slate-900 dark:text-white capitalize">
                  {shortDayLabel}
                </span>
              </div>
              <div className="space-y-2">
                {SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => {
                      setSelectedSlot(slot);
                      setScreen("form");
                    }}
                    className={`w-full py-2.5 px-3 rounded-xl border-2 text-center text-xs font-mono font-bold transition-all cursor-pointer ${
                      selectedSlot === slot
                        ? "border-[#087B53] bg-[#087B53] text-white"
                        : "border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:border-[#087B53] text-slate-900 dark:text-white"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ÉTAPE 3 : COORDONNÉES */}
      {screen === "form" && (
        <div className="bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/15 rounded-2xl shadow-lg p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-white/10 gap-6 lg:gap-8">
            
            <div className="lg:col-span-5 space-y-5 pb-6 lg:pb-0">
              <button
                type="button"
                onClick={() => setScreen("calendar")}
                className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <span>←</span>
                <span>Modifier la date ou l&apos;heure</span>
              </button>

              <div>
                <span className="text-[11px] font-mono uppercase font-bold text-[#087B53] dark:text-[#34D399]">
                  {details.badge}
                </span>
                <h4 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white mt-1">
                  {details.title}
                </h4>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#142238] border-2 border-slate-200 dark:border-white/10 space-y-2 text-xs">
                <div className="font-extrabold text-[#087B53] dark:text-[#E2BA6E] capitalize text-sm">
                  📅 {selectedDayFormatted}
                </div>
                <div className="font-mono font-bold text-slate-900 dark:text-white">
                  ⏰ {selectedSlot} ({details.duration})
                </div>
                <div className="text-slate-700 dark:text-slate-300 font-semibold">
                  📍 {details.location}
                </div>
                <div className="font-extrabold text-[#087B53] dark:text-[#34D399] pt-2 border-t border-slate-200 dark:border-white/10">
                  ✓ {details.priceLabel}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 pt-6 lg:pt-0 lg:pl-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    Nom complet *
                  </label>
                  <input
                    required
                    type="text"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    placeholder="Ex : Claire Moreau"
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
                  />
                </div>

                {format !== "individuel" && (
                  <div>
                    <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                      Entreprise / Institution &amp; Fonction *
                    </label>
                    <input
                      required
                      type="text"
                      value={organisation}
                      onChange={(e) => setOrganisation(e.target.value)}
                      placeholder="Ex : Groupe Nexia — DRH / DAF / France Travail"
                      className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@organisation.fr"
                      className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                      Téléphone *
                    </label>
                    <input
                      required
                      type="tel"
                      value={telephone}
                      onChange={(e) => setTelephone(e.target.value)}
                      placeholder="06 12 34 56 78"
                      className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    Précisions sur votre contexte (facultatif)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Effectif ETP, enjeux QVCT/OETH, nombre de bénéficiaires ou besoin Life-Reset..."
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-bold text-red-600 dark:text-red-400">{errorMsg}</p>
                )}

                <div className="flex items-center justify-end gap-3 pt-4 border-t-2 border-slate-200 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setScreen("calendar")}
                    className="px-5 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 text-xs font-heading font-bold text-slate-700 dark:text-slate-300 cursor-pointer"
                  >
                    Retour
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-7 py-3 rounded-xl bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? "Confirmation..." : "Confirmer ce créneau"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ÉTAPE 4 : CONFIRMATION */}
      {screen === "confirmed" && (
        <div className="bg-white dark:bg-[#0D1B2A] border-2 border-[#087B53] rounded-2xl p-8 text-center space-y-4 shadow-lg">
          <div className="w-14 h-14 rounded-full bg-[#087B53]/15 text-[#087B53] dark:text-[#34D399] flex items-center justify-center mx-auto text-2xl font-bold">
            ✓
          </div>
          <h3 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
            Votre rendez-vous est enregistré
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
            <strong>{details.title}</strong> — <span className="capitalize">{selectedDayFormatted}</span> à{" "}
            <strong>{selectedSlot}</strong>. Mounir BYAR vous confirme le lien de connexion par e-mail sous 24 h ouvrées.
          </p>
          <button
            type="button"
            onClick={() => setScreen("select")}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border-2 border-slate-300 dark:border-white/20 text-xs font-heading font-bold text-slate-800 dark:text-white cursor-pointer"
          >
            Prendre un autre rendez-vous
          </button>
        </div>
      )}
    </div>
  );
}
