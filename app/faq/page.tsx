import { Metadata } from "next";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | AbujaCars",
  description: "Find answers to common questions about buying cars in Abuja, vehicle inspections, financing, and more at AbujaCars.",
};

export default function FAQPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="font-heading text-4xl md:text-5xl mb-4">Frequently Asked Questions</h1>
        <p className="text-text-secondary text-lg">Find answers to common questions about buying cars in Abuja.</p>
      </div>

      <FAQAccordion />
    </div>
  );
}
