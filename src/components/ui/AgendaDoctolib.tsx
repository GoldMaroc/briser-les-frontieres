"use client";

import { useState, useMemo } from "react";
import { SITE_CONFIG } from "@/lib/siteConfig";

interface DynamicMonth {
  key: string;
  label: string;
  year: number;
  monthIdx: number;
  daysInMonth: number;
  firstDayOffset: number;
  availableDays: number[];
}

function buildNext3BusinessMonths(): DynamicMonth[] {
  const now = new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const months: DynamicMonth[] = [];
  let offset = 0;

  while (months.length < 3 && offset < 6) {
    const first = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    const year = first.getFullYear();
    const monthIdx = first.getMonth();
    const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
    // Lundi = 0 ... Dimanche = 6
    const firstDayOffset = (first.getDay() + 6) % 7;

    const availableDays: number[] = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(year, monthIdx, d);
      const dow = dt.getDay(); // 0=dim, 6=sam
      if (dow !== 0 && dow !== 6 && dt >= todayMidnight) {
        availableDays.push(d);
      }
    }

    if (availableDays.length > 0) {
      months.push({
        key: `${year}-${String(monthIdx + 1).padStart(2, "0")}`,
        label: first.toLocaleDateString("fr-FR", { month: "long", year: "numeric" }),
        year,
        monthIdx,
        daysInMonth,
        firstDayOffset,
        availableDays,
      });
    }
    offset += 1;
  }

  return months;
}

const SLOTS = ["09:00", "09:20", "11:00", "14:00", "15:20", "17:00"];
const MOTIF_UNIQUE = "Échange de cadrage gratuit (15 min · Téléphone ou Visio)";

