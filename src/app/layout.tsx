import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono, Sora } from "next/font/google";
import CookieBanner from "@/components/CookieBanner";
import TransitionNotice from "@/components/TransitionNotice";
import GlobalBackground from "@/components/GlobalBackground";
import SkipToMain from "@/components/SkipToMain";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import HashScrollHandler from "@/components/HashScrollHandler";
import WebsiteBot from "@/components/WebsiteBot";
import {
  jsonLdGraph,
  jsonLdScript,
  organizationSchema,
  personSchema,
  websiteSchema,
} from "@/lib/schema";
import "./globals.css";

const dmSans = DM_Sans({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const sora = Sora({
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#060d18",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://lyniqmedia.com"),
  title: {
    default: "LYNIQ — KI-Software & Digitale Produkte für KMU",
    template: "%s | LYNIQ",
  },
  description:
    "KI-Software, individuelle MVPs und Automatisierung für KMU in Deutschland. Datenschutzbewusst entwickelt von Leon Wenke aus Leer/Ostfriesland — deutschlandweit.",
  keywords: [
    "KI Software Agentur Deutschland",
    "Künstliche Intelligenz KMU",
    "AI Voice Agent Deutschland",
    "KI Automatisierung Ostfriesland",
    "Individuelle Software Entwicklung",
    "MVP Entwicklung schnell",
    "Next.js Entwickler Deutschland",
    "DSGVO konforme KI Lösung",
    "Softwareentwicklung Niedersachsen",
    "WhatsApp Automation Agentur",
    "KI Integration Mittelstand",
    "Leon Wenke LYNIQ",
  ],
  authors: [{ name: "Leon Wenke", url: "https://lyniqmedia.com" }],
  creator: "Leon Wenke",
  publisher: "LYNIQ",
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
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "LYNIQ",
    title: "LYNIQ — KI-Software für KMU",
    description:
      "Individuelle KI-Software, MVPs und Automatisierung für KMU. MVP in einer Woche möglich — siehe Case Studies.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "LYNIQ — KI-Software für den Mittelstand",
      },
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "LYNIQ — KI-Software für den Mittelstand",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LYNIQ — KI-Software für KMU",
    description: "Individuelle KI-Software, MVPs und Automatisierung für KMU.",
    images: ["/og-image.png"],
  },
};

const jsonLd = jsonLdGraph([
  organizationSchema(),
  personSchema(),
  websiteSchema(),
]);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${dmSans.variable} ${sora.variable} ${jetbrainsMono.variable} m-0 h-full w-full overflow-x-hidden p-0`}
    >
      <body className="m-0 min-h-[100dvh] w-full overflow-x-hidden p-0">
        <SkipToMain />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
        />
        <GlobalBackground />
        <HashScrollHandler />
        {children}
        <TransitionNotice />
        <WebsiteBot />
        <CookieBanner />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
