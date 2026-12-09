import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getAdminDbData, verifyAdminSession } from "@/lib/db";
import { getCrmContacts, saveCrmContacts } from "@/lib/crmDb";
import type { CrmContact } from "@/lib/crmSeed";
import { buildSireneLot1Contacts } from "@/lib/sireneLot1";

async function requireAdminSession(): Promise<boolean> {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("blf_admin_session")?.value;
  if (!sessionToken) return false;
  return await verifyAdminSession(sessionToken);
}

// GET /api/admin/crm — Liste complète (strictement protégée par session 2FA admin)
export async function GET() {
  if (!(await requireAdminSession())) {
    return NextResponse.json({ error: "Accès refusé. Connexion administrateur requise." }, { status: 401 });
  }
  const contacts = await getCrmContacts();
  return NextResponse.json(
    { success: true, contacts },
    { status: 200, headers: { "Cache-Control": "no-store, private" } }
  );
}

// POST /api/admin/crm — Créer un contact OU synchroniser les leads du site (formulaires + RDV)
export async function POST(request: Request) {
  if (!(await requireAdminSession())) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const list = await getCrmContacts();

    // Import 1-clic du Lot 1 SIRENE (25 PME actives Marne 51 — Annuaire des Entreprises / INSEE)
    if (body.action === "import_sirene_lot1") {
      const existingSirens = new Set(list.map((c) => (c.siren || "").trim()).filter(Boolean));
      const existingIds = new Set(list.map((c) => c.id));
      const lot1 = buildSireneLot1Contacts();
      let added = 0;

      for (const item of lot1) {
        if (existingIds.has(item.id) || (item.siren && existingSirens.has(item.siren))) continue;
        list.unshift(item);
        existingIds.add(item.id);
        if (item.siren) existingSirens.add(item.siren);
        added++;
      }

      if (added > 0) {
        await saveCrmContacts(list);
      }
      return NextResponse.json({ success: true, added, contacts: list });
    }

    // Synchronisation 1-clic des formulaires & rendez-vous du site web
    if (body.action === "sync_site_leads") {
      const dbData = await getAdminDbData();
      const existingEmails = new Set(
        list.map((c) => (c.email || "").trim().toLowerCase()).filter(Boolean)
      );
      const existingIds = new Set(list.map((c) => c.id));
      const today = new Date().toISOString().split("T")[0];
      let added = 0;

      for (const c of dbData.contacts || []) {
        const emailLow = (c.email || "").trim().toLowerCase();
        const leadId = `WEB-MSG-${c.id}`;
        if (existingIds.has(leadId) || (emailLow && existingEmails.has(emailLow))) continue;
        const poleRaw = (c.formuleAccompagnement || c.typeRelation || "").toLowerCase();
        const newContact: CrmContact = {
          id: leadId,
          rating: 4,
          priorite: "P1 - Prioritaire",
          categorie: "Entreprise (PME/ETI) & Réseau B2B",
          sous_cat: "Formulaire Site Web",
          pole: poleRaw.includes("life")
            ? "Life-Reset / Individuel"
            : poleRaw.includes("insert")
            ? "Insertion Longue Durée"
            : "Entreprises RPS & Télétravail",
          organisme: c.adresse || `${c.prenom || ""} ${c.nom || ""}`.trim() || "Contact Site Web",
          civilite: "",
          nom: c.nom || "",
          prenom: c.prenom || "",
          fonction: "Contact entrant (Formulaire)",
          interlocuteur_cible: `${c.prenom || ""} ${c.nom || ""}`.trim(),
          tel_std: c.telephone || "",
          tel_direct: "",
          email: c.email || "",
          email_sec: "",
          site: "",
          adresse: c.adresse || "",
          cp: c.codePostal || "",
          ville: c.ville || "",
          territoire: c.ville || "France",
          horaires: "",
          public_effectif: "",
          notes: c.message || "",
          source: "Formulaire Site Web",
          statut: "À contacter",
          eu_tel: "Non",
          date_appel: "",
          mail_envoye: "Non",
          date_mail: "",
          type_mail: "",
          reponse: "Oui - Positive",
          date_reponse: today,
          date_relance: today,
          nb_relances: 0,
          prochaine_action: "Rappeler sous 24h (lead formulaire)",
          emailHistory: [],
        };
        list.unshift(newContact);
        if (emailLow) existingEmails.add(emailLow);
        existingIds.add(leadId);
        added++;
      }

      for (const r of dbData.rendezVous || []) {
        const emailLow = (r.email || "").trim().toLowerCase();
        const leadId = `WEB-RDV-${r.id}`;
        if (existingIds.has(leadId) || (emailLow && existingEmails.has(emailLow))) continue;
        const newContact: CrmContact = {
          id: leadId,
          rating: 5,
          priorite: "P1 - Prioritaire",
          categorie: "Entreprise (PME/ETI) & Réseau B2B",
          sous_cat: "Agenda 15 min Site Web",
          pole: "Entreprises RPS & Télétravail",
          organisme: r.adresse || `${r.prenom || ""} ${r.nom || ""}`.trim() || "RDV Site Web",
          civilite: "",
          nom: r.nom || "",
          prenom: r.prenom || "",
          fonction: "Demande d'échange 15 min",
          interlocuteur_cible: `${r.prenom || ""} ${r.nom || ""}`.trim(),
          tel_std: r.telephone || "",
          tel_direct: "",
          email: r.email || "",
          email_sec: "",
          site: "",
          adresse: r.adresse || "",
          cp: "",
          ville: "",
          territoire: "France",
          horaires: "",
          public_effectif: "",
          notes: `Créneau réservé : ${r.dateRdv} à ${r.timeSlot} (${r.typeRdv}) · Statut : ${r.statut}`,
          source: "Agenda 15 min Site Web",
          statut: "RDV 15 min calé",
          eu_tel: "Non",
          date_appel: "",
          mail_envoye: "Non",
          date_mail: "",
          type_mail: "",
          reponse: "Oui - Positive",
          date_reponse: today,
          date_relance: "",
          nb_relances: 0,
          prochaine_action: `Préparer l'échange 15 min (${r.dateRdv} ${r.timeSlot})`,
          emailHistory: [],
          sequenceStage: "RDV 15 min calé",
        };
        list.unshift(newContact);
        if (emailLow) existingEmails.add(emailLow);
        existingIds.add(leadId);
        added++;
      }

      if (added > 0) {
        await saveCrmContacts(list);
      }
      return NextResponse.json({ success: true, added, contacts: list });
    }

    // Création d'un nouveau contact manuel
    const payload = body.contact as Partial<CrmContact>;
    if (!payload || !payload.organisme?.trim()) {
      return NextResponse.json({ error: "Le nom de l'organisme ou du contact est requis." }, { status: 400 });
    }

    const newContact: CrmContact = {
      id: "BLF-" + Date.now().toString(36).toUpperCase(),
      rating: Math.max(0, Math.min(5, Number(payload.rating ?? 0))),
      priorite: payload.priorite || "P1 - Prioritaire",
      categorie: payload.categorie || "Entreprise (PME/ETI) & Réseau B2B",
      sous_cat: payload.sous_cat || "",
      pole: payload.pole || "Entreprises RPS & Télétravail",
      organisme: payload.organisme.trim(),
      civilite: payload.civilite || "",
      nom: payload.nom || "",
      prenom: payload.prenom || "",
      fonction: payload.fonction || "",
      interlocuteur_cible: payload.interlocuteur_cible || "",
      tel_std: payload.tel_std || "",
      tel_direct: payload.tel_direct || "",
      email: payload.email || "",
      email_sec: payload.email_sec || "",
      site: payload.site || "",
      adresse: payload.adresse || "",
      cp: payload.cp || "",
      ville: payload.ville || "",
      territoire: payload.territoire || "Grand Reims (51)",
      horaires: payload.horaires || "",
      public_effectif: payload.public_effectif || "",
      notes: payload.notes || "",
      source: payload.source || "Ajout manuel CRM",
      statut: payload.statut || "À contacter",
      eu_tel: payload.eu_tel || "Non",
      date_appel: payload.date_appel || "",
      mail_envoye: payload.mail_envoye || "Non",
      date_mail: payload.date_mail || "",
      type_mail: payload.type_mail || "",
      reponse: payload.reponse || "Aucune",
      date_reponse: payload.date_reponse || "",
      date_relance: payload.date_relance || "",
      nb_relances: Number(payload.nb_relances || 0),
      prochaine_action: payload.prochaine_action || "Premier contact",
      emailHistory: [],
      siren: payload.siren || "",
      codeNaf: payload.codeNaf || "",
      segmentB2B: payload.segmentB2B || "",
      sequenceStage: payload.sequenceStage || "À préparer",
      dateJ1: payload.dateJ1 || "",
      linkedinUrl: payload.linkedinUrl || "",
      optedOut: Boolean(payload.optedOut),
      optedOutAt: payload.optedOutAt || "",
      optedOutReason: payload.optedOutReason || "",
    };

    list.unshift(newContact);
    await saveCrmContacts(list);
    return NextResponse.json({ success: true, contact: newContact, contacts: list }, { status: 201 });
  } catch (error) {
    console.error("[CRM API POST]", error);
    return NextResponse.json({ error: "Erreur lors de l'enregistrement." }, { status: 500 });
  }
}

