import { NextResponse } from "next/server";
import { requireAdminApiAuth } from "@/lib/adminAuth";
import { getBlfMissionById } from "@/lib/blfMissionDb";
import {
  generateMissionCsv,
  generateMissionPdf,
  generateMissionXlsx,
  generateMissionXml,
  type MissionReportType,
} from "@/lib/blfMissionExports";
import {
  buildMissionExportFilename,
  type BlfMissionDossier,
} from "@/lib/blfMissionTypes";
import { getPapripactDossierById } from "@/lib/papripactDb";

export const dynamic = "force-dynamic";
type RouteContext = { params: Promise<{ id: string }> };

const REPORT_FILENAME_PREFIX: Record<MissionReportType, string> = {
  diagnostic: "Diagnostic_Score24",
  note_papripact: "Note_DUERP_PAPRIPACT",
  feuille_route: "Feuille_Route_COMES",
  atelier: "CR_Atelier",
  individuel_rh: "Synthese_Individuelle_RH",
  individuel_brouillon: "Brouillon_Relecture_Salarie",
  bilan_impact: "Bilan_Impact_6mois",
  dossier_complet: "Dossier_Complet_Mission",
};

async function handleExport(
  mission: BlfMissionDossier,
  report: MissionReportType,
  format: string,
  itemId?: string,
  compiledSections?: string[]
): Promise<NextResponse> {
  const pap = mission.entreprise.papripact_dossier_id
    ? await getPapripactDossierById(mission.entreprise.papripact_dossier_id)
    : null;
  const prefix = REPORT_FILENAME_PREFIX[report] || "Rapport_B2B";
  const fmt = format.toLowerCase();

  if (fmt === "csv") {
    const csv = generateMissionCsv(mission, report, pap);
    const filename = buildMissionExportFilename(prefix, mission.entreprise.raison_sociale, mission.entreprise.exercice_annee, "csv");
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store, private",
      },
    });
  }

  if (fmt === "xml") {
    const xml = generateMissionXml(mission, pap);
    const filename = buildMissionExportFilename(prefix, mission.entreprise.raison_sociale, mission.entreprise.exercice_annee, "xml");
    return new NextResponse(xml, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store, private",
      },
    });
  }

  if (fmt === "xlsx") {
    const buf = await generateMissionXlsx(mission, report, pap);
    const filename = buildMissionExportFilename(
      report === "dossier_complet" ? "Classeur_Mission" : prefix,
      mission.entreprise.raison_sociale,
      mission.entreprise.exercice_annee,
      "xlsx"
    );
    return new NextResponse(new Uint8Array(buf), {
      status: 200,
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store, private",
      },
    });
  }

  if (fmt === "pdf") {
    try {
      const buf = await generateMissionPdf(mission, report, {
        itemId,
        papripact: pap,
        compiledSections,
      });
      const filename = buildMissionExportFilename(prefix, mission.entreprise.raison_sociale, mission.entreprise.exercice_annee, "pdf");
      return new NextResponse(new Uint8Array(buf), {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${filename}"`,
          "Cache-Control": "no-store, private",
        },
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Erreur PDF";
      if (msg.startsWith("VERROU_SALARIE")) {
        return NextResponse.json(
          { error: msg.replace("VERROU_SALARIE:", "").trim() },
          { status: 403 }
        );
      }
      throw err;
    }
  }

  return NextResponse.json({ error: "Format invalide (pdf, xlsx, csv, xml)." }, { status: 400 });
}

export async function GET(request: Request, context: RouteContext) {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;

  try {
    const { id } = await context.params;
    const url = new URL(request.url);
    const report = (url.searchParams.get("report") || "dossier_complet") as MissionReportType;
    const format = url.searchParams.get("format") || "pdf";
    const itemId = url.searchParams.get("itemId") || undefined;

    const mission = await getBlfMissionById(id);
    if (!mission) {
      return NextResponse.json({ error: "Mission introuvable." }, { status: 404 });
    }
    return await handleExport(mission, report, format, itemId);
  } catch (error) {
    console.error("[MISSIONS EXPORT GET]", error);
    return NextResponse.json({ error: "Erreur lors de l'export." }, { status: 500 });
  }
}

export async function POST(request: Request, context: RouteContext) {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;

  try {
    await context.params;
    const url = new URL(request.url);
    const report = (url.searchParams.get("report") || "dossier_complet") as MissionReportType;
    const format = url.searchParams.get("format") || "pdf";
    const body = await request.json();
    const mission = (body.mission || body) as BlfMissionDossier;
    if (!mission) {
      return NextResponse.json({ error: "Mission manquante." }, { status: 400 });
    }
    return await handleExport(
      mission,
      report,
      format,
      body.itemId || undefined,
      Array.isArray(body.compiledSections) ? body.compiledSections : undefined
    );
  } catch (error) {
    console.error("[MISSIONS EXPORT POST]", error);
    return NextResponse.json({ error: "Erreur lors de l'export." }, { status: 500 });
  }
}
