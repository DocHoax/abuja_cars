import { ArrowRight, ShieldCheck, Users, Truck } from "lucide-react";

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0f1115] via-[#13151a] to-[#1a1d23]">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="none">
            <defs>
              <linearGradient id="mesh" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#c5a065" />
                <stop offset="100%" stopColor="#0f1115" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 400 Q200 200 400 400 T800 400 T1200 400 T1440 400 L1440 800 L0 800 Z" fill="url(#mesh)" />
          </svg>
        </div>
        <div className="relative max-w-6xl mx-auto px-6 py-28 md:py-40 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#c5a065] text-sm font-semibold tracking-[0.2em] uppercase mb-4">Premium Dealership — Abuja</p>
            <h1 className="font-display text-5xl md:text-7xl leading-[1.05] mb-6">
              Drive <span className="italic text-[#c5a065]">Excellence</span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed mb-8 max-w-md">
              Curated luxury vehicles, bespoke financing, and a showroom experience designed for the discerning driver.
            </p>
            <div className="flex gap-4">
              <a href="#models" className="inline-flex items-center gap-2 bg-[#c5a065] text-[#0f1115] px-6 py-3 rounded-full font-semibold hover:bg-[#d4b47e] transition shadow-lg shadow-[#c5a065]/20">
                Browse Models <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 border border-white/10 text-white px-6 py-3 rounded-full hover:bg-white/5 transition">
                Book Consultation
              </a>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c5b33ce6?q=80&w=1600&auto=format&fit=crop"
              alt="Luxury car"
              className="rounded-3xl shadow-2xl shadow-black/50 ring-1 ring-white/10 w-full object-cover h-[420px] md:h-[480px]"
            />
            <div className="absolute -bottom-6 -left-6 bg-[#1a1d23] border border-white/5 rounded-2xl p-5 shadow-2xl shadow-black/40">
              <p className="text-xs text-white/40 uppercase tracking-wider">Starting Price</p>
              <p className="text-2xl font-display text-[#c5a065]">$124,000</p>
            </div>
          </div>
        </div>
      </section>

      <section id="models" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl mb-3">Selected <span className="italic text-[#c5a065]">Inventory</span></h2>
          <p className="text-white/40">Hand-picked vehicles with full provenance.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Aurum S-Class", label: "Luxury Sedan", desc: "V8 twin-turbo, handcrafted interior, adaptive air suspension.", img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b7ad?q=80&w=800&auto=format&fit=crop" },
            { title: "Vantage GT", label: "Grand Tourer", desc: "Carbon-composite chassis, 720 hp V12, bespoke leather.", img: "https://images.unsplash.com/photo-1549399542-7e3f8b7471b2?q=80&w=800&auto=format&fit=crop" },
            { title: "Summit X", label: "Luxury SUV", desc: "Full-electric range 420 km, panoramic glass roof, massage seats.", img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800&auto=format&fit=crop" },
          ].map((car) => (
            <article key={car.title} className="bg-[#13151a] rounded-3xl overflow-hidden ring-1 ring-white/5 hover:ring-[#c5a065]/30 transition shadow-xl shadow-black/20">
              <img src={car.img} alt={car.title} className="w-full h-60 object-cover" />
              <div className="p-6">
                <h3 className="font-display text-2xl mb-1">{car.title}</h3>
                <p className="text-xs text-[#c5a065] uppercase tracking-wider mb-3">{car.label}</p>
                <p className="text-white/50 text-sm mb-4">{car.desc}</p>
                <a href="#contact" className="text-[#c5a065] text-sm font-semibold hover:text-white transition">Inquire →</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="features" className="bg-[#13151a]/60 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-3 gap-12">
          <div>
            <div className="w-11 h-11 rounded-xl bg-[#c5a065]/10 text-[#c5a065] flex items-center justify-center mb-5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl mb-2">Verified Provenance</h3>
            <p className="text-white/50 text-sm leading-relaxed">Every vehicle includes full service history, original documentation, and independent inspection reports.</p>
          </div>
          <div>
            <div className="w-11 h-11 rounded-xl bg-[#c5a065]/10 text-[#c5a065] flex items-center justify-center mb-5">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl mb-2">Concierge Financing</h3>
            <p className="text-white/50 text-sm leading-relaxed">Bespoke leasing and ownership structures tailored to your portfolio, not a bank&apos;s standard form.</p>
          </div>
          <div>
            <div className="w-11 h-11 rounded-xl bg-[#c5a065]/10 text-[#c5a065] flex items-center justify-center mb-5">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl mb-2">White-Glove Delivery</h3>
            <p className="text-white/50 text-sm leading-relaxed">Direct-to-residence delivery with full orientation, digital key setup, and aftercare scheduling.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 max-w-4xl mx-auto text-center">
        <h2 className="font-display text-4xl md:text-5xl mb-4">Experience <span className="italic text-[#c5a065]">AbujaCars</span></h2>
        <p className="text-white/40 mb-8">Private showroom appointments available Monday — Saturday.</p>
        <form action="#" className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input type="email" required placeholder="your@email.com" className="flex-1 px-5 py-3 rounded-full bg-[#1a1d23] border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-[#c5a065]/50 transition text-sm" />
          <button type="submit" className="bg-[#c5a065] text-[#0f1115] px-6 py-3 rounded-full font-semibold hover:bg-[#d4b47e] transition text-sm">Request Consultation</button>
        </form>
      </section>
    </main>
  );
}
