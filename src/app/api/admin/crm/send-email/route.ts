import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyAdminSession } from "@/lib/db";
import { getCrmContacts, saveCrmContacts } from "@/lib/crmDb";
import { getTransporter, SMTP_FROM } from "@/lib/mail";

const PRO_SIGNATURE_HTML = `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px; border-top:1px solid #E2E8F0; padding-top:16px; font-family:Calibri, 'Segoe UI', Arial, sans-serif;">
  <tr>
    <td width="92" valign="top" style="width:92px; padding-top:10px;">
      <img src="https://briserlesfrontieres.fr/images/mounir-byar-studio.jpg" alt="Mounir BYAR" width="80" height="108" border="0" style="display:block; width:80px; height:108px; border:2px solid #B88A65;" />
    </td>
    <td valign="top" style="padding-left:14px; padding-top:10px;">
      <div style="font-size:15px; font-weight:bold; color:#0B192C; line-height:1.25;">Mounir BYAR</div>
      <div style="font-size:12px; font-weight:bold; color:#0F5C45; padding-top:2px; padding-bottom:6px;">Fondateur · Briser les Frontières</div>
      <div style="font-size:12px; line-height:1.6; color:#475569;">
        <strong>Tél. :</strong> 06 15 17 77 02<br />
        <strong>Email :</strong> contact@briserlesfrontieres.fr<br />
        <strong>Web :</strong> <a href="https://briserlesfrontieres.fr" style="color:#0F5C45; text-decoration:none;">briserlesfrontieres.fr</a><br />
        <span style="color:#64748B;">1 Rue Charles Marq, 51100 Reims · SIREN 513 852 020</span>
      </div>
    </td>
  </tr>
</table>
`;

