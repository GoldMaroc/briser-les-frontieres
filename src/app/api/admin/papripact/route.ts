import { NextResponse } from "next/server";
import { requireAdminApiAuth } from "@/lib/adminAuth";
import {
  getPapripactDossierById,
  listPapripactDossiers,
  upsertPapripactDossier,
} from "@/lib/papripactDb";
import {
  buildDemoPapripactDossier,
  createEmptyDossier,
  duplicateDossierToNextYear,
  type PapripactDossier,
} from "@/lib/papripactTypes";

export const dynamic = "force-dynamic";

// GET /api/admin/papripact — Liste de tous les dossiers PAPRIPACT (protégé 2FA)
export async function GET() {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;

  try {
    const dossiers = await listPapripactDossiers();
    return NextResponse.json(
      { success: true, dossiers },
      { status: 200, headers: { "Cache-Control": "no-store, private" } }
    );
  } catch (error) {
    console.error("[PAPRIPACT API GET]", error);
    return NextResponse.json(
      { error: "Erreur lors du chargement des dossiers PAPRIPACT." },
      { status: 500 }
    );
  }
}

// POST /api/admin/papripact — Créer un dossier, charger le dossier démo, ou dupliquer vers N+1
export async function POST(request: Request) {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;

  try {
    const body = await request.json();
    const existing = await listPapripactDossiers();
    const nextSeq = existing.length + 1;

    if (body.action === "create_demo") {
      const demo = buildDemoPapripactDossier(nextSeq);
      const saved = await upsertPapripactDossier(demo, false);
      const dossiers = await listPapripactDossiers();
      return NextResponse.json(
        { success: true, dossier: saved, dossiers },
        { status: 201 }
      );
    }

    if (body.action === "duplicate_next_year") {
      const sourceId = String(body.sourceId || "");
      const source = await getPapripactDossierById(sourceId);
      if (!source) {
        return NextResponse.json(
          { error: "Dossier source introuvable pour la duplication N → N+1." },
          { status: 404 }
        );
      }
      const duplicated = duplicateDossierToNextYear(source, nextSeq);
      const saved = await upsertPapripactDossier(duplicated, false);
      const dossiers = await listPapripactDossiers();
      return NextResponse.json(
        { success: true, dossier: saved, dossiers },
        { status: 201 }
      );
    }

    const payload = (body.dossier || body) as Partial<PapripactDossier>;
    const fresh = createEmptyDossier(nextSeq, payload);
    const saved = await upsertPapripactDossier(fresh, false);
    const dossiers = await listPapripactDossiers();
    return NextResponse.json(
      { success: true, dossier: saved, dossiers },
      { status: 201 }
    );
  } catch (error) {
    console.error("[PAPRIPACT API POST]", error);
    return NextResponse.json(
      { error: "Erreur lors de la création du dossier PAPRIPACT." },
      { status: 500 }
    );
  }
}
