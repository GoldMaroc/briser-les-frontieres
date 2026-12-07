import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { articleTitle, articleContent } = await request.json();

    if (!articleTitle || !articleContent) {
      return NextResponse.json(
        { error: "Le titre et le contenu de l'article sont requis." },
        { status: 400 }
      );
    }

    const apiKey = process.env.MISTRAL_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "La clé API Mistral n'est pas configurée." },
        { status: 500 }
      );
    }

    const prompt = `
Tu es un directeur éditorial expert en formats courts vidéo B2B/institutionnels (Reels Instagram, Shorts) pour "Briser les Frontières" (Mounir BYAR — Reims, Grand Est & France).
Positionnement 100 % laïque, professionnel et non clinique :
- Prévention des RPS en PME/ETI (DUERP art. L4121-1), intervention au domicile des salariés en télétravail (art. L1222-9), éligibilité OETH 30 % HT (art. D5212-22).
- Accompagnement à l'insertion professionnelle des demandeurs d'emploi de longue durée (SIAE, opérateurs emploi).
- Protocole Life-Reset pour particuliers (hors SAP).
- Méthode propriétaire C.O.M.E.S. et premier échange gratuit de 45 minutes.

Tâche : Transforme l'article ci-dessous en un script vidéo court professionnel, clair et orienté rétention.
Titre de l'article : ${articleTitle}
Extrait de l'article : ${articleContent.substring(0, 3000)}

RÈGLES DU SCRIPT :
1. LE HOOK (0-3s) : Une donnée sourcée 2026 ou un constat terrain frappant pour un dirigeant, un DRH ou un télétravailleur.
2. LE CORPS : 3 points concrets, factuels et immédiatement actionnables.
3. LE CTA : Un appel à l'action sobre ("Échange de diagnostic gratuit de 45 min sur briserlesfrontieres.fr").
4. VISUELS : Propose des prompts d'illustration photographique sobres et institutionnels (bureau ergonomique lumineux, atelier d'équipe, tableau de bord, architecture moderne).

Renvoie OBLIGATOIREMENT un JSON valide structuré exactement comme ceci :
{
  "hook": "Le texte exact à lire pour les 3 premières secondes",
  "visualPromptForHook": "Description du visuel institutionnel pour le Hook",
  "bodyParts": [
    {
      "text": "Le texte exact à lire pour cette partie",
      "visualPrompt": "Description du visuel sobre pour illustrer cette phrase"
    }
  ],
  "cta": "Le texte d'appel à l'action à lire",
  "visualPromptForCta": "Visuel final sobre",
  "hashtags": ["#PreventionRPS", "#Teletravail", "#QVCT", "#BriserLesFrontieres"]
}

IMPORTANT: Ne renvoie QUE du JSON pur, sans markdown autour. Le JSON doit être parsable par JSON.parse().
`;

    const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "mistral-large-latest",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        response_format: { type: "json_object" }
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      console.error("Mistral API Error:", err);
      return NextResponse.json(
        { error: "Erreur de génération avec l'IA." },
        { status: 500 }
      );
    }

    const data = await response.json();
    let content = data.choices[0].message.content;
    
    // Nettoyer les backticks markdown éventuels
    content = content.replace(/```json/g, "").replace(/```/g, "").trim();
    
    const parsedScript = JSON.parse(content);

    return NextResponse.json({ success: true, script: parsedScript });
  } catch (error) {
    console.error("Error generating TikTok script:", error);
    return NextResponse.json(
      { error: "Erreur serveur interne lors de la création du script." },
      { status: 500 }
    );
  }
}