export default function AgendaDoctolib() {
  const monthsData = useMemo(() => buildNext3BusinessMonths(), []);
  const [screen, setScreen] = useState<"calendar" | "form" | "confirmed">("calendar");
  const [monthIndex, setMonthIndex] = useState(0);
  const currentMonth = monthsData[monthIndex] || monthsData[0];

  const [selectedDay, setSelectedDay] = useState<number>(currentMonth?.availableDays[0] || 1);
  const [selectedSlot, setSelectedSlot] = useState<string>("09:20");

  const [nom, setNom] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const dayNamesShort = ["LUN", "MAR", "MER", "JEU", "VEN", "SAM", "DIM"];

  const selectedDayDateObj = useMemo(
    () => new Date(currentMonth.year, currentMonth.monthIdx, selectedDay),
    [currentMonth, selectedDay]
  );

  const selectedDayFormatted = useMemo(
    () =>
      selectedDayDateObj.toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    [selectedDayDateObj]
  );

  const shortDayLabel = useMemo(
    () =>
      selectedDayDateObj.toLocaleDateString("fr-FR", {
        weekday: "short",
        day: "numeric",
        month: "short",
      }),
    [selectedDayDateObj]
  );

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nom || !email || !telephone) {
      setErrorMsg("Veuillez renseigner votre nom, email et téléphone.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const response = await fetch("/api/rendez-vous", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom,
          email,
          telephone,
          adresse: organisation || "Non précisé",
          format: "tel",
          date: selectedDayFormatted,
          creneau: selectedSlot,
          motif: `${MOTIF_UNIQUE}${organisation ? ` — ${organisation}` : ""}`,
          notes,
        }),
      });

      if (!response.ok) {
        throw new Error("Erreur serveur.");
      }

      setScreen("confirmed");
    } catch {
      setErrorMsg(
        `Envoi impossible pour le moment. Appelez directement le ${SITE_CONFIG.phoneDisplay}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (screen === "confirmed") {
    return (
      <div className="p-8 rounded-2xl bg-white dark:bg-[#0D1B2A] border border-[#087B53] text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#087B53]/15 text-[#087B53] dark:text-[#34D399] flex items-center justify-center mx-auto text-xl font-bold">
          ✓
        </div>
        <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
          Créneau demandé
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          <strong>{MOTIF_UNIQUE}</strong> — {selectedDayFormatted} à {selectedSlot}.<br />
          {SITE_CONFIG.founder} vous confirme ce créneau sous 24 h ouvrées.
        </p>
        <button
          type="button"
          onClick={() => setScreen("calendar")}
          className="text-xs font-semibold text-[#087B53] dark:text-[#34D399] hover:underline cursor-pointer"
        >
          Modifier la date
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/15 overflow-hidden shadow-xs">
      {/* En-tête motif unique */}
      <div className="px-6 py-4 border-b border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-heading font-bold text-sm text-slate-900 dark:text-white">
            {MOTIF_UNIQUE}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Avec {SITE_CONFIG.founder} · Sans engagement
          </p>
        </div>
        {screen === "form" && (
          <button
            type="button"
            onClick={() => setScreen("calendar")}
            className="text-xs font-semibold text-[#087B53] dark:text-[#34D399] hover:underline cursor-pointer"
          >
            ← Changer le créneau
          </button>
        )}
      </div>

      {screen === "calendar" && (
        <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-white/10">
          {/* Calendrier */}
          <div className="md:col-span-7 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-heading font-bold text-sm text-slate-900 dark:text-white capitalize">
                {currentMonth.label}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    if (monthIndex > 0) {
                      setMonthIndex(monthIndex - 1);
                      setSelectedDay(monthsData[monthIndex - 1].availableDays[0] || 1);
                    }
                  }}
                  disabled={monthIndex === 0}
                  className="w-8 h-8 rounded-lg border border-slate-300 dark:border-white/20 flex items-center justify-center text-xs font-bold text-slate-800 dark:text-white disabled:opacity-30 cursor-pointer"
                  aria-label="Mois précédent"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (monthIndex < monthsData.length - 1) {
                      setMonthIndex(monthIndex + 1);
                      setSelectedDay(monthsData[monthIndex + 1].availableDays[0] || 1);
                    }
                  }}
                  disabled={monthIndex >= monthsData.length - 1}
                  className="w-8 h-8 rounded-lg border border-slate-300 dark:border-white/20 flex items-center justify-center text-xs font-bold text-slate-800 dark:text-white disabled:opacity-30 cursor-pointer"
                  aria-label="Mois suivant"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {dayNamesShort.map((d) => (
                <span key={d} className="text-[10px] font-mono text-slate-500 dark:text-slate-400 py-1">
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
                    <div
                      key={dayNum}
                      className="h-9 flex items-center justify-center text-xs text-slate-300 dark:text-zinc-600 select-none"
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
                    className={`h-9 w-full rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#0B192C] dark:bg-white text-white dark:text-[#0B192C]"
                        : "bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/15 text-slate-900 dark:text-slate-100"
                    }`}
                  >
                    {dayNum}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Créneaux horaires */}
          <div className="md:col-span-5 p-6 space-y-3 bg-slate-50/40 dark:bg-white/[0.01]">
            <div className="font-heading font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 capitalize">
              {shortDayLabel}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    setSelectedSlot(slot);
                    setScreen("form");
                  }}
                  className="py-2.5 px-3 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A1128] hover:border-[#087B53] hover:text-[#087B53] dark:hover:border-[#E2BA6E] dark:hover:text-[#E2BA6E] text-xs font-mono font-semibold text-slate-900 dark:text-white transition-colors cursor-pointer"
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {screen === "form" && (
        <form onSubmit={handleConfirm} className="p-6 space-y-4">
          <p className="text-xs font-mono text-[#087B53] dark:text-[#34D399] font-semibold">
            Créneau choisi : {selectedDayFormatted} à {selectedSlot}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <input
              required
              type="text"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              placeholder="Nom et prénom *"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
            />
            <input
              required
              type="text"
              value={organisation}
              onChange={(e) => setOrganisation(e.target.value)}
              placeholder="Entreprise & fonction *"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
            />
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email professionnel *"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
            />
            <input
              required
              type="tel"
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
              placeholder="Téléphone *"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
            />
          </div>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Contexte rapide (facultatif)"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
          />
          {errorMsg && <p className="text-xs text-red-600 dark:text-red-400">{errorMsg}</p>}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-full bg-[#0B192C] hover:bg-[#087B53] dark:bg-white dark:text-[#0B192C] text-white text-xs font-heading font-bold tracking-wide transition-colors cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? "Envoi..." : "Confirmer l'échange de cadrage gratuit (15 min)"}
          </button>
        </form>
      )}
    </div>
  );
}
