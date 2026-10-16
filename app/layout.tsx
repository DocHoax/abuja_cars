import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Car, Instagram, Linkedin, Youtube } from "lucide-react";
import Link from "next/link";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import { JsonLD, generateDealerSchema, generateWebsiteSchema } from "@/components/JsonLD";
import { siteMetadata } from "@/lib/metadata";
import { config } from "@/lib/config";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "600"], variable: "--font-cormorant" });

export const metadata = siteMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="bg-[#0f1115] text-[#f5f0eb] font-sans antialiased selection:bg-[#c5a065]/30">
        <JsonLD data={generateWebsiteSchema()} />
        <JsonLD data={generateDealerSchema()} />

        <header className="sticky top-0 z-50 bg-[#0f1115]/80 backdrop-blur-md border-b border-white/5">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#c5a065] to-[#8a6e3e] flex items-center justify-center shadow-lg shadow-[#c5a065]/20 group-hover:shadow-[#c5a065]/40 transition">
                <Car className="text-white w-5 h-5" />
              </div>
              <span className="font-display text-xl tracking-wide text-white">
                Abuja<span className="text-[#c5a065]">Cars</span>
              </span>
            </Link>
            <nav className="hidden md:flex gap-8 text-sm font-medium tracking-wide text-white/70" aria-label="Main navigation">
              <Link href="/#models" className="hover:text-[#c5a065] transition">Inventory</Link>
              <Link href="/about" className="hover:text-[#c5a065] transition">About</Link>
              <Link href="/faq" className="hover:text-[#c5a065] transition">FAQ</Link>
              <Link href="/#contact" className="hover:text-[#c5a065] transition">Contact</Link>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="border-t border-white/5 bg-[#0f1115] py-12">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <Link href="/" className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#c5a065] to-[#8a6e3e] flex items-center justify-center">
                    <Car className="text-white w-4 h-4" />
                  </div>
                  <span className="font-display text-lg text-white">
                    Abuja<span className="text-[#c5a065]">Cars</span>
                  </span>
                </Link>
                <p className="text-white/40 text-sm">
                  Premium automotive dealership in Abuja, Nigeria.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white mb-4">Quick Links</h3>
                <nav className="flex flex-col gap-2 text-sm">
                  <Link href="/#models" className="text-white/50 hover:text-[#c5a065] transition">Inventory</Link>
                  <Link href="/about" className="text-white/50 hover:text-[#c5a065] transition">About Us</Link>
                  <Link href="/faq" className="text-white/50 hover:text-[#c5a065] transition">FAQ</Link>
                  <Link href="/#contact" className="text-white/50 hover:text-[#c5a065] transition">Contact</Link>
                </nav>
              </div>

              <div>
                <h3 className="font-semibold text-white mb-4">Legal</h3>
                <nav className="flex flex-col gap-2 text-sm">
                  <Link href="/privacy-policy" className="text-white/50 hover:text-[#c5a065] transition">Privacy Policy</Link>
                </nav>
              </div>
            </div>

            <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-xs text-white/30">© 2026 AbujaCars. All rights reserved.</p>
              <div className="flex gap-4">
                {config.social.instagram && (
                  <a href={config.social.instagram} target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-[#c5a065] transition" aria-label="Instagram">
                    <Instagram className="w-5 h-5" />
                  </a>
                )}
                {config.social.linkedin && (
                  <a href={config.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-[#c5a065] transition" aria-label="LinkedIn">
                    <Linkedin className="w-5 h-5" />
                  </a>
                )}
                {config.social.youtube && (
                  <a href={config.social.youtube} target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-[#c5a065] transition" aria-label="YouTube">
                    <Youtube className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </footer>

        <StickyMobileCTA />
      </body>
    </html>
  );
}
