import { sql } from "@vercel/postgres";
import fs from "fs";
import path from "path";
import {
  getPapripactDossierById,
  upsertPapripactDossier,
} from "./papripactDb";
import { createEmptyDossier, type PapripactDossier } from "./papripactTypes";
import type { BlfMissionDossier } from "./blfMissionTypes";

const LOCAL_MISSIONS_FILE = path.join(process.cwd(), ".blf_missions_local_store.json");

function hasPostgres(): boolean {
  return Boolean(process.env.POSTGRES_URL);
}

let missionsSchemaReady = false;

/**
 * Migration idempotente des tables de la Suite Missions & Rapports B2B sur PostgreSQL
 * (ne modifie aucune table existante).
 */
export async function ensureBlfMissionTables(): Promise<void> {
  if (!hasPostgres() || missionsSchemaReady) return;

  await sql`
    CREATE TABLE IF NOT EXISTS blf_entreprises (
      id TEXT PRIMARY KEY,
      mission_id TEXT UNIQUE NOT NULL,
      papripact_dossier_id TEXT NOT NULL DEFAULT '',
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
      note_duerp_json TEXT NOT NULL DEFAULT '{}',
      version INTEGER NOT NULL DEFAULT 1,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS blf_diagnostics_score24 (
      id TEXT PRIMARY KEY,
      mission_id TEXT NOT NULL REFERENCES blf_entreprises(mission_id) ON DELETE CASCADE,
      reference TEXT NOT NULL,
      statut TEXT NOT NULL DEFAULT 'Brouillon',
      type_mesure TEXT NOT NULL DEFAULT 'Initial',
      payload_json TEXT NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS blf_feuilles_route (
      id TEXT PRIMARY KEY,
      mission_id TEXT UNIQUE NOT NULL REFERENCES blf_entreprises(mission_id) ON DELETE CASCADE,
      reference TEXT NOT NULL,
      statut TEXT NOT NULL DEFAULT 'Brouillon',
      payload_json TEXT NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS blf_feuille_route_chantiers (
      id TEXT PRIMARY KEY,
      feuille_route_id TEXT NOT NULL REFERENCES blf_feuilles_route(id) ON DELETE CASCADE,
      mission_id TEXT NOT NULL REFERENCES blf_entreprises(mission_id) ON DELETE CASCADE,
      ordre INTEGER NOT NULL DEFAULT 1,
      payload_json TEXT NOT NULL
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS blf_comptes_rendus_ateliers (
      id TEXT PRIMARY KEY,
      mission_id TEXT NOT NULL REFERENCES blf_entreprises(mission_id) ON DELETE CASCADE,
      reference TEXT NOT NULL,
      statut TEXT NOT NULL DEFAULT 'Brouillon',
      payload_json TEXT NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS blf_accompagnements_individuels (
      id TEXT PRIMARY KEY,
      mission_id TEXT NOT NULL REFERENCES blf_entreprises(mission_id) ON DELETE CASCADE,
      reference TEXT NOT NULL,
      statut TEXT NOT NULL DEFAULT 'Brouillon',
      valide_par_salarie BOOLEAN NOT NULL DEFAULT FALSE,
      payload_json TEXT NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS blf_bilans_impact (
      id TEXT PRIMARY KEY,
      mission_id TEXT UNIQUE NOT NULL REFERENCES blf_entreprises(mission_id) ON DELETE CASCADE,
      reference TEXT NOT NULL,
      statut TEXT NOT NULL DEFAULT 'Brouillon',
      payload_json TEXT NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  missionsSchemaReady = true;
}

function readLocalMissions(): BlfMissionDossier[] {
  try {
    if (fs.existsSync(LOCAL_MISSIONS_FILE)) {
      const raw = fs.readFileSync(LOCAL_MISSIONS_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as BlfMissionDossier[];
    }
  } catch (e) {
    console.error("[BLF MISSIONS LOCAL READ]", e);
  }
  return [];
}

function writeLocalMissions(list: BlfMissionDossier[]): void {
  fs.writeFileSync(LOCAL_MISSIONS_FILE, JSON.stringify(list, null, 2), "utf-8");
}

/**
 * Synchronise la fiche Client unique vers le dossier PAPRIPACT relié
 * (unicité des données client : modifier SIRET / DRH met à jour les 6 rapports + PAPRIPACT).
 */
export async function syncEntrepriseToLinkedPapripact(
  mission: BlfMissionDossier
): Promise<PapripactDossier> {
  const ent = mission.entreprise;
  let pap: PapripactDossier | null = ent.papripact_dossier_id
    ? await getPapripactDossierById(ent.papripact_dossier_id)
    : null;

  if (!pap) {
    pap = createEmptyDossier(1, {
      id: ent.papripact_dossier_id || undefined,
      raison_sociale: ent.raison_sociale,
      siret: ent.siret,
      etablissement_site: ent.etablissement_site,
      effectif_moyen_annuel: ent.effectif_moyen_annuel,
      exercice_annee: ent.exercice_annee,
      duerp_version: ent.duerp_version,
      duerp_date_maj: ent.duerp_date_maj,
      employeur_nom: ent.employeur_nom,
      employeur_fonction: ent.employeur_fonction,
      pilote_nom: ent.pilote_nom,
      pilote_fonction: ent.pilote_fonction,
      intervenants_associes: ent.intervenants_associes,
    });
  } else {
    pap = {
      ...pap,
      raison_sociale: ent.raison_sociale,
      siret: ent.siret,
      etablissement_site: ent.etablissement_site,
      effectif_moyen_annuel: ent.effectif_moyen_annuel,
      exercice_annee: ent.exercice_annee,
      duerp_version: ent.duerp_version,
      duerp_date_maj: ent.duerp_date_maj,
      employeur_nom: ent.employeur_nom,
      employeur_fonction: ent.employeur_fonction,
      pilote_nom: ent.pilote_nom,
      pilote_fonction: ent.pilote_fonction,
      intervenants_associes: ent.intervenants_associes,
    };
  }

  return await upsertPapripactDossier(pap, false);
}

export async function listBlfMissions(): Promise<BlfMissionDossier[]> {
  if (!hasPostgres()) {
    return readLocalMissions().sort((a, b) =>
      (b.updated_at || "").localeCompare(a.updated_at || "")
    );
  }

  await ensureBlfMissionTables();

  const [eRes, dRes, frRes, chRes, atRes, indRes, bilRes] = await Promise.all([
    sql`SELECT * FROM blf_entreprises ORDER BY updated_at DESC`,
    sql`SELECT * FROM blf_diagnostics_score24 ORDER BY updated_at ASC`,
    sql`SELECT * FROM blf_feuilles_route`,
    sql`SELECT * FROM blf_feuille_route_chantiers ORDER BY ordre ASC`,
    sql`SELECT * FROM blf_comptes_rendus_ateliers ORDER BY updated_at ASC`,
    sql`SELECT * FROM blf_accompagnements_individuels ORDER BY updated_at ASC`,
    sql`SELECT * FROM blf_bilans_impact`,
  ]);

  const diagsByM = new Map<string, BlfMissionDossier["diagnostics"]>();
  for (const r of dRes.rows) {
    const mId = String(r.mission_id);
    const list = diagsByM.get(mId) || [];
    list.push(JSON.parse(String(r.payload_json)));
    diagsByM.set(mId, list);
  }

  const chantiersByM = new Map<string, BlfMissionDossier["feuille_route"]["chantiers"]>();
  for (const r of chRes.rows) {
    const mId = String(r.mission_id);
    const list = chantiersByM.get(mId) || [];
    list.push(JSON.parse(String(r.payload_json)));
    chantiersByM.set(mId, list);
  }

  const frByM = new Map<string, BlfMissionDossier["feuille_route"]>();
  for (const r of frRes.rows) {
    const mId = String(r.mission_id);
    const parsed = JSON.parse(String(r.payload_json));
    parsed.chantiers = chantiersByM.get(mId) || parsed.chantiers || [];
    frByM.set(mId, parsed);
  }

  const ateliersByM = new Map<string, BlfMissionDossier["ateliers"]>();
  for (const r of atRes.rows) {
    const mId = String(r.mission_id);
    const list = ateliersByM.get(mId) || [];
    list.push(JSON.parse(String(r.payload_json)));
    ateliersByM.set(mId, list);
  }

  const indByM = new Map<string, BlfMissionDossier["accompagnements"]>();
  for (const r of indRes.rows) {
    const mId = String(r.mission_id);
    const list = indByM.get(mId) || [];
    list.push(JSON.parse(String(r.payload_json)));
    indByM.set(mId, list);
  }

  const bilByM = new Map<string, BlfMissionDossier["bilan_impact"]>();
  for (const r of bilRes.rows) {
    bilByM.set(String(r.mission_id), JSON.parse(String(r.payload_json)));
  }

  return eRes.rows.map((r) => {
    const mId = String(r.mission_id);
    return {
      id: mId,
      entreprise: {
        id: String(r.id),
        papripact_dossier_id: String(r.papripact_dossier_id || ""),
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
        created_at: r.created_at ? new Date(r.created_at).toISOString() : new Date().toISOString(),
        updated_at: r.updated_at ? new Date(r.updated_at).toISOString() : new Date().toISOString(),
      },
      note_duerp: JSON.parse(String(r.note_duerp_json || "{}")),
      diagnostics: diagsByM.get(mId) || [],
      feuille_route: frByM.get(mId)!,
      ateliers: ateliersByM.get(mId) || [],
      accompagnements: indByM.get(mId) || [],
      bilan_impact: bilByM.get(mId)!,
      version: Number(r.version) || 1,
      created_at: r.created_at ? new Date(r.created_at).toISOString() : new Date().toISOString(),
      updated_at: r.updated_at ? new Date(r.updated_at).toISOString() : new Date().toISOString(),
    };
  });
}

export async function getBlfMissionById(id: string): Promise<BlfMissionDossier | null> {
  const all = await listBlfMissions();
  return all.find((m) => m.id === id) || null;
}

export async function upsertBlfMission(
  mission: BlfMissionDossier,
  bumpVersion = true,
  syncPapripact = true
): Promise<{ mission: BlfMissionDossier; papripact: PapripactDossier | null }> {
  const now = new Date().toISOString();
  let linkedPap: PapripactDossier | null = null;

  const working: BlfMissionDossier = {
    ...mission,
    entreprise: {
      ...mission.entreprise,
      updated_at: now,
    },
    version: bumpVersion ? (Number(mission.version) || 0) + 1 : Number(mission.version) || 1,
    created_at: mission.created_at || now,
    updated_at: now,
  };

  if (syncPapripact) {
    linkedPap = await syncEntrepriseToLinkedPapripact(working);
    working.entreprise.papripact_dossier_id = linkedPap.id;
  }

  if (!hasPostgres()) {
    const all = readLocalMissions();
    const idx = all.findIndex((m) => m.id === working.id);
    if (idx >= 0) all[idx] = working;
    else all.unshift(working);
    writeLocalMissions(all);
    return { mission: working, papripact: linkedPap };
  }

  await ensureBlfMissionTables();
  const ent = working.entreprise;

  await sql`
    INSERT INTO blf_entreprises (
      id, mission_id, papripact_dossier_id, raison_sociale, siret, etablissement_site,
      effectif_moyen_annuel, exercice_annee, duerp_version, duerp_date_maj,
      employeur_nom, employeur_fonction, pilote_nom, pilote_fonction,
      intervenants_associes, note_duerp_json, version, created_at, updated_at
    ) VALUES (
      ${ent.id}, ${working.id}, ${ent.papripact_dossier_id}, ${ent.raison_sociale},
      ${ent.siret}, ${ent.etablissement_site}, ${ent.effectif_moyen_annuel},
      ${ent.exercice_annee}, ${ent.duerp_version}, ${ent.duerp_date_maj},
      ${ent.employeur_nom}, ${ent.employeur_fonction}, ${ent.pilote_nom},
      ${ent.pilote_fonction}, ${ent.intervenants_associes},
      ${JSON.stringify(working.note_duerp)}, ${working.version},
      ${working.created_at}, ${working.updated_at}
    )
    ON CONFLICT (mission_id) DO UPDATE SET
      papripact_dossier_id = EXCLUDED.papripact_dossier_id,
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
      note_duerp_json = EXCLUDED.note_duerp_json,
      version = EXCLUDED.version,
      updated_at = EXCLUDED.updated_at
  `;

  // Diagnostics
  await sql`DELETE FROM blf_diagnostics_score24 WHERE mission_id = ${working.id}`;
  for (const d of working.diagnostics || []) {
    await sql`
      INSERT INTO blf_diagnostics_score24 (id, mission_id, reference, statut, type_mesure, payload_json, updated_at)
      VALUES (${d.id}, ${working.id}, ${d.reference}, ${d.statut}, ${d.type_mesure}, ${JSON.stringify(d)}, ${now})
    `;
  }

  // Feuille de route + chantiers
  const fr = working.feuille_route;
  await sql`
    INSERT INTO blf_feuilles_route (id, mission_id, reference, statut, payload_json, updated_at)
    VALUES (${fr.id}, ${working.id}, ${fr.reference}, ${fr.statut}, ${JSON.stringify(fr)}, ${now})
    ON CONFLICT (mission_id) DO UPDATE SET
      reference = EXCLUDED.reference,
      statut = EXCLUDED.statut,
      payload_json = EXCLUDED.payload_json,
      updated_at = EXCLUDED.updated_at
  `;
  await sql`DELETE FROM blf_feuille_route_chantiers WHERE mission_id = ${working.id}`;
  for (let i = 0; i < (fr.chantiers || []).length; i++) {
    const ch = fr.chantiers[i];
    await sql`
      INSERT INTO blf_feuille_route_chantiers (id, feuille_route_id, mission_id, ordre, payload_json)
      VALUES (${ch.id}, ${fr.id}, ${working.id}, ${i + 1}, ${JSON.stringify(ch)})
    `;
  }

  // Ateliers
  await sql`DELETE FROM blf_comptes_rendus_ateliers WHERE mission_id = ${working.id}`;
  for (const at of working.ateliers || []) {
    await sql`
      INSERT INTO blf_comptes_rendus_ateliers (id, mission_id, reference, statut, payload_json, updated_at)
      VALUES (${at.id}, ${working.id}, ${at.reference}, ${at.statut}, ${JSON.stringify(at)}, ${now})
    `;
  }

  // Accompagnements individuels
  await sql`DELETE FROM blf_accompagnements_individuels WHERE mission_id = ${working.id}`;
  for (const ind of working.accompagnements || []) {
    await sql`
      INSERT INTO blf_accompagnements_individuels (id, mission_id, reference, statut, valide_par_salarie, payload_json, updated_at)
      VALUES (${ind.id}, ${working.id}, ${ind.reference}, ${ind.statut}, ${Boolean(ind.valide_par_salarie)}, ${JSON.stringify(ind)}, ${now})
    `;
  }

  // Bilan Impact
  const bil = working.bilan_impact;
  await sql`
    INSERT INTO blf_bilans_impact (id, mission_id, reference, statut, payload_json, updated_at)
    VALUES (${bil.id}, ${working.id}, ${bil.reference}, ${bil.statut}, ${JSON.stringify(bil)}, ${now})
    ON CONFLICT (mission_id) DO UPDATE SET
      reference = EXCLUDED.reference,
      statut = EXCLUDED.statut,
      payload_json = EXCLUDED.payload_json,
      updated_at = EXCLUDED.updated_at
  `;

  return { mission: working, papripact: linkedPap };
}

export async function deleteBlfMission(id: string): Promise<boolean> {
  if (!hasPostgres()) {
    const all = readLocalMissions().filter((m) => m.id !== id);
    writeLocalMissions(all);
    return true;
  }
  await ensureBlfMissionTables();
  await sql`DELETE FROM blf_entreprises WHERE mission_id = ${id}`;
  return true;
}
