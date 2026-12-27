import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { lightPalette, platformBrand } from "@destraflow/brand";
import { instagram } from "@/lib/site";
import "./globals.css";
import { VisitTracker } from "@/components/acquisition";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: lightPalette.background,
};

export const metadata: Metadata = {
  metadataBase: new URL(platformBrand.siteUrl),
  robots: { index: true, follow: true },
  icons: { icon: "/icon", apple: "/icon" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={inter.variable}>
      <body className={inter.className}>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-control focus:bg-surface focus:p-3"
        >
          Pular para o conteúdo
        </a>
        <VisitTracker />
        <Header />
        <main id="conteudo" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "@id": `${platformBrand.siteUrl}/#empresa`,
                alternateName: platformBrand.shortName,
                sameAs: [instagram],
                name: platformBrand.name,
                legalName: "Kaique Nogueira Meneses Consultoria em Tecnologia da Informação LTDA",
                taxId: "59.459.911/0001-24",
                url: platformBrand.siteUrl,
                logo: `${platformBrand.siteUrl}/icon`,
                contactPoint: {
                  "@type": "ContactPoint",
                  email: "contato@destraflow.com.br",
                  contactType: "customer service",
                  availableLanguage: "Portuguese",
                },
              },
            ]),
          }}
        />
      </body>
    </html>
  );
}
