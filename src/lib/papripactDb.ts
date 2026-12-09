import { sql } from "@vercel/postgres";
import fs from "fs";
import path from "path";
import type {
  PapripactAction,
  PapripactCse,
  PapripactDossier,
  PapripactInexecution,
} from "./papripactTypes";
import { createEmptyCse } from "./papripactTypes";

const LOCAL_FALLBACK_FILE = path.join(process.cwd(), ".papripact_local_store.json");

function hasPostgres(): boolean {
  return Boolean(process.env.POSTGRES_URL);
}

let schemaInitialized = false;

/**
 * Migration idempotente des 4 tables relationnelles PAPRIPACT sur PostgreSQL
 * (ne touche aucune table existante).
 */
export async function ensurePapripactTables(): Promise<void> {
  if (!hasPostgres() || schemaInitialized) return;

  await sql`
    CREATE TABLE IF NOT EXISTS papripact_dossiers (
      id TEXT PRIMARY KEY,
      reference_dossier TEXT NOT NULL,
      statut_dossier TEXT NOT NULL DEFAULT 'Brouillon',
      raison_sociale TEXT NOT NULL,
      siret TEXT NOT NULL DEFAULT '',
      etablissement_site TEXT NOT NULL DEFAULT '',
      effectif_moyen_annuel INTEGER NOT NULL DEFAULT 0,
      exercice_annee INTEGER NOT NULL DEFAULT 2027,
      duerp_version TEXT NOT NULL DEFAULT '',
      duerp_date_maj TEXT NOT NULL DEFAULT '',
      employeur_nom TEXT NOT NULL DEFAULT '',
      employeur_fonction TEXT NOT NULL DEFAULT '',
      pilote_nom TEXT NOT NULL DEFAULT '',
      pilote_fonction TEXT NOT NULL DEFAULT '',
      intervenants_associes TEXT NOT NULL DEFAULT '',
      subventions_carsat_fipu DOUBLE PRECISION NOT NULL DEFAULT 0,
      notes_internes TEXT NOT NULL DEFAULT '',
      est_extrait_blf BOOLEAN NOT NULL DEFAULT TRUE,
      version INTEGER NOT NULL DEFAULT 1,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS papripact_actions (
      id TEXT PRIMARY KEY,
      dossier_id TEXT NOT NULL REFERENCES papripact_dossiers(id) ON DELETE CASCADE,
      ordre INTEGER NOT NULL DEFAULT 1,
      code_action TEXT NOT NULL,
      categorie_risque TEXT NOT NULL,
      facteur_gollac_json TEXT NOT NULL DEFAULT '[]',
      pilier_comes TEXT NOT NULL DEFAULT 'Hors C.O.M.E.S.',
      unite_travail TEXT NOT NULL DEFAULT '',
      risque_identifie TEXT NOT NULL DEFAULT '',
      cotation_duerp TEXT NOT NULL DEFAULT 'Modérée',
      facteur_penibilite_l4161 BOOLEAN NOT NULL DEFAULT FALSE,
      mesure_prevention TEXT NOT NULL DEFAULT '',
      conditions_execution TEXT NOT NULL DEFAULT '',
      ressources_mobilisees TEXT NOT NULL DEFAULT '',
      heures_internes DOUBLE PRECISION NOT NULL DEFAULT 0,
      cout_estime_ht DOUBLE PRECISION NOT NULL DEFAULT 0,
      cout_realise_ht DOUBLE PRECISION NOT NULL DEFAULT 0,
      indicateurs_resultat TEXT NOT NULL DEFAULT '',
      pilote_action TEXT NOT NULL DEFAULT '',
      date_debut TEXT NOT NULL DEFAULT '',
      date_echeance TEXT NOT NULL DEFAULT '',
      statut_action TEXT NOT NULL DEFAULT 'À faire',
      origine_demande TEXT NOT NULL DEFAULT 'Employeur'
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS papripact_cse (
      dossier_id TEXT PRIMARY KEY REFERENCES papripact_dossiers(id) ON DELETE CASCADE,
      date_transmission_cse TEXT NOT NULL DEFAULT '',
      date_reunion_cse TEXT NOT NULL DEFAULT '',
      reference_pv_cse TEXT NOT NULL DEFAULT '',
      avis_cse TEXT NOT NULL DEFAULT 'En attente',
      ordre_priorite_cse TEXT NOT NULL DEFAULT '',
      mesures_supplementaires_cse TEXT NOT NULL DEFAULT '',
      diff_cse_statut TEXT NOT NULL DEFAULT 'À faire',
      diff_cse_date TEXT NOT NULL DEFAULT '',
      diff_spsti_statut TEXT NOT NULL DEFAULT 'À faire',
      diff_spsti_date TEXT NOT NULL DEFAULT '',
      diff_inspection_statut TEXT NOT NULL DEFAULT 'À faire',
      diff_inspection_emplacement TEXT NOT NULL DEFAULT '',
      archivage_40ans_statut TEXT NOT NULL DEFAULT 'À faire',
      archivage_40ans_ref TEXT NOT NULL DEFAULT '',
      signature_lieu TEXT NOT NULL DEFAULT '',
      signature_date TEXT NOT NULL DEFAULT ''
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS papripact_inexecutions (
      id TEXT PRIMARY KEY,
      dossier_id TEXT NOT NULL REFERENCES papripact_dossiers(id) ON DELETE CASCADE,
      ref_action TEXT NOT NULL DEFAULT '',
      origine TEXT NOT NULL DEFAULT 'Employeur',
      intitule_mesure TEXT NOT NULL DEFAULT '',
      motif_non_execution TEXT NOT NULL DEFAULT '',
      decision TEXT NOT NULL DEFAULT 'Reportée en N+1',
      nouvelle_echeance TEXT NOT NULL DEFAULT ''
    );
  `;

  schemaInitialized = true;
}

