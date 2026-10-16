import { MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CaseStudySection() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#0f1115] to-[#13151a]">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-display text-4xl md:text-5xl mb-4">
          Real People. <span className="italic text-[#c5a065]">Real Journeys.</span>
        </h2>
        <p className="text-white/40 text-lg mb-12">
          Every customer has a story. We&apos;d love to hear yours.
        </p>

        <div className="bg-[#1a1d23] rounded-3xl p-8 md:p-12 border border-white/5">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#c5a065]/10 flex items-center justify-center mb-6">
            <MessageCircle className="w-8 h-8 text-[#c5a065]" />
          </div>

          <h3 className="font-display text-2xl md:text-3xl mb-4">
            How did AbujaCars help you find the right vehicle?
          </h3>

          <p className="text-white/50 mb-8 max-w-xl mx-auto">
            Your experience matters. Share your journey with us and help others discover the AbujaCars difference.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 bg-[#c5a065] text-[#0f1115] px-6 py-3 rounded-full font-semibold hover:bg-[#d4b47e] transition shadow-lg shadow-[#c5a065]/20"
            >
              Share Your Experience
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/#models"
              className="inline-flex items-center justify-center gap-2 border border-white/10 text-white px-6 py-3 rounded-full hover:bg-white/5 transition"
            >
              Explore Our Cars
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
