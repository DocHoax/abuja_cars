import { CheckCircle, Home, Car, Phone } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thank You | AbujaCars",
  description: "Your inquiry has been received. Our team will review your request and get back to you.",
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <div className="w-20 h-20 mx-auto rounded-full bg-primary-light flex items-center justify-center mb-6">
            <CheckCircle className="w-10 h-10 text-primary" />
          </div>
          <h1 className="font-heading text-4xl md:text-5xl mb-4">
            Thank You for Reaching Out!
          </h1>
          <p className="text-text-secondary text-lg leading-relaxed mb-4">
            Your inquiry has been received. Our team will review your request and get back to you.
          </p>
          <p className="text-text-muted text-sm">
            We typically respond within 24-48 business hours.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-[3px] font-heading font-bold uppercase text-sm hover:bg-primary-hover transition shadow-card"
          >
            <Home className="w-4 h-4" />
            Return Home
          </Link>
          <Link
            href="/#models"
            className="inline-flex items-center justify-center gap-2 border border-border text-text-primary px-6 py-3 rounded-[3px] font-heading font-bold uppercase text-sm hover:bg-surface-muted transition"
          >
            <Car className="w-4 h-4" />
            Browse More Cars
          </Link>
        </div>

        <div className="pt-8 border-t border-border">
          <p className="text-text-muted text-sm mb-3">Need immediate assistance?</p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-hover transition text-sm font-heading font-bold"
          >
            <Phone className="w-4 h-4" />
            Contact Our Team
          </Link>
        </div>
      </div>
    </div>
  );
}