// POST /api/admin/crm/send-email — Envoi réel via votre SMTP pro sans passer par Outlook
export async function POST(request: Request) {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("blf_admin_session")?.value;
  const isSessionValid = sessionToken ? await verifyAdminSession(sessionToken) : false;

  if (!isSessionValid) {
    return NextResponse.json({ error: "Accès refusé. Authentification administrateur requise." }, { status: 401 });
  }

  try {
    const { contactId, to, cc, subject, htmlBody, includeSignature, attachBrochure, typeMail } = await request.json();

    if (!to || !subject || !htmlBody) {
      return NextResponse.json({ error: "Destinataire, objet et message requis." }, { status: 400 });
    }

    const transporter = getTransporter();
    if (!transporter) {
      return NextResponse.json(
        { error: "Serveur SMTP pro non configuré sur cet environnement (variables SMTP_HOST / SMTP_USER / SMTP_PASSWORD)." },
        { status: 500 }
      );
    }

    const brochureBlock = attachBrochure
      ? `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F8F7F4" style="margin-top:20px; background-color:#F8F7F4; border:1px solid #B88A65;">
        <tr>
          <td style="padding:16px 18px; font-family:Calibri, 'Segoe UI', Arial, sans-serif;">
            <div style="font-size:11px; font-weight:bold; color:#B88A65; letter-spacing:1.2px; text-transform:uppercase; margin-bottom:4px;">DOCUMENTATION &amp; RENDEZ-VOUS</div>
            <div style="font-size:14px; font-weight:bold; color:#0B192C; margin-bottom:12px;">Brochure de présentation 2026–2027 (6 pages) &amp; échange gratuit 45 min</div>
            <table role="presentation" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td>
                  <a href="https://briserlesfrontieres.fr/downloads/Briser-les-Frontieres-Brochure-2026-2027.pdf" target="_blank" style="text-decoration:none; border:0;">
                    <img src="https://briserlesfrontieres.fr/images/btn-brochure-2027.png" alt="Consulter la Brochure (PDF)" width="235" height="40" border="0" style="display:block; width:235px; height:40px; border:0;" />
                  </a>
                </td>
                <td width="10">&nbsp;</td>
                <td>
                  <a href="https://briserlesfrontieres.fr/#contact" target="_blank" style="text-decoration:none; border:0;">
                    <img src="https://briserlesfrontieres.fr/images/btn-echange-45min.png" alt="Échange gratuit (45 min)" width="215" height="40" border="0" style="display:block; width:215px; height:40px; border:0;" />
                  </a>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>`
      : "";

    const fullHtml = `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8" /></head>
<body bgcolor="#F1F5F9" style="margin:0; padding:20px 12px; background-color:#F1F5F9; font-family:Calibri, 'Segoe UI', Arial, sans-serif; color:#1E293B;">
  <table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF" style="width:600px; max-width:600px; margin:0 auto; background-color:#FFFFFF; border:1px solid #E2E8F0;">
    <tr>
      <td bgcolor="#FFFFFF" style="padding:18px 26px; border-top:5px solid #0B192C; border-bottom:2px solid #B88A65;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td width="46" valign="middle">
              <img src="https://briserlesfrontieres.fr/logo_blf.png" alt="Briser les Frontières" width="40" height="40" border="0" style="display:block; width:40px; height:40px; border-radius:20px; border:1px solid #E5E2DC;" />
            </td>
            <td valign="middle" style="padding-left:10px;">
              <div style="font-size:15px; font-weight:bold; letter-spacing:1.4px; color:#0B192C;">BRISER LES FRONTIÈRES</div>
              <div style="font-size:10px; font-weight:bold; letter-spacing:1px; color:#0F5C45; text-transform:uppercase;">PRÉVENTION RPS · TÉLÉTRAVAIL · INSERTION · LIFE-RESET</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td bgcolor="#FFFFFF" style="padding:26px 28px; font-size:14.5px; line-height:1.65; color:#1E293B;">
        ${htmlBody}
        ${brochureBlock}
        ${includeSignature ? PRO_SIGNATURE_HTML : ""}
      </td>
    </tr>
    <tr>
      <td bgcolor="#F8F7F4" style="padding:12px 28px; border-top:1px solid #E5E2DC; font-size:11px; color:#64748B;">
        BRISER LES FRONTIÈRES — Mounir BYAR · 1 Rue Charles Marq, 51100 Reims · SIREN 513 852 020 · briserlesfrontieres.fr
      </td>
    </tr>
  </table>
</body>
</html>`;

    const plainText = htmlBody
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>|<\/div>|<\/li>/gi, "\n")
      .replace(/<[^>]+>/g, "")
      .replace(/&nbsp;/g, " ")
      .trim();

    await transporter.sendMail({
      from: SMTP_FROM || '"Mounir BYAR — Briser les Frontières" <contact@briserlesfrontieres.fr>',
      replyTo: "contact@briserlesfrontieres.fr",
      to,
      cc: cc || undefined,
      subject,
      text: plainText,
      html: fullHtml,
    });

    // Mise à jour automatique de la fiche contact + historique d'envoi
    let updatedContacts = null;
    if (contactId) {
      const list = await getCrmContacts();
      const idx = list.findIndex((c) => c.id === contactId);
      if (idx >= 0) {
        const today = new Date().toISOString().split("T")[0];
        const nextWeek = new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0];
        const logEntry = {
          id: "MAIL-" + Date.now().toString(36).toUpperCase(),
          date: new Date().toLocaleString("fr-FR"),
          to,
          cc: cc || "",
          subject,
          preview: plainText.slice(0, 160),
        };
        list[idx] = {
          ...list[idx],
          mail_envoye: "Oui",
          date_mail: today,
          type_mail: typeMail || subject.slice(0, 40),
          statut: list[idx].statut === "À contacter" ? "En attente de réponse" : list[idx].statut,
          reponse: list[idx].reponse === "Aucune" ? "En attente" : list[idx].reponse,
          date_relance: list[idx].date_relance || nextWeek,
          emailHistory: [logEntry, ...(list[idx].emailHistory || [])],
        };
        await saveCrmContacts(list);
        updatedContacts = list;
      }
    }

    return NextResponse.json({
      success: true,
      message: `E-mail envoyé avec succès à ${to} depuis votre messagerie pro.`,
      contacts: updatedContacts,
    });
  } catch (error: unknown) {
    console.error("[CRM SEND EMAIL ERROR]", error);
    const msg = error instanceof Error ? error.message : "Erreur d'envoi SMTP.";
    return NextResponse.json({ error: `Échec de l'envoi SMTP : ${msg}` }, { status: 500 });
  }
}
