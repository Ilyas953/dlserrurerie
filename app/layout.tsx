import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL = "https://dgelagage95.fr";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "DL Serrurerie – Serrurier Dépannage à Suresnes 24h/24 7j/7",
    template: "%s | DL Serrurerie",
  },
  description:
    "Votre artisan serrurier de confiance à Suresnes (92150). Ouverture de porte claquée, changement de serrure, dépannage d'urgence 24h/24 7j/7 dans les Hauts-de-Seine.",
  keywords: [
    "serrurier Suresnes",
    "serrurier dépannage 92",
    "ouverture de porte Suresnes",
    "changement de serrure 92150",
    "serrurier urgence Hauts-de-Seine",
    "DL Serrurerie",
    "serrurier 24h/24 7j/7",
    "dépannage serrurerie Suresnes",
  ],
  authors: [{ name: "Berkaine Dilan" }],
  creator: "DL Serrurerie",
  publisher: "DL Serrurerie",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: BASE_URL,
    siteName: "DL Serrurerie",
    title: "DL Serrurerie – Serrurier Dépannage à Suresnes 24h/24 7j/7",
    description:
      "Votre artisan serrurier de confiance à Suresnes (92150). Ouverture de porte claquée, changement de serrure, dépannage d'urgence 24h/24 7j/7.",
    images: [
      {
        url: "/imagehero.jpeg",
        width: 1200,
        height: 630,
        alt: "DL Serrurerie – Serrurier dépannage à Suresnes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DL Serrurerie – Serrurier Dépannage à Suresnes 24h/24 7j/7",
    description:
      "Votre artisan serrurier de confiance à Suresnes (92150). Ouverture de porte claquée, changement de serrure, dépannage d'urgence 24h/24 7j/7.",
    images: ["/imagehero.jpeg"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
