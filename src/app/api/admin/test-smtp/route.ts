import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { requireAdminApiAuth } from "@/lib/adminAuth";

export async function GET() {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;
  try {
    const t = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587", 10),
      secure: false,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
      tls: { rejectUnauthorized: false },
    });
    const res = await t.sendMail({
      from: process.env.SMTP_FROM,
      to: "byarmounir@gmail.com",
      subject: "Test SMTP Briser les Frontières",
      text: "Test SMTP réussi depuis l'espace /admin sécurisé 2FA.",
    });
    return NextResponse.json({ success: true, messageId: res.messageId });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Erreur SMTP";
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
