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
        <div className="bg-[var(--surface-elevated)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          
          {/* Header Profil */}
          <div className="flex items-center justify-between pb-6 border-b border-[var(--border)]">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#087B53]/30 shrink-0 bg-[#0D1B2A] flex items-center justify-center font-heading font-extrabold text-[#E2BA6E] text-base select-none shadow-xs">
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
                <h3 className="font-heading font-extrabold text-lg text-[var(--text-primary)]">
                  Mounir Byar
                </h3>
                <p className="text-xs text-[var(--text-secondary)] font-sans">
                  Cabinet Briser les Frontières • Ingénierie de la Souveraineté
                </p>
              </div>
            </div>

            <div className="hidden sm:inline-flex text-[11px] font-mono text-[#087B53] dark:text-[#34D399] bg-[#087B53]/10 px-3 py-1 rounded-full font-semibold border border-[#087B53]/20">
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
              className="w-full p-5 sm:p-6 rounded-xl border border-[var(--border)] hover:border-[#087B53] dark:hover:border-[#E2BA6E] bg-[var(--surface)] hover:bg-[var(--surface-elevated)] transition-all cursor-pointer text-left group shadow-2xs hover:shadow-sm"
            >
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="font-heading font-bold text-base text-[var(--text-primary)] group-hover:text-[#087B53] transition-colors">
                  Première consultation
                </span>
                <span className="text-sm font-heading font-bold text-[var(--text-secondary)] group-hover:text-[#087B53] transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
              
              <p className="text-xs text-[var(--text-secondary)] font-sans leading-relaxed mb-4">
                Suite à de nombreux rendez-vous de première consultation non honorés, le paiement est maintenant demandé lors de la réservation afin de garantir votre niveau d&apos;engagement et de sérieux. Diagnostic d&apos;urgence et feuille de route.
              </p>

              <div className="flex items-center gap-4 text-xs font-mono text-[var(--text-secondary)]">
                <span className="flex items-center gap-1.5">⏱ 45m</span>
                <span className="flex items-center gap-1.5 font-bold text-[#087B53] dark:text-[#E2BA6E]">💳 48,95 €</span>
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
              className="w-full p-5 sm:p-6 rounded-xl border border-[var(--border)] hover:border-[#087B53] dark:hover:border-[#E2BA6E] bg-[var(--surface)] hover:bg-[var(--surface-elevated)] transition-all cursor-pointer text-left group shadow-2xs hover:shadow-sm"
            >
              <div className="flex items-center justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-bold text-base text-[var(--text-primary)] group-hover:text-[#087B53] transition-colors">
                    Consultation &amp; Audit In Situ à Domicile
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#087B53] dark:text-[#34D399] bg-[#087B53]/10 px-2 py-0.5 rounded-full">
                    Présentiel
                  </span>
                </div>
                <span className="text-sm font-heading font-bold text-[var(--text-secondary)] group-hover:text-[#087B53] transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
              
              <p className="text-xs text-[var(--text-secondary)] font-sans leading-relaxed mb-4">
                Mounir Byar se déplace personnellement à votre domicile (1h15). Sanctuarisation Tahara 360° du lieu de prière, audit d&apos;habitat et diagnostic complet des 8 piliers.
              </p>

              <div className="flex items-center gap-4 text-xs font-mono text-[var(--text-secondary)]">
                <span className="flex items-center gap-1.5">⏱ 1h 15m</span>
                <span className="flex items-center gap-1.5 font-bold text-[#087B53] dark:text-[#E2BA6E]">💳 96,45 €</span>
                <span className="flex items-center gap-1.5 hidden sm:inline-flex">🏠 À votre domicile</span>
              </div>
            </button>

          </div>

          {/* Watermark Cal.com */}
          <div className="pt-3 border-t border-[var(--border)] text-center">
            <span className="font-heading font-extrabold text-xs text-[var(--text-secondary)] opacity-50 tracking-wider">
              Cal.com
            </span>
          </div>

        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          ÉTAPE 2 : CALENDRIER & CRÉNEAUX 3 COLONNES SANS SCROLL
          ═══════════════════════════════════════════════════════════════════ */}
      {screen === "calendar" && (
        <div className="bg-[var(--surface-elevated)] border border-[var(--border)] rounded-2xl shadow-sm overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)]">
            
            {/* COLONNE GAUCHE (DÉTAILS + BOUTON RETOUR) */}
            <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between space-y-6 bg-[var(--surface)]/20">
              <div>
                <button
                  type="button"
                  onClick={() => setScreen("select")}
                  className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-4 cursor-pointer"
                >
                  <span>←</span>
                  <span>Changer de formule</span>
                </button>

                <div className="flex items-center gap-3 mb-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#087B53]/30 shrink-0 bg-[#0D1B2A] flex items-center justify-center font-heading font-bold text-[#E2BA6E] text-sm select-none">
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
                    <span className="text-[11px] text-[var(--text-secondary)] block font-sans">
                      Mounir Byar
                    </span>
                    <h4 className="font-heading font-extrabold text-base text-[var(--text-primary)] leading-tight">
                      {eventTitle}
                    </h4>
                  </div>
                </div>

                {/* Infos d'engagement condensées */}
                <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed font-sans mb-4">
                  Garantie de sérieux : paiement demandé à la réservation. Annulation avec remboursement intégral jusqu&apos;à 24h avant l&apos;entretien.
                </p>

                <div className="space-y-2.5 text-xs font-sans text-[var(--text-secondary)] pt-3 border-t border-[var(--border)]">
                  <div className="flex items-center gap-2.5">
                    <span>⏱</span>
                    <span className="font-medium text-[var(--text-primary)]">{durationLabel}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span>📹</span>
                    <span>{eventLocation}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span>💳</span>
                    <span className="font-mono font-bold text-[#087B53] dark:text-[#E2BA6E]">{priceFormatted}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span>🌐</span>
                    <span>Europe/Paris</span>
                  </div>
                </div>
              </div>

              {/* Rareté discrète */}
              <div className="pt-3 border-t border-[var(--border)] text-[10.5px] font-mono text-[var(--text-secondary)]">
                <span className="text-[#087B53] dark:text-[#34D399] font-bold">
                  ● {currentMonth.fillRate >= 70 ? "Forte affluence (~73% complet)" : "Créneaux ouverts"}
                </span>
                <span className="block mt-0.5 opacity-75 capitalize">
                  {currentMonth.label}
                </span>
              </div>
            </div>

            {/* COLONNE CENTRALE (GRILLE DU MOIS) */}
            <div className="lg:col-span-5 p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-heading font-extrabold text-base text-[var(--text-primary)] capitalize">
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
                    className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)] disabled:opacity-30 cursor-pointer"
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
                    className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)] disabled:opacity-30 cursor-pointer"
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
                    className="text-[10px] font-mono font-bold text-[var(--text-secondary)] uppercase tracking-wider py-1"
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
                        className="h-9 flex items-center justify-center text-xs font-sans text-[var(--text-secondary)]/30 select-none"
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
                      className={`h-9 w-full rounded-xl text-xs font-sans font-semibold transition-all flex items-center justify-center cursor-pointer ${
                        isSelected
                          ? "bg-[#C25E5E] text-white font-bold shadow-sm"
                          : "bg-stone-100 hover:bg-stone-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-stone-900 dark:text-zinc-100"
                      }`}
                    >
                      {dayNum}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between text-[10px] font-mono text-[var(--text-secondary)]">
                <span>● Ouverts</span>
                <span className="text-[#C25E5E] font-bold">● Sélectionné</span>
              </div>
            </div>

            {/* COLONNE DROITE (CRÉNEAUX HORAIRES) */}
            <div className="lg:col-span-3 p-6 sm:p-7 space-y-3.5 bg-[var(--surface)]/20">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border)]">
                <span className="font-heading font-extrabold text-xs sm:text-sm text-[var(--text-primary)] capitalize">
                  {shortDayLabel}
                </span>

                <div className="inline-flex rounded-lg border border-[var(--border)] p-0.5 text-[9px] font-mono">
                  <button
                    type="button"
                    onClick={() => setTimeFormat("12h")}
                    className={`px-1.5 py-0.5 rounded cursor-pointer ${
                      timeFormat === "12h" ? "bg-[var(--surface-elevated)] font-bold text-[var(--text-primary)]" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    12h
                  </button>
                  <button
                    type="button"
                    onClick={() => setTimeFormat("24h")}
                    className={`px-1.5 py-0.5 rounded cursor-pointer ${
                      timeFormat === "24h" ? "bg-[var(--surface-elevated)] font-bold text-[var(--text-primary)]" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    24h
                  </button>
                </div>
              </div>

              {isFriday && (
                <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[10px] font-mono text-amber-800 dark:text-amber-300">
                  Vendredi : créneaux matin (Jumu&apos;ah après-midi).
                </div>
              )}

              {/* Boutons de créneaux */}
              <div className="space-y-1.5 max-h-[290px] overflow-y-auto pr-1">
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
                      className={`w-full py-2.5 px-3 rounded-xl border text-center text-xs font-mono font-bold transition-all cursor-pointer ${
                        isSlotActive
                          ? "border-[#087B53] dark:border-[#34D399] bg-[#087B53]/10 text-[#087B53] dark:text-[#34D399] shadow-xs"
                          : "border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--text-primary)] text-[var(--text-primary)]"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>

              <p className="text-[10px] text-center text-[var(--text-secondary)] font-mono pt-1">
                Cliquez sur un horaire pour continuer →
              </p>
            </div>

          </div>

          <div className="py-2.5 text-center border-t border-[var(--border)] bg-[var(--surface)]/40">
            <span className="font-heading font-extrabold text-[11px] text-[var(--text-secondary)] opacity-50 tracking-wider">
              Cal.com
            </span>
          </div>

        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          ÉTAPE 3 : FORMULAIRE DE COORDONNÉES 2 COLONNES SANS SCROLL
          ═══════════════════════════════════════════════════════════════════ */}
      {screen === "form" && (
        <div className="bg-[var(--surface-elevated)] border border-[var(--border)] rounded-2xl shadow-sm overflow-hidden p-6 sm:p-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)] gap-6 lg:gap-8">
            
            {/* RÉCAPITULATIF GAUCHE */}
            <div className="lg:col-span-5 space-y-5 pb-6 lg:pb-0">
              <button
                type="button"
                onClick={() => setScreen("calendar")}
                className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <span>←</span>
                <span>Changer la date ou l&apos;heure</span>
              </button>

              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#087B53]/30 shrink-0 bg-[#0D1B2A] flex items-center justify-center font-heading font-bold text-[#E2BA6E] text-sm select-none">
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
                  <span className="text-[11px] text-[var(--text-secondary)] block font-sans">
                    Mounir Byar
                  </span>
                  <h4 className="font-heading font-extrabold text-base text-[var(--text-primary)] leading-tight">
                    {eventTitle}
                  </h4>
                </div>
              </div>

              {/* Récap visuel du rendez-vous */}
              <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-2 text-xs font-sans">
                <div className="flex items-center gap-2 font-bold text-[#C25E5E] capitalize">
                  <span>📅</span>
                  <span>{selectedDayFormatted}</span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[var(--text-primary)]">
                  <span>⏰</span>
                  <span>{selectedSlot} ({durationLabel})</span>
                </div>
                <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <span>📹</span>
                  <span>{eventLocation}</span>
                </div>
                <div className="flex items-center gap-2 font-bold text-[#087B53] dark:text-[#E2BA6E] pt-1 border-t border-[var(--border)]">
                  <span>💳</span>
                  <span>{priceFormatted} (Paiement sécurisé)</span>
                </div>
              </div>

              <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                Vous recevrez 2 e-mails : un reçu bancaire immédiat, puis votre convocation personnalisée. Remboursement garanti en cas d&apos;annulation 24h avant.
              </p>
            </div>

            {/* FORMULAIRE DROITE */}
            <div className="lg:col-span-7 pt-6 lg:pt-0 pl-0 lg:pl-4">
              <form onSubmit={handleProceedToPayment} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-sans font-semibold text-[var(--text-primary)] mb-1">
                    Votre nom complet *
                  </label>
                  <input
                    required
                    type="text"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    placeholder="Ex: Tariq Mansouri"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-xs text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#087B53]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans font-semibold text-[var(--text-primary)] mb-1">
                    Adresse e-mail *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ex: tariq@exemple.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-xs text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#087B53]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans font-semibold text-[var(--text-primary)] mb-1">
                    Numéro de téléphone *
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={indicatif}
                      onChange={(e) => setIndicatif(e.target.value)}
                      className="px-2.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-xs text-[var(--text-primary)] font-mono"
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
                      className="flex-1 px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-xs text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#087B53]"
                    />
                  </div>
                </div>

                {format === "presentiel" && (
                  <div>
                    <label className="block text-xs font-sans font-semibold text-[var(--text-primary)] mb-1">
                      Adresse complète (pour le déplacement à domicile) *
                    </label>
                    <input
                      required
                      type="text"
                      value={adresse}
                      onChange={(e) => setAdresse(e.target.value)}
                      placeholder="N° rue, bâtiment, code postal, ville, interphone"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-xs text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#087B53]"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-sans font-semibold text-[var(--text-primary)] mb-1">
                    Motif de consultation *
                  </label>
                  <select
                    value={motif}
                    onChange={(e) => setMotif(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-xs text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#087B53]"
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
                  <label className="block text-xs font-sans font-semibold text-[var(--text-primary)] mb-1">
                    Notes complémentaires (facultatif)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Éléments utiles pour préparer notre rendez-vous"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-xs text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#087B53]"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--border)]">
                  <button
                    type="button"
                    onClick={() => setScreen("calendar")}
                    className="px-4 py-2.5 rounded-lg border border-[var(--border)] text-xs font-sans font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    Retour
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 rounded-lg bg-[#C25E5E] hover:bg-[#a84d4d] text-white text-xs font-sans font-bold transition-all shadow-md cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? "Initialisation..." : `Payer pour réserver (${priceFormatted})`}
                  </button>
                </div>
              </form>
            </div>

          </div>

          <div className="mt-6 pt-3 text-center border-t border-[var(--border)]">
            <span className="font-heading font-extrabold text-xs text-[var(--text-secondary)] opacity-50 tracking-wider">
              Cal.com
            </span>
          </div>

        </div>
      )}

    </div>
  );
}
