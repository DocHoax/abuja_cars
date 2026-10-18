import { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { JsonLD, generateBreadcrumbSchema } from "@/components/JsonLD";

export const metadata: Metadata = {
  title: "About AbujaCars | Automotive Dealership in Abuja",
  description: "Learn about AbujaCars, your trusted automotive dealership in Abuja, Nigeria. Committed to quality vehicles and exceptional customer service.",
};

export default function AboutPage() {
  const breadcrumbs = [
    { name: "About", url: "https://abujacars.com/about" },
  ];

  return (
    <>
      <JsonLD data={generateBreadcrumbSchema([{ name: "Home", url: "https://abujacars.com" }, ...breadcrumbs])} />
      <div className="max-w-6xl mx-auto px-6 py-16">
        <Breadcrumbs items={[{ label: "About" }]} />

        <div className="mb-16">
          <h1 className="font-heading text-4xl md:text-5xl mb-6">
            About <span className="text-primary">AbujaCars</span>
          </h1>
          <p className="text-text-secondary text-lg leading-relaxed max-w-3xl">
            AbujaCars is a premium automotive dealership dedicated to providing exceptional vehicles and service to customers in Abuja, Nigeria. We believe in transparency, quality, and building lasting relationships with our clients.
          </p>
        </div>

        <section className="mb-16">
          <h2 className="font-heading text-3xl mb-8">Our Commitment</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-surface rounded-lg p-8 border border-border shadow-card">
              <h3 className="font-heading text-xl mb-4">Quality Vehicles</h3>
              <p className="text-text-secondary leading-relaxed">
                Every vehicle in our inventory is carefully selected and thoroughly inspected. We provide full documentation and service history for transparency.
              </p>
            </div>
            <div className="bg-surface rounded-lg p-8 border border-border shadow-card">
              <h3 className="font-heading text-xl mb-4">Customer Service</h3>
              <p className="text-text-secondary leading-relaxed">
                Our team is dedicated to helping you find the right vehicle. We provide personalized service from initial inquiry to after-sales support.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="font-heading text-3xl mb-8">Meet the AbujaCars Team</h2>
          <div className="bg-surface rounded-lg p-8 border border-border shadow-card">
            <div className="flex items-center justify-center gap-4 py-12">
              <div className="w-24 h-24 rounded-full bg-primary-light flex items-center justify-center">
                <span className="text-4xl">👥</span>
              </div>
            </div>
            <p className="text-center text-text-muted text-sm">
              Team photographs coming soon. We&apos;re a dedicated team committed to helping you find your perfect vehicle.
            </p>
            <p className="text-center text-text-muted/60 text-xs mt-2">
              Note: Real team member photos and information will be added when available.
            </p>
          </div>
        </section>

        <section className="text-center">
          <h2 className="font-heading text-3xl mb-6">Ready to Find Your Perfect Vehicle?</h2>
          <p className="text-text-secondary mb-8 max-w-xl mx-auto">
            Visit our showroom or contact us to explore our inventory and discuss your automotive needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/#models"
              className="inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-[3px] font-heading font-bold uppercase text-sm hover:bg-primary-hover transition shadow-card"
            >
              Browse Inventory
            </a>
            <a
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 border border-border text-text-primary px-6 py-3 rounded-[3px] font-heading font-bold uppercase text-sm hover:bg-surface-muted transition"
            >
              Contact Us
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
