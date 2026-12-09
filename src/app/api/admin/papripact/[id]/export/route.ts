import { NextResponse } from "next/server";
import { requireAdminApiAuth } from "@/lib/adminAuth";
import { getPapripactDossierById } from "@/lib/papripactDb";
import {
  generatePapripactCsv,
  generatePapripactPdf,
  generatePapripactXlsx,
  generatePapripactXml,
} from "@/lib/papripactExports";
import { buildExportFilename, type PapripactDossier } from "@/lib/papripactTypes";

export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

async function buildExportResponse(
  dossier: PapripactDossier,
  format: string
): Promise<NextResponse> {
  const fmt = format.toLowerCase();

  if (fmt === "csv") {
    const csv = generatePapripactCsv(dossier);
    const filename = buildExportFilename(dossier, "csv");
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
    const xml = generatePapripactXml(dossier);
    const filename = buildExportFilename(dossier, "xml");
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
    const buf = await generatePapripactXlsx(dossier);
    const filename = buildExportFilename(dossier, "xlsx");
    return new NextResponse(new Uint8Array(buf), {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store, private",
      },
    });
  }

  if (fmt === "pdf") {
    const buf = await generatePapripactPdf(dossier);
    const filename = buildExportFilename(dossier, "pdf");
    return new NextResponse(new Uint8Array(buf), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store, private",
      },
    });
  }

  return NextResponse.json(
    { error: "Format d'export invalide. Formats autorisés : pdf, xlsx, csv, xml." },
    { status: 400 }
  );
}

// GET /api/admin/papripact/[id]/export?format=pdf|xlsx|csv|xml
export async function GET(request: Request, context: RouteContext) {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;

  try {
    const { id } = await context.params;
    const url = new URL(request.url);
    const format = url.searchParams.get("format") || "pdf";
    const dossier = await getPapripactDossierById(id);
    if (!dossier) {
      return NextResponse.json({ error: "Dossier PAPRIPACT introuvable." }, { status: 404 });
    }
    return await buildExportResponse(dossier, format);
  } catch (error) {
    console.error("[PAPRIPACT EXPORT GET]", error);
    return NextResponse.json(
      { error: "Erreur lors de la génération de l'export PAPRIPACT." },
      { status: 500 }
    );
  }
}

// POST /api/admin/papripact/[id]/export?format=pdf|xlsx|csv|xml (export direct de l'état courant)
export async function POST(request: Request, context: RouteContext) {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;

  try {
    await context.params;
    const url = new URL(request.url);
    const format = url.searchParams.get("format") || "pdf";
    const body = await request.json();
    const dossier = (body.dossier || body) as PapripactDossier;
    if (!dossier) {
      return NextResponse.json({ error: "Dossier manquant pour l'export." }, { status: 400 });
    }
    return await buildExportResponse(dossier, format);
  } catch (error) {
    console.error("[PAPRIPACT EXPORT POST]", error);
    return NextResponse.json(
      { error: "Erreur lors de la génération de l'export PAPRIPACT." },
      { status: 500 }
    );
  }
}
