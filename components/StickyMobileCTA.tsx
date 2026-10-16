"use client";

import { Phone, MessageCircle } from "lucide-react";
import { config } from "@/lib/config";

export default function StickyMobileCTA() {
  const { phone, whatsapp } = config.contact;

  // Don't render if contact info not configured
  if (!phone && !whatsapp) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#1a1d23] border-t border-white/5 safe-area-inset-bottom">
      <div className="flex">
        {phone && (
          <a
            href={`tel:${phone}`}
            className="flex-1 flex items-center justify-center gap-2 py-4 text-white hover:bg-white/5 transition"
            aria-label="Call AbujaCars"
          >
            <Phone className="w-5 h-5 text-[#c5a065]" />
            <span className="font-medium text-sm">Call</span>
          </a>
        )}
        {whatsapp && (
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-4 text-white hover:bg-white/5 transition border-l border-white/5"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="w-5 h-5 text-[#25D366]" />
            <span className="font-medium text-sm">WhatsApp</span>
          </a>
        )}
      </div>
    </div>
  );
}
