import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | AbujaCars",
  description: "Read AbujaCars' privacy policy. Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="font-heading text-4xl md:text-5xl mb-8">Privacy Policy</h1>
      <p className="text-text-muted text-sm mb-12">Last updated: October 2026</p>

      <div className="prose prose-lg max-w-none">
        <section className="mb-10">
          <h2 className="font-heading text-2xl mb-4">Introduction</h2>
          <p className="text-text-secondary leading-relaxed">
            AbujaCars (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-heading text-2xl mb-4">Information We Collect</h2>
          <p className="text-text-secondary leading-relaxed mb-4">
            We may collect information about you in various ways, including:
          </p>
          <h3 className="font-heading text-xl mb-3 text-text-primary">Personal Information</h3>
          <ul className="list-disc list-inside text-text-secondary space-y-2 mb-4">
            <li>Name and contact information (email address, phone number)</li>
            <li>Vehicle inquiry details and preferences</li>
            <li>Communication preferences</li>
            <li>Inspection and appointment requests</li>
          </ul>
          <h3 className="font-heading text-xl mb-3 text-text-primary">Automatically Collected Information</h3>
          <ul className="list-disc list-inside text-text-secondary space-y-2">
            <li>Device and browser information</li>
            <li>IP address and location data</li>
            <li>Pages visited and time spent on our website</li>
            <li>Referring website addresses</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-heading text-2xl mb-4">How We Use Your Information</h2>
          <p className="text-text-secondary leading-relaxed mb-4">
            We use the information we collect to:
          </p>
          <ul className="list-disc list-inside text-text-secondary space-y-2">
            <li>Respond to your vehicle inquiries and requests</li>
            <li>Schedule inspections and appointments</li>
            <li>Process financing and trade-in inquiries</li>
            <li>Send relevant updates about our services</li>
            <li>Improve our website and customer experience</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-heading text-2xl mb-4">Analytics and Cookies</h2>
          <p className="text-text-secondary leading-relaxed mb-4">
            We use analytics tools to understand how visitors interact with our website. These tools may use cookies and similar technologies to collect anonymous usage data.
          </p>
          <p className="text-text-secondary leading-relaxed">
            <strong className="text-text-primary">Note:</strong> We do not send personal information, email addresses, phone numbers, or free-text inquiry content to analytics services.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-heading text-2xl mb-4">Contact Information</h2>
          <p className="text-text-secondary leading-relaxed mb-4">
            For questions about this Privacy Policy, please contact us:
          </p>
          <div className="bg-surface rounded-lg p-6 border border-border shadow-card">
            <p className="text-text-secondary mb-2"><strong className="text-text-primary">AbujaCars</strong></p>
            <p className="text-text-secondary mb-2">Abuja, Federal Capital Territory, Nigeria</p>
            <p className="text-text-secondary">
              <Link href="/#contact" className="text-primary hover:text-primary-hover transition">
                Contact us through our website
              </Link>
            </p>
          </div>
        </section>

        <div className="bg-primary-light border border-primary/20 rounded-lg p-6 mt-12">
          <p className="text-text-secondary text-sm">
            <strong className="text-primary">Note:</strong> This privacy policy is a working draft. Operational details, contact information, and specific data practices should be reviewed and confirmed by AbujaCars management and legal counsel before publication.
          </p>
        </div>
      </div>
    </div>
  );
}
