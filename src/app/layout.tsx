import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans, Fredoka } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { store } from "@/data/catalog";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${store.name} | ${store.tagline}`,
  description: store.description,
  openGraph: {
    title: `${store.name} | ${store.tagline}`,
    description: store.description,
    images: ["/images/hero-criancas-colorindo-1448w.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

// Esconde os elementos animados antes da primeira pintura (evita "piscar").
// Se o GSAP não carregar em 3 s, mostra tudo normalmente.
const motionBootScript = `(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('js')},3000)})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${plusJakartaSans.variable} ${fredoka.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      {/* suppressHydrationWarning: extensões (Grammarly, ColorZilla...) alteram o <body>. */}
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[#FFFBF5] text-[#1C1917] antialiased selection:bg-[#F26B5B]/20 selection:text-[#1C1917]"
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
