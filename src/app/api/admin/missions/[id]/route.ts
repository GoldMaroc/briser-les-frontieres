import { NextResponse } from "next/server";
import { requireAdminApiAuth } from "@/lib/adminAuth";
import {
  deleteBlfMission,
  getBlfMissionById,
  listBlfMissions,
  syncEntrepriseToLinkedPapripact,
  upsertBlfMission,
} from "@/lib/blfMissionDb";
import {
  transferPreconisationsToComesAndPapripact,
  type BlfMissionDossier,
} from "@/lib/blfMissionTypes";
import {
  getPapripactDossierById,
  listPapripactDossiers,
  upsertPapripactDossier,
} from "@/lib/papripactDb";

export const dynamic = "force-dynamic";
type RouteContext = { params: Promise<{ id: string }> };

// GET /api/admin/missions/[id]
export async function GET(_request: Request, context: RouteContext) {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;

  const { id } = await context.params;
  const mission = await getBlfMissionById(id);
  if (!mission) {
    return NextResponse.json({ error: "Mission introuvable." }, { status: 404 });
  }
  const papripact = mission.entreprise.papripact_dossier_id
    ? await getPapripactDossierById(mission.entreprise.papripact_dossier_id)
    : null;
  return NextResponse.json(
    { success: true, mission, papripact },
    { status: 200, headers: { "Cache-Control": "no-store, private" } }
  );
}

// PUT /api/admin/missions/[id] — Sauvegarde + synchro PAPRIPACT OU transfert 1-clic Score 24 -> C.O.M.E.S. & PAPRIPACT
export async function PUT(request: Request, context: RouteContext) {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;

  try {
    const { id } = await context.params;
    const body = await request.json();

    if (body.action === "transfer_to_comes_papripact") {
      const payload = (body.mission || (await getBlfMissionById(id))) as BlfMissionDossier | null;
      if (!payload) {
        return NextResponse.json({ error: "Mission introuvable." }, { status: 404 });
      }
      const diag =
        payload.diagnostics.find((d) => d.id === body.diagnosticId) ||
        payload.diagnostics[0];
      if (!diag) {
        return NextResponse.json({ error: "Diagnostic introuvable." }, { status: 404 });
      }

      const linkedPap = await syncEntrepriseToLinkedPapripact(payload);
      const transferred = transferPreconisationsToComesAndPapripact(
        { ...payload, entreprise: { ...payload.entreprise, papripact_dossier_id: linkedPap.id } },
        diag,
        linkedPap
      );

      const savedPap = await upsertPapripactDossier(transferred.papripact, true);
      const { mission: savedMission } = await upsertBlfMission(
        transferred.mission,
        true,
        false
      );
      const [missions, papripactDossiers] = await Promise.all([
        listBlfMissions(),
        listPapripactDossiers(),
      ]);

      return NextResponse.json({
        success: true,
        mission: savedMission,
        papripact: savedPap,
        missions,
        papripactDossiers,
        createdChantiers: transferred.createdChantiers,
        createdPapripactActions: transferred.createdPapripactActions,
      });
    }

    const payload = (body.mission || body) as BlfMissionDossier;
    const isAutoSave = Boolean(body.autosave);
    if (!payload) {
      return NextResponse.json({ error: "Données mission manquantes." }, { status: 400 });
    }

    const { mission: savedMission, papripact } = await upsertBlfMission(
      { ...payload, id },
      !isAutoSave,
      true
    );
    const [missions, papripactDossiers] = await Promise.all([
      listBlfMissions(),
      listPapripactDossiers(),
    ]);
    return NextResponse.json({
      success: true,
      mission: savedMission,
      papripact,
      missions,
      papripactDossiers,
    });
  } catch (error) {
    console.error("[MISSIONS API PUT]", error);
    return NextResponse.json(
      { error: "Erreur lors de l'enregistrement de la mission." },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/missions/[id]
export async function DELETE(_request: Request, context: RouteContext) {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;

  try {
    const { id } = await context.params;
    await deleteBlfMission(id);
    const [missions, papripactDossiers] = await Promise.all([
      listBlfMissions(),
      listPapripactDossiers(),
    ]);
    return NextResponse.json({ success: true, missions, papripactDossiers });
  } catch (error) {
    console.error("[MISSIONS API DELETE]", error);
    return NextResponse.json(
      { error: "Erreur lors de la suppression de la mission." },
      { status: 500 }
    );
  }
}
