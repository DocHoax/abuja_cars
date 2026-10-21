import { Home, Car, Phone, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <div className="w-24 h-24 mx-auto rounded-full bg-[#c5a065]/10 flex items-center justify-center mb-6">
            <Car className="w-12 h-12 text-[#c5a065]" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl mb-4">
            Looks Like You&apos;ve Taken a Wrong Turn.
          </h1>
          <p className="text-white/50 text-lg leading-relaxed">
            The road you&apos;re looking for doesn&apos;t exist, but your perfect car might be just around the corner.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-[#c5a065] text-[#0f1115] px-6 py-3 rounded-full font-semibold hover:bg-[#d4b47e] transition shadow-lg shadow-[#c5a065]/20"
          >
            <Home className="w-4 h-4" />
            Return Home
          </Link>
          <Link
            href="/#models"
            className="inline-flex items-center justify-center gap-2 border border-white/10 text-white px-6 py-3 rounded-full hover:bg-white/5 transition"
          >
            <Car className="w-4 h-4" />
            Browse Inventory
          </Link>
        </div>

        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 text-[#c5a065] hover:text-white transition text-sm font-medium"
        >
          <Phone className="w-4 h-4" />
          Contact Us
        </Link>
      </div>
    </div>
  );
}
