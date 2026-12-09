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
    default: "Briser les Frontières — Prévention RPS PME/ETI, Télétravail & DUERP | Mounir Byar",
    template: "%s | Briser les Frontières",
  },
  description:
    "Réduisez la surcharge mentale et l'absentéisme en PME/ETI (20 à 250 salariés). Diagnostic terrain sur site et en télétravail (art. L1222-9) selon Gollac, Karasek & UWES. Livrable DUERP sous 48 h · Éligible OETH −30 % HT (art. D5212-22) · Reims, Grand Est & Île-de-France.",
  keywords: [
    "prévention RPS PME ETI",
    "réduction surcharge mentale entreprise",
    "télétravail domicile salariés L1222-9",
    "diagnostic Gollac Karasek UWES",
    "livrable DUERP 48h L4121-1",
    "méthode opérationnelle C.O.M.E.S.",
    "déduction OETH article D5212-22",
    "Reims Grand Est Île-de-France",
    "Mounir Byar",
  ],
  authors: [{ name: "Mounir Byar" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://briserlesfrontieres.fr",
    siteName: "Briser les Frontières",
    title: "Briser les Frontières — Prévention RPS PME/ETI, Télétravail & DUERP (48 h)",
    description:
      "Diagnostic terrain sur site et en télétravail (art. L1222-9) basé sur Gollac, Karasek et UWES pour PME/ETI (20 à 250 salariés). Plan d'actions DUERP sous 48 h · Échange de cadrage gratuit (15 min) · Éligible OETH −30 % HT.",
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
    title: "Briser les Frontières — Prévention RPS PME/ETI, Télétravail & DUERP",
    description:
      "Diagnostic terrain sur site et télétravail (art. L1222-9) · Référentiels Gollac, Karasek & UWES · Livrable DUERP sous 48 h · Éligible OETH −30 % HT · Reims, Grand Est & Île-de-France.",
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
                "Prévention des RPS et réduction de la surcharge mentale pour PME & ETI (20 à 250 salariés) : diagnostic terrain sur site et en télétravail (art. L1222-9) basé sur les référentiels Gollac, Karasek-Johnson et UWES, méthode opérationnelle C.O.M.E.S., livrable DUERP sous 48 h et éligibilité OETH 30 % HT (art. D5212-22) — Reims, Grand Est & Île-de-France.",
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
