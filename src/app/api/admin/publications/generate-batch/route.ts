import { NextResponse } from "next/server";
import { getGeminiApiKey, setGeminiApiKey } from "@/lib/db";
import { resolveInstagramImage } from "@/lib/social";
import { requireAdminApiAuth } from "@/lib/adminAuth";

export async function POST(request: Request) {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;
  try {
    const { metrics, platforms, category, temperatures, customApiKey } = await request.json();

    if (customApiKey && typeof customApiKey === "string" && customApiKey.trim().length > 10) {
      await setGeminiApiKey(customApiKey.trim());
    }
    
    // Si la tendance d'engagement (data réelle) baisse...
    // Si elle est haute, on "informe" et "fidelise"
    let strategyHint = "";
    if (metrics?.engagementTrend === "down") {
      strategyHint = "L'engagement est en baisse. L'objectif global des posts doit être agressif, clivant, conçu pour re-capter l'attention immédiate (Objectif: communaute et convertir).";
    } else {
      strategyHint = "L'engagement est stable/haut. L'objectif global des posts doit être la consolidation de l'autorité et la fidélisation (Objectif: informer, fideliser).";
    }

    const targetCategory = category
      ? `Concentre les publications sur le thème spécifique : "${category}".`
      : "Varie les thèmes entre prévention des RPS en PME, télétravail au domicile (art. L1222-9), déduction OETH 30 % HT, insertion des demandeurs d'emploi de longue durée, Protocole Life-Reset et données de l'Observatoire 2026.";
    let platformsInstructions = "";
    if (platforms && platforms.length > 0) {
      platformsInstructions = platforms.map((p: string) => {
        const temp = temperatures && temperatures[p] !== undefined ? temperatures[p] : 0.5;
        let tone = "équilibré, professionnel et concret";
        if (temp < 0.4) tone = "très institutionnel, factuel et analytique (cible CODIR / DRH / DAF)";
        if (temp >= 0.8) tone = "incisif, terrain et engageant tout en restant 100 % crédible";
        return `- ${p} : Ton exigé -> ${tone} (Température ciblée: ${temp}). Adapte strictement le format à ce réseau.`;
      }).join("\n   ");
    } else {
      platformsInstructions = "- LinkedIn, X (Twitter), Facebook, Instagram";
    }

    const prompt = `
Tu es le Directeur Éditorial & Stratège Communication B2B de "Briser les Frontières", fondé par Mounir BYAR (Reims — interventions Grand Est & France).
Ta mission : rédiger un plan éditorial professionnel de 12 publications de haute tenue pour Instagram, Facebook, LinkedIn (profil Mounir + Page Briser les Frontières) et X (Twitter).

RÈGLE ABSOLUE DE POSITIONNEMENT :
- Posture 100 % laïque, institutionnelle, organisationnelle et non clinique (ni médecin, ni psychologue).
- ZÉRO référence religieuse, spirituelle ou confessionnelle.
- ZÉRO mention de QAI/CO2, Kosmos Academy, Qualiopi, CESU, SAP -50 %, faux clients, ni mention personnelle "TIH" ou "handicapé" dans la bio.

Voici la tendance d'engagement actuelle : ${strategyHint}
${targetCategory}

══════════════════════════════════════════════════════════════════════════════
LES 3 PÔLES OFFICIELS & FONDATIONS DE BRISER LES FRONTIÈRES :
══════════════════════════════════════════════════════════════════════════════
1. ENTREPRISES (PME / ETI — Dirigeants, DRH, DAF, Managers) :
   - Prévention des Risques Psychosociaux (RPS) et livrable DUERP sous 48 h (art. L4121-1 à L4121-3).
   - Intervention sur site (Intervention Pilote / Grille Score 24) ET au domicile des salariés pour structurer leur poste de télétravail (art. L1222-9).
   - Éligibilité OETH (art. D5212-22) : déduction de 30 % du coût de main-d'œuvre HT pour les entreprises >= 20 ETP (fin de l'écrêtement depuis le 1er janvier 2025, SMIC horaire brut 12,51 € au 1er déc. 2026).

2. INSERTION PROFESSIONNELLE (SIAE, Missions Locales, Opérateurs, Collectivités) :
   - Accompagnement opérationnel des demandeurs d'emploi de longue durée pour lever les freins cognitifs, administratifs et organisationnels qui bloquent le retour à l'emploi.

3. ACCOMPAGNEMENT INDIVIDUEL — PROTOCOLE LIFE-RESET :
   - Restructuration complète de l'organisation personnelle, du poste de travail et de la charge mentale pour dirigeants, indépendants, télétravailleurs et particuliers (facturation directe transparente hors SAP, démarche non clinique).

4. CHIFFRES SOURCÉS 2026 DE L'OBSERVATOIRE BRISER LES FRONTIÈRES (briserlesfrontieres.fr/observatoire) :
   - 53 % des managers ont eu au moins un arrêt maladie en 2025 ; 63,8 % des journées d'absence proviennent de 9,4 % d'arrêts longs (> 60 j) [Malakoff Humanis 2026].
   - 47 secondes : durée moyenne d'attention continue sur un écran avant bascule (vs 2 min 30 en 2004) [Pr Gloria Mark] ; 73 % des cadres interrompus [DARES].
   - 65 % des salariés cachent ou minimisent leur surcharge psychologique ; troubles psy = 1re cause d'arrêts > 30 jours (37,8 %, > 44 % chez les cadres) [Empreinte Humaine / Ipsos BVA ; Malakoff Humanis].
   - Coût du switching : jusqu'à 40 % de temps productif absorbé [APA / Rubinstein, Meyer & Evans].
   - ROI de la prévention : 2,20 € à 4 € par euro investi [AISS / OMS] et -73 jours d'absence grâce à un accompagnement structuré.
   - Porte d'entrée : Échange de diagnostic gratuit de 45 minutes (briserlesfrontieres.fr).

5. STYLE & FORMATS PAR RÉSEAU :
   - Style clair, structuré, factuel, orienté solutions concrètes, digne d'un cabinet de conseil institutionnel.
   - 3 à 5 hashtags sobres maximum sur Instagram/Facebook, 0 à 2 sur LinkedIn/X.
   ${platformsInstructions}

Génère exactement 12 publications équilibrées et retourne UNIQUEMENT un JSON valide respectant cette structure exacte :
{
  "posts": [
    {
      "theme": "Thème précis (ex: Prévention RPS & Télétravail — Art. L1222-9)",
      "titre": "Accroche factuelle et percutante (1 ligne)",
      "objectif": "informer",
      "attente": "Impact recherché chez le lecteur",
      "platforms": ["linkedin_perso"],
      "content": "Texte intégral du post rédigé avec rigueur et clarté."
    }
  ]
}
`;

    const dbKey = await getGeminiApiKey();
    const apiKey = (customApiKey && typeof customApiKey === "string" ? customApiKey.trim() : null) || process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || (typeof dbKey === "string" ? dbKey : null);
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY non configurée. Veuillez renseigner votre clé Gemini pour activer l'IA." },
        { status: 500 }
      );
    }

    let rawJson: string | null = null;
    let lastError: any = null;

    // 1. Priorité absolue : Interactions API officielle (Google AI Studio standard pour Gemini 3)
    const interactionModels = ["gemini-3.1-pro-preview", "gemini-3-flash-preview"];
    for (const model of interactionModels) {
      try {
        const interactionRes = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey
          },
          body: JSON.stringify({
            model: model,
            input: prompt
          })
        });

        if (interactionRes.ok) {
          const interactionData = await interactionRes.json();
          let generatedText = "";
          if (Array.isArray(interactionData.steps)) {
            for (const step of interactionData.steps) {
              if (Array.isArray(step.content)) {
                for (const part of step.content) {
                  if (part.type === "text" && part.text) {
                    generatedText += part.text;
                  }
                }
              }
            }
          }
          if (generatedText && generatedText.trim().length > 10) {
            rawJson = generatedText;
            break;
          }
        } else {
          const errData = await interactionRes.json().catch(() => ({}));
          console.warn(`Interactions API [${model}] échec (${interactionRes.status}):`, errData.error?.message);
          lastError = errData.error?.message || `Interactions API ${model}`;
        }
      } catch (interactionErr: any) {
        console.warn(`Interactions API exception [${model}]:`, interactionErr.message);
        lastError = interactionErr.message;
      }
    }

    // 2. Basculement sur generateContent si l'Interactions API n'a pas répondu
    if (!rawJson) {
      const isDeprecated = (name: string) => 
        name.includes("2.5-pro") || 
        name.includes("1.0") || 
        name.includes("bison") || 
        name.includes("embedding");

      const candidateModels = [
        "gemini-2.0-flash",
        "gemini-1.5-flash",
        "gemini-3.5-flash",
        "gemini-3-flash-preview",
        "gemini-3.1-pro-preview"
      ].filter(m => !isDeprecated(m));

      for (let attempt = 0; attempt < 2; attempt++) {
        for (const model of candidateModels) {
          try {
            const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
            const res = await fetch(geminiUrl, {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                contents: [
                  {
                    role: "user",
                    parts: [{ text: prompt }]
                  }
                ],
                generationConfig: {
                  responseMimeType: "application/json",
                  temperature: 0.7
                }
              })
            });

            const data = await res.json();
            if (res.ok && data.candidates?.[0]?.content?.parts?.[0]?.text) {
              rawJson = data.candidates[0].content.parts[0].text;
              break;
            }

            console.warn(`Modèle ${model} non disponible (${res.status}):`, data.error?.message);
            lastError = data.error?.message || `Erreur modèle ${model}`;
            await new Promise(resolve => setTimeout(resolve, 500));
          } catch (err: any) {
            console.warn(`Exception sur le modèle ${model}:`, err.message);
            lastError = err.message;
          }
        }
        if (rawJson) break;
        await new Promise(resolve => setTimeout(resolve, 1500));
      }
    }

    if (!rawJson) {
      throw new Error(lastError || "Les serveurs Gemini ont une micro-latence temporaire. Veuillez relancer.");
    }

    let posts = [];
    try {
      let cleanJson = rawJson.trim();
      if (cleanJson.startsWith("```json")) {
        cleanJson = cleanJson.slice(7);
      }
      if (cleanJson.startsWith("```")) {
        cleanJson = cleanJson.slice(3);
      }
      if (cleanJson.endsWith("```")) {
        cleanJson = cleanJson.slice(0, -3);
      }
      cleanJson = cleanJson.trim();

      const parsed = JSON.parse(cleanJson);
      const rawPosts = Array.isArray(parsed) ? parsed : (parsed.posts || parsed.publications || Object.values(parsed)[0]);
      if (Array.isArray(rawPosts)) {
        posts = rawPosts.map((p: any) => ({
          ...p,
          image_url: resolveInstagramImage(p.content, p.theme, undefined, p.titre)
        }));
      }
    } catch (e) {
      console.error("Erreur parsing JSON Gemini", rawJson);
      return NextResponse.json({ error: "L'IA a généré un format invalide." }, { status: 500 });
    }

    return NextResponse.json({ success: true, posts });
  } catch (error: any) {
    console.error("Generate batch error:", error);
    return NextResponse.json({ error: error.message || "Erreur serveur" }, { status: 500 });
  }
}
