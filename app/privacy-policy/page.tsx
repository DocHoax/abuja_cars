import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | AbujaCars",
  description: "Read AbujaCars' privacy policy. Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="font-display text-4xl md:text-5xl mb-8">Privacy Policy</h1>
      <p className="text-white/40 text-sm mb-12">Last updated: October 2026</p>

      <div className="prose prose-invert prose-lg max-w-none">
        <section className="mb-10">
          <h2 className="font-display text-2xl mb-4 text-white">Introduction</h2>
          <p className="text-white/60 leading-relaxed">
            AbujaCars (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-2xl mb-4 text-white">Information We Collect</h2>
          <p className="text-white/60 leading-relaxed mb-4">
            We may collect information about you in various ways, including:
          </p>
          <h3 className="font-display text-xl mb-3 text-white/80">Personal Information</h3>
          <ul className="list-disc list-inside text-white/60 space-y-2 mb-4">
            <li>Name and contact information (email address, phone number)</li>
            <li>Vehicle inquiry details and preferences</li>
            <li>Communication preferences</li>
            <li>Inspection and appointment requests</li>
          </ul>
          <h3 className="font-display text-xl mb-3 text-white/80">Automatically Collected Information</h3>
          <ul className="list-disc list-inside text-white/60 space-y-2">
            <li>Device and browser information</li>
            <li>IP address and location data</li>
            <li>Pages visited and time spent on our website</li>
            <li>Referring website addresses</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-2xl mb-4 text-white">How We Use Your Information</h2>
          <p className="text-white/60 leading-relaxed mb-4">
            We use the information we collect to:
          </p>
          <ul className="list-disc list-inside text-white/60 space-y-2">
            <li>Respond to your vehicle inquiries and requests</li>
            <li>Schedule inspections and appointments</li>
            <li>Process financing and trade-in inquiries</li>
            <li>Send relevant updates about our services</li>
            <li>Improve our website and customer experience</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-2xl mb-4 text-white">Vehicle Inquiry Information</h2>
          <p className="text-white/60 leading-relaxed">
            When you submit a vehicle inquiry or inspection request, we collect the information you provide to process your request and communicate with you about the vehicle. This information is retained for customer service purposes and to improve our services.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-2xl mb-4 text-white">Analytics and Cookies</h2>
          <p className="text-white/60 leading-relaxed mb-4">
            We use analytics tools to understand how visitors interact with our website. These tools may use cookies and similar technologies to collect anonymous usage data.
          </p>
          <p className="text-white/60 leading-relaxed">
            <strong className="text-white/80">Note:</strong> We do not send personal information, email addresses, phone numbers, or free-text inquiry content to analytics services.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-2xl mb-4 text-white">Third-Party Service Providers</h2>
          <p className="text-white/60 leading-relaxed mb-4">
            We may share your information with trusted third parties who assist us in operating our website and providing services:
          </p>
          <ul className="list-disc list-inside text-white/60 space-y-2">
            <li>Analytics providers (e.g., Google Analytics)</li>
            <li>Communication service providers</li>
            <li>Payment processors (for financing inquiries)</li>
          </ul>
          <p className="text-white/60 leading-relaxed mt-4">
            These providers are obligated to protect your information and may not use it for other purposes.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-2xl mb-4 text-white">Data Retention</h2>
          <p className="text-white/60 leading-relaxed">
            We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required by law. Inquiry data is typically retained for customer service follow-up and business records.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-2xl mb-4 text-white">Security Practices</h2>
          <p className="text-white/60 leading-relaxed">
            We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-2xl mb-4 text-white">Your Privacy Rights</h2>
          <p className="text-white/60 leading-relaxed mb-4">
            Under the Nigeria Data Protection Act and other applicable regulations, you have the right to:
          </p>
          <ul className="list-disc list-inside text-white/60 space-y-2">
            <li>Access your personal information</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Object to processing of your data</li>
            <li>Request data portability</li>
          </ul>
          <p className="text-white/60 leading-relaxed mt-4">
            To exercise these rights, please contact us using the information below.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-2xl mb-4 text-white">Nigeria Data Protection Act Compliance</h2>
          <p className="text-white/60 leading-relaxed">
            We are committed to complying with the Nigeria Data Protection Act and applicable data protection regulations. We process your personal data lawfully, fairly, and transparently for specified, explicit, and legitimate purposes.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-2xl mb-4 text-white">Contact Information</h2>
          <p className="text-white/60 leading-relaxed mb-4">
            For questions about this Privacy Policy or to exercise your privacy rights, please contact us:
          </p>
          <div className="bg-[#1a1d23] rounded-xl p-6 border border-white/5">
            <p className="text-white/60 mb-2"><strong className="text-white">AbujaCars</strong></p>
            <p className="text-white/60 mb-2">Abuja, Federal Capital Territory, Nigeria</p>
            <p className="text-white/60">
              <Link href="/#contact" className="text-[#c5a065] hover:text-white transition">
                Contact us through our website
              </Link>
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-2xl mb-4 text-white">Changes to This Policy</h2>
          <p className="text-white/60 leading-relaxed">
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
          </p>
        </section>

        <div className="bg-[#c5a065]/10 border border-[#c5a065]/20 rounded-xl p-6 mt-12">
          <p className="text-white/60 text-sm">
            <strong className="text-[#c5a065]">Note:</strong> This privacy policy is a working draft. Operational details, contact information, and specific data practices should be reviewed and confirmed by AbujaCars management and legal counsel before publication.
          </p>
        </div>
      </div>
    </div>
  );
}
