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
    default: "Briser les Frontières — L'Ingénierie de la Souveraineté Cognitive | Mounir BYAR",
    template: "%s | Briser les Frontières",
  },
  description:
    "Ingénierie de la Souveraineté Cognitive par Mounir BYAR. Méthode propriétaire C.O.M.E.S. B2B/B2G, prévention RPS & DUERP, prise en compte des enjeux OETH pour les entreprises (Art. D5212-22) et Protocole Life-Reset Individuel.",
  keywords: [
    "ingénierie de la souveraineté cognitive",
    "méthode COMES",
    "déduction OETH",
    "DOETH DSN",
    "article D5212-22",
    "prévention RPS",
    "charge cognitive",
    "neuro-ergonomie",
    "burn-out",
    "QVCT",
    "France Travail B2G",
    "protocole Life-Reset",
    "accompagnement individuel Reims",
    "Mounir BYAR",
  ],
  authors: [{ name: "Mounir BYAR" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://briserlesfrontieres.fr",
    siteName: "Briser les Frontières",
    title: "Briser les Frontières — L'Ingénierie de la Souveraineté Cognitive",
    description:
      "La Méthode propriétaire C.O.M.E.S. réduit la surcharge cognitive, prévient l'épuisement professionnel et intègre vos obligations DUERP et enjeux OETH.",
    images: [
      {
        url: "/og-briser-les-frontieres.jpg",
        width: 1200,
        height: 630,
        alt: "Briser les Frontières — L'Ingénierie de la Souveraineté Cognitive",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Briser les Frontières — L'Ingénierie de la Souveraineté Cognitive",
    description:
      "Méthode propriétaire C.O.M.E.S. · Prévention RPS & DUERP · Enjeux OETH Entreprises · Protocole Life-Reset.",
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
                "name": "Mounir BYAR",
                "jobTitle": "Fondateur & Consultant en Ingénierie de la Souveraineté Cognitive",
              },
              "description":
                "Cabinet d'Ingénierie de la Souveraineté Cognitive (B2B, B2G, Particuliers). Méthode C.O.M.E.S., prévention des RPS, déduction OETH 30 % (Art. D5212-22) et Protocole Life-Reset.",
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
