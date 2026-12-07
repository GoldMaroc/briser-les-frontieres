import { sql } from "@vercel/postgres";
import fs from "fs";
import path from "path";
import { CrmContact, INITIAL_CRM_CONTACTS } from "./crmSeed";

const CRM_CONFIG_KEY = "crmContactsList";
const LOCAL_FALLBACK_FILE = path.join(process.cwd(), ".crm_local_store.json");

function hasPostgres(): boolean {
  return Boolean(process.env.POSTGRES_URL);
}

export async function getCrmContacts(): Promise<CrmContact[]> {
  try {
    if (hasPostgres()) {
      await sql`
        CREATE TABLE IF NOT EXISTS admin_config (
          key TEXT PRIMARY KEY,
          value TEXT NOT NULL
        );
      `;
      const { rows } = await sql`SELECT value FROM admin_config WHERE key = ${CRM_CONFIG_KEY}`;
      if (rows.length > 0 && rows[0].value) {
        const parsed = JSON.parse(rows[0].value);
        if (Array.isArray(parsed)) {
          return parsed as CrmContact[];
        }
      }
      // Initialisation au premier appel avec les 57 contacts enrichis
      await saveCrmContacts(INITIAL_CRM_CONTACTS);
      return INITIAL_CRM_CONTACTS;
    }

    // Fallback développement local
    if (fs.existsSync(LOCAL_FALLBACK_FILE)) {
      const raw = fs.readFileSync(LOCAL_FALLBACK_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as CrmContact[];
    }
    return INITIAL_CRM_CONTACTS;
  } catch (error) {
    console.error("[CRM DB] Erreur getCrmContacts:", error);
    return INITIAL_CRM_CONTACTS;
  }
}

export async function saveCrmContacts(list: CrmContact[]): Promise<boolean> {
  try {
    const serialized = JSON.stringify(list);
    if (hasPostgres()) {
      await sql`
        CREATE TABLE IF NOT EXISTS admin_config (
          key TEXT PRIMARY KEY,
          value TEXT NOT NULL
        );
      `;
      await sql`
        INSERT INTO admin_config (key, value)
        VALUES (${CRM_CONFIG_KEY}, ${serialized})
        ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value
      `;
      return true;
    }

    fs.writeFileSync(LOCAL_FALLBACK_FILE, serialized, "utf-8");
    return true;
  } catch (error) {
    console.error("[CRM DB] Erreur saveCrmContacts:", error);
    return false;
  }
}
