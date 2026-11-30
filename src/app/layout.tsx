import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { DemoBanner } from "@/components/DemoBanner";
import { business } from "@/data/demo";
import "./globals.css";

const serif = Playfair_Display({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const description =
  "Salão de beleza na Vila Carmosina, Itaquera (Zona Leste de SP). Cortes feminino, masculino e infantil, coloração, escova, progressiva, manicure e maquiagem. Agende online e receba o lembrete no calendário do seu celular.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://studio-laudiceia-santos.vercel.app"),
  title: "Salão de Beleza em Itaquera | Studio Laudiceia Santos",
  description,
  openGraph: {
    title: "Salão de Beleza em Itaquera | Studio Laudiceia Santos",
    description,
    type: "website",
    locale: "pt_BR",
    siteName: business.name,
  },
};

export const viewport: Viewport = { themeColor: "#FCF8F7", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-12 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2">
          Pular para o conteúdo
        </a>
        <DemoBanner />
        {children}
      </body>
    </html>
  );
}
