import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Car } from "lucide-react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "600"], variable: "--font-cormorant" });

export const metadata = {
  title: "AbujaCars — Premium Automotive Dealership",
  description: "Curated luxury vehicles and concierge service in Abuja.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="bg-[#0f1115] text-[#f5f0eb] font-sans antialiased selection:bg-[#c5a065]/30">
        <header className="sticky top-0 z-50 bg-[#0f1115]/80 backdrop-blur-md border-b border-white/5">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <a href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#c5a065] to-[#8a6e3e] flex items-center justify-center shadow-lg shadow-[#c5a065]/20 group-hover:shadow-[#c5a065]/40 transition">
                <Car className="text-white w-5 h-5" />
              </div>
              <span className="font-display text-xl tracking-wide text-white">
                Abuja<span className="text-[#c5a065]">Cars</span>
              </span>
            </a>
            <nav className="hidden md:flex gap-8 text-sm font-medium tracking-wide text-white/70">
              <a href="#models" className="hover:text-[#c5a065] transition">Models</a>
              <a href="#features" className="hover:text-[#c5a065] transition">Features</a>
              <a href="#contact" className="hover:text-[#c5a065] transition">Contact</a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="border-t border-white/5 bg-[#0f1115] py-8">
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/30">© 2026 AbujaCars. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
