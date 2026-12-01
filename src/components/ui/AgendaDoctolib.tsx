"use client";

import { useState, useMemo, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

// Configuration des mois disponibles (Novembre 2026 à Février 2027)
const MONTHS_DATA = [
  {
    key: "nov-2026",
    label: "novembre 2026",
    year: 2026,
    monthIdx: 10,
    daysInMonth: 30,
    firstDayOffset: 6, // 1er nov 2026 = Dimanche
    fillRate: 73,
    availableDays: [4, 10, 16, 24, 27],
  },
  {
    key: "dec-2026",
    label: "décembre 2026",
    year: 2026,
    monthIdx: 11,
    daysInMonth: 31,
    firstDayOffset: 1, // 1er déc 2026 = Mardi
    fillRate: 73,
    availableDays: [1, 3, 4, 8, 9, 10, 11, 15, 17],
  },
  {
    key: "jan-2027",
    label: "janvier 2027",
    year: 2027,
    monthIdx: 0,
    daysInMonth: 31,
    firstDayOffset: 4, // 1er janv 2027 = Vendredi
    fillRate: 25,
    availableDays: [4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 23, 25, 26, 27, 28, 29, 30],
  },
  {
    key: "feb-2027",
    label: "février 2027",
    year: 2027,
    monthIdx: 1,
    daysInMonth: 28,
    firstDayOffset: 0, // 1er fév 2027 = Lundi
    fillRate: 20,
    availableDays: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26, 27],
  },
];

const SLOTS_MORNING = ["09:30", "11:00", "12:00"];
const SLOTS_AFTERNOON = ["13:15", "14:30", "16:00", "17:30"];