function readLocalStore(): PapripactDossier[] {
  try {
    if (fs.existsSync(LOCAL_FALLBACK_FILE)) {
      const raw = fs.readFileSync(LOCAL_FALLBACK_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as PapripactDossier[];
    }
  } catch (e) {
    console.error("[PAPRIPACT LOCAL READ]", e);
  }
  return [];
}

function writeLocalStore(dossiers: PapripactDossier[]): void {
  fs.writeFileSync(LOCAL_FALLBACK_FILE, JSON.stringify(dossiers, null, 2), "utf-8");
}

export async function listPapripactDossiers(): Promise<PapripactDossier[]> {
  if (!hasPostgres()) {
    return readLocalStore().sort((a, b) =>
      (b.updated_at || "").localeCompare(a.updated_at || "")
    );
  }

  await ensurePapripactTables();

  const [dRes, aRes, cRes, iRes] = await Promise.all([
    sql`SELECT * FROM papripact_dossiers ORDER BY updated_at DESC`,
    sql`SELECT * FROM papripact_actions ORDER BY ordre ASC`,
    sql`SELECT * FROM papripact_cse`,
    sql`SELECT * FROM papripact_inexecutions`,
  ]);

  const actionsByDossier = new Map<string, PapripactAction[]>();
  for (const r of aRes.rows) {
    let gollac: PapripactAction["facteur_gollac"] = [];
    try {
      const parsed = JSON.parse(String(r.facteur_gollac_json || "[]"));
      if (Array.isArray(parsed)) gollac = parsed;
    } catch {
      gollac = [];
    }
    const item: PapripactAction = {
      id: String(r.id),
      ordre: Number(r.ordre) || 1,
      code_action: String(r.code_action || ""),
      categorie_risque: r.categorie_risque,
      facteur_gollac: gollac,
      pilier_comes: r.pilier_comes,
      unite_travail: String(r.unite_travail || ""),
      risque_identifie: String(r.risque_identifie || ""),
      cotation_duerp: r.cotation_duerp,
      facteur_penibilite_l4161: Boolean(r.facteur_penibilite_l4161),
      mesure_prevention: String(r.mesure_prevention || ""),
      conditions_execution: String(r.conditions_execution || ""),
      ressources_mobilisees: String(r.ressources_mobilisees || ""),
      heures_internes: Number(r.heures_internes) || 0,
      cout_estime_ht: Number(r.cout_estime_ht) || 0,
      cout_realise_ht: Number(r.cout_realise_ht) || 0,
      indicateurs_resultat: String(r.indicateurs_resultat || ""),
      pilote_action: String(r.pilote_action || ""),
      date_debut: String(r.date_debut || ""),
      date_echeance: String(r.date_echeance || ""),
      statut_action: r.statut_action,
      origine_demande: r.origine_demande,
    };
    const key = String(r.dossier_id);
    const list = actionsByDossier.get(key) || [];
    list.push(item);
    actionsByDossier.set(key, list);
  }

  const cseByDossier = new Map<string, PapripactCse>();
  for (const r of cRes.rows) {
    cseByDossier.set(String(r.dossier_id), {
      date_transmission_cse: String(r.date_transmission_cse || ""),
      date_reunion_cse: String(r.date_reunion_cse || ""),
      reference_pv_cse: String(r.reference_pv_cse || ""),
      avis_cse: r.avis_cse || "En attente",
      ordre_priorite_cse: String(r.ordre_priorite_cse || ""),
      mesures_supplementaires_cse: String(r.mesures_supplementaires_cse || ""),
      diff_cse_statut: r.diff_cse_statut || "À faire",
      diff_cse_date: String(r.diff_cse_date || ""),
      diff_spsti_statut: r.diff_spsti_statut || "À faire",
      diff_spsti_date: String(r.diff_spsti_date || ""),
      diff_inspection_statut: r.diff_inspection_statut || "À faire",
      diff_inspection_emplacement: String(r.diff_inspection_emplacement || ""),
      archivage_40ans_statut: r.archivage_40ans_statut || "À faire",
      archivage_40ans_ref: String(r.archivage_40ans_ref || ""),
      signature_lieu: String(r.signature_lieu || ""),
      signature_date: String(r.signature_date || ""),
    });
  }

  const inexByDossier = new Map<string, PapripactInexecution[]>();
  for (const r of iRes.rows) {
    const key = String(r.dossier_id);
    const list = inexByDossier.get(key) || [];
    list.push({
      id: String(r.id),
      ref_action: String(r.ref_action || ""),
      origine: r.origine || "Employeur",
      intitule_mesure: String(r.intitule_mesure || ""),
      motif_non_execution: String(r.motif_non_execution || ""),
      decision: r.decision || "Reportée en N+1",
      nouvelle_echeance: String(r.nouvelle_echeance || ""),
    });
    inexByDossier.set(key, list);
  }

  return dRes.rows.map((r) => {
    const id = String(r.id);
    return {
      id,
      reference_dossier: String(r.reference_dossier || ""),
      statut_dossier: r.statut_dossier || "Brouillon",
      raison_sociale: String(r.raison_sociale || ""),
      siret: String(r.siret || ""),
      etablissement_site: String(r.etablissement_site || ""),
      effectif_moyen_annuel: Number(r.effectif_moyen_annuel) || 0,
      exercice_annee: Number(r.exercice_annee) || 2027,
      duerp_version: String(r.duerp_version || ""),
      duerp_date_maj: String(r.duerp_date_maj || ""),
      employeur_nom: String(r.employeur_nom || ""),
      employeur_fonction: String(r.employeur_fonction || ""),
      pilote_nom: String(r.pilote_nom || ""),
      pilote_fonction: String(r.pilote_fonction || ""),
      intervenants_associes: String(r.intervenants_associes || ""),
      subventions_carsat_fipu: Number(r.subventions_carsat_fipu) || 0,
      notes_internes: String(r.notes_internes || ""),
      est_extrait_blf: r.est_extrait_blf !== false,
      actions: actionsByDossier.get(id) || [],
      cse: cseByDossier.get(id) || createEmptyCse(),
      inexecutions: inexByDossier.get(id) || [],
      created_at: r.created_at ? new Date(r.created_at).toISOString() : new Date().toISOString(),
      updated_at: r.updated_at ? new Date(r.updated_at).toISOString() : new Date().toISOString(),
      version: Number(r.version) || 1,
    };
  });
}

export async function getPapripactDossierById(id: string): Promise<PapripactDossier | null> {
  const all = await listPapripactDossiers();
  return all.find((d) => d.id === id) || null;
}

export async function upsertPapripactDossier(
  dossier: PapripactDossier,
  bumpVersion = true
): Promise<PapripactDossier> {
  const now = new Date().toISOString();
  const normalizedActions = (dossier.actions || []).map((a, idx) => ({
    ...a,
    id: a.id || `act-${Date.now()}-${idx}`,
    ordre: idx + 1,
    code_action: a.code_action || `ACT-${String(idx + 1).padStart(2, "0")}`,
    heures_internes: Number(a.heures_internes) || 0,
    cout_estime_ht: Number(a.cout_estime_ht) || 0,
    cout_realise_ht: Number(a.cout_realise_ht) || 0,
    facteur_gollac: Array.isArray(a.facteur_gollac) ? a.facteur_gollac : [],
  }));

  const normalizedInex = (dossier.inexecutions || []).map((i, idx) => ({
    ...i,
    id: i.id || `inex-${Date.now()}-${idx}`,
  }));

  const saved: PapripactDossier = {
    ...dossier,
    effectif_moyen_annuel: Math.max(0, Math.round(Number(dossier.effectif_moyen_annuel) || 0)),
    exercice_annee: Number(dossier.exercice_annee) || new Date().getFullYear() + 1,
    subventions_carsat_fipu: Math.max(0, Number(dossier.subventions_carsat_fipu) || 0),
    actions: normalizedActions,
    cse: { ...createEmptyCse(), ...(dossier.cse || {}) },
    inexecutions: normalizedInex,
    created_at: dossier.created_at || now,
    updated_at: now,
    version: bumpVersion ? (Number(dossier.version) || 0) + 1 : Number(dossier.version) || 1,
  };

  if (!hasPostgres()) {
    const all = readLocalStore();
    const idx = all.findIndex((d) => d.id === saved.id);
    if (idx >= 0) {
      all[idx] = saved;
    } else {
      all.unshift(saved);
    }
    writeLocalStore(all);
    return saved;
  }

  await ensurePapripactTables();

  await sql`
    INSERT INTO papripact_dossiers (
      id, reference_dossier, statut_dossier, raison_sociale, siret,
      etablissement_site, effectif_moyen_annuel, exercice_annee,
      duerp_version, duerp_date_maj, employeur_nom, employeur_fonction,
      pilote_nom, pilote_fonction, intervenants_associes,
      subventions_carsat_fipu, notes_internes, est_extrait_blf,
      version, created_at, updated_at
    ) VALUES (
      ${saved.id}, ${saved.reference_dossier}, ${saved.statut_dossier},
      ${saved.raison_sociale}, ${saved.siret}, ${saved.etablissement_site},
      ${saved.effectif_moyen_annuel}, ${saved.exercice_annee},
      ${saved.duerp_version}, ${saved.duerp_date_maj},
      ${saved.employeur_nom}, ${saved.employeur_fonction},
      ${saved.pilote_nom}, ${saved.pilote_fonction},
      ${saved.intervenants_associes}, ${saved.subventions_carsat_fipu},
      ${saved.notes_internes}, ${saved.est_extrait_blf},
      ${saved.version}, ${saved.created_at}, ${saved.updated_at}
    )
    ON CONFLICT (id) DO UPDATE SET
      reference_dossier = EXCLUDED.reference_dossier,
      statut_dossier = EXCLUDED.statut_dossier,
      raison_sociale = EXCLUDED.raison_sociale,
      siret = EXCLUDED.siret,
      etablissement_site = EXCLUDED.etablissement_site,
      effectif_moyen_annuel = EXCLUDED.effectif_moyen_annuel,
      exercice_annee = EXCLUDED.exercice_annee,
      duerp_version = EXCLUDED.duerp_version,
      duerp_date_maj = EXCLUDED.duerp_date_maj,
      employeur_nom = EXCLUDED.employeur_nom,
      employeur_fonction = EXCLUDED.employeur_fonction,
      pilote_nom = EXCLUDED.pilote_nom,
      pilote_fonction = EXCLUDED.pilote_fonction,
      intervenants_associes = EXCLUDED.intervenants_associes,
      subventions_carsat_fipu = EXCLUDED.subventions_carsat_fipu,
      notes_internes = EXCLUDED.notes_internes,
      est_extrait_blf = EXCLUDED.est_extrait_blf,
      version = EXCLUDED.version,
      updated_at = EXCLUDED.updated_at
  `;

  // Synchroniser papripact_actions
  await sql`DELETE FROM papripact_actions WHERE dossier_id = ${saved.id}`;
  for (const a of saved.actions) {
    await sql`
      INSERT INTO papripact_actions (
        id, dossier_id, ordre, code_action, categorie_risque, facteur_gollac_json,
        pilier_comes, unite_travail, risque_identifie, cotation_duerp,
        facteur_penibilite_l4161, mesure_prevention, conditions_execution,
        ressources_mobilisees, heures_internes, cout_estime_ht, cout_realise_ht,
        indicateurs_resultat, pilote_action, date_debut, date_echeance,
        statut_action, origine_demande
      ) VALUES (
        ${a.id}, ${saved.id}, ${a.ordre}, ${a.code_action}, ${a.categorie_risque},
        ${JSON.stringify(a.facteur_gollac)}, ${a.pilier_comes}, ${a.unite_travail},
        ${a.risque_identifie}, ${a.cotation_duerp}, ${a.facteur_penibilite_l4161},
        ${a.mesure_prevention}, ${a.conditions_execution}, ${a.ressources_mobilisees},
        ${a.heures_internes}, ${a.cout_estime_ht}, ${a.cout_realise_ht},
        ${a.indicateurs_resultat}, ${a.pilote_action}, ${a.date_debut},
        ${a.date_echeance}, ${a.statut_action}, ${a.origine_demande}
      )
    `;
  }

  // Synchroniser papripact_cse
  const c = saved.cse;
  await sql`
    INSERT INTO papripact_cse (
      dossier_id, date_transmission_cse, date_reunion_cse, reference_pv_cse,
      avis_cse, ordre_priorite_cse, mesures_supplementaires_cse,
      diff_cse_statut, diff_cse_date, diff_spsti_statut, diff_spsti_date,
      diff_inspection_statut, diff_inspection_emplacement,
      archivage_40ans_statut, archivage_40ans_ref, signature_lieu, signature_date
    ) VALUES (
      ${saved.id}, ${c.date_transmission_cse}, ${c.date_reunion_cse}, ${c.reference_pv_cse},
      ${c.avis_cse}, ${c.ordre_priorite_cse}, ${c.mesures_supplementaires_cse},
      ${c.diff_cse_statut}, ${c.diff_cse_date}, ${c.diff_spsti_statut}, ${c.diff_spsti_date},
      ${c.diff_inspection_statut}, ${c.diff_inspection_emplacement},
      ${c.archivage_40ans_statut}, ${c.archivage_40ans_ref}, ${c.signature_lieu}, ${c.signature_date}
    )
    ON CONFLICT (dossier_id) DO UPDATE SET
      date_transmission_cse = EXCLUDED.date_transmission_cse,
      date_reunion_cse = EXCLUDED.date_reunion_cse,
      reference_pv_cse = EXCLUDED.reference_pv_cse,
      avis_cse = EXCLUDED.avis_cse,
      ordre_priorite_cse = EXCLUDED.ordre_priorite_cse,
      mesures_supplementaires_cse = EXCLUDED.mesures_supplementaires_cse,
      diff_cse_statut = EXCLUDED.diff_cse_statut,
      diff_cse_date = EXCLUDED.diff_cse_date,
      diff_spsti_statut = EXCLUDED.diff_spsti_statut,
      diff_spsti_date = EXCLUDED.diff_spsti_date,
      diff_inspection_statut = EXCLUDED.diff_inspection_statut,
      diff_inspection_emplacement = EXCLUDED.diff_inspection_emplacement,
      archivage_40ans_statut = EXCLUDED.archivage_40ans_statut,
      archivage_40ans_ref = EXCLUDED.archivage_40ans_ref,
      signature_lieu = EXCLUDED.signature_lieu,
      signature_date = EXCLUDED.signature_date
  `;

  // Synchroniser papripact_inexecutions
  await sql`DELETE FROM papripact_inexecutions WHERE dossier_id = ${saved.id}`;
  for (const inex of saved.inexecutions) {
    await sql`
      INSERT INTO papripact_inexecutions (
        id, dossier_id, ref_action, origine, intitule_mesure,
        motif_non_execution, decision, nouvelle_echeance
      ) VALUES (
        ${inex.id}, ${saved.id}, ${inex.ref_action}, ${inex.origine},
        ${inex.intitule_mesure}, ${inex.motif_non_execution},
        ${inex.decision}, ${inex.nouvelle_echeance}
      )
    `;
  }

  return saved;
}

export async function deletePapripactDossier(id: string): Promise<boolean> {
  if (!hasPostgres()) {
    const all = readLocalStore().filter((d) => d.id !== id);
    writeLocalStore(all);
    return true;
  }
  await ensurePapripactTables();
  await sql`DELETE FROM papripact_dossiers WHERE id = ${id}`;
  return true;
}
