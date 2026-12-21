import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://e-bron.az"),
  title: {
    default: "E-Bron — Kişi və qadın salonlarına onlayn rezervasiya",
    template: "%s · E-Bron",
  },
  description:
    "E-Bron ilə yaxınlıqdakı salonları — bərbərxanadan gözəllik salonuna qədər — xəritədə tapın, boş vaxtları görün və saniyələr içində rezervasiya edin. Salonlar üçün onlayn təqvim, CRM və analitika.",
  keywords: ["bərbər", "gözəllik salonu", "rezervasiya", "onlayn növbə", "Bakı", "E-Bron", "e-bron.az"],
  openGraph: {
    type: "website",
    locale: "az_AZ",
    url: "https://e-bron.az",
    siteName: "E-Bron",
    title: "E-Bron — Kişi və qadın salonlarına onlayn rezervasiya",
    description: "Yaxınlıqdakı salonları xəritədə tapın və bir neçə toxunuşla növbə götürün.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f7f4" },
    { media: "(prefers-color-scheme: dark)", color: "#06080d" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="az"
      suppressHydrationWarning
      className={`${inter.variable} ${interTight.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
