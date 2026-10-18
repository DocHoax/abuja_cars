"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "Where is AbujaCars located?",
    answer: "AbujaCars is located in Abuja, Federal Capital Territory, Nigeria. Please contact us for our exact showroom address and visiting hours.",
  },
  {
    question: "Can I inspect a vehicle before purchasing?",
    answer: "Yes, we encourage all customers to inspect vehicles before making a purchase. You can schedule an inspection appointment by contacting our team.",
  },
  {
    question: "Does AbujaCars sell Nigerian-used and foreign-used vehicles?",
    answer: "We offer a selection of quality vehicles. Please browse our inventory or contact us to learn about available options and their specifications.",
  },
  {
    question: "Can I trade in my current car?",
    answer: "Yes, we accept trade-ins. Our team will evaluate your vehicle and provide a fair offer. Contact us to discuss your trade-in options.",
  },
  {
    question: "Are financing options available?",
    answer: "We work with various financing partners to help you find suitable payment options. Contact our team to discuss financing inquiries.",
  },
  {
    question: "How do I schedule a vehicle inspection?",
    answer: "You can schedule an inspection by contacting us through our website, phone, or visiting our showroom. We recommend booking in advance.",
  },
  {
    question: "Can I reserve a vehicle?",
    answer: "Yes, vehicle reservations may be available. Contact our team to discuss reservation terms and conditions for specific vehicles.",
  },
  {
    question: "Are the prices negotiable?",
    answer: "Our pricing reflects the quality and condition of our vehicles. We encourage you to discuss pricing directly with our team.",
  },
  {
    question: "What documents are needed to purchase a vehicle?",
    answer: "Typically, you'll need valid identification, proof of address, and payment documentation. Our team will guide you through the specific requirements.",
  },
  {
    question: "How can I contact AbujaCars?",
    answer: "You can reach us through our website contact form, by phone, or by visiting our showroom. We're available Monday through Saturday to assist you.",
  },
  {
    question: "Does AbujaCars assist with vehicle registration?",
    answer: "We can provide guidance on vehicle registration processes. Contact our team to learn about available assistance options.",
  },
  {
    question: "Can customers outside Abuja make inquiries?",
    answer: "Yes, we welcome inquiries from customers across Nigeria. Contact us to discuss vehicle delivery and transaction options.",
  },
];

function FAQItem({ item, isOpen, onClick }: { item: FAQItem; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-border">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left hover:text-primary transition"
        aria-expanded={isOpen}
      >
        <span className="font-heading font-bold text-base pr-4">{item.question}</span>
        <ChevronDown
          className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 pb-6" : "max-h-0"}`}
      >
        <p className="text-text-secondary leading-relaxed">{item.answer}</p>
      </div>
    </div>
  );
}

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="max-w-3xl mx-auto">
      {faqData.map((item, index) => (
        <FAQItem
          key={index}
          item={item}
          isOpen={openIndex === index}
          onClick={() => setOpenIndex(openIndex === index ? null : index)}
        />
      ))}
    </div>
  );
}
