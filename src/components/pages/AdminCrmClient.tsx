"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { CrmContact } from "@/lib/crmSeed";

type ViewMode = "list" | "detail" | "compose";

const CATEGORIES = [
  "Association / SIAE",
  "Opérateur Emploi / Insertion",
  "Maison de Quartier / Centre Social",
  "Acteur Public / Collectivité",
  "Entreprise (PME/ETI) & Réseau B2B",
  "Réseau / Partenaire ESS",
  "Particulier (Life-Reset)",
  "Autre",
];

const POLES = [
  "Insertion Longue Durée",
  "Entreprises RPS & Télétravail",
  "Partenariat / Prescripteur",
  "Life-Reset / Individuel",
];

const STATUTS = [
  "À contacter",
  "Appelé - Sans réponse",
  "Eu au téléphone",
  "Mail envoyé",
  "En attente de réponse",
  "À relancer",
  "RDV 15 min calé",
  "Proposition / Devis envoyé",
  "Partenaire / Client actif",
  "Clôturé / Sans suite",
  "Refus / Sans suite",
];

const SEGMENTS_B2B = [
  "Priorité 1 · PME 50–249 sal.",
  "Priorité 2 · PME 11–49 sal.",
  "Priorité 3 · ESS & Insertion",
];

const SEQUENCE_STAGES = [
  "À préparer",
  "J1 - Email envoyé",
  "J3 - LinkedIn",
  "J6 - Appel",
  "J12 - Relance valeur",
  "J21 - Clôture",
  "RDV 15 min calé",
  "Client actif",
  "STOP (Liste repoussoir)",
];

const PRIORITES = ["P1 - Prioritaire", "P2 - Important", "P3 - Secondaire"];

function emptyContact(): CrmContact {
  return {
    id: "",
    rating: 3,
    priorite: "P1 - Prioritaire",
    categorie: "Entreprise (PME/ETI) & Réseau B2B",
    sous_cat: "",
    pole: "Entreprises RPS & Télétravail",
    organisme: "",
    civilite: "",
    nom: "",
    prenom: "",
    fonction: "",
    interlocuteur_cible: "",
    tel_std: "",
    tel_direct: "",
    email: "",
    email_sec: "",
    site: "",
    adresse: "",
    cp: "",
    ville: "Reims",
    territoire: "Grand Reims (51)",
    horaires: "",
    public_effectif: "",
    notes: "",
    source: "Base publique INSEE / SIRENE (Annuaire des Entreprises)",
    statut: "À contacter",
    eu_tel: "Non",
    date_appel: "",
    mail_envoye: "Non",
    date_mail: "",
    type_mail: "",
    reponse: "Aucune",
    date_reponse: "",
    date_relance: "",
    nb_relances: 0,
    prochaine_action: "J1 : vérifier email pro + envoyer email PAPRIPACT/DUERP",
    emailHistory: [],
    siren: "",
    codeNaf: "",
    segmentB2B: "",
    sequenceStage: "À préparer",
    dateJ1: "",
    linkedinUrl: "",
    optedOut: false,
    optedOutAt: "",
    optedOutReason: "",
  };
}

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function addDaysISO(days: number, fromIso?: string) {
  const base = fromIso ? new Date(fromIso + "T12:00:00") : new Date();
  if (Number.isNaN(base.getTime())) return todayISO();
  return new Date(base.getTime() + days * 86400000).toISOString().split("T")[0];
}

function isRelanceDue(c: CrmContact) {
  if (c.optedOut) return false;
  if (c.statut === "À relancer") return true;
  if (
    c.date_relance &&
    c.date_relance <= todayISO() &&
    !["Partenaire / Client actif", "Refus / Sans suite", "Clôturé / Sans suite"].includes(c.statut)
  ) {
    return true;
  }
  return false;
}

function StarRating({
  value,
  onChange,
  size = "md",
}: {
  value: number;
  onChange?: (val: number) => void;
  size?: "sm" | "md" | "lg";
}) {
  const sz = size === "lg" ? "text-2xl" : size === "md" ? "text-lg" : "text-sm";
  return (
    <div className="inline-flex items-center gap-0.5 select-none">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!onChange}
          onClick={(e) => {
            e.stopPropagation();
            if (!onChange) return;
            // Cliquer sur l'étoile active permet aussi de descendre à 0 si c'est l'étoile 1
            onChange(value === star && star === 1 ? 0 : star);
          }}
          className={`${sz} leading-none transition-transform ${
            onChange ? "cursor-pointer hover:scale-110" : "cursor-default"
          } ${star <= value ? "text-amber-400" : "text-slate-300"}`}
          title={onChange ? `Noter ${star}/5` : `${value}/5`}
        >
          ★
        </button>
      ))}
      {onChange && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChange(0);
          }}
          className="ml-1.5 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 hover:bg-slate-200 cursor-pointer"
          title="Mettre la note à 0"
        >
          0★
        </button>
      )}
    </div>
  );
}

interface AdminCrmClientProps {
  embedded?: boolean;
  onLaunchRpsReport?: (clientName: string) => void;
  onLaunchPapripact?: (company: {
    raison_sociale: string;
    siret?: string;
    etablissement_site?: string;
  }) => void;
}

