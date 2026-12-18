import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono, Sora } from "next/font/google";
import CookieBanner from "@/components/CookieBanner";
import GlobalBackground from "@/components/GlobalBackground";
import SkipToMain from "@/components/SkipToMain";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import HashScrollHandler from "@/components/HashScrollHandler";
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
    default: "LYNIQ — AI Venture Studio aus Ostfriesland",
    template: "%s | LYNIQ",
  },
  description:
    "LYNIQ wird zum AI Venture Studio: Wir bauen eigene, KI-native Unternehmen für echte Probleme im Mittelstand.",
  authors: [{ name: "Leon Wenke", url: "https://lyniqmedia.com" }],
  creator: "Leon Wenke",
  publisher: "LYNIQ",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "LYNIQ",
    title: "LYNIQ — AI Venture Studio",
    description:
      "LYNIQ wird zum AI Venture Studio: eigene, KI-native Unternehmen für den Mittelstand.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "LYNIQ — AI Venture Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LYNIQ — AI Venture Studio",
    description:
      "LYNIQ wird zum AI Venture Studio: eigene, KI-native Unternehmen für den Mittelstand.",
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
        <CookieBanner />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
