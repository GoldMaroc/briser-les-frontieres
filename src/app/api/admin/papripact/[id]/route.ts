import { NextResponse } from "next/server";
import { requireAdminApiAuth } from "@/lib/adminAuth";
import {
  deletePapripactDossier,
  getPapripactDossierById,
  listPapripactDossiers,
  upsertPapripactDossier,
} from "@/lib/papripactDb";
import type { PapripactDossier } from "@/lib/papripactTypes";

export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

// GET /api/admin/papripact/[id]
export async function GET(_request: Request, context: RouteContext) {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;

  const { id } = await context.params;
  const dossier = await getPapripactDossierById(id);
  if (!dossier) {
    return NextResponse.json({ error: "Dossier PAPRIPACT introuvable." }, { status: 404 });
  }
  return NextResponse.json(
    { success: true, dossier },
    { status: 200, headers: { "Cache-Control": "no-store, private" } }
  );
}

// PUT /api/admin/papripact/[id] — Enregistrement (brouillon auto ou validation versionnée)
export async function PUT(request: Request, context: RouteContext) {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;

  try {
    const { id } = await context.params;
    const body = await request.json();
    const payload = (body.dossier || body) as PapripactDossier;
    const isAutoSave = Boolean(body.autosave);

    if (!payload) {
      return NextResponse.json({ error: "Données de dossier manquantes." }, { status: 400 });
    }

    const saved = await upsertPapripactDossier({ ...payload, id }, !isAutoSave);
    const dossiers = await listPapripactDossiers();
    return NextResponse.json({ success: true, dossier: saved, dossiers });
  } catch (error) {
    console.error("[PAPRIPACT API PUT]", error);
    return NextResponse.json(
      { error: "Erreur lors de l'enregistrement du dossier PAPRIPACT." },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/papripact/[id]
export async function DELETE(_request: Request, context: RouteContext) {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;

  try {
    const { id } = await context.params;
    await deletePapripactDossier(id);
    const dossiers = await listPapripactDossiers();
    return NextResponse.json({ success: true, dossiers });
  } catch (error) {
    console.error("[PAPRIPACT API DELETE]", error);
    return NextResponse.json(
      { error: "Erreur lors de la suppression du dossier PAPRIPACT." },
      { status: 500 }
    );
  }
}