export default function AdminCrmClient({
  embedded = false,
  onLaunchRpsReport,
  onLaunchPapripact,
}: AdminCrmClientProps = {}) {
  const [authStatus, setAuthStatus] = useState<"loading" | "ok" | "unauth">("loading");
  const [contacts, setContacts] = useState<CrmContact[]>([]);
  const [view, setView] = useState<ViewMode>("list");
  const [activeContact, setActiveContact] = useState<CrmContact | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Filtres liste + onglet Liste repoussoir RGPD
  const [listTab, setListTab] = useState<"active" | "repoussoir">("active");
  const [search, setSearch] = useState("");
  const [fCat, setFCat] = useState("");
  const [fPole, setFPole] = useState("");
  const [fStatut, setFStatut] = useState("");
  const [fSegment, setFSegment] = useState("");
  const [fStage, setFStage] = useState("");
  const [fMinStars, setFMinStars] = useState<number>(0);
  const [fEmailOnly, setFEmailOnly] = useState(false);
  const [fRelanceOnly, setFRelanceOnly] = useState(false);

  // Compositeur email pro (sans Outlook)
  const [mailTo, setMailTo] = useState("");
  const [mailCc, setMailCc] = useState("");
  const [mailSubject, setMailSubject] = useState("");
  const [mailType, setMailType] = useState("J1 — PAPRIPACT 2027 (50–249)");
  const [includeSignature, setIncludeSignature] = useState(true);
  const [attachBrochure, setAttachBrochure] = useState(false);
  const [sendingMail, setSendingMail] = useState(false);
  const editorRef = useRef<HTMLDivElement | null>(null);

  // Notifications & états
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [importingSirene, setImportingSirene] = useState(false);
  const [showCallScript, setShowCallScript] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone: "ok" | "err" } | null>(null);

  const showToast = (msg: string, tone: "ok" | "err" = "ok") => {
    setToast({ msg, tone });
    setTimeout(() => setToast(null), 4000);
  };

  const fetchContacts = async () => {
    try {
      const res = await fetch("/api/admin/crm", { cache: "no-store" });
      if (res.status === 401) {
        setAuthStatus("unauth");
        return;
      }
      const json = await res.json();
      if (json.success && Array.isArray(json.contacts)) {
        setContacts(json.contacts);
        setAuthStatus("ok");
      } else {
        setAuthStatus("unauth");
      }
    } catch {
      setAuthStatus("unauth");
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // KPIs temps réel (distinction base active vs Liste repoussoir RGPD)
  const kpis = useMemo(() => {
    const active = contacts.filter((c) => !c.optedOut);
    const repoussoir = contacts.filter((c) => c.optedOut).length;
    const total = active.length;
    const withMail = active.filter((c) => c.email || c.email_sec).length;
    const called = active.filter((c) => c.eu_tel === "Oui").length;
    const mailed = active.filter((c) => c.mail_envoye === "Oui").length;
    const waiting = active.filter(
      (c) => c.statut === "En attente de réponse" || c.reponse === "En attente"
    ).length;
    const relDue = active.filter(isRelanceDue).length;
    const rdv = active.filter(
      (c) =>
        c.statut === "RDV 15 min calé" ||
        c.statut === "RDV 45 min calé" ||
        c.sequenceStage === "RDV 15 min calé" ||
        c.statut === "Partenaire / Client actif"
    ).length;
    return { total, repoussoir, withMail, called, mailed, waiting, relDue, rdv };
  }, [contacts]);

  // Filtrage
  const filteredContacts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return contacts.filter((c) => {
      if (listTab === "repoussoir" ? !c.optedOut : c.optedOut) return false;
      if (fCat && c.categorie !== fCat) return false;
      if (fPole && c.pole !== fPole) return false;
      if (fStatut && c.statut !== fStatut) return false;
      if (fSegment && c.segmentB2B !== fSegment) return false;
      if (fStage && (c.sequenceStage || "À préparer") !== fStage) return false;
      if (fMinStars > 0 && (c.rating || 0) < fMinStars) return false;
      if (fEmailOnly && !(c.email || c.email_sec)) return false;
      if (fRelanceOnly && !isRelanceDue(c)) return false;
      if (q) {
        const hay = [
          c.id, c.organisme, c.siren, c.codeNaf, c.segmentB2B, c.sequenceStage,
          c.categorie, c.sous_cat, c.pole, c.nom, c.prenom,
          c.fonction, c.interlocuteur_cible, c.email, c.tel_std, c.adresse, c.ville, c.notes, c.source,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [contacts, listTab, search, fCat, fPole, fStatut, fSegment, fStage, fMinStars, fEmailOnly, fRelanceOnly]);

  // Ouvrir fiche complète
  const openContactPage = (c: CrmContact) => {
    setActiveContact({ ...c });
    setIsCreating(false);
    setView("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openNewContactPage = () => {
    setActiveContact(emptyContact());
    setIsCreating(true);
    setView("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Enregistrer création / modification
  const handleSaveContact = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!activeContact || !activeContact.organisme.trim()) {
      showToast("Veuillez saisir le nom de l'organisme ou du contact.", "err");
      return;
    }
    setSaving(true);
    try {
      const method = isCreating ? "POST" : "PUT";
      const res = await fetch("/api/admin/crm", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact: activeContact }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Erreur serveur");
      setContacts(json.contacts);
      setActiveContact(json.contact);
      setIsCreating(false);
      showToast(isCreating ? "Nouveau contact ajouté !" : "Fiche contact enregistrée !");
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Erreur d'enregistrement", "err");
    } finally {
      setSaving(false);
    }
  };

  // Noter directement depuis la liste
  const handleQuickRating = async (c: CrmContact, newRating: number) => {
    const updated = { ...c, rating: newRating };
    setContacts((prev) => prev.map((x) => (x.id === c.id ? updated : x)));
    try {
      await fetch("/api/admin/crm", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact: updated }),
      });
      showToast(`Note mise à jour : ${newRating}/5 ★`);
    } catch {
      showToast("Erreur lors de la sauvegarde de la note.", "err");
    }
  };

  // Supprimer un contact
  const handleDeleteContact = async () => {
    if (!activeContact || !activeContact.id) return;
    if (!confirm(`Supprimer définitivement « ${activeContact.organisme} » ?`)) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/crm?id=${encodeURIComponent(activeContact.id)}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setContacts(json.contacts);
      setActiveContact(null);
      setView("list");
      showToast("Contact supprimé.");
    } catch {
      showToast("Erreur lors de la suppression.", "err");
    } finally {
      setSaving(false);
    }
  };

  // Synchroniser les formulaires & RDV du site web
  const handleSyncSiteLeads = async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/admin/crm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "sync_site_leads" }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setContacts(json.contacts);
      showToast(
        json.added > 0
          ? `${json.added} nouveau(x) prospect(s) importé(s) depuis votre site web !`
          : "Tous vos prospects du site web sont déjà dans votre CRM."
      );
    } catch {
      showToast("Erreur lors de la synchronisation.", "err");
    } finally {
      setSyncing(false);
    }
  };

  // Importer en 1 clic le Lot 1 SIRENE (25 PME actives Marne 51 / Grand Reims)
  const handleImportSireneLot1 = async () => {
    setImportingSirene(true);
    try {
      const res = await fetch("/api/admin/crm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "import_sirene_lot1" }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setContacts(json.contacts);
      showToast(
        json.added > 0
          ? `${json.added} PME vérifiées Marne (51) importées depuis INSEE / SIRENE !`
          : "Les 25 PME du Lot 1 SIRENE sont déjà présentes dans votre CRM."
      );
    } catch {
      showToast("Erreur lors de l'import Lot 1 SIRENE.", "err");
    } finally {
      setImportingSirene(false);
    }
  };

  // Inscrire / retirer un contact de la Liste repoussoir RGPD (CNIL 2026 — STOP immédiat)
  const handleToggleOptOut = async (contact: CrmContact, enableOptOut: boolean) => {
    let reason = contact.optedOutReason || "";
    if (enableOptOut) {
      const input = prompt(
        `Confirmer l'inscription de « ${contact.organisme} » sur la Liste repoussoir RGPD ?\nMotif / canal d'opposition (ex. Réponse STOP par email, refus téléphone) :`,
        "Réponse STOP par email (art. 21 RGPD)"
      );
      if (input === null) return;
      reason = input.trim() || "Opposition STOP (art. 21 RGPD)";
    } else if (!confirm(`Retirer « ${contact.organisme} » de la Liste repoussoir RGPD ?`)) {
      return;
    }

    const updated: CrmContact = {
      ...contact,
      optedOut: enableOptOut,
      optedOutAt: enableOptOut ? todayISO() : "",
      optedOutReason: enableOptOut ? reason : "",
      statut: enableOptOut ? "Refus / Sans suite" : "À contacter",
      sequenceStage: enableOptOut ? "STOP (Liste repoussoir)" : "À préparer",
      prochaine_action: enableOptOut ? "Ne plus recontacter (Liste repoussoir RGPD)" : contact.prochaine_action,
    };

    setSaving(true);
    try {
      const res = await fetch("/api/admin/crm", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact: updated }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setContacts(json.contacts);
      if (activeContact?.id === contact.id) setActiveContact(json.contact);
      showToast(
        enableOptOut
          ? `🚫 ${contact.organisme} inscrit sur la Liste repoussoir RGPD (envoi bloqué).`
          : `Contact retiré de la Liste repoussoir.`
      );
    } catch {
      showToast("Erreur lors de la mise à jour RGPD.", "err");
    } finally {
      setSaving(false);
    }
  };

  // Export CSV dédié Liste repoussoir RGPD (registre d'opposition CNIL)
  const handleExportRepoussoirCsv = () => {
    const rep = contacts.filter((c) => c.optedOut);
    const hdr = ["Date opposition", "Organisme", "SIREN", "Nom & Prénom", "Email bloqué", "Motif / Canal"];
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = rep.map((c) =>
      [c.optedOutAt || todayISO(), c.organisme, c.siren || "", `${c.prenom} ${c.nom}`.trim(), c.email || c.email_sec || "", c.optedOutReason || "Opposition STOP"]
        .map(esc)
        .join(";")
    );
    const blob = new Blob(["\uFEFF" + [hdr.join(";"), ...rows].join("\r\n")], {
      type: "text/csv;charset=utf-8",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `Liste-Repoussoir-RGPD-BLF-${todayISO()}.csv`;
    a.click();
    showToast("Registre Liste repoussoir RGPD exporté.");
  };

  // Export CSV Outlook (exclut automatiquement les contacts en Liste repoussoir)
  const handleExportOutlookCsv = () => {
    const hdr = [
      "Titre", "Prénom", "Nom", "Société", "Fonction",
      "Adresse de messagerie", "Adresse de messagerie 2",
      "Téléphone professionnel", "Téléphone mobile",
      "Rue (bureau)", "Code postal (bureau)", "Ville (bureau)",
      "Page Web", "Catégories", "Notes",
    ];
    const esc = (v: unknown) =>
      `"${String(v ?? "").replace(/"/g, '""').replace(/\r?\n/g, " ")}"`;
    const rows = contacts
      .filter((c) => !c.optedOut)
      .map((c) =>
      [
        c.civilite, c.prenom, c.nom || c.organisme, c.organisme, c.fonction,
        c.email, c.email_sec, c.tel_std, c.tel_direct, c.adresse, c.cp, c.ville,
        c.site, `${c.categorie};${c.pole};${c.rating} étoiles`,
        `[${c.id}] Note ${c.rating}/5 | Statut: ${c.statut} | ${c.notes}`,
      ]
        .map(esc)
        .join(";")
    );
    const blob = new Blob(["\uFEFF" + [hdr.join(";"), ...rows].join("\r\n")], {
      type: "text/csv;charset=utf-8",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `CRM-Briser-les-Frontieres-Outlook-${todayISO()}.csv`;
    a.click();
    showToast("Export CSV Outlook téléchargé (hors Liste repoussoir RGPD).");
  };

  // --- COMPOSITEUR E-MAIL PRO INTÉGRÉ (SANS OUTLOOK · CONFORME CNIL 2026) ---
  const buildRgpdFooterHtml = (contact: CrmContact | null) => {
    const src = contact?.source || "base publique INSEE/SIRENE, site entreprise ou LinkedIn";
    return `<p style="margin-top:18px; padding-top:10px; border-top:1px dashed #CBD5E1; font-size:11.5px; color:#64748B; line-height:1.5;"><em>Mention RGPD (CNIL 2026) : Vos coordonnées professionnelles proviennent de sources publiques (${src}) et sont utilisées uniquement pour cette prise de contact liée à votre fonction (intérêt légitime, art. 6.1.f RGPD). Elles sont conservées 3 ans maximum sans réponse. Pour ne plus recevoir de message, répondez simplement « STOP » (inscription immédiate sur liste repoussoir).</em></p>`;
  };

  const buildTemplateHtml = (tplKey: string, contact: CrmContact | null) => {
    const fullName = [contact?.prenom, contact?.nom].filter(Boolean).join(" ").trim();
    const salutation = fullName
      ? `Bonjour ${contact?.civilite ? contact.civilite + " " : ""}${fullName},`
      : "Bonjour,";
    const company = contact?.organisme || "[Nom Entreprise]";
    const rgpd = buildRgpdFooterHtml(contact);

    if (tplKey === "j1_papripact") {
      return `<p>${salutation}</p>
<p>L'étude 2026 de <strong>Malakoff Humanis</strong> confirme que les troubles psychologiques représentent désormais <strong>37,8 % des arrêts de plus de 30 jours</strong> (et 44,4 % chez les cadres), tandis que les arrêts longs concentrent près des deux tiers des journées perdues.</p>
<p>En vue de la mise à jour annuelle de votre <strong>DUERP</strong> et de la présentation du <strong>PAPRIPACT au CSE</strong> (art. L. 4121-3-1), j'accompagne les PME sur le volet strictement organisationnel des risques psychosociaux : diagnostic rapide et mesurable (référentiels Gollac, Karasek &amp; Grille Score 24) et plan d'actions opérationnel (méthode <strong>C.O.M.E.S.</strong>) livré sous 48 h, sans lourdeur administrative.</p>
<p>Avez-vous déjà figé le volet RPS de votre programme de prévention chez <strong>${company}</strong> pour l'exercice à venir, ou un <strong>échange de cadrage de 15 minutes</strong> la semaine prochaine serait-il pertinent ?</p>
<p>Cordialement,</p>${rgpd}`;
    }
    if (tplKey === "j1_duerp") {
      return `<p>${salutation}</p>
<p>Selon l'étude Absentéisme 2026 de <strong>Malakoff Humanis</strong>, les troubles psychologiques représentent désormais <strong>37,8 % des arrêts de plus de 30 jours</strong> et les arrêts longs concentrent 63,8 % des journées perdues.</p>
<p>Dans le cadre de la mise à jour annuelle obligatoire de votre <strong>DUERP</strong> et de votre liste d'actions de prévention (art. L. 4121-3), j'accompagne les PME de la Marne et du Grand Est via un <strong>Diagnostic Flash RPS / Conformité DUERP</strong> (1 à 2 jours, livrable opérationnel C.O.M.E.S. remis sous 48 h, éligible <strong>OETH −30 % HT</strong> dès 20 salariés).</p>
<p>Seriez-vous disponible pour un <strong>échange de cadrage gratuit de 15 minutes</strong> la semaine prochaine afin d'évaluer si cette démarche peut sécuriser votre DUERP chez <strong>${company}</strong> ?</p>
<p>Cordialement,</p>${rgpd}`;
    }
    if (tplKey === "j12_valeur") {
      return `<p>${salutation}</p>
<p>Pour compléter mon précédent message sans alourdir votre agenda, je tiens à votre disposition une <strong>synthèse opérationnelle d'1 page</strong> récapitulant les 6 familles de facteurs RPS attendues en revue DUERP / PAPRIPACT (référentiel Gollac / Grille Score 24) ainsi qu'un extrait anonymisé de notre restitution livrée sous 48 h.</p>
<p>Souhaitez-vous que je vous la transmette par retour d'email, ou préféreriez-vous un <strong>point rapide de 15 minutes</strong> sur les enjeux de <strong>${company}</strong> ?</p>
<p>Cordialement,</p>${rgpd}`;
    }
    if (tplKey === "j21_cloture") {
      return `<p>${salutation}</p>
<p>N'ayant pas eu de retour, j'en déduis que le sujet DUERP / prévention RPS n'est pas prioritaire chez <strong>${company}</strong> actuellement. Je clos mes relances afin de ne pas encombrer votre boîte de réception.</p>
<p>Si le sujet revient à l'ordre du jour lors de votre prochaine préparation CSE ou d'un pic d'absentéisme, je reste joignable directement.</p>
<p>Bonne continuation,</p>${rgpd}`;
    }
    if (tplKey === "insertion") {
      return `<p>${salutation}</p>
<p>Je suis <strong>Mounir Byar</strong>, fondateur de <strong>Briser les Frontières</strong> à Reims.</p>
<p>J'accompagne les <strong>structures d'insertion &amp; ESS</strong> (équipes exposées aux exigences émotionnelles et publics en parcours) via un diagnostic organisationnel concret et des ateliers structurés autour de la méthode <strong>C.O.M.E.S.</strong> (démarche strictement non clinique).</p>
<p>Seriez-vous disponible pour un <strong>échange de cadrage gratuit de 15 minutes</strong> afin d'évoquer vos priorités ?</p>
<p>Cordialement,</p>${rgpd}`;
    }
    return `<p>${salutation}</p>
<p>Je suis <strong>Mounir Byar</strong>, fondateur de <strong>Briser les Frontières</strong> (Reims — Grand Est &amp; Île-de-France).</p>
<p>J'interviens sur site auprès des PME/ETI (20 à 250 salariés) et <strong>au domicile des salariés en télétravail</strong> (art. L1222-9) pour réduire la surcharge mentale, prévenir les RPS et remettre un plan d'actions sous 48 h directement intégrable au <strong>DUERP / PAPRIPACT</strong>.</p>
<p>Pour les entreprises de 20 salariés et plus, nos prestations intellectuelles ouvrent droit à une <strong>déduction OETH de 30 % du coût de main-d'œuvre HT</strong> (art. D5212-22, facture ventilée et attestation DSN fournies).</p>
<p>Je vous propose un <strong>échange de cadrage gratuit de 15 minutes</strong> pour faire le point sur vos enjeux.</p>
<p>Cordialement,</p>${rgpd}`;
  };

  const openEmailComposer = (contact: CrmContact | null, forcedTpl?: string) => {
    if (contact?.optedOut) {
      showToast(`Envoi bloqué (Liste repoussoir RGPD) : ${contact.organisme} a demandé STOP.`, "err");
      return;
    }
    setActiveContact(contact);
    setMailTo(contact?.email || contact?.email_sec || "");
    setMailCc("");
    const company = contact?.organisme || "[Nom Entreprise]";
    const defaultTpl =
      forcedTpl ||
      (contact?.segmentB2B?.includes("Priorité 1")
        ? "j1_papripact"
        : contact?.segmentB2B?.includes("Priorité 2")
        ? "j1_duerp"
        : contact?.pole?.includes("Insertion")
        ? "insertion"
        : "j1_papripact");

    const tplMeta: Record<string, { type: string; subject: string; brochure: boolean }> = {
      j1_papripact: {
        type: "J1 — PAPRIPACT 2027 (50–249)",
        subject: `PAPRIPACT 2027 et arrêts longs (> 30 j) chez ${company}`,
        brochure: false,
      },
      j1_duerp: {
        type: "J1 — DUERP & Flash RPS (11–49)",
        subject: `Mise à jour DUERP & prévention RPS chez ${company}`,
        brochure: false,
      },
      j12_valeur: {
        type: "J12 — Relance valeur (Grille Score 24)",
        subject: `Re: PAPRIPACT / DUERP — Synthèse points de vigilance CSE (1 page)`,
        brochure: true,
      },
      j21_cloture: {
        type: "J21 — Clôture courtoise (Break-up)",
        subject: `Re: PAPRIPACT 2027 et arrêts longs (> 30 j) chez ${company}`,
        brochure: false,
      },
      b2b: {
        type: "Offre Pilote RPS / Télétravail / OETH",
        subject: `Prévention RPS, télétravail & éligibilité OETH −30 % HT — Briser les Frontières`,
        brochure: true,
      },
      insertion: {
        type: "Proposition ESS / Insertion",
        subject: `Prévention surcharge & accompagnement organisationnel — Briser les Frontières`,
        brochure: true,
      },
    };
    const meta = tplMeta[defaultTpl] || tplMeta.j1_papripact;
    setMailType(meta.type);
    setMailSubject(meta.subject);
    setAttachBrochure(meta.brochure);
    setView("compose");
    setTimeout(() => {
      if (editorRef.current) {
        editorRef.current.innerHTML = buildTemplateHtml(defaultTpl, contact);
      }
    }, 30);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const applyTemplate = (tplKey: string) => {
    if (!editorRef.current) return;
    const company = activeContact?.organisme || "[Nom Entreprise]";
    editorRef.current.innerHTML = buildTemplateHtml(tplKey, activeContact);
    if (tplKey === "j1_papripact") {
      setMailSubject(`PAPRIPACT 2027 et arrêts longs (> 30 j) chez ${company}`);
      setMailType("J1 — PAPRIPACT 2027 (50–249)");
      setAttachBrochure(false);
    } else if (tplKey === "j1_duerp") {
      setMailSubject(`Mise à jour DUERP & prévention RPS chez ${company}`);
      setMailType("J1 — DUERP & Flash RPS (11–49)");
      setAttachBrochure(false);
    } else if (tplKey === "j12_valeur") {
      setMailSubject(`Re: PAPRIPACT / DUERP — Synthèse points de vigilance CSE (1 page)`);
      setMailType("J12 — Relance valeur (Grille Score 24)");
      setAttachBrochure(true);
    } else if (tplKey === "j21_cloture") {
      setMailSubject(`Re: PAPRIPACT 2027 et arrêts longs (> 30 j) chez ${company}`);
      setMailType("J21 — Clôture courtoise (Break-up)");
      setAttachBrochure(false);
    } else if (tplKey === "b2b") {
      setMailSubject("Prévention RPS, télétravail & éligibilité OETH −30 % HT — Briser les Frontières");
      setMailType("Offre Pilote RPS / Télétravail / OETH");
      setAttachBrochure(true);
    } else if (tplKey === "insertion") {
      setMailSubject("Prévention surcharge & accompagnement organisationnel — Briser les Frontières");
      setMailType("Proposition ESS / Insertion");
      setAttachBrochure(true);
    }
  };

  // Commandes de mise en forme riche style Outlook
  const execFmt = (cmd: string, val?: string) => {
    editorRef.current?.focus();
    document.execCommand(cmd, false, val);
  };

  const insertLink = () => {
    const url = prompt("Adresse du lien (https://...) :", "https://briserlesfrontieres.fr");
    if (url) execFmt("createLink", url);
  };

  const handleSendProEmail = async () => {
    const htmlBody = editorRef.current?.innerHTML?.trim() || "";
    if (!mailTo.trim() || !mailSubject.trim() || !htmlBody) {
      showToast("Renseignez le destinataire, l'objet et le corps du message.", "err");
      return;
    }
    setSendingMail(true);
    try {
      const res = await fetch("/api/admin/crm/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contactId: activeContact?.id || null,
          to: mailTo.trim(),
          cc: mailCc.trim(),
          subject: mailSubject.trim(),
          htmlBody,
          includeSignature,
          attachBrochure,
          typeMail: mailType,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Erreur d'envoi SMTP");
      if (json.contacts) {
        setContacts(json.contacts);
        if (activeContact?.id) {
          const refreshed = json.contacts.find((c: CrmContact) => c.id === activeContact.id);
          if (refreshed) setActiveContact(refreshed);
        }
      }
      showToast(json.message || "E-mail envoyé depuis votre messagerie pro !");
      setView(activeContact?.id ? "detail" : "list");
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Échec de l'envoi SMTP", "err");
    } finally {
      setSendingMail(false);
    }
  };

  // --- ÉCRAN VERROUILLÉ SI NON AUTHENTIFIÉ EN 2FA ---
  if (authStatus === "loading") {
    return (
      <div className="min-h-screen bg-[#F5F4F0] flex items-center justify-center text-[#0B192C] font-semibold">
        Vérification de votre session administrateur sécurisée…
      </div>
    );
  }

  if (authStatus === "unauth") {
    return (
      <div className="min-h-screen bg-[#0B192C] text-white flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white/5 border border-white/15 rounded-2xl p-8 text-center space-y-5">
          <div className="text-3xl">🔒</div>
          <h1 className="text-xl font-extrabold">Espace CRM strictement privé</h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Vos contacts et votre messagerie professionnelle sont protégés par double authentification (mot de passe + code OTP). Connectez-vous d&apos;abord dans votre console d&apos;administration.
          </p>
          <Link
            href="/admin"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#0F5C45] hover:bg-[#0a4533] text-white text-sm font-bold transition"
          >
            Se connecter à l&apos;espace Admin (2FA) →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={embedded ? "bg-[#F5F4F0] text-[#0B192C] rounded-lg overflow-hidden border border-slate-300 shadow-sm" : "min-h-screen bg-[#F5F4F0] text-[#0B192C]"}>
      {/* EN-TÊTE CRM PRIVÉ */}
      <header className={`${embedded ? "" : "sticky top-0 z-40"} bg-[#0B192C] text-white border-b-4 border-[#B88A65] px-5 py-3.5`}>
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-extrabold tracking-[0.12em] uppercase text-sm sm:text-base">
                BRISER LES FRONTIÈRES — CRM &amp; MESSAGERIE PRO
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#0F5C45]/40 border border-emerald-400/60 text-emerald-200">
                🔒 PRIVÉ 2FA
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Base enrichie sécurisée · Fiches complètes · Notation 0–5 ★ · Envoi SMTP direct (sans Outlook)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onLaunchRpsReport && (
              <button
                type="button"
                onClick={() => onLaunchRpsReport(view === "detail" && activeContact ? activeContact.organisme : "")}
                className="px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 border border-emerald-400/50 text-white text-xs font-bold cursor-pointer"
              >
                📊 Rapport RPS (14 p.)
              </button>
            )}
            <button
              onClick={openNewContactPage}
              className="px-3.5 py-2 rounded-lg bg-[#0F5C45] hover:bg-[#0a4533] text-white text-xs font-bold cursor-pointer"
            >
              + Nouveau contact
            </button>
            <button
              onClick={() => openEmailComposer(view === "detail" ? activeContact : null)}
              className="px-3.5 py-2 rounded-lg bg-[#B88A65] hover:bg-[#9c724f] text-white text-xs font-bold cursor-pointer"
            >
              ✉ Envoyer un e-mail pro
            </button>
            <button
              onClick={handleImportSireneLot1}
              disabled={importingSirene}
              className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-[#E2BA6E]/60 text-[#E2BA6E] text-xs font-bold cursor-pointer disabled:opacity-50"
              title="Importer les 25 PME actives Marne 51 (base officielle INSEE / SIRENE)"
            >
              {importingSirene ? "Import SIRENE…" : "📥 Lot 1 SIRENE (25 PME 51)"}
            </button>
            <button
              onClick={handleSyncSiteLeads}
              disabled={syncing}
              className="px-3 py-2 rounded-lg border border-white/25 hover:bg-white/10 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              {syncing ? "Synchro…" : "🔄 Importer leads site"}
            </button>
            <button
              onClick={handleExportOutlookCsv}
              className="px-3 py-2 rounded-lg border border-white/25 hover:bg-white/10 text-white text-xs font-semibold cursor-pointer"
            >
              📤 Export CSV
            </button>
            {!embedded && (
              <Link
                href="/admin"
                className="px-3 py-2 rounded-lg border border-white/25 hover:bg-white/10 text-slate-200 text-xs font-semibold"
              >
                ← Admin
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6">
        {/* ================================================================
            VUE 1 : LISTE CRM + FILTRES + KPIS
            ================================================================ */}
        {view === "list" && (
          <div className="space-y-5">
            {/* Onglets Base active vs Liste repoussoir RGPD (CNIL 2026) */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-xl border border-[#D8D6CE] bg-white p-1 shadow-xs">
                <button
                  type="button"
                  onClick={() => setListTab("active")}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                    listTab === "active"
                      ? "bg-[#0B192C] text-white"
                      : "text-[#0B192C] hover:bg-slate-100"
                  }`}
                >
                  📋 Base active B2B ({kpis.total})
                </button>
                <button
                  type="button"
                  onClick={() => setListTab("repoussoir")}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                    listTab === "repoussoir"
                      ? "bg-red-700 text-white"
                      : "text-red-800 hover:bg-red-50"
                  }`}
                >
                  🚫 Liste repoussoir RGPD ({kpis.repoussoir})
                </button>
              </div>
              {listTab === "repoussoir" && (
                <button
                  type="button"
                  onClick={handleExportRepoussoirCsv}
                  className="px-3.5 py-2 rounded-lg bg-red-700 hover:bg-red-800 text-white text-xs font-bold cursor-pointer"
                >
                  📥 Exporter le registre d&apos;opposition RGPD (CSV)
                </button>
              )}
            </div>

            {listTab === "repoussoir" && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-900 leading-relaxed">
                <strong>Registre d&apos;opposition CNIL 2026 (RGPD art. 21) :</strong> les contacts ci-dessous ont exercé leur droit d&apos;opposition (« STOP »). Tout envoi d&apos;e-mail depuis votre messagerie pro est <strong>techniquement bloqué côté serveur</strong> pour ces adresses.
              </div>
            )}

            {/* KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {[
                { lbl: "Contacts actifs", val: kpis.total, border: "border-t-[#0B192C]" },
                { lbl: "Emails directs", val: kpis.withMail, border: "border-t-[#0F5C45]" },
                { lbl: "Eus au tél", val: kpis.called, border: "border-t-[#0B192C]" },
                { lbl: "Mails envoyés", val: kpis.mailed, border: "border-t-[#0F5C45]" },
                { lbl: "En attente", val: kpis.waiting, border: "border-t-[#B88A65]" },
                { lbl: "Relances dues", val: kpis.relDue, border: kpis.relDue > 0 ? "border-t-red-600" : "border-t-[#B88A65]" },
                { lbl: "RDV 15 min / Clients", val: kpis.rdv, border: "border-t-emerald-600" },
              ].map((k) => (
                <div key={k.lbl} className={`bg-white border border-[#D8D6CE] border-t-4 ${k.border} rounded-xl p-3.5`}>
                  <div className="text-2xl font-extrabold text-[#0B192C]">{k.val}</div>
                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 mt-1">{k.lbl}</div>
                </div>
              ))}
            </div>

            {/* Barre de filtres */}
            <div className="bg-white border border-[#D8D6CE] rounded-xl p-4 flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher organisme, SIREN, NAF, nom, email, tél, ville..."
                className="flex-1 min-w-[220px] px-3 py-2 border border-[#D8D6CE] rounded-lg text-sm"
              />
              <select value={fSegment} onChange={(e) => setFSegment(e.target.value)} className="px-3 py-2 border border-[#D8D6CE] rounded-lg text-xs font-medium">
                <option value="">Tous segments SIRENE</option>
                {SEGMENTS_B2B.map((s) => <option key={s}>{s}</option>)}
              </select>
              <select value={fStage} onChange={(e) => setFStage(e.target.value)} className="px-3 py-2 border border-[#D8D6CE] rounded-lg text-xs font-medium">
                <option value="">Toutes étapes J1–J21</option>
                {SEQUENCE_STAGES.map((st) => <option key={st}>{st}</option>)}
              </select>
              <select value={fCat} onChange={(e) => setFCat(e.target.value)} className="px-3 py-2 border border-[#D8D6CE] rounded-lg text-xs font-medium">
                <option value="">Toutes catégories</option>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <select value={fPole} onChange={(e) => setFPole(e.target.value)} className="px-3 py-2 border border-[#D8D6CE] rounded-lg text-xs font-medium">
                <option value="">Tous pôles BLF</option>
                {POLES.map((p) => <option key={p}>{p}</option>)}
              </select>
              <select value={fStatut} onChange={(e) => setFStatut(e.target.value)} className="px-3 py-2 border border-[#D8D6CE] rounded-lg text-xs font-medium">
                <option value="">Tous statuts</option>
                {STATUTS.map((s) => <option key={s}>{s}</option>)}
              </select>
              <select
                value={fMinStars}
                onChange={(e) => setFMinStars(Number(e.target.value))}
                className="px-3 py-2 border border-[#D8D6CE] rounded-lg text-xs font-medium"
              >
                <option value={0}>Toutes notes (0–5 ★)</option>
                <option value={5}>★★★★★ (5/5)</option>
                <option value={4}>★★★★☆ et + (≥ 4)</option>
                <option value={3}>★★★☆☆ et + (≥ 3)</option>
                <option value={2}>★★☆☆☆ et + (≥ 2)</option>
              </select>
              <label className="text-xs font-medium flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={fEmailOnly} onChange={(e) => setFEmailOnly(e.target.checked)} />
                Avec email
              </label>
              <label className="text-xs font-medium flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={fRelanceOnly} onChange={(e) => setFRelanceOnly(e.target.checked)} />
                Relances dues
              </label>
            </div>

            {/* Tableau contacts — Cliquer sur une ligne ouvre sa page complète */}
            <div className="bg-white border border-[#D8D6CE] rounded-xl overflow-x-auto shadow-sm">
              <table className="w-full text-left border-collapse min-w-[1100px]">
                <thead>
                  <tr className="bg-[#0B192C] text-white text-[11px] uppercase tracking-wider">
                    <th className="px-3.5 py-3">Note ★</th>
                    <th className="px-3.5 py-3">Organisme &amp; Catégorie</th>
                    <th className="px-3.5 py-3">Interlocuteur</th>
                    <th className="px-3.5 py-3">Tél &amp; Email</th>
                    <th className="px-3.5 py-3">Statut &amp; Suivi</th>
                    <th className="px-3.5 py-3">Relance</th>
                    <th className="px-3.5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEAE4] text-xs">
                  {filteredContacts.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-12 text-slate-500">
                        Aucun contact ne correspond à vos filtres.
                      </td>
                    </tr>
                  ) : (
                    filteredContacts.map((c) => {
                      const fullName = [c.civilite, c.prenom, c.nom].filter(Boolean).join(" ");
                      const relDue = isRelanceDue(c);
                      return (
                        <tr
                          key={c.id}
                          onClick={() => openContactPage(c)}
                          className="hover:bg-[#FAF9F5] cursor-pointer transition-colors"
                        >
                          <td className="px-3.5 py-3 align-top whitespace-nowrap">
                            <StarRating value={c.rating || 0} onChange={(v) => handleQuickRating(c, v)} size="sm" />
                            <div className="text-[10.5px] text-slate-400 mt-1">{c.id} · {c.priorite.split(" ")[0]}</div>
                          </td>
                          <td className="px-3.5 py-3 align-top">
                            <div className="font-bold text-[#0B192C] text-[13px] flex flex-wrap items-center gap-1.5">
                              <span>{c.organisme}</span>
                              {c.optedOut && (
                                <span className="px-1.5 py-0.5 rounded bg-red-100 text-red-800 text-[10px] font-bold">
                                  🚫 STOP RGPD
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {c.segmentB2B ? `${c.segmentB2B} · ` : ""}{c.sous_cat || c.categorie}
                            </div>
                            <div className="text-[11px] font-semibold text-[#0F5C45]">
                              {c.pole}{c.siren ? ` · SIREN ${c.siren}` : ""}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {c.ville}{c.public_effectif ? ` · ${c.public_effectif}` : ""}
                            </div>
                          </td>
                          <td className="px-3.5 py-3 align-top">
                            {fullName && <div className="font-bold text-[#0B192C]">{fullName}</div>}
                            <div className="text-slate-600">{c.fonction || "—"}</div>
                            {c.interlocuteur_cible && (
                              <div className="text-[11px] text-slate-400">Cible : {c.interlocuteur_cible}</div>
                            )}
                          </td>
                          <td className="px-3.5 py-3 align-top">
                            {c.tel_std && <div className="font-semibold text-[#0B192C]">📞 {c.tel_std}</div>}
                            {c.email ? (
                              <div className="text-[#0F5C45] font-semibold mt-0.5">✉ {c.email}</div>
                            ) : (
                              <div className="text-[11px] text-amber-700 mt-0.5">Email à vérifier (site / LinkedIn)</div>
                            )}
                          </td>
                          <td className="px-3.5 py-3 align-top">
                            <div className="flex flex-wrap gap-1">
                              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-[#0B192C]">
                                {c.statut}
                              </span>
                              {c.sequenceStage && (
                                <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F8F7F4] border border-[#D8D6CE] text-[#0F5C45]">
                                  {c.sequenceStage}
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-500 mt-1">
                              Tél : <strong>{c.eu_tel}</strong> · Mail : <strong>{c.mail_envoye}</strong> · Rép : <strong>{c.reponse}</strong>
                            </div>
                          </td>
                          <td className="px-3.5 py-3 align-top whitespace-nowrap">
                            <div className={relDue ? "text-red-600 font-bold" : "text-slate-600"}>
                              {c.date_relance ? `📅 ${c.date_relance}` : "—"}
                            </div>
                            <div className="text-[11px] text-slate-500">Relances : {c.nb_relances || 0}</div>
                          </td>
                          <td className="px-3.5 py-3 align-top text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                            <div className="inline-flex gap-1.5">
                              <button
                                onClick={() => openContactPage(c)}
                                className="px-2.5 py-1.5 rounded-md border border-[#D8D6CE] bg-white hover:bg-slate-50 font-bold text-[#0B192C] cursor-pointer"
                              >
                                Ouvrir fiche
                              </button>
                              <button
                                disabled={Boolean(c.optedOut)}
                                onClick={() => openEmailComposer(c)}
                                className="px-2.5 py-1.5 rounded-md bg-[#0F5C45] hover:bg-[#0a4533] text-white font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                title={c.optedOut ? "Envoi bloqué (Liste repoussoir RGPD)" : "Envoyer un e-mail depuis votre espace pro"}
                              >
                                ✉ Mail pro
                              </button>
                              {onLaunchRpsReport && (
                                <button
                                  onClick={() => onLaunchRpsReport(c.organisme)}
                                  className="px-2 py-1.5 rounded-md border border-[#B88A65] bg-[#FDF8F3] hover:bg-[#F5E9DC] text-[#7A5433] font-bold cursor-pointer"
                                  title="Générer un rapport Diagnostic RPS (14 pages PDF) pour ce client"
                                >
                                  📊
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================================================================
            VUE 2 : PAGE FICHE CONTACT COMPLÈTE (MODIFIER / SUPPRIMER / NOTER 0-5 ★)
            ================================================================ */}
        {view === "detail" && activeContact && (
          <form onSubmit={handleSaveContact} className="space-y-5">
            {/* Bandeau RGPD Liste repoussoir si opposition active */}
            {!isCreating && activeContact.optedOut && (
              <div className="p-4 rounded-xl bg-red-50 border-2 border-red-300 flex flex-wrap items-center justify-between gap-3 text-xs text-red-900">
                <div>
                  <strong className="uppercase tracking-wider">🚫 INSCRIT SUR LISTE REPOUSSOIR RGPD (CNIL 2026)</strong>
                  <p className="mt-0.5">
                    Opposition enregistrée le <strong>{activeContact.optedOutAt || "—"}</strong> · Motif : {activeContact.optedOutReason || "STOP"}. Tout envoi d&apos;email est bloqué.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleOptOut(activeContact, false)}
                  className="px-3 py-1.5 rounded-lg border border-red-400 bg-white hover:bg-red-100 text-red-800 font-bold cursor-pointer"
                >
                  Retirer de la liste repoussoir
                </button>
              </div>
            )}

            {/* Barre d'actions de la fiche */}
            <div className="bg-white border border-[#D8D6CE] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => setView("list")}
                  className="text-xs font-bold text-[#0F5C45] hover:underline cursor-pointer"
                >
                  ← Retour à la liste ({contacts.length} contacts)
                </button>
                <h1 className="text-2xl font-extrabold text-[#0B192C]">
                  {isCreating ? "Nouveau contact CRM" : activeContact.organisme}
                </h1>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Note qualité / potentiel :</span>
                  <StarRating
                    value={activeContact.rating || 0}
                    onChange={(v) => setActiveContact({ ...activeContact, rating: v })}
                    size="lg"
                  />
                  <span className="text-xs font-extrabold text-amber-600">{activeContact.rating || 0} / 5</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {!isCreating && (
                  <>
                    <button
                      type="button"
                      disabled={Boolean(activeContact.optedOut)}
                      onClick={() => openEmailComposer(activeContact)}
                      className="px-4 py-2.5 rounded-lg bg-[#0F5C45] hover:bg-[#0a4533] text-white text-xs font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      ✉ Envoyer un e-mail pro (sans Outlook)
                    </button>
                    {!activeContact.optedOut && (
                      <button
                        type="button"
                        onClick={() => handleToggleOptOut(activeContact, true)}
                        className="px-3.5 py-2.5 rounded-lg border border-red-300 bg-red-50 hover:bg-red-100 text-red-800 text-xs font-bold cursor-pointer"
                        title="Conformité CNIL 2026 : bloque tout futur envoi"
                      >
                        🚫 STOP (Liste repoussoir)
                      </button>
                    )}
                    {onLaunchRpsReport && (
                      <button
                        type="button"
                        onClick={() => onLaunchRpsReport(activeContact.organisme)}
                        className="px-4 py-2.5 rounded-lg bg-[#B88A65] hover:bg-[#9c724f] text-white text-xs font-bold cursor-pointer"
                      >
                        📊 Rapport RPS (14 p.)
                      </button>
                    )}
                    {onLaunchPapripact && (
                      <button
                        type="button"
                        onClick={() =>
                          onLaunchPapripact({
                            raison_sociale: activeContact.organisme,
                            etablissement_site: [activeContact.adresse, activeContact.cp, activeContact.ville]
                              .filter(Boolean)
                              .join(" "),
                          })
                        }
                        className="px-4 py-2.5 rounded-lg bg-[#1E293B] hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                      >
                        🛡️ Ouvrir PAPRIPACT
                      </button>
                    )}
                  </>
                )}
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1a2e4a] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                >
                  {saving ? "Enregistrement…" : "💾 Enregistrer la fiche"}
                </button>
                {!isCreating && (
                  <button
                    type="button"
                    onClick={handleDeleteContact}
                    className="px-4 py-2.5 rounded-lg border border-red-300 text-red-700 hover:bg-red-50 text-xs font-bold cursor-pointer"
                  >
                    🗑 Supprimer
                  </button>
                )}
              </div>
            </div>

            {/* SÉQUENCE PROSPECTION B2B 21 JOURS (J1 -> J3 -> J6 -> J12 -> J21) + TRAME APPEL 45 s */}
            <div className="bg-white border border-[#D8D6CE] rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECEAE4] pb-3">
                <div>
                  <h2 className="font-extrabold text-sm uppercase tracking-wider text-[#0B192C]">
                    Séquence multicanale B2B (21 jours) · Objectif : échange 15 min
                  </h2>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Date J1 : <strong>{activeContact.dateJ1 || "Non démarrée"}</strong>
                    {activeContact.dateJ1 && (
                      <> · J3 LinkedIn : <strong>{addDaysISO(2, activeContact.dateJ1)}</strong> · J6 Appel : <strong>{addDaysISO(5, activeContact.dateJ1)}</strong> · J12 Relance : <strong>{addDaysISO(11, activeContact.dateJ1)}</strong> · J21 Clôture : <strong>{addDaysISO(20, activeContact.dateJ1)}</strong></>
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCallScript((v) => !v)}
                    className="px-3 py-1.5 rounded-lg bg-[#F8F7F4] hover:bg-[#ECEAE4] border border-[#D8D6CE] text-xs font-bold text-[#0B192C] cursor-pointer"
                  >
                    📞 {showCallScript ? "Masquer" : "Afficher"} trame d&apos;appel J6 (45 s)
                  </button>
                  {!isCreating && !activeContact.optedOut && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          openEmailComposer(
                            activeContact,
                            activeContact.segmentB2B?.includes("Priorité 2") ? "j1_duerp" : "j1_papripact"
                          )
                        }
                        className="px-3 py-1.5 rounded-lg bg-[#0F5C45] text-white text-xs font-bold cursor-pointer"
                      >
                        ✉ Email J1
                      </button>
                      <button
                        type="button"
                        onClick={() => openEmailComposer(activeContact, "j12_valeur")}
                        className="px-3 py-1.5 rounded-lg bg-[#B88A65] text-white text-xs font-bold cursor-pointer"
                      >
                        ✉ Relance J12
                      </button>
                      <button
                        type="button"
                        onClick={() => openEmailComposer(activeContact, "j21_cloture")}
                        className="px-3 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-bold cursor-pointer"
                      >
                        ✉ Clôture J21
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                {SEQUENCE_STAGES.filter((st) => !st.startsWith("STOP")).map((stage) => {
                  const isCurrent = (activeContact.sequenceStage || "À préparer") === stage;
                  return (
                    <button
                      key={stage}
                      type="button"
                      onClick={() =>
                        setActiveContact({
                          ...activeContact,
                          sequenceStage: stage,
                          dateJ1: stage === "J1 - Email envoyé" && !activeContact.dateJ1 ? todayISO() : activeContact.dateJ1,
                          statut: stage === "RDV 15 min calé" ? "RDV 15 min calé" : activeContact.statut,
                        })
                      }
                      className={`px-2.5 py-2 rounded-lg text-[11px] font-bold border text-center transition cursor-pointer ${
                        isCurrent
                          ? "bg-[#0B192C] text-white border-[#0B192C]"
                          : "bg-[#F8F7F4] text-[#0B192C] border-[#D8D6CE] hover:border-[#0F5C45]"
                      }`}
                    >
                      {stage}
                    </button>
                  );
                })}
              </div>

              {showCallScript && (
                <div className="p-4 rounded-xl bg-[#F8F7F4] border-l-4 border-[#0F5C45] text-xs text-[#0B192C] space-y-2 leading-relaxed">
                  <div className="font-extrabold uppercase tracking-wider text-[#0F5C45]">
                    Trame d&apos;appel J6 (45 secondes maximum) — {activeContact.organisme}
                  </div>
                  <p>
                    « Bonjour <strong>{[activeContact.prenom, activeContact.nom].filter(Boolean).join(" ") || "[Prénom Nom]"}</strong>, Mounir Byar de <strong>Briser les Frontières</strong>. Je vous ai adressé un court message la semaine dernière au sujet de la mise à jour de votre DUERP / PAPRIPACT sur le volet risques psychosociaux. Je ne vous retiens que trente secondes : aujourd&apos;hui, l&apos;évaluation RPS et le plan d&apos;actions associé sont-ils gérés en interne ou faites-vous appel à un intervenant extérieur ? »
                  </p>
                  <p className="text-slate-600">
                    <strong>Si « en interne » ou « déjà fait » :</strong> « Très bien. Est-ce que la partie mesure d&apos;efficacité et suivi des indicateurs demandés par le CSE vous prend du temps, ou tout est déjà cadré pour 2027 ? »
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* COLONNE GAUCHE : SUIVI APPELS / MAILS / RELANCES */}
              <div className="lg:col-span-5 space-y-5">
                <div className="bg-white border border-[#D8D6CE] rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#ECEAE4] pb-3">
                    <h2 className="font-extrabold text-sm uppercase tracking-wider text-[#0F5C45]">
                      1. Suivi commercial &amp; relances
                    </h2>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveContact({
                          ...activeContact,
                          eu_tel: "Oui",
                          date_appel: todayISO(),
                          statut: activeContact.statut === "À contacter" ? "Eu au téléphone" : activeContact.statut,
                        })
                      }
                      className="text-[11px] font-bold px-2.5 py-1 rounded bg-emerald-50 text-[#0F5C45] border border-emerald-200 hover:bg-emerald-100 cursor-pointer"
                    >
                      📞 Appelé aujourd&apos;hui
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Statut</label>
                      <select
                        value={activeContact.statut}
                        onChange={(e) => setActiveContact({ ...activeContact, statut: e.target.value })}
                        className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                      >
                        {STATUTS.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Priorité</label>
                      <select
                        value={activeContact.priorite}
                        onChange={(e) => setActiveContact({ ...activeContact, priorite: e.target.value })}
                        className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                      >
                        {PRIORITES.map((p) => <option key={p}>{p}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Eu au téléphone ?</label>
                      <select
                        value={activeContact.eu_tel}
                        onChange={(e) => setActiveContact({ ...activeContact, eu_tel: e.target.value })}
                        className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                      >
                        <option>Non</option>
                        <option>Oui</option>
                        <option>Messagerie / Standard</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Date appel</label>
                      <input
                        type="date"
                        value={activeContact.date_appel}
                        onChange={(e) => setActiveContact({ ...activeContact, date_appel: e.target.value })}
                        className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Mail envoyé ?</label>
                      <select
                        value={activeContact.mail_envoye}
                        onChange={(e) => setActiveContact({ ...activeContact, mail_envoye: e.target.value })}
                        className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                      >
                        <option>Non</option>
                        <option>Oui</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Date envoi mail</label>
                      <input
                        type="date"
                        value={activeContact.date_mail}
                        onChange={(e) => setActiveContact({ ...activeContact, date_mail: e.target.value })}
                        className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Réponse reçue ?</label>
                      <select
                        value={activeContact.reponse}
                        onChange={(e) => setActiveContact({ ...activeContact, reponse: e.target.value })}
                        className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                      >
                        <option>Aucune</option>
                        <option>En attente</option>
                        <option>Oui - Positive</option>
                        <option>Oui - Neutre / Info</option>
                        <option>Oui - Négative</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Date réponse</label>
                      <input
                        type="date"
                        value={activeContact.date_reponse}
                        onChange={(e) => setActiveContact({ ...activeContact, date_reponse: e.target.value })}
                        className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Prochaine relance</label>
                      <div className="flex gap-1.5">
                        <input
                          type="date"
                          value={activeContact.date_relance}
                          onChange={(e) => setActiveContact({ ...activeContact, date_relance: e.target.value })}
                          className="w-full px-2.5 py-2 border border-[#D8D6CE] rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setActiveContact({
                              ...activeContact,
                              date_relance: addDaysISO(7),
                              nb_relances: (activeContact.nb_relances || 0) + 1,
                              statut: "À relancer",
                            })
                          }
                          className="px-2 py-1 rounded-lg bg-amber-100 text-amber-900 font-bold text-[11px] shrink-0 cursor-pointer"
                          title="Relance dans 7 jours"
                        >
                          +7j
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Nb relances</label>
                      <input
                        type="number"
                        min={0}
                        value={activeContact.nb_relances || 0}
                        onChange={(e) => setActiveContact({ ...activeContact, nb_relances: Number(e.target.value) })}
                        className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                      />
                    </div>

                    <div className="col-span-2">
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Prochaine action</label>
                      <input
                        type="text"
                        value={activeContact.prochaine_action}
                        onChange={(e) => setActiveContact({ ...activeContact, prochaine_action: e.target.value })}
                        className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Notes &amp; Compte-rendu</label>
                      <textarea
                        rows={4}
                        value={activeContact.notes}
                        onChange={(e) => setActiveContact({ ...activeContact, notes: e.target.value })}
                        className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                      />
                    </div>
                  </div>
                </div>

                {/* Historique des e-mails envoyés depuis votre espace */}
                <div className="bg-white border border-[#D8D6CE] rounded-xl p-5 space-y-3">
                  <h2 className="font-extrabold text-sm uppercase tracking-wider text-[#B88A65]">
                    Historique des e-mails pro envoyés ({activeContact.emailHistory?.length || 0})
                  </h2>
                  {!activeContact.emailHistory || activeContact.emailHistory.length === 0 ? (
                    <p className="text-xs text-slate-500 italic">
                      Aucun e-mail envoyé depuis cet espace pour ce contact.
                    </p>
                  ) : (
                    <div className="space-y-2.5 max-h-60 overflow-y-auto">
                      {activeContact.emailHistory.map((log) => (
                        <div key={log.id} className="p-3 rounded-lg bg-[#F8F7F4] border border-[#E5E2DC] text-xs">
                          <div className="flex justify-between text-[11px] text-slate-500">
                            <span>À : <strong>{log.to}</strong></span>
                            <span>{log.date}</span>
                          </div>
                          <div className="font-bold text-[#0B192C] mt-1">{log.subject}</div>
                          <div className="text-slate-600 mt-0.5 line-clamp-2">{log.preview}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* COLONNE DROITE : IDENTITÉ, ORGANISME & COORDONNÉES COMPLÈTES */}
              <div className="lg:col-span-7 bg-white border border-[#D8D6CE] rounded-xl p-5 space-y-4">
                <h2 className="font-extrabold text-sm uppercase tracking-wider text-[#0B192C] border-b border-[#ECEAE4] pb-3">
                  2. Identité, Organisme &amp; Coordonnées complètes
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                  <div className="sm:col-span-2">
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Organisme / Entreprise *</label>
                    <input
                      type="text"
                      required
                      value={activeContact.organisme}
                      onChange={(e) => setActiveContact({ ...activeContact, organisme: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg font-semibold text-sm"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Catégorie</label>
                    <select
                      value={activeContact.categorie}
                      onChange={(e) => setActiveContact({ ...activeContact, categorie: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    >
                      {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Pôle Briser les Frontières</label>
                    <select
                      value={activeContact.pole}
                      onChange={(e) => setActiveContact({ ...activeContact, pole: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    >
                      {POLES.map((p) => <option key={p}>{p}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Sous-catégorie</label>
                    <input
                      type="text"
                      value={activeContact.sous_cat}
                      onChange={(e) => setActiveContact({ ...activeContact, sous_cat: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Source</label>
                    <input
                      type="text"
                      value={activeContact.source}
                      onChange={(e) => setActiveContact({ ...activeContact, source: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    />
                  </div>

                  <div className="flex gap-2">
                    <div className="w-20">
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Civ.</label>
                      <select
                        value={activeContact.civilite}
                        onChange={(e) => setActiveContact({ ...activeContact, civilite: e.target.value })}
                        className="w-full px-2 py-2 border border-[#D8D6CE] rounded-lg"
                      >
                        <option value=""></option>
                        <option>Mme</option>
                        <option>M.</option>
                      </select>
                    </div>
                    <div className="flex-1">
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Prénom</label>
                      <input
                        type="text"
                        value={activeContact.prenom}
                        onChange={(e) => setActiveContact({ ...activeContact, prenom: e.target.value })}
                        className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Nom</label>
                    <input
                      type="text"
                      value={activeContact.nom}
                      onChange={(e) => setActiveContact({ ...activeContact, nom: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Fonction / Poste</label>
                    <input
                      type="text"
                      value={activeContact.fonction}
                      onChange={(e) => setActiveContact({ ...activeContact, fonction: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Interlocuteur cible</label>
                    <input
                      type="text"
                      value={activeContact.interlocuteur_cible}
                      onChange={(e) => setActiveContact({ ...activeContact, interlocuteur_cible: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Téléphone standard</label>
                    <input
                      type="text"
                      value={activeContact.tel_std}
                      onChange={(e) => setActiveContact({ ...activeContact, tel_std: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Téléphone direct / mobile</label>
                    <input
                      type="text"
                      value={activeContact.tel_direct}
                      onChange={(e) => setActiveContact({ ...activeContact, tel_direct: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Email principal</label>
                    <input
                      type="email"
                      value={activeContact.email}
                      onChange={(e) => setActiveContact({ ...activeContact, email: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Email secondaire</label>
                    <input
                      type="email"
                      value={activeContact.email_sec}
                      onChange={(e) => setActiveContact({ ...activeContact, email_sec: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Site Web</label>
                    <input
                      type="text"
                      value={activeContact.site}
                      onChange={(e) => setActiveContact({ ...activeContact, site: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Adresse postale</label>
                    <input
                      type="text"
                      value={activeContact.adresse}
                      onChange={(e) => setActiveContact({ ...activeContact, adresse: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Code postal</label>
                    <input
                      type="text"
                      value={activeContact.cp}
                      onChange={(e) => setActiveContact({ ...activeContact, cp: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Ville</label>
                    <input
                      type="text"
                      value={activeContact.ville}
                      onChange={(e) => setActiveContact({ ...activeContact, ville: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Horaires / Infos pratiques</label>
                    <input
                      type="text"
                      value={activeContact.horaires}
                      onChange={(e) => setActiveContact({ ...activeContact, horaires: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Public / Effectif</label>
                    <input
                      type="text"
                      value={activeContact.public_effectif}
                      onChange={(e) => setActiveContact({ ...activeContact, public_effectif: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Segment SIRENE B2B</label>
                    <select
                      value={activeContact.segmentB2B || ""}
                      onChange={(e) => setActiveContact({ ...activeContact, segmentB2B: e.target.value })}
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    >
                      <option value="">— Non segmenté —</option>
                      {SEGMENTS_B2B.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">SIREN</label>
                      <input
                        type="text"
                        value={activeContact.siren || ""}
                        onChange={(e) => setActiveContact({ ...activeContact, siren: e.target.value })}
                        placeholder="9 chiffres"
                        className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg font-mono"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Code NAF</label>
                      <input
                        type="text"
                        value={activeContact.codeNaf || ""}
                        onChange={(e) => setActiveContact({ ...activeContact, codeNaf: e.target.value })}
                        placeholder="ex. 11.02A"
                        className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg font-mono"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <div className="flex items-center justify-between mb-1">
                      <label className="block font-bold text-slate-500 uppercase text-[10px]">Lien LinkedIn / Recherche décideur</label>
                      <div className="flex gap-3 text-[11px] font-bold">
                        {activeContact.siren && (
                          <a
                            href={`https://annuaire-entreprises.data.gouv.fr/entreprise/${activeContact.siren}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#0F5C45] hover:underline"
                          >
                            🏛 Fiche Annuaire Entreprises ↗
                          </a>
                        )}
                        {activeContact.linkedinUrl && (
                          <a
                            href={activeContact.linkedinUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#0B192C] hover:underline"
                          >
                            💼 Ouvrir LinkedIn ↗
                          </a>
                        )}
                      </div>
                    </div>
                    <input
                      type="text"
                      value={activeContact.linkedinUrl || ""}
                      onChange={(e) => setActiveContact({ ...activeContact, linkedinUrl: e.target.value })}
                      placeholder="https://www.linkedin.com/..."
                      className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </form>
        )}

        {/* ================================================================
            VUE 3 : PAGE ENVOI D'E-MAIL PRO INTÉGRÉE (ÉDITEUR RICHE STYLE OUTLOOK)
            ================================================================ */}
        {view === "compose" && (
          <div className="max-w-4xl mx-auto bg-white border border-[#D8D6CE] rounded-xl shadow-sm overflow-hidden">
            {/* En-tête compositeur */}
            <div className="bg-[#0B192C] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <button
                  type="button"
                  onClick={() => setView(activeContact?.id ? "detail" : "list")}
                  className="text-xs text-[#E2BA6E] hover:underline font-semibold cursor-pointer"
                >
                  ← Retour {activeContact?.id ? `à la fiche ${activeContact.organisme}` : "au CRM"}
                </button>
                <h1 className="text-lg font-extrabold mt-0.5">
                  ✉ Envoyer un e-mail depuis votre messagerie pro (sans Outlook)
                </h1>
              </div>
              <div className="text-xs text-slate-300">
                Expéditeur SMTP : <strong className="text-emerald-300">contact@briserlesfrontieres.fr</strong>
              </div>
            </div>

            <div className="p-6 space-y-4">
              {/* Modèles rapides 1-clic (Séquence B2B 21 jours conforme CNIL 2026) */}
              <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-[#ECEAE4]">
                <span className="text-xs font-bold text-slate-500 uppercase mr-1">Modèles B2B + RGPD :</span>
                {[
                  { k: "j1_papripact", lbl: "🎯 J1 · PAPRIPACT (50–249 sal.)" },
                  { k: "j1_duerp", lbl: "📋 J1 · DUERP Flash (11–49 sal.)" },
                  { k: "j12_valeur", lbl: "📄 J12 · Relance valeur CSE" },
                  { k: "j21_cloture", lbl: "👋 J21 · Clôture (Break-up)" },
                  { k: "b2b", lbl: "🏢 Télétravail & OETH −30 %" },
                  { k: "insertion", lbl: "🤝 Insertion / ESS" },
                ].map((tpl) => (
                  <button
                    key={tpl.k}
                    type="button"
                    onClick={() => applyTemplate(tpl.k)}
                    className="px-3 py-1.5 rounded-lg bg-[#F8F7F4] hover:bg-[#ECEAE4] border border-[#D8D6CE] text-xs font-semibold text-[#0B192C] cursor-pointer"
                  >
                    {tpl.lbl}
                  </button>
                ))}
              </div>

              {/* Destinataire / Cc / Objet */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">À (Destinataire) *</label>
                  <input
                    type="email"
                    value={mailTo}
                    onChange={(e) => setMailTo(e.target.value)}
                    placeholder="prenom.nom@organisation.fr"
                    className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Ou choisir dans votre carnet CRM</label>
                  <select
                    value=""
                    onChange={(e) => {
                      const found = contacts.find((c) => c.id === e.target.value);
                      if (found) {
                        setActiveContact(found);
                        setMailTo(found.email || found.email_sec || "");
                      }
                    }}
                    className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg text-sm bg-white"
                  >
                    <option value="">— Sélectionner un contact ayant un email —</option>
                    {contacts
                      .filter((c) => !c.optedOut && (c.email || c.email_sec))
                      .map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.organisme} ({c.email || c.email_sec})
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Cc (Copie optionnelle)</label>
                  <input
                    type="text"
                    value={mailCc}
                    onChange={(e) => setMailCc(e.target.value)}
                    placeholder="copie@domaine.fr"
                    className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Objet *</label>
                  <input
                    type="text"
                    value={mailSubject}
                    onChange={(e) => setMailSubject(e.target.value)}
                    className="w-full px-3 py-2 border border-[#D8D6CE] rounded-lg text-sm font-semibold"
                  />
                </div>
              </div>

              {/* BARRE D'OUTILS DE MISE EN FORME RICHE STYLE OUTLOOK */}
              <div className="bg-[#F8F7F4] border border-[#D8D6CE] rounded-t-lg p-2 flex flex-wrap items-center gap-1.5">
                <select
                  onChange={(e) => {
                    if (e.target.value) execFmt("fontName", e.target.value);
                  }}
                  defaultValue="Calibri"
                  className="px-2 py-1 border border-[#D8D6CE] rounded bg-white text-xs"
                  title="Police"
                >
                  <option value="Calibri">Calibri</option>
                  <option value="Segoe UI">Segoe UI</option>
                  <option value="Arial">Arial</option>
                  <option value="Georgia">Georgia</option>
                  <option value="Verdana">Verdana</option>
                  <option value="Times New Roman">Times New Roman</option>
                </select>

                <select
                  onChange={(e) => {
                    if (e.target.value) execFmt("fontSize", e.target.value);
                  }}
                  defaultValue="3"
                  className="px-2 py-1 border border-[#D8D6CE] rounded bg-white text-xs"
                  title="Taille de police"
                >
                  <option value="2">Petit</option>
                  <option value="3">Normal</option>
                  <option value="4">Moyen</option>
                  <option value="5">Grand</option>
                  <option value="6">Très grand</option>
                </select>

                <div className="w-px h-5 bg-[#D8D6CE] mx-1" />

                <button type="button" onClick={() => execFmt("bold")} className="px-2.5 py-1 rounded bg-white border border-[#D8D6CE] hover:bg-slate-100 font-extrabold text-xs cursor-pointer" title="Gras">G</button>
                <button type="button" onClick={() => execFmt("italic")} className="px-2.5 py-1 rounded bg-white border border-[#D8D6CE] hover:bg-slate-100 italic font-serif text-xs cursor-pointer" title="Italique">I</button>
                <button type="button" onClick={() => execFmt("underline")} className="px-2.5 py-1 rounded bg-white border border-[#D8D6CE] hover:bg-slate-100 underline text-xs cursor-pointer" title="Souligné">S</button>
                <button type="button" onClick={() => execFmt("strikeThrough")} className="px-2.5 py-1 rounded bg-white border border-[#D8D6CE] hover:bg-slate-100 line-through text-xs cursor-pointer" title="Barré">ab</button>

                <div className="w-px h-5 bg-[#D8D6CE] mx-1" />

                {/* Couleurs texte rapides */}
                {[
                  { col: "#0B192C", lbl: "Bleu nuit" },
                  { col: "#0F5C45", lbl: "Vert émeraude" },
                  { col: "#B88A65", lbl: "Cuivre" },
                  { col: "#DC2626", lbl: "Rouge" },
                  { col: "#1E293B", lbl: "Noir" },
                ].map((sw) => (
                  <button
                    key={sw.col}
                    type="button"
                    onClick={() => execFmt("foreColor", sw.col)}
                    className="w-5 h-5 rounded-full border border-slate-300 cursor-pointer"
                    style={{ backgroundColor: sw.col }}
                    title={`Couleur texte : ${sw.lbl}`}
                  />
                ))}

                <button
                  type="button"
                  onClick={() => execFmt("hiliteColor", "#FEF3C7")}
                  className="px-2 py-1 rounded bg-amber-100 border border-amber-300 text-xs font-bold cursor-pointer"
                  title="Surligner en jaune doux"
                >
                  🖍
                </button>

                <div className="w-px h-5 bg-[#D8D6CE] mx-1" />

                <button type="button" onClick={() => execFmt("justifyLeft")} className="px-2 py-1 rounded bg-white border border-[#D8D6CE] hover:bg-slate-100 text-xs cursor-pointer" title="Aligner à gauche">≡</button>
                <button type="button" onClick={() => execFmt("justifyCenter")} className="px-2 py-1 rounded bg-white border border-[#D8D6CE] hover:bg-slate-100 text-xs cursor-pointer" title="Centrer">≣</button>
                <button type="button" onClick={() => execFmt("insertUnorderedList")} className="px-2 py-1 rounded bg-white border border-[#D8D6CE] hover:bg-slate-100 text-xs cursor-pointer" title="Liste à puces">• Liste</button>
                <button type="button" onClick={() => execFmt("insertOrderedList")} className="px-2 py-1 rounded bg-white border border-[#D8D6CE] hover:bg-slate-100 text-xs cursor-pointer" title="Liste numérotée">1. Liste</button>
                <button type="button" onClick={insertLink} className="px-2 py-1 rounded bg-white border border-[#D8D6CE] hover:bg-slate-100 text-xs cursor-pointer" title="Insérer un lien">🔗 Lien</button>
                <button type="button" onClick={() => execFmt("removeFormat")} className="px-2 py-1 rounded bg-white border border-[#D8D6CE] hover:bg-slate-100 text-xs cursor-pointer" title="Effacer le formatage">Tx</button>
              </div>

              {/* ZONE D'ÉDITION WYSIWYG */}
              <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                className="min-h-[260px] -mt-4 p-5 border border-t-0 border-[#D8D6CE] rounded-b-lg bg-white text-[14.5px] leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0F5C45]/30 prose max-w-none"
              />

              {/* Options Signature & Brochure */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#ECEAE4]">
                <div className="flex flex-wrap gap-5 text-xs font-semibold text-[#0B192C]">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={attachBrochure}
                      onChange={(e) => setAttachBrochure(e.target.checked)}
                    />
                    📄 Inclure les boutons Brochure 6 pages (PDF) &amp; Agenda 15 min
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeSignature}
                      onChange={(e) => setIncludeSignature(e.target.checked)}
                    />
                    ✍ Inclure ma signature pro Mounir BYAR (avec photo)
                  </label>
                </div>

                <button
                  type="button"
                  disabled={sendingMail}
                  onClick={handleSendProEmail}
                  className="px-6 py-3 rounded-full bg-[#0F5C45] hover:bg-[#0a4533] text-white text-sm font-extrabold shadow-sm cursor-pointer disabled:opacity-50"
                >
                  {sendingMail ? "Envoi SMTP en cours…" : "🚀 Envoyer l'e-mail pro maintenant"}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* TOAST */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-lg text-xs font-bold text-white border-l-4 ${
            toast.tone === "ok"
              ? "bg-[#0B192C] border-emerald-400"
              : "bg-red-900 border-red-400"
          }`}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
}