// PUT /api/admin/crm — Modifier une fiche contact complète (dont notation 0..5 étoiles)
export async function PUT(request: Request) {
  if (!(await requireAdminSession())) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const updated = body.contact as CrmContact;
    if (!updated || !updated.id) {
      return NextResponse.json({ error: "Identifiant de contact manquant." }, { status: 400 });
    }

    const list = await getCrmContacts();
    const idx = list.findIndex((c) => c.id === updated.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Contact introuvable." }, { status: 404 });
    }

    list[idx] = {
      ...list[idx],
      ...updated,
      rating: Math.max(0, Math.min(5, Number(updated.rating ?? list[idx].rating ?? 0))),
      nb_relances: Math.max(0, Number(updated.nb_relances ?? list[idx].nb_relances ?? 0)),
      emailHistory: Array.isArray(updated.emailHistory) ? updated.emailHistory : list[idx].emailHistory || [],
    };

    await saveCrmContacts(list);
    return NextResponse.json({ success: true, contact: list[idx], contacts: list });
  } catch (error) {
    console.error("[CRM API PUT]", error);
    return NextResponse.json({ error: "Erreur lors de la mise à jour." }, { status: 500 });
  }
}

// DELETE /api/admin/crm?id=XXX — Supprimer une fiche contact
export async function DELETE(request: Request) {
  if (!(await requireAdminSession())) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  }

  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Paramètre id manquant." }, { status: 400 });
  }

  const list = await getCrmContacts();
  const filtered = list.filter((c) => c.id !== id);
  await saveCrmContacts(filtered);
  return NextResponse.json({ success: true, contacts: filtered });
}
