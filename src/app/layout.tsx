import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CookieBanner from "@/components/layout/CookieBanner";

const dmSans = localFont({
  src: [
    {
      path: "../fonts/DMSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/DMSans-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/DMSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

const dmMono = localFont({
  src: [
    {
      path: "../fonts/DMMono-Regular.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://briserlesfrontieres.fr"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Briser les Frontières — Prévention RPS, Organisation & Éligibilité OETH | Mounir Byar",
    template: "%s | Briser les Frontières",
  },
  description:
    "Prévention des RPS (DUERP), ergonomie du télétravail chez les salariés (art. L1222-9), accompagnement des demandeurs d'emploi de longue durée et Protocole Life-Reset. Méthode propriétaire C.O.M.E.S. · Éligibilité OETH 30 % HT (art. D5212-22) · Reims, Grand Est & France.",
  keywords: [
    "prévention RPS PME",
    "télétravail domicile salariés L1222-9",
    "demandeurs d'emploi de longue durée",
    "Protocole Life-Reset",
    "surcharge mentale entreprise",
    "DUERP L4121-1",
    "méthode C.O.M.E.S.",
    "Grille Score 24",
    "déduction OETH article D5212-22",
    "Reims Marne Grand Est",
    "Mounir Byar",
  ],
  authors: [{ name: "Mounir Byar" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://briserlesfrontieres.fr",
    siteName: "Briser les Frontières",
    title: "Briser les Frontières — Prévention RPS, Télétravail, Insertion & Life-Reset",
    description:
      "Prévention des RPS (DUERP), intervention télétravail au domicile des salariés (art. L1222-9), accompagnement des demandeurs d'emploi de longue durée et Protocole Life-Reset (hors SAP). Échange de diagnostic gratuit de 45 min · Éligibilité OETH 30 % HT.",
    images: [
      {
        url: "/og-briser-les-frontieres.jpg",
        width: 1200,
        height: 630,
        alt: "Briser les Frontières — Mounir Byar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Briser les Frontières — Prévention RPS, Télétravail, Insertion & Life-Reset",
    description:
      "Prévention RPS (DUERP), télétravail au domicile (art. L1222-9), demandeurs d'emploi de longue durée et Protocole Life-Reset. Échange de diagnostic gratuit 45 min · OETH 30 % HT.",
    images: ["/og-briser-les-frontieres.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      data-theme="light"
      className={`${dmSans.variable} ${dmMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text-primary)] relative font-sans selection:bg-[#087B53]/20 transition-colors duration-280">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "name": "Briser les Frontières",
              "image": "https://briserlesfrontieres.fr/og-briser-les-frontieres.jpg",
              "@id": "https://briserlesfrontieres.fr/#organization",
              "url": "https://briserlesfrontieres.fr",
              "telephone": "+33615177702",
              "email": "contact@briserlesfrontieres.fr",
              "taxID": "513852020",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "1 Rue Charles Marq",
                "addressLocality": "Reims",
                "postalCode": "51100",
                "addressCountry": "FR",
              },
              "founder": {
                "@type": "Person",
                "name": "Mounir Byar",
                "jobTitle": "Fondateur de Briser les Frontières",
              },
              "description":
                "Prévention des RPS (DUERP art. L4121-1 à L4121-3), intervention télétravail au domicile des salariés (art. L1222-9), accompagnement des demandeurs d'emploi de longue durée et Protocole Life-Reset (facturation directe hors SAP). Méthode propriétaire C.O.M.E.S., Grille Score 24, échange de diagnostic gratuit de 45 min et éligibilité OETH 30 % HT (art. D5212-22) — Reims, Grand Est & France.",
            }),
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
