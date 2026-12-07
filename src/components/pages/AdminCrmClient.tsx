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
  "RDV 45 min calé",
  "Proposition / Devis envoyé",
  "Partenaire / Client actif",
  "Refus / Sans suite",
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
    source: "Ajout manuel CRM",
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
    prochaine_action: "Premier contact",
    emailHistory: [],
  };
}

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function addDaysISO(days: number) {
  return new Date(Date.now() + days * 86400000).toISOString().split("T")[0];
}

function isRelanceDue(c: CrmContact) {
  if (c.statut === "À relancer") return true;
  if (
    c.date_relance &&
    c.date_relance <= todayISO() &&
    !["Partenaire / Client actif", "Refus / Sans suite"].includes(c.statut)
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
}

export default function AdminCrmClient({
  embedded = false,
  onLaunchRpsReport,
}: AdminCrmClientProps = {}) {
  const [authStatus, setAuthStatus] = useState<"loading" | "ok" | "unauth">("loading");
  const [contacts, setContacts] = useState<CrmContact[]>([]);
  const [view, setView] = useState<ViewMode>("list");
  const [activeContact, setActiveContact] = useState<CrmContact | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Filtres liste
  const [search, setSearch] = useState("");
  const [fCat, setFCat] = useState("");
  const [fPole, setFPole] = useState("");
  const [fStatut, setFStatut] = useState("");
  const [fMinStars, setFMinStars] = useState<number>(0);
  const [fEmailOnly, setFEmailOnly] = useState(false);
  const [fRelanceOnly, setFRelanceOnly] = useState(false);

  // Compositeur email pro (sans Outlook)
  const [mailTo, setMailTo] = useState("");
  const [mailCc, setMailCc] = useState("");
  const [mailSubject, setMailSubject] = useState("");
  const [mailType, setMailType] = useState("Présentation Brochure 6p");
  const [includeSignature, setIncludeSignature] = useState(true);
  const [attachBrochure, setAttachBrochure] = useState(true);
  const [sendingMail, setSendingMail] = useState(false);
  const editorRef = useRef<HTMLDivElement | null>(null);

  // Notifications & états
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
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

  // KPIs temps réel
  const kpis = useMemo(() => {
    const total = contacts.length;
    const withMail = contacts.filter((c) => c.email || c.email_sec).length;
    const called = contacts.filter((c) => c.eu_tel === "Oui").length;
    const mailed = contacts.filter((c) => c.mail_envoye === "Oui").length;
    const waiting = contacts.filter(
      (c) => c.statut === "En attente de réponse" || c.reponse === "En attente"
    ).length;
    const relDue = contacts.filter(isRelanceDue).length;
    const rdv = contacts.filter(
      (c) => c.statut === "RDV 45 min calé" || c.statut === "Partenaire / Client actif"
    ).length;
    return { total, withMail, called, mailed, waiting, relDue, rdv };
  }, [contacts]);

  // Filtrage
  const filteredContacts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return contacts.filter((c) => {
      if (fCat && c.categorie !== fCat) return false;
      if (fPole && c.pole !== fPole) return false;
      if (fStatut && c.statut !== fStatut) return false;
      if (fMinStars > 0 && (c.rating || 0) < fMinStars) return false;
      if (fEmailOnly && !(c.email || c.email_sec)) return false;
      if (fRelanceOnly && !isRelanceDue(c)) return false;
      if (q) {
        const hay = [
          c.id, c.organisme, c.categorie, c.sous_cat, c.pole, c.nom, c.prenom,
          c.fonction, c.interlocuteur_cible, c.email, c.tel_std, c.adresse, c.ville, c.notes, c.source,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [contacts, search, fCat, fPole, fStatut, fMinStars, fEmailOnly, fRelanceOnly]);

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

  // Export CSV Outlook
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
    const rows = contacts.map((c) =>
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
    showToast("Export CSV Outlook téléchargé.");
  };

  // --- COMPOSITEUR E-MAIL PRO INTÉGRÉ (SANS OUTLOOK) ---
  const buildTemplateHtml = (tplKey: string, contact: CrmContact | null) => {
    const salutation = contact?.nom
      ? `Bonjour ${contact.civilite ? contact.civilite + " " : ""}${contact.nom},`
      : "Bonjour,";

    if (tplKey === "voeux") {
      return `<p>${salutation}</p>
<p>À l'heure d'ouvrir l'année 2027, je tenais à vous adresser — ainsi qu'à vos équipes et partenaires — mes vœux les plus sincères de santé, de clarté et de réussite.</p>
<p>Fondateur de <strong>Briser les Frontières</strong> à Reims (interventions Grand Est &amp; France), j'interviens autour de <strong>trois pôles opérationnels</strong> :</p>
<ul>
  <li><strong>Entreprises (PME / ETI)</strong> : prévention des RPS (DUERP art. L4121-1), intervention au domicile des salariés en télétravail (art. L1222-9) et éligibilité <strong>OETH 30 % HT</strong> (art. D5212-22).</li>
  <li><strong>Insertion</strong> : accompagnement des demandeurs d'emploi de longue durée en appui des SIAE, opérateurs et collectivités.</li>
  <li><strong>Individuel</strong> : Protocole <strong>Life-Reset</strong> (facturation directe hors SAP).</li>
</ul>
<p>Je serais ravi d'échanger avec vous lors d'un premier <strong>diagnostic gratuit de 45 minutes</strong> afin d'évoquer vos priorités 2027.</p>`;
    }
    if (tplKey === "insertion") {
      return `<p>${salutation}</p>
<p>Je suis <strong>Mounir Byar</strong>, fondateur de <strong>Briser les Frontières</strong> à Reims.</p>
<p>J'accompagne les <strong>demandeurs d'emploi de longue durée</strong> et publics en parcours d'insertion pour lever les freins cognitifs, administratifs et organisationnels qui bloquent la reprise d'activité (ateliers collectifs concrets de 2h30 ou accompagnement individuel).</p>
<p>Seriez-vous disponible pour un <strong>échange gratuit de 45 minutes</strong> (téléphone, visio ou passage dans vos locaux) afin de vous présenter concrètement notre démarche et envisager un premier atelier test ?</p>`;
    }
    if (tplKey === "b2b") {
      return `<p>${salutation}</p>
<p>Je suis <strong>Mounir Byar</strong>, fondateur de <strong>Briser les Frontières</strong> (Reims — Grand Est &amp; France).</p>
<p>J'interviens directement sur site auprès des équipes encadrantes et <strong>au domicile des salariés en télétravail</strong> (art. L1222-9) pour réduire durablement la surcharge mentale, prévenir les RPS et remettre un plan d'actions sous 48 h directement intégrable au <strong>DUERP</strong>.</p>
<p>Pour les entreprises de 20 salariés et plus, nos prestations intellectuelles ouvrent droit à une <strong>déduction OETH de 30 % du coût de main-d'œuvre HT</strong> (art. D5212-22, facture ventilée et attestation DSN fournies).</p>
<p>Je vous propose un <strong>échange de diagnostic gratuit de 45 minutes</strong> pour faire le point sur vos enjeux.</p>`;
    }
    return `<p>${salutation}</p>
<p>Je me permets de revenir vers vous suite à mon précédent message concernant <strong>Briser les Frontières</strong>.</p>
<p>Je reste à votre entière disposition pour un premier échange libre et gratuit de <strong>45 minutes</strong> à votre convenance.</p>`;
  };

  const openEmailComposer = (contact: CrmContact | null) => {
    setActiveContact(contact);
    setMailTo(contact?.email || contact?.email_sec || "");
    setMailCc("");
    const isB2B = contact?.pole?.includes("Entreprises");
    const defaultTpl = isB2B ? "b2b" : contact ? "insertion" : "voeux";
    setMailType(
      defaultTpl === "b2b"
        ? "Offre Pilote RPS / OETH"
        : defaultTpl === "insertion"
        ? "Proposition Atelier Insertion"
        : "Vœux 2027"
    );
    setMailSubject(
      defaultTpl === "b2b"
        ? "Prévention RPS, télétravail & éligibilité OETH 30 % HT — Briser les Frontières"
        : defaultTpl === "insertion"
        ? "Proposition d'atelier terrain — Insertion & retour à l'emploi (Reims)"
        : "Meilleurs vœux 2027 — Briser les Frontières"
    );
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
    editorRef.current.innerHTML = buildTemplateHtml(tplKey, activeContact);
    if (tplKey === "voeux") {
      setMailSubject("Meilleurs vœux 2027 — Briser les Frontières");
      setMailType("Vœux 2027");
    } else if (tplKey === "b2b") {
      setMailSubject("Prévention RPS, télétravail & éligibilité OETH 30 % HT — Briser les Frontières");
      setMailType("Offre Pilote RPS / OETH");
    } else if (tplKey === "insertion") {
      setMailSubject("Proposition d'atelier terrain — Insertion & retour à l'emploi (Reims)");
      setMailType("Proposition Atelier Insertion");
    } else {
      setMailSubject("Relance — Échange gratuit 45 min · Briser les Frontières");
      setMailType("Relance");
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
            {/* KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {[
                { lbl: "Contacts", val: kpis.total, border: "border-t-[#0B192C]" },
                { lbl: "Emails directs", val: kpis.withMail, border: "border-t-[#0F5C45]" },
                { lbl: "Eus au tél", val: kpis.called, border: "border-t-[#0B192C]" },
                { lbl: "Mails envoyés", val: kpis.mailed, border: "border-t-[#0F5C45]" },
                { lbl: "En attente", val: kpis.waiting, border: "border-t-[#B88A65]" },
                { lbl: "Relances dues", val: kpis.relDue, border: kpis.relDue > 0 ? "border-t-red-600" : "border-t-[#B88A65]" },
                { lbl: "RDV 45 min / Clients", val: kpis.rdv, border: "border-t-emerald-600" },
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
                placeholder="Rechercher organisme, nom, email, tél, ville, notes..."
                className="flex-1 min-w-[220px] px-3 py-2 border border-[#D8D6CE] rounded-lg text-sm"
              />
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
                            <div className="font-bold text-[#0B192C] text-[13px]">{c.organisme}</div>
                            <div className="text-[11px] text-slate-500">{c.categorie}{c.sous_cat ? ` · ${c.sous_cat}` : ""}</div>
                            <div className="text-[11px] font-semibold text-[#0F5C45]">{c.pole}</div>
                            <div className="text-[11px] text-slate-500">{c.ville}</div>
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
                              <div className="text-[11px] text-amber-700 mt-0.5">Email à demander au tél.</div>
                            )}
                          </td>
                          <td className="px-3.5 py-3 align-top">
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-[#0B192C]">
                              {c.statut}
                            </span>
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
                                onClick={() => openEmailComposer(c)}
                                className="px-2.5 py-1.5 rounded-md bg-[#0F5C45] hover:bg-[#0a4533] text-white font-bold cursor-pointer"
                                title="Envoyer un e-mail depuis votre espace pro"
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
                      onClick={() => openEmailComposer(activeContact)}
                      className="px-4 py-2.5 rounded-lg bg-[#0F5C45] hover:bg-[#0a4533] text-white text-xs font-bold cursor-pointer"
                    >
                      ✉ Envoyer un e-mail pro (sans Outlook)
                    </button>
                    {onLaunchRpsReport && (
                      <button
                        type="button"
                        onClick={() => onLaunchRpsReport(activeContact.organisme)}
                        className="px-4 py-2.5 rounded-lg bg-[#B88A65] hover:bg-[#9c724f] text-white text-xs font-bold cursor-pointer"
                      >
                        📊 Rapport RPS (14 p.)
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
              {/* Modèles rapides 1-clic */}
              <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-[#ECEAE4]">
                <span className="text-xs font-bold text-slate-500 uppercase mr-1">Modèles 1-clic :</span>
                {[
                  { k: "b2b", lbl: "🏢 Entreprise (RPS / Télétravail / OETH)" },
                  { k: "insertion", lbl: "🤝 Insertion (SIAE / Quartiers)" },
                  { k: "voeux", lbl: "✨ Vœux 2027 (3 pôles)" },
                  { k: "relance", lbl: "🔔 Relance courtoise" },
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
                      .filter((c) => c.email || c.email_sec)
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
                    📄 Inclure les boutons Brochure 6 pages (PDF) &amp; Agenda 45 min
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
