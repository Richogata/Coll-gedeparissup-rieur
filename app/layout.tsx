import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import PageTransition from "@/components/PageTransition";
import FloatingApplyButton from "@/components/FloatingApplyButton";
import Loader from "@/components/Loader";
import ParticleBackground from "@/components/ParticleBackground";
import DecorImages from "@/components/DecorImages";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://cdp-togo.vercel.app"),
  title: {
    default: "Collège de Paris Supérieur — Togo",
    template: "%s | CDPS Togo"
  },
  description:
    "École française au Togo (Lomé) : Informatique, Marketing, Finance, Management, Logistique — Bachelor (Bac +3) & Master / MBA (Bac +5).",
  openGraph: {
    title: "Collège de Paris Supérieur — Togo",
    description: "Innovation, employabilité et excellence académique à Lomé.",
    url: "https://cdp-togo.vercel.app",
    siteName: "CDPS Togo",
    images: [{ url: "/images/campus-1.jpg", width: 1200, height: 630 }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Collège de Paris Supérieur — Togo",
    description: "Votre avenir commence ici."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={poppins.className}>
        <Providers>
          <Loader />
          <ParticleBackground />
          <DecorImages />
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <FloatingApplyButton />
          <a
            href="https://wa.me/22893236428"
            target="_blank"
            className="btn-holo fixed bottom-24 right-5 z-50 rounded-full px-4 py-3 text-sm font-semibold text-white"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
