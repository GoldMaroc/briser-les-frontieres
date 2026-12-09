import { NextResponse } from "next/server";
import { requireAdminApiAuth } from "@/lib/adminAuth";
import {
  listBlfMissions,
  upsertBlfMission,
} from "@/lib/blfMissionDb";
import {
  buildFullDemoMissionAndPapripact,
  createEmptyMission,
  type BlfEntreprise,
} from "@/lib/blfMissionTypes";
import { listPapripactDossiers, upsertPapripactDossier } from "@/lib/papripactDb";

export const dynamic = "force-dynamic";

// GET /api/admin/missions — Liste complète des dossiers Missions B2B + PAPRIPACT reliés
export async function GET() {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;

  try {
    const [missions, papripactDossiers] = await Promise.all([
      listBlfMissions(),
      listPapripactDossiers(),
    ]);
    return NextResponse.json(
      { success: true, missions, papripactDossiers },
      { status: 200, headers: { "Cache-Control": "no-store, private" } }
    );
  } catch (error) {
    console.error("[MISSIONS API GET]", error);
    return NextResponse.json(
      { error: "Erreur lors du chargement des missions B2B." },
      { status: 500 }
    );
  }
}

// POST /api/admin/missions — Créer une mission ou charger le dossier démo complet (6 rapports)
export async function POST(request: Request) {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;

  try {
    const body = await request.json();
    const existing = await listBlfMissions();
    const nextSeq = existing.length + 1;

    if (body.action === "create_full_demo") {
      const { mission, papripact } = buildFullDemoMissionAndPapripact(nextSeq);
      await upsertPapripactDossier(papripact, false);
      const { mission: savedMission } = await upsertBlfMission(mission, false, false);
      const [missions, papripactDossiers] = await Promise.all([
        listBlfMissions(),
        listPapripactDossiers(),
      ]);
      return NextResponse.json(
        { success: true, mission: savedMission, papripact, missions, papripactDossiers },
        { status: 201 }
      );
    }

    const prefill = (body.entreprise || body) as Partial<BlfEntreprise>;
    const fresh = createEmptyMission(nextSeq, prefill);
    const { mission: savedMission, papripact } = await upsertBlfMission(fresh, false, true);
    const [missions, papripactDossiers] = await Promise.all([
      listBlfMissions(),
      listPapripactDossiers(),
    ]);
    return NextResponse.json(
      { success: true, mission: savedMission, papripact, missions, papripactDossiers },
      { status: 201 }
    );
  } catch (error) {
    console.error("[MISSIONS API POST]", error);
    return NextResponse.json(
      { error: "Erreur lors de la création de la mission B2B." },
      { status: 500 }
    );
  }
}
