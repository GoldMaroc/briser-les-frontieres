import OpenAI from 'openai';
import { sql } from "@vercel/postgres";

// Instantiate the OpenAI client to use DeepSeek API
const openai = new OpenAI({
  baseURL: 'https://api.deepseek.com',
  apiKey: process.env.DEEPSEEK_API_KEY || "dummy_key_for_build",
});

const COMES_SYSTEM_PROMPT = `Tu es l'assistant éditorial du cabinet "Briser les Frontières" (Mounir BYAR — Reims, Grand Est & France entière).
Ton rôle est de rédiger des correspondances professionnelles et des lettres d'information institutionnelles B2B/RH/QVT.
Positionnement strict (100 % laïque, institutionnel, non clinique et non médical) :
- Pôle 1 — Entreprises (PME / ETI) : Prévention des Risques Psychosociaux (RPS), intégration au DUERP (art. L4121-1 à L4121-3), intervention directe au domicile des salariés en télétravail (art. L1222-9), Méthode propriétaire C.O.M.E.S., Grille Score 24, éligibilité OETH 30 % HT du coût de main-d'œuvre (art. D5212-22 — formulation strictement financière).
- Pôle 2 — Insertion : Accompagnement des demandeurs d'emploi de longue durée en appui des SIAE, Missions Locales, opérateurs emploi et collectivités.
- Pôle 3 — Individuel : Protocole Life-Reset (facturation directe transparente hors dispositif SAP).
- Premier échange de diagnostic : 45 minutes gratuites.
Ton style :
- Sobre, factuel, crédible devant un DRH, un dirigeant de PME/ETI ou un directeur d'organisme d'insertion.
- Basé sur des données sourcées (Observatoire 2026 : DARES, INRS, Malakoff Humanis, Cour des Comptes).
- Aucune référence religieuse, spirituelle ou médicale.
- Format HTML propre prêt à l'envoi par e-mail (balises <p>, <strong>, <br>, <ul>, <li> uniquement, sans Markdown ni balises <html>/<body>).`;

/**
 * Génère un brouillon de newsletter hebdomadaire et le stocke en base de données pour validation.
 */
export async function generateWeeklyNewsletterDraft(theme: string = "Prévention RPS, télétravail et surcharge cognitive") {
  try {
    const response = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: COMES_SYSTEM_PROMPT },
        { 
          role: "user", 
          content: `Rédige une newsletter professionnelle B2B sur le thème suivant : "${theme}". 
L'objectif est d'apporter une valeur analytique concrète à des dirigeants, DRH et responsables d'insertion, et d'inviter le lecteur à réserver un premier échange de diagnostic gratuit de 45 minutes sur https://briserlesfrontieres.fr/#contact. 
Reste concis (max 350 mots), structuré avec des balises HTML propres. 
Termine par "Mounir BYAR — Fondateur de Briser les Frontières".` 
        }
      ],
      temperature: 0.6,
    });

    const content = response.choices[0]?.message?.content || "";
    
    // Create draft in DB
    const id = `draft_${Math.random().toString(36).substr(2, 9)}`;
    const subject = `Briser les Frontières | Veille & Méthode : ${theme}`;
    
    await sql`
      INSERT INTO ai_drafts (id, type, recipient_email, subject, content_html, status)
      VALUES (${id}, 'newsletter', 'ALL_SUBSCRIBERS', ${subject}, ${content}, 'pending')
    `;

    return { success: true, draftId: id };
  } catch (error) {
    console.error("AI Generation Error:", error);
    return { success: false, error };
  }
}

/**
 * Génère une réponse brouillon à un message de contact
 */
export async function generateContactReplyDraft(userEmail: string, userMessage: string) {
  try {
    const response = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: COMES_SYSTEM_PROMPT },
        { 
          role: "user", 
          content: `Un contact (${userEmail}) nous a envoyé ce message via le formulaire du site : "${userMessage}".
Rédige une réponse courtoise, professionnelle et directe. Identifie le pôle concerné (Entreprises RPS/Télétravail/OETH, Insertion longue durée ou Protocole Life-Reset) et propose un premier échange de diagnostic gratuit de 45 minutes (téléphone, visio ou sur site). Format HTML propre.` 
        }
      ],
      temperature: 0.6,
    });

    const content = response.choices[0]?.message?.content || "";
    
    // Create draft in DB
    const id = `draft_${Math.random().toString(36).substr(2, 9)}`;
    const subject = `Re: Votre demande au Cabinet Briser les Frontières`;
    
    await sql`
      INSERT INTO ai_drafts (id, type, recipient_email, subject, content_html, status)
      VALUES (${id}, 'reply', ${userEmail}, ${subject}, ${content}, 'pending')
    `;

    return { success: true, draftId: id };
  } catch (error) {
    console.error("AI Generation Error:", error);
    return { success: false, error };
  }
}
