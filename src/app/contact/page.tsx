"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [ville, setVille] = useState("");
  const [sujet, setSujet] = useState("b2b_oeth");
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
      setError("Impossible d'envoyer votre message. Écrivez-nous directement à contact@briserlesfrontieres.fr ou appelez le 06 15 17 77 02.");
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
            CONTACT DIRECT · RÉPONSE SOUS 48 H
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Parlons de votre organisation ou de votre projet.
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Chiffrage d&apos;une mission C.O.M.E.S. avec simulation OETH 30 %, dossier de partenariat B2G (France Travail / Collectivités) ou demande d&apos;Audit d&apos;Immersion individuel (payant, 100 % déduit en cas de poursuite C.O.M.E.S.).
          </p>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3 text-xs sm:text-sm">
            <div>
              <span className="font-mono text-[11px] uppercase text-slate-500 block">Siège Social</span>
              <strong className="text-slate-900 dark:text-white">1 Rue Charles Marq, 51100 Reims</strong>
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase text-slate-500 block">Téléphone</span>
              <a href="tel:+33615177702" className="font-bold text-[#087B53] dark:text-[#34D399]">
                06 15 17 77 02
              </a>
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase text-slate-500 block">Email professionnel</span>
              <a href="mailto:contact@briserlesfrontieres.fr" className="font-bold text-[#087B53] dark:text-[#34D399]">
                contact@briserlesfrontieres.fr
              </a>
            </div>
            <div className="pt-2 border-t border-slate-200 dark:border-white/10 text-[11px] font-mono text-slate-500">
              BRISER LES FRONTIÈRES · Mounir BYAR · SIREN 513 852 020 · Méthode propriétaire C.O.M.E.S.
            </div>
          </div>

          <Link
            href="/rendez-vous"
            className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#087B53] dark:text-[#E2BA6E] hover:underline"
          >
            Préférez-vous réserver directement un créneau ? →
          </Link>
        </div>

        {/* FORMULAIRE */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0D1B2A] border-2 border-[#087B53] shadow-lg text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#087B53]/15 text-[#087B53] flex items-center justify-center mx-auto text-2xl font-bold">
                ✓
              </div>
              <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
                Message envoyé avec succès
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Merci pour votre prise de contact. Mounir BYAR vous répondra sous 48 h ouvrées.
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
                    Email professionnel ou personnel *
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
                    Entreprise / Institution (si applicable)
                  </label>
                  <input
                    type="text"
                    value={organisation}
                    onChange={(e) => setOrganisation(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    Ville
                  </label>
                  <input
                    type="text"
                    value={ville}
                    onChange={(e) => setVille(e.target.value)}
                    placeholder="Reims, Paris, France..."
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
                  <option value="b2b_oeth">Entreprise B2B — Devis C.O.M.E.S. &amp; Déduction OETH (30 %)</option>
                  <option value="b2g_partenariat">Institution B2G — Partenariat / Appel à Projets</option>
                  <option value="individuel_life_reset">Particulier — Protocole Life-Reset &amp; Audit déductible</option>
                  <option value="kosmos_academy">Kosmos Academy — Formation &amp; Certification C.O.M.E.S.</option>
                  <option value="autre">Autre demande</option>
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
                  placeholder="Précisez votre contexte, effectif ETP ou besoin..."
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
                />
              </div>

              {error && <p className="text-xs font-bold text-red-600 dark:text-red-400">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md cursor-pointer disabled:opacity-50"
              >
                {loading ? "Envoi en cours..." : "Envoyer ma demande"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
