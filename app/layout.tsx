import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteFooter, SiteNav, WhatsAppFloat } from "./components/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://danzalab.com.ar"),
  title: {
    default: "Danza Lab | Artes del movimiento",
    template: "%s | Danza Lab",
  },
  description:
    "Danza Lab conecta laboratorios de danza, salas de ensayo, composición escénica y formación artística en Buenos Aires.",
  icons: {
    icon: "/icon.svg",
  },
  keywords: [
    "Danza Lab",
    "salas de ensayo",
    "laboratorios de danza",
    "composición escénica",
    "artes del movimiento",
    "Buenos Aires",
    "formación en danza",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Danza Lab | Artes del movimiento",
    description:
      "Laboratorios, salas de ensayo y formación artística para explorar y crear desde la danza en Buenos Aires.",
    url: "https://danzalab.com.ar",
    siteName: "Danza Lab",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Danza Lab",
    description:
      "Salas de ensayo, laboratorios de danza y composición escénica en Buenos Aires.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${montserrat.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body>
        <SiteNav />
        {children}
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
