import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyAdminSession } from "@/lib/db";

/**
 * Vérifie strictement la session 2FA HTTP-Only de l'administrateur (blf_admin_session).
 * Retourne `null` si authentifié, ou une réponse HTTP 401 prête à être renvoyée.
 */
export async function requireAdminApiAuth(): Promise<NextResponse | null> {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("blf_admin_session")?.value;
  if (!sessionToken) {
    return NextResponse.json(
      { error: "Accès refusé. Connexion administrateur 2FA requise." },
      { status: 401 }
    );
  }
  const isValid = await verifyAdminSession(sessionToken);
  if (!isValid) {
    return NextResponse.json(
      { error: "Session administrateur invalide ou expirée." },
      { status: 401 }
    );
  }
  return null;
}
