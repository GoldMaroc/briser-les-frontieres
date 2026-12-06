import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CookieBanner from "@/components/layout/CookieBanner";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading-google",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-google",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://briserlesfrontieres.fr"),
  alternates: {
    canonical: "/",
  },
  title: {
    default:
      "Briser les Frontières — Prévention surcharge mentale, RPS & organisation terrain (Reims, Marne, Grand Est)",
    template: "%s | Briser les Frontières",
  },
  description:
    "Mounir Byar intervient en entreprise (PME/ETI 20 à 150 salariés, Reims, Marne, Grand Est) pour réduire la surcharge mentale, prévenir les RPS (DUERP art. L4121-1) et structurer l'organisation opérationnelle par une Intervention Pilote.",
  keywords: [
    "prévention RPS Reims",
    "surcharge mentale entreprise Grand Est",
    "DUERP articles L4121-1 L4121-3",
    "intervention pilote organisation PME",
    "méthode COMES",
    "Grille Score 24",
    "OETH DOETH DSN avril",
    "article D5212-22",
    "absentéisme PME Marne",
    "Mounir Byar",
    "Briser les Frontières",
  ],
  authors: [{ name: "Mounir Byar" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://briserlesfrontieres.fr",
    siteName: "Briser les Frontières",
    title:
      "Briser les Frontières — Réduisez la surcharge mentale et l'absentéisme de vos équipes",
    description:
      "Intervention terrain pour dirigeants, DRH et DAF de PME/ETI (Reims, Marne, Grand Est). Format d'entrée Intervention Pilote, Grille Score 24, conformité DUERP et prise en compte OETH.",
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
    title: "Briser les Frontières — Intervention terrain RPS & organisation PME",
    description:
      "Mounir Byar · Intervention Pilote ½ journée ou 1 journée · Reims, Marne & Grand Est.",
    images: ["/og-briser-les-frontieres.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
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
      className={`${plusJakarta.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#FFFFFF] text-[#0B192C] font-sans selection:bg-[#B88A65]/25 selection:text-[#0B192C]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Briser les Frontières",
              image: "https://briserlesfrontieres.fr/images/mounir-byar-studio.jpg",
              "@id": "https://briserlesfrontieres.fr/#organization",
              url: "https://briserlesfrontieres.fr",
              telephone: "+33615177702",
              email: "contact@briserlesfrontieres.fr",
              taxID: "513852020",
              address: {
                "@type": "PostalAddress",
                streetAddress: "1 Rue Charles Marq",
                addressLocality: "Reims",
                postalCode: "51100",
                addressCountry: "FR",
              },
              areaServed: ["Reims", "Marne", "Grand Est", "France"],
              founder: {
                "@type": "Person",
                name: "Mounir Byar",
                jobTitle: "Fondateur de Briser les Frontières",
              },
              description:
                "Intervention opérationnelle terrain en entreprise (PME/ETI) : réduction de la surcharge mentale, structuration organisationnelle, prévention concrète des RPS et conformité DUERP.",
            }),
          }}
        />
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
