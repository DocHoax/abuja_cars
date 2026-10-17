import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import { JsonLD, generateDealerSchema, generateWebsiteSchema } from "@/components/JsonLD";
import { siteMetadata } from "@/lib/metadata";
import { config } from "@/lib/config";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400","500","600","700","800"], variable: "--font-montserrat" });

export const metadata = siteMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="bg-background text-text-primary font-body antialiased selection:bg-primary/15">
        <JsonLD data={generateWebsiteSchema()} />
        <JsonLD data={generateDealerSchema()} />

        {/* Utility Bar */}
        <div className="h-8 bg-background-dark text-white flex items-center justify-between px-10 text-[11px] tracking-[0.3px] font-navigation font-bold uppercase">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5"><i className="fa-solid fa-location-dot text-[10px]"></i> Abuja, FCT</span>
            <span className="hidden sm:inline text-[10px] text-white/40">|</span>
            <span className="hidden sm:inline">+234 800 123 4567</span>
          </div>
          <div className="flex items-center gap-5 text-[11px]">
            <span className="hidden md:inline">Sales: Mon — Sat 9AM — 6PM</span>
            <span className="hidden md:inline">Service: Mon — Fri 8AM — 5PM</span>
            <span className="flex gap-3 ml-2">
              <a href="#" aria-label="Instagram" className="hover:text-primary transition"><i className="fa-brands fa-instagram text-[10px]"></i></a>
              <a href="#" aria-label="LinkedIn" className="hover:text-primary transition"><i className="fa-brands fa-linkedin-in text-[10px]"></i></a>
              <a href="#" aria-label="YouTube" className="hover:text-primary transition"><i className="fa-brands fa-youtube text-[10px]"></i></a>
            </span>
          </div>
        </div>

        {/* Main Header */}
        <header className="sticky top-0 z-50 h-[86px] bg-white/95 backdrop-blur-md border-b border-border/50 shadow-navigation flex items-center justify-between px-10">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-none bg-gradient-to-br from-primary to-[#8a1f24] flex items-center justify-center shadow-md shadow-primary/20 group-hover:shadow-primary/40 transition">
              <i className="fa-solid fa-car-side text-white text-sm"></i>
            </div>
            <span className="font-heading text-xl tracking-[0.3px] text-text-primary">
              Abuja<span className="text-primary">Cars</span>
            </span>
          </Link>

          <nav className="hidden md:flex gap-7 text-[12px] font-heading font-bold uppercase tracking-[0.3px] text-text-primary" aria-label="Main navigation">
            <Link href="/#models" className="hover:text-primary transition relative group">Inventory <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-primary transition-all duration-200 group-hover:w-full"></span></Link>
            <Link href="/about" className="hover:text-primary transition relative group">About <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-primary transition-all duration-200 group-hover:w-full"></span></Link>
            <Link href="/faq" className="hover:text-primary transition relative group">FAQ <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-primary transition-all duration-200 group-hover:w-full"></span></Link>
            <Link href="/#contact" className="hover:text-primary transition relative group">Contact <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-primary transition-all duration-200 group-hover:w-full"></span></Link>
          </nav>

          <a href="#contact" className="hidden sm:inline-flex items-center bg-primary text-white px-5 py-3 rounded-[3px] text-[11px] font-heading font-bold uppercase tracking-[0.8px] hover:bg-primary-hover transition shadow-md shadow-primary/20">
            Book Consultation
          </a>
        </header>

        <main>{children}</main>

        {/* Footer */}
        <footer className="bg-background-dark text-white pt-[50px]">
          <div className="max-w-[1320px] mx-auto px-10 grid md:grid-cols-4 gap-[45px] pb-[50px]">
            <div>
              <Link href="/" className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-none bg-gradient-to-br from-primary to-[#8a1f24] flex items-center justify-center">
                  <i className="fa-solid fa-car-side text-white text-xs"></i>
                </div>
                <span className="font-heading text-lg tracking-[0.3px] text-white">
                  Abuja<span className="text-primary">Cars</span>
                </span>
              </Link>
              <p className="text-white/50 text-[12px] leading-relaxed">Premium automotive dealership in Abuja, Nigeria. Curated luxury vehicles, bespoke financing, and white-glove service.</p>
            </div>
            <div className="border-l border-divider/60 md:pl-8">
              <h3 className="text-[13px] font-heading font-extrabold uppercase tracking-[0.8px] mb-[20px]">Quick Links</h3>
              <nav className="flex flex-col gap-2 text-[12px] leading-2 text-white/50">
                <Link href="/#models" className="hover:text-primary transition">Inventory</Link>
                <Link href="/about" className="hover:text-primary transition">About Us</Link>
                <Link href="/faq" className="hover:text-primary transition">FAQ</Link>
                <Link href="/#contact" className="hover:text-primary transition">Contact</Link>
              </nav>
            </div>
            <div className="border-l border-divider/60 md:pl-8">
              <h3 className="text-[13px] font-heading font-extrabold uppercase tracking-[0.8px] mb-[20px]">Customer Care</h3>
              <nav className="flex flex-col gap-2 text-[12px] leading-2 text-white/50">
                <Link href="/privacy-policy" className="hover:text-primary transition">Privacy Policy</Link>
                <Link href="/thank-you" className="hover:text-primary transition">Thank You</Link>
                <a href="#" className="hover:text-primary transition">Service Center</a>
                <a href="#" className="hover:text-primary transition">Financing</a>
              </nav>
            </div>
            <div className="border-l border-divider/60 md:pl-8">
              <h3 className="text-[13px] font-heading font-extrabold uppercase tracking-[0.8px] mb-[20px]">Opening Hours</h3>
              <div className="text-[12px] text-white/50 leading-2 space-y-1">
                <p><span className="text-white/30">Mon — Fri:</span> 9:00 AM — 6:00 PM</p>
                <p><span className="text-white/30">Saturday:</span> 10:00 AM — 4:00 PM</p>
                <p><span className="text-white/30">Sunday:</span> Closed</p>
              </div>
            </div>
          </div>

          <div className="max-w-[1320px] mx-auto px-10 border-t border-divider/60 pt-[18px] pb-[18px] flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-white/30">
            <p>© 2026 AbujaCars. All rights reserved.</p>
            <div className="flex gap-[15px] text-[17px] text-white hover:text-primary transition">
              <a href="#" aria-label="Instagram" className="hover:text-primary transition"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" aria-label="LinkedIn" className="hover:text-primary transition"><i className="fa-brands fa-linkedin-in"></i></a>
              <a href="#" aria-label="YouTube" className="hover:text-primary transition"><i className="fa-brands fa-youtube"></i></a>
            </div>
          </div>
        </footer>

        <StickyMobileCTA />
      </body>
    </html>
  );
}