export default function AgendaDoctolib() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  // Étapes sans scroll : "select" -> "calendar" -> "form"
  const [screen, setScreen] = useState<"select" | "calendar" | "form">("select");

  // Format choisi
  const [format, setFormat] = useState<"tel" | "presentiel">("tel");

  // Mois actif dans Cal.com (défaut Janvier 2027 pour calendrier bien ouvert)
  const [monthIndex, setMonthIndex] = useState(2); // 2 = Janvier 2027
  const currentMonth = MONTHS_DATA[monthIndex] || MONTHS_DATA[0];

  // Jour sélectionné dans le mois
  const [selectedDay, setSelectedDay] = useState<number>(11);

  // Créneau sélectionné
  const [selectedSlot, setSelectedSlot] = useState<string>("11:00");

  // Format horaire 24h / 12h
  const [timeFormat, setTimeFormat] = useState<"24h" | "12h">("24h");

  // Formulaire de réservation
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [indicatif, setIndicatif] = useState("+33");
  const [telephone, setTelephone] = useState("");
  const [adresse, setAdresse] = useState("");
  const [motif, setMotif] = useState("Charge mentale, anxiété & perte de Khuchu");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Prix & durée
  const priceFormatted = format === "tel" ? "48,95 €" : "96,45 €";
  const durationLabel = format === "tel" ? "45 min" : "1h 15min";
  const eventTitle =
    format === "tel"
      ? "Première consultation : Diagnostic & Déblocage"
      : "Audit In Situ & Sanctuarisation à Domicile";
  const eventLocation =
    format === "tel" ? "Téléphone / Google Meet" : "Déplacement In Situ à votre domicile";

  const dayNamesShort = ["LUN.", "MAR.", "MER.", "JEU.", "VEN.", "SAM.", "DIM."];

  const selectedDayDateObj = useMemo(() => {
    return new Date(currentMonth.year, currentMonth.monthIdx, selectedDay);
  }, [currentMonth, selectedDay]);

  const selectedDayFormatted = useMemo(() => {
    const days = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
    const months = [
      "janvier", "février", "mars", "avril", "mai", "juin",
      "juillet", "août", "septembre", "octobre", "novembre", "décembre"
    ];
    const dName = days[selectedDayDateObj.getDay()];
    const mName = months[selectedDayDateObj.getMonth()];
    return `${dName} ${selectedDay} ${mName} ${selectedDayDateObj.getFullYear()}`;
  }, [selectedDayDateObj, selectedDay]);

  const shortDayLabel = useMemo(() => {
    const daysShort = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
    const dName = daysShort[selectedDayDateObj.getDay()];
    const monthsShort = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
    const mName = monthsShort[selectedDayDateObj.getMonth()];
    return `${dName} ${selectedDay} ${mName}`;
  }, [selectedDayDateObj, selectedDay]);

  const isFriday = selectedDayDateObj.getDay() === 5;
  const availableSlotsForDay = isFriday ? SLOTS_MORNING : [...SLOTS_MORNING, ...SLOTS_AFTERNOON];

  // Soumission vers paiement Stripe
  const handleProceedToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nom || !email || !telephone) return;

    setIsSubmitting(true);
    const fullPhone = `${indicatif} ${telephone}`.trim();

    try {
      await fetch("/api/rendez-vous", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          typeRdv: format === "tel" ? "telephone" : "presentiel",
          format,
          dateRdv: selectedDayFormatted,
          timeSlot: selectedSlot,
          creneau: selectedSlot,
          nom,
          email,
          telephone: fullPhone,
          adresse: format === "presentiel" ? adresse : undefined,
          motif: motif + (notes ? ` | Notes : ${notes}` : ""),
          statut: "abandon_avant_paiement",
          motifAbandon: "Tunnel Cal.com complété - En attente de règlement bancaire sur Stripe",
        }),
      });
    } catch (err) {
      console.warn("Log tentative RDV :", err);
    }

    const productId = format === "tel" ? "rdv-tel" : "rdv-presentiel";
    const params = new URLSearchParams({
      product: productId,
      date: selectedDayFormatted,
      creneau: selectedSlot,
      nom,
      email,
      telephone: fullPhone,
      ...(format === "presentiel" ? { adresse } : {}),
    });

    router.push(`/paiement?${params.toString()}`);
  };

  return (
    <div ref={containerRef} className="w-full max-w-4xl mx-auto transition-all duration-300">

      {/* ═══════════════════════════════════════════════════════════════════
          ÉTAPE 1 : SÉLECTION DE LA CONSULTATION (STYLE CAL.COM CARD)
          ═══════════════════════════════════════════════════════════════════ */}
      {screen === "select" && (
        <div className="bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/15 rounded-2xl p-6 sm:p-8 shadow-lg space-y-6">
          
          {/* Header Profil */}
          <div className="flex items-center justify-between pb-6 border-b-2 border-slate-200 dark:border-white/10">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#087B53]/40 shrink-0 bg-[#0D1B2A] flex items-center justify-center font-heading font-extrabold text-[#E2BA6E] text-base select-none shadow-xs">
                {!imgError ? (
                  <Image
                    src="/images/portrait-mounir.jpg"
                    alt="Mounir Byar"
                    fill
                    className="object-cover object-top"
                    priority
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <span>MB</span>
                )}
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                  Mounir Byar
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium font-sans">
                  Cabinet Briser les Frontières • Ingénierie de la Souveraineté
                </p>
              </div>
            </div>

            <div className="hidden sm:inline-flex text-[11px] font-mono text-[#087B53] dark:text-[#34D399] bg-[#087B53]/10 px-3.5 py-1.5 rounded-full font-bold border-2 border-[#087B53]/30">
              ✓ 0% Riba • Garantie de Sérieux
            </div>
          </div>

          {/* Liste des 2 Prestations */}
          <div className="space-y-4">
            
            {/* Carte 1 : Première consultation */}
            <button
              type="button"
              onClick={() => {
                setFormat("tel");
                setScreen("calendar");
              }}
              className="w-full p-5 sm:p-6 rounded-xl border-2 border-slate-300 dark:border-white/15 hover:border-[#087B53] dark:hover:border-[#E2BA6E] bg-slate-50 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 transition-all cursor-pointer text-left group shadow-xs hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="font-heading font-bold text-base text-slate-900 dark:text-white group-hover:text-[#087B53] dark:group-hover:text-[#E2BA6E] transition-colors">
                  Première consultation
                </span>
                <span className="text-base font-heading font-bold text-slate-500 group-hover:text-[#087B53] dark:group-hover:text-[#E2BA6E] transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
              
              <p className="text-xs text-slate-700 dark:text-slate-300 font-sans leading-relaxed mb-4 font-medium">
                Suite à de nombreux rendez-vous de première consultation non honorés, le paiement est maintenant demandé lors de la réservation afin de garantir votre niveau d&apos;engagement et de sérieux. Diagnostic d&apos;urgence et feuille de route.
              </p>

              <div className="flex items-center gap-4 text-xs font-mono text-slate-700 dark:text-slate-300 font-semibold">
                <span className="flex items-center gap-1.5">⏱ 45m</span>
                <span className="flex items-center gap-1.5 font-extrabold text-[#087B53] dark:text-[#E2BA6E] text-sm">💳 48,95 €</span>
                <span className="flex items-center gap-1.5 hidden sm:inline-flex">📹 Téléphone / Meet</span>
              </div>
            </button>

            {/* Carte 2 : Consultation à domicile */}
            <button
              type="button"
              onClick={() => {
                setFormat("presentiel");
                setScreen("calendar");
              }}
              className="w-full p-5 sm:p-6 rounded-xl border-2 border-slate-300 dark:border-white/15 hover:border-[#087B53] dark:hover:border-[#E2BA6E] bg-slate-50 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 transition-all cursor-pointer text-left group shadow-xs hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-bold text-base text-slate-900 dark:text-white group-hover:text-[#087B53] dark:group-hover:text-[#E2BA6E] transition-colors">
                    Consultation &amp; Audit In Situ à Domicile
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#087B53] dark:text-[#34D399] bg-[#087B53]/10 px-2 py-0.5 rounded-full">
                    Présentiel
                  </span>
                </div>
                <span className="text-base font-heading font-bold text-slate-500 group-hover:text-[#087B53] dark:group-hover:text-[#E2BA6E] transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
              
              <p className="text-xs text-slate-700 dark:text-slate-300 font-sans leading-relaxed mb-4 font-medium">
                Mounir Byar se déplace personnellement à votre domicile (1h15). Sanctuarisation Tahara 360° du lieu de prière, audit d&apos;habitat et diagnostic complet des 8 piliers.
              </p>

              <div className="flex items-center gap-4 text-xs font-mono text-slate-700 dark:text-slate-300 font-semibold">
                <span className="flex items-center gap-1.5">⏱ 1h 15m</span>
                <span className="flex items-center gap-1.5 font-extrabold text-[#087B53] dark:text-[#E2BA6E] text-sm">💳 96,45 €</span>
                <span className="flex items-center gap-1.5 hidden sm:inline-flex">🏡 À votre domicile</span>
              </div>
            </button>

          </div>

          {/* Watermark Cal.com */}
          <div className="pt-3 border-t-2 border-slate-200 dark:border-white/10 text-center">
            <span className="font-heading font-extrabold text-xs text-slate-400 dark:text-slate-500 tracking-wider">
              Cal.com
            </span>
          </div>

        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          ÉTAPE 2 : CALENDRIER & CRÉNEAUX 3 COLONNES SANS SCROLL
          ═══════════════════════════════════════════════════════════════════ */}
      {screen === "calendar" && (
        <div className="bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/15 rounded-2xl shadow-lg overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-white/10">
            
            {/* COLONNE GAUCHE (DÉTAILS + BOUTON RETOUR) */}
            <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between space-y-6 bg-slate-50/70 dark:bg-white/[0.02]">
              <div>
                <button
                  type="button"
                  onClick={() => setScreen("select")}
                  className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors mb-4 cursor-pointer"
                >
                  <span>←</span>
                  <span>Changer de formule</span>
                </button>

                <div className="flex items-center gap-3 mb-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#087B53]/40 shrink-0 bg-[#0D1B2A] flex items-center justify-center font-heading font-bold text-[#E2BA6E] text-sm select-none">
                    {!imgError ? (
                      <Image
                        src="/images/portrait-mounir.jpg"
                        alt="Mounir Byar"
                        fill
                        className="object-cover object-top"
                        onError={() => setImgError(true)}
                      />
                    ) : (
                      <span>MB</span>
                    )}
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-600 dark:text-slate-400 block font-sans font-medium">
                      Mounir Byar
                    </span>
                    <h4 className="font-heading font-extrabold text-base text-slate-900 dark:text-white leading-tight">
                      {eventTitle}
                    </h4>
                  </div>
                </div>

                {/* Infos d'engagement condensées */}
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed font-sans mb-4 font-medium">
                  Garantie de sérieux : paiement demandé à la réservation. Annulation avec remboursement intégral jusqu&apos;à 24h avant l&apos;entretien.
                </p>

                <div className="space-y-2.5 text-xs font-sans text-slate-700 dark:text-slate-300 pt-3 border-t-2 border-slate-200 dark:border-white/10 font-medium">
                  <div className="flex items-center gap-2.5">
                    <span>⏱</span>
                    <span className="font-bold text-slate-900 dark:text-white">{durationLabel}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span>📹</span>
                    <span>{eventLocation}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span>💳</span>
                    <span className="font-mono font-extrabold text-[#087B53] dark:text-[#E2BA6E] text-sm">{priceFormatted}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span>🌐</span>
                    <span>Europe/Paris</span>
                  </div>
                </div>
              </div>

              {/* Rareté discrète */}
              <div className="pt-3 border-t-2 border-slate-200 dark:border-white/10 text-[10.5px] font-mono text-slate-600 dark:text-slate-400 font-semibold">
                <span className="text-[#087B53] dark:text-[#34D399] font-extrabold">
                  ● {currentMonth.fillRate >= 70 ? "Forte affluence (~73% complet)" : "Créneaux ouverts"}
                </span>
                <span className="block mt-0.5 opacity-80 capitalize">
                  {currentMonth.label}
                </span>
              </div>
            </div>

            {/* COLONNE CENTRALE (GRILLE DU MOIS) */}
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
                    className="w-8 h-8 rounded-lg border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-zinc-800 flex items-center justify-center text-xs font-bold text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-zinc-700 disabled:opacity-30 cursor-pointer shadow-xs"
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
                    className="w-8 h-8 rounded-lg border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-zinc-800 flex items-center justify-center text-xs font-bold text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-zinc-700 disabled:opacity-30 cursor-pointer shadow-xs"
                    aria-label="Mois suivant"
                  >
                    ›
                  </button>
                </div>
              </div>

              {/* Noms des jours */}
              <div className="grid grid-cols-7 gap-1 text-center">
                {dayNamesShort.map((dName) => (
                  <span
                    key={dName}
                    className="text-[10px] font-mono font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider py-1"
                  >
                    {dName}
                  </span>
                ))}
              </div>

              {/* Jours du mois */}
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
                      <div
                        key={dayNum}
                        className="h-9 flex items-center justify-center text-xs font-sans text-slate-300 dark:text-zinc-600 font-medium select-none"
                      >
                        {dayNum}
                      </div>
                    );
                  }

                  return (
                    <button
                      key={dayNum}
                      type="button"
                      onClick={() => setSelectedDay(dayNum)}
                      className={`h-9 w-full rounded-xl text-xs font-sans font-bold transition-all flex items-center justify-center cursor-pointer ${
                        isSelected
                          ? "bg-[#087B53] text-white font-extrabold shadow-md ring-2 ring-[#087B53]/40"
                          : "bg-slate-100 hover:bg-emerald-50 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-900 dark:text-zinc-100 font-bold border-2 border-slate-200 dark:border-zinc-700"
                      }`}
                    >
                      {dayNum}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 border-t-2 border-slate-200 dark:border-white/10 flex items-center justify-between text-[10.5px] font-mono text-slate-700 dark:text-slate-300 font-semibold">
                <span>● Ouverts</span>
                <span className="text-[#087B53] dark:text-[#34D399] font-extrabold">● Sélectionné</span>
              </div>
            </div>

            {/* COLONNE DROITE (CRÉNEAUX HORAIRES) */}
            <div className="lg:col-span-3 p-6 sm:p-7 space-y-3.5 bg-slate-50/40 dark:bg-white/[0.02]">
              <div className="flex items-center justify-between pb-2 border-b-2 border-slate-200 dark:border-white/10">
                <span className="font-heading font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white capitalize">
                  {shortDayLabel}
                </span>

                <div className="inline-flex rounded-lg border-2 border-slate-300 dark:border-white/20 p-0.5 text-[9px] font-mono">
                  <button
                    type="button"
                    onClick={() => setTimeFormat("12h")}
                    className={`px-1.5 py-0.5 rounded cursor-pointer ${
                      timeFormat === "12h" ? "bg-[#087B53] text-white font-bold" : "text-slate-700 dark:text-slate-300 font-semibold"
                    }`}
                  >
                    12h
                  </button>
                  <button
                    type="button"
                    onClick={() => setTimeFormat("24h")}
                    className={`px-1.5 py-0.5 rounded cursor-pointer ${
                      timeFormat === "24h" ? "bg-[#087B53] text-white font-bold" : "text-slate-700 dark:text-slate-300 font-semibold"
                    }`}
                  >
                    24h
                  </button>
                </div>
              </div>

              {isFriday && (
                <div className="p-2.5 rounded-xl bg-amber-500/15 border-2 border-amber-500/30 text-[10.5px] font-mono text-amber-900 dark:text-amber-200 font-bold">
                  Vendredi : créneaux matin (Jumu&apos;ah après-midi).
                </div>
              )}

              {/* Boutons de créneaux */}
              <div className="space-y-2 max-h-[290px] overflow-y-auto pr-1">
                {availableSlotsForDay.map((slot) => {
                  const isSlotActive = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setSelectedSlot(slot);
                        setScreen("form");
                      }}
                      className={`w-full py-2.5 px-3 rounded-xl border-2 text-center text-xs font-mono font-bold transition-all cursor-pointer ${
                        isSlotActive
                          ? "border-[#087B53] bg-[#087B53] text-white shadow-sm"
                          : "border-2 border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:border-[#087B53] hover:bg-emerald-50/50 dark:hover:bg-zinc-700 text-slate-900 dark:text-white font-bold shadow-2xs"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>

              <p className="text-[10.5px] text-center text-slate-600 dark:text-slate-400 font-mono font-medium pt-1">
                Cliquez sur un horaire pour continuer →
              </p>
            </div>

          </div>

          <div className="py-2.5 text-center border-t-2 border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02]">
            <span className="font-heading font-extrabold text-[11px] text-slate-400 dark:text-slate-500 tracking-wider">
              Cal.com
            </span>
          </div>

        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          ÉTAPE 3 : FORMULAIRE DE COORDONNÉES 2 COLONNES SANS SCROLL
          ═══════════════════════════════════════════════════════════════════ */}
      {screen === "form" && (
        <div className="bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/15 rounded-2xl shadow-lg overflow-hidden p-6 sm:p-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-white/10 gap-6 lg:gap-8">
            
            {/* RÉCAPITULATIF GAUCHE */}
            <div className="lg:col-span-5 space-y-5 pb-6 lg:pb-0">
              <button
                type="button"
                onClick={() => setScreen("calendar")}
                className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                <span>←</span>
                <span>Changer la date ou l&apos;heure</span>
              </button>

              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-[#087B53]/40 shrink-0 bg-[#0D1B2A] flex items-center justify-center font-heading font-bold text-[#E2BA6E] text-sm select-none shadow-xs">
                  {!imgError ? (
                    <Image
                      src="/images/portrait-mounir.jpg"
                      alt="Mounir Byar"
                      fill
                      className="object-cover object-top"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <span>MB</span>
                  )}
                </div>
                <div>
                  <span className="text-[11px] text-slate-600 dark:text-slate-400 block font-sans font-medium">
                    Mounir Byar
                  </span>
                  <h4 className="font-heading font-extrabold text-base text-slate-900 dark:text-white leading-tight">
                    {eventTitle}
                  </h4>
                </div>
              </div>

              {/* Récap visuel du rendez-vous */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#142238] border-2 border-slate-200 dark:border-white/10 space-y-2.5 text-xs font-sans shadow-xs">
                <div className="flex items-center gap-2 font-extrabold text-[#087B53] dark:text-[#E2BA6E] capitalize text-sm">
                  <span>📅</span>
                  <span>{selectedDayFormatted}</span>
                </div>
                <div className="flex items-center gap-2 font-mono font-bold text-slate-900 dark:text-white">
                  <span>⏰</span>
                  <span>{selectedSlot} ({durationLabel})</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-semibold">
                  <span>📹</span>
                  <span>{eventLocation}</span>
                </div>
                <div className="flex items-center gap-2 font-extrabold text-[#087B53] dark:text-[#34D399] pt-2 border-t-2 border-slate-200 dark:border-white/10 text-sm">
                  <span>💳</span>
                  <span>{priceFormatted} (Paiement sécurisé)</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                Vous recevrez 2 e-mails : un reçu bancaire immédiat, puis votre convocation personnalisée. Remboursement garanti en cas d&apos;annulation 24h avant.
              </p>
            </div>

            {/* FORMULAIRE DROITE */}
            <div className="lg:col-span-7 pt-6 lg:pt-0 pl-0 lg:pl-4">
              <form onSubmit={handleProceedToPayment} className="space-y-4">
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    Votre nom complet *
                  </label>
                  <input
                    required
                    type="text"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    placeholder="Ex: Tariq Mansouri"
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#087B53] focus:ring-2 focus:ring-[#087B53]/20 shadow-xs transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    Adresse e-mail *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ex: tariq@exemple.com"
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#087B53] focus:ring-2 focus:ring-[#087B53]/20 shadow-xs transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    Numéro de téléphone *
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={indicatif}
                      onChange={(e) => setIndicatif(e.target.value)}
                      className="px-3 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53] shadow-xs"
                    >
                      <option value="+33">🇫🇷 +33</option>
                      <option value="+32">🇧🇪 +32</option>
                      <option value="+41">🇨🇭 +41</option>
                      <option value="+212">🇲🇦 +212</option>
                      <option value="+213">🇩🇿 +213</option>
                      <option value="+216">🇹🇳 +216</option>
                      <option value="+1">🇨🇦 +1</option>
                    </select>
                    <input
                      required
                      type="tel"
                      value={telephone}
                      onChange={(e) => setTelephone(e.target.value)}
                      placeholder="06 12 34 56 78"
                      className="flex-1 px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-mono font-bold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#087B53] shadow-xs"
                    />
                  </div>
                </div>

                {format === "presentiel" && (
                  <div>
                    <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                      Adresse complète (pour le déplacement à domicile) *
                    </label>
                    <input
                      required
                      type="text"
                      value={adresse}
                      onChange={(e) => setAdresse(e.target.value)}
                      placeholder="N° rue, bâtiment, code postal, ville, interphone"
                      className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#087B53] focus:ring-2 focus:ring-[#087B53]/20 shadow-xs transition-colors"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    Motif de consultation *
                  </label>
                  <select
                    value={motif}
                    onChange={(e) => setMotif(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53] shadow-xs"
                  >
                    <option value="Charge mentale, anxiété & perte de Khuchu">Charge mentale, anxiété &amp; perte de Khuchu</option>
                    <option value="Surmenage, fatigue décisionnelle & burn-out">Surmenage, fatigue décisionnelle &amp; burn-out</option>
                    <option value="Procrastination chronique (At-Taswîf) & écrans">Procrastination chronique (At-Taswîf) &amp; écrans</option>
                    <option value="Perte d'alignement avec les valeurs spirituelles">Perte d&apos;alignement avec les valeurs spirituelles</option>
                    <option value="Soutien face à une épreuve (Deuil, maladie, transition)">Soutien face à une épreuve (Deuil, maladie, transition)</option>
                    <option value="Autre motif personnel">Autre motif personnel</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    Notes complémentaires (facultatif)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Éléments utiles pour préparer notre rendez-vous"
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#087B53] shadow-xs"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t-2 border-slate-200 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setScreen("calendar")}
                    className="px-5 py-3 rounded-xl border-2 border-slate-300 dark:border-white/20 text-xs font-heading font-bold text-slate-700 dark:text-slate-300 hover:text-slate-900 hover:border-slate-400 dark:hover:text-white cursor-pointer transition-colors shadow-xs"
                  >
                    Retour
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-7 py-3 rounded-xl bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? "Initialisation..." : `Payer pour réserver (${priceFormatted})`}
                  </button>
                </div>
              </form>
            </div>

          </div>

          <div className="mt-6 pt-3 text-center border-t-2 border-slate-200 dark:border-white/10">
            <span className="font-heading font-extrabold text-xs text-slate-400 dark:text-slate-500 tracking-wider">
              Cal.com
            </span>
          </div>

        </div>
      )}

    </div>
  );
}
