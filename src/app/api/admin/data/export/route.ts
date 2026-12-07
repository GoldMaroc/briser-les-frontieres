import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getAdminDbData, verifyAdminSession } from "@/lib/db";

export async function GET(request: Request) {
  try {
    // Sécurité stricte : exiger une session admin authentifiée (cookie HTTP-Only + OTP)
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get("blf_admin_session")?.value;
    const isSessionValid = sessionToken ? await verifyAdminSession(sessionToken) : false;

    if (!isSessionValid) {
      return NextResponse.json(
        { error: "Accès refusé. Authentification administrateur requise." },
        { status: 401 }
      );
    }

    const url = new URL(request.url);
    const type = url.searchParams.get("type") || "contacts";

    const dbData = await getAdminDbData();
    let data: unknown[] = [];

    if (type === "contacts") {
      data = dbData.contacts || [];
    } else if (type === "candidatures") {
      data = dbData.candidatures || [];
    } else if (type === "audits") {
      data = dbData.audits || [];
    } else if (type === "crm_blf") {
      // Export unifié compatible CRM local Briser les Frontières (formulaires + RDV + audits)
      const contacts = (dbData.contacts || []).map((c) => ({
        Source: "Formulaire Site Web",
        Date: c.created_at || "",
        Nom: c.nom || "",
        Prenom: c.prenom || "",
        Organisme: c.adresse || "",
        Email: c.email || "",
        Telephone: c.telephone || "",
        Ville: c.ville || "",
        Pole: c.formuleAccompagnement || c.typeRelation || "Contact Site",
        Notes: c.message || "",
      }));
      const rdvs = (dbData.rendezVous || []).map((r) => ({
        Source: "Agenda 45 min Site Web",
        Date: r.created_at || "",
        Nom: r.nom || "",
        Prenom: r.prenom || "",
        Organisme: r.adresse || "",
        Email: r.email || "",
        Telephone: r.telephone || "",
        Ville: "",
        Pole: r.typeRdv === "presentiel" ? "RDV Présentiel" : "Échange gratuit 45 min",
        Notes: `Créneau: ${r.dateRdv || ""} ${r.timeSlot || ""} — Statut: ${r.statut || ""}`.trim(),
      }));
      data = [...contacts, ...rdvs];
    }

    if (!data || data.length === 0) {
      return new NextResponse("Aucune donnée disponible", { status: 404 });
    }

    // Export CSV UTF-8 avec BOM pour compatibilité parfaite Excel FR / Outlook / CRM local
    const firstRow = data[0] as Record<string, unknown>;
    const keys = Object.keys(firstRow);
    const headerRow = keys.join(";");
    const rows = data.map((obj) => {
      const rec = obj as Record<string, unknown>;
      return keys
        .map((k) => {
          const str = String(rec[k] ?? "").replace(/"/g, '""').replace(/\r?\n/g, " ");
          return `"${str}"`;
        })
        .join(";");
    });

    const csvContent = "\uFEFF" + [headerRow, ...rows].join("\r\n");

    return new NextResponse(csvContent, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="BLF-${type}-export-${new Date().toISOString().split("T")[0]}.csv"`,
        "Cache-Control": "no-store, private",
      },
    });
  } catch (error) {
    console.error("CSV Export error:", error);
    return NextResponse.json({ error: "Failed to export data" }, { status: 500 });
  }
}
