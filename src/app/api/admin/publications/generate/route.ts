import { NextResponse } from "next/server";
import { requireAdminApiAuth } from "@/lib/adminAuth";

export async function POST(request: Request) {
  const authErr = await requireAdminApiAuth();
  if (authErr) return authErr;
  try {
    const { theme, objectif, titre, attente } = await request.json();

    if (!theme || !objectif) {
      return NextResponse.json(
        { error: "Thème et objectif sont requis." },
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
Tu es le rédacteur éditorial B2B senior de "Briser les Frontières", fondé par Mounir BYAR (Reims, Grand Est & France).
Positionnement strictement laïc, professionnel, institutionnel et non clinique (ni médecin, ni psychologue, zéro référence religieuse).

Les 3 pôles d'intervention réels de Briser les Frontières :
1. Entreprises (PME / ETI) : Prévention des Risques Psychosociaux (RPS, DUERP art. L4121-1 à L4121-3), réduction de la surcharge mentale, intervention au domicile des salariés en télétravail (art. L1222-9), Méthode propriétaire C.O.M.E.S., Grille Score 24, et éligibilité OETH 30 % du coût de main-d'œuvre HT (art. D5212-22 — formulation financière neutre, jamais de mention personnelle "TIH" ou "handicapé").
2. Insertion professionnelle : accompagnement des demandeurs d'emploi de longue durée en appui des SIAE, opérateurs de l'emploi et collectivités pour lever les freins cognitifs, administratifs et organisationnels.
3. Accompagnement individuel : Protocole Life-Reset (facturation directe transparente hors SAP, démarche non clinique).

Chiffres sourcés 2026 autorisés :
- 53 % des managers ont eu au moins un arrêt maladie en 2025 (Malakoff Humanis 2026).
- 47 secondes d'attention continue sur un écran avant bascule (Pr Gloria Mark, UC Irvine) ; 73 % des cadres interrompus (DARES).
- 65 % des salariés minimisent leur surcharge psychologique (Empreinte Humaine / Ipsos BVA).
- ROI prévention : 2,20 € à 4 € par euro investi (AISS / OMS) et -73 jours d'absence avec accompagnement structuré.

Tâche : Rédige une publication destinée aux réseaux sociaux professionnels (LinkedIn, X / Twitter, Facebook, Instagram).
- Thème / Sujet : ${theme}
- Titre / Angle : ${titre || "Non précisé"}
- Objectif : ${objectif}
- Attente : ${attente || "Apporter une lecture terrain utile aux dirigeants, DRH, DAF et acteurs de l'emploi"}
- Ton : sobre, factuel, crédible, orienté terrain et décision, sans jargon creux et sans aucune référence religieuse ou médicale.
- Conclusion sobre renvoyant si pertinent vers l'échange de diagnostic gratuit de 45 minutes sur briserlesfrontieres.fr.

Rédige uniquement le texte de la publication, sans introduction ni commentaire.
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
    const content = data.choices[0].message.content;

    return NextResponse.json({ success: true, content });
  } catch (error) {
    console.error("Error generating content:", error);
    return NextResponse.json(
      { error: "Erreur serveur interne." },
      { status: 500 }
    );
  }
}
