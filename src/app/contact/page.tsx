"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/siteConfig";

export default function ContactPage() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [ville, setVille] = useState("");
  const [sujet, setSujet] = useState("cadrage_15min");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nom || !prenom || !email || !telephone || !message) {
      setError("Veuillez renseigner tous les champs obligatoires.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom,
          prenom,
          email,
          telephone,
          adresse: organisation || "Non précisé",
          codePostal: "00000",
          ville: ville || "France",
          typeRelation: sujet,
          formuleAccompagnement: sujet,
          livreSelection: "aucun",
          message,
        }),
      });

      if (!response.ok) {
        throw new Error("Erreur lors de l'envoi.");
      }

      setSubmitted(true);
    } catch {
      setError(
        `Impossible d'envoyer votre message. Écrivez directement à ${SITE_CONFIG.email} ou appelez le ${SITE_CONFIG.phoneDisplay}.`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* COORDONNÉES */}
        <div className="lg:col-span-5 space-y-6">
          <span className="inline-flex px-3.5 py-1 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399] font-mono text-[11px] font-bold uppercase tracking-wider">
            CONTACT DIRECT · RÉPONSE SOUS 24 À 48 H
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Demandez votre échange de cadrage gratuit (15 min).
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Pour les dirigeants, DRH, DAF et responsables d&apos;exploitation de PME (20 à 150 salariés) : cadrage d&apos;une <strong>Intervention Pilote / Diagnostic Express</strong>, prévention RPS intégrable au DUERP ou simulation d&apos;éligibilité OETH (30 % HT, art. D5212-22).
          </p>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3 text-xs sm:text-sm">
            <div>
              <span className="font-mono text-[11px] uppercase text-slate-500 block">Siège</span>
              <strong className="text-slate-900 dark:text-white">{SITE_CONFIG.address}</strong>
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase text-slate-500 block">Téléphone direct</span>
              <a href={SITE_CONFIG.phoneHref} className="font-bold text-[#087B53] dark:text-[#34D399]">
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase text-slate-500 block">Email professionnel</span>
              <a href={`mailto:${SITE_CONFIG.email}`} className="font-bold text-[#087B53] dark:text-[#34D399]">
                {SITE_CONFIG.email}
              </a>
            </div>
            <div className="pt-2 border-t border-slate-200 dark:border-white/10 text-[11px] font-mono text-slate-500">
              {SITE_CONFIG.brand.toUpperCase()} · {SITE_CONFIG.founder} · SIREN {SITE_CONFIG.siren} · Méthode propriétaire C.O.M.E.S.
            </div>
          </div>

          <Link
            href="/rendez-vous"
            className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#087B53] dark:text-[#E2BA6E] hover:underline"
          >
            Réserver directement un créneau de 15 min dans l&apos;agenda →
          </Link>
        </div>

        {/* FORMULAIRE B2B PME */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0D1B2A] border-2 border-[#087B53] shadow-lg text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#087B53]/15 text-[#087B53] flex items-center justify-center mx-auto text-2xl font-bold">
                ✓
              </div>
              <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
                Demande envoyée avec succès
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Merci pour votre message. {SITE_CONFIG.founder} vous répondra personnellement sous 24 à 48 h ouvrées.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/15 shadow-lg space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    Prénom *
                  </label>
                  <input
                    required
                    type="text"
                    value={prenom}
                    onChange={(e) => setPrenom(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    Nom *
                  </label>
                  <input
                    required
                    type="text"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    Email professionnel *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    Entreprise / Fonction
                  </label>
                  <input
                    type="text"
                    value={organisation}
                    onChange={(e) => setOrganisation(e.target.value)}
                    placeholder="PME, Direction, DRH, DAF..."
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    Ville / Département
                  </label>
                  <input
                    type="text"
                    value={ville}
                    onChange={(e) => setVille(e.target.value)}
                    placeholder="Reims, Marne, Grand Est..."
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                  Objet de votre demande *
                </label>
                <select
                  value={sujet}
                  onChange={(e) => setSujet(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
                >
                  <option value="cadrage_15min">Échange de cadrage gratuit (15 min)</option>
                  <option value="intervention_pilote">Devis Intervention Pilote / Diagnostic Express (5 à 10 personnes)</option>
                  <option value="accompagnement_comes">Accompagnement équipe Méthode C.O.M.E.S. (1 à 3 mois)</option>
                  <option value="eligibilite_oeth">Chiffrage DAF / DRH &amp; Éligibilité OETH 30 % HT (art. D5212-22)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                  Votre message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Précisez votre effectif (ETP), vos priorités organisationnelles ou la taille de l'équipe cible..."
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
                />
              </div>

              {error && <p className="text-xs font-bold text-red-600 dark:text-red-400">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md cursor-pointer disabled:opacity-50"
              >
                {loading ? "Envoi en cours..." : "Demander un échange gratuit (15 min)"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
