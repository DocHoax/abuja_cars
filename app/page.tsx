import { ArrowRight, ShieldCheck, Users, Truck } from "lucide-react";

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden h-[620px] min-h-[520px] bg-background-dark">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c5b33ce6?q=80&w=1600&auto=format&fit=crop"
          alt="Luxury SUV driving along an open mountain road"
          className="absolute inset-0 w-full h-full object-cover object-[center_35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(6,12,19,0.86)] via-[rgba(6,12,19,0.57)] to-[rgba(6,12,19,0.10)]"></div>
        <div className="relative max-w-[1320px] mx-auto px-10 h-full flex items-center">
          <div className="max-w-[650px] pl-[15px]">
            <p className="text-[13px] font-heading font-bold text-primary tracking-[0.8px] uppercase mb-4">Premium Dealership — Abuja</p>
            <p className="text-[15px] font-heading font-bold text-white uppercase tracking-[0.3px] mb-2">Curated Automotive Excellence</p>
            <h1 className="font-heading text-hero md:text-[64px] font-extrabold leading-[1.05] text-white uppercase tracking-[-1px] mb-6 max-w-[650px]">
              Drive <span className="text-primary">Performance</span>
            </h1>
            <p className="text-[15px] text-white max-w-[390px] leading-relaxed mb-6">
              Curated luxury vehicles, bespoke financing, and a showroom experience designed for the discerning driver.
            </p>
            <div className="flex gap-3">
              <a href="#models" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-[3px] text-[11px] font-heading font-bold uppercase tracking-[0.8px] hover:bg-primary-hover transition shadow-card">
                Browse Models <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 border border-white/20 text-white px-6 py-3 rounded-[3px] text-[11px] font-heading font-bold uppercase tracking-[0.8px] hover:bg-white/10 transition">
                Book Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Search Bar */}
      <section className="relative z-10 -mt-[110px] mx-auto max-w-[calc(100%-100px)] bg-background-dark rounded-[4px] px-[30px] py-[25px] shadow-hover border border-divider/20">
        <div className="flex items-end justify-between gap-5">
          <h2 className="text-[18px] font-heading font-extrabold text-white uppercase tracking-[-1px] whitespace-nowrap">Find Your Vehicle</h2>
          <form className="flex-1 grid grid-cols-5 gap-5 items-end">
            <div>
              <label htmlFor="make" className="block text-[12px] font-heading font-semibold text-white uppercase tracking-[0.3px] mb-1.5">Make</label>
              <select id="make" className="h-[46px] w-full bg-white text-text-primary border border-border rounded-[3px] px-[14px] text-[13px] focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/13 transition">
                <option>Any Make</option>
                <option>Audi</option>
                <option>BMW</option>
                <option>Mercedes-Benz</option>
                <option>Porsche</option>
              </select>
            </div>
            <div>
              <label htmlFor="model" className="block text-[12px] font-heading font-semibold text-white uppercase tracking-[0.3px] mb-1.5">Model</label>
              <select id="model" className="h-[46px] w-full bg-white text-text-primary border border-border rounded-[3px] px-[14px] text-[13px] focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/13 transition">
                <option>Any Model</option>
                <option>A4 / A6 / Q8</option>
                <option>3 Series / 5 Series / X5</option>
              </select>
            </div>
            <div>
              <label htmlFor="price" className="block text-[12px] font-heading font-semibold text-white uppercase tracking-[0.3px] mb-1.5">Price Range</label>
              <select id="price" className="h-[46px] w-full bg-white text-text-primary border border-border rounded-[3px] px-[14px] text-[13px] focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/13 transition">
                <option>Any Price</option>
                <option>Under $80k</option>
                <option>$80k — $120k</option>
                <option>$120k — $200k</option>
                <option>$200k+</option>
              </select>
            </div>
            <div>
              <label htmlFor="year" className="block text-[12px] font-heading font-semibold text-white uppercase tracking-[0.3px] mb-1.5">Year</label>
              <select id="year" className="h-[46px] w-full bg-white text-text-primary border border-border rounded-[3px] px-[14px] text-[13px] focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/13 transition">
                <option>Any Year</option>
                <option>2026</option>
                <option>2025</option>
                <option>2023 — 2024</option>
              </select>
            </div>
            <button type="submit" className="h-[46px] bg-primary text-white font-heading font-bold uppercase text-[11px] tracking-[0.8px] rounded-[3px] hover:bg-primary-hover transition shadow-md shadow-primary/20">
              Search
            </button>
          </form>
        </div>
        <div className="mt-3 text-right">
          <a href="#" className="text-[12px] text-white font-heading font-bold uppercase tracking-[0.3px] hover:text-primary transition inline-flex items-center gap-1">Advanced Search <i className="fa-solid fa-chevron-down text-[10px]"></i></a>
        </div>
      </section>

      {/* Popular Inventory */}
      <section id="models" className="bg-white pt-[65px] pb-[55px]">
        <div className="max-w-[1320px] mx-auto px-10">
          <div className="text-center mb-16">
            <p className="text-[12px] font-heading font-bold text-primary uppercase tracking-[0.8px] mb-3">Selected Inventory</p>
            <h2 className="font-heading text-[30px] font-extrabold text-text-primary uppercase tracking-[-1px]">Hand-Picked <span className="italic normal-case text-primary font-heading font-extrabold">Vehicles</span></h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex justify-center gap-[38px] mb-[25px] text-[12px] font-heading font-bold uppercase tracking-[0.8px]">
            <a href="#" className="text-text-primary border-b-2 border-primary pb-0.5">All</a>
            <a href="#" className="text-text-secondary hover:text-text-primary transition border-b-2 border-transparent hover:border-primary/30 pb-0.5">Luxury Sedans</a>
            <a href="#" className="text-text-secondary hover:text-text-primary transition border-b-2 border-transparent hover:border-primary/30 pb-0.5">SUVs</a>
            <a href="#" className="text-text-secondary hover:text-text-primary transition border-b-2 border-transparent hover:border-primary/30 pb-0.5">Grand Tourers</a>
          </div>

          <div className="grid md:grid-cols-4 gap-5">
            {[
              { title: "Aurum S-Class", label: "Luxury Sedan", desc: "V8 twin-turbo, handcrafted interior, adaptive air suspension.", img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b7ad?q=80&w=800&auto=format&fit=crop", price: "$124,000", year: "2026" },
              { title: "Vantage GT", label: "Grand Tourer", desc: "Carbon-composite chassis, 720 hp V12, bespoke leather.", img: "https://images.unsplash.com/photo-1549399542-7e3f8b7471b2?q=80&w=800&auto=format&fit=crop", price: "$198,500", year: "2025" },
              { title: "Summit X", label: "Luxury SUV", desc: "Full-electric range 420 km, panoramic glass roof, massage seats.", img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800&auto=format&fit=crop", price: "$156,000", year: "2026" },
              { title: "Coupe R8", label: "Performance Coupe", desc: "Mid-engine V10, quattro AWD, carbon-ceramic brakes.", img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=800&auto=format&fit=crop", price: "$212,000", year: "2025" },
            ].map((car) => (
              <article key={car.title} className="bg-white border border-border rounded-[3px] overflow-hidden shadow-card hover:-translate-y-1 hover:shadow-hover transition-all duration-200 group">
                <div className="relative">
                  <img src={car.img} alt={car.title} className="w-full aspect-[16/10] object-cover group-hover:scale-[1.035] transition-transform duration-300" />
                  <span className="absolute top-3 left-3 bg-[#141414] text-white text-[11px] font-heading font-bold px-[9px] py-[5px] rounded-[2px] tracking-[0.3px]">{car.year}</span>
                </div>
                <div className="p-[18px] px-5">
                  <h3 className="text-[16px] font-heading font-bold text-text-primary mb-1 tracking-[-0.5px]">{car.title}</h3>
                  <p className="text-[12px] text-text-muted uppercase tracking-[0.8px] font-heading font-bold mb-3">{car.label}</p>
                  <p className="text-[12px] text-text-secondary leading-relaxed mb-3">{car.desc}</p>
                  <div className="flex items-center gap-[18px] text-[12px] text-text-muted mb-2">
                    <span className="flex items-center gap-1"><i className="fa-solid fa-gas-pump text-[13px] text-text-muted"></i> Hybrid</span>
                    <span className="flex items-center gap-1"><i className="fa-solid fa-car text-[13px] text-text-muted"></i> AWD</span>
                    <span className="flex items-center gap-1"><i className="fa-solid fa-gear text-[13px] text-text-muted"></i> Auto</span>
                  </div>
                  <p className="text-[23px] font-heading font-extrabold text-text-primary mb-2">{car.price}</p>
                  <a href="#contact" className="inline-flex items-center gap-1 text-[12px] font-heading font-extrabold uppercase tracking-[0.8px] text-primary hover:text-primary-hover transition">View Details <i className="fa-solid fa-arrow-right text-[10px]"></i></a>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-[25px]">
            <a href="#" className="inline-flex items-center bg-transparent border border-text-muted/40 text-text-primary px-[30px] py-3 rounded-[3px] text-[12px] font-heading font-bold uppercase tracking-[0.8px] hover:bg-text-primary hover:text-white transition shadow-none hover:shadow-card">View All Inventory</a>
          </div>
        </div>
      </section>

      {/* Trust Features */}
      <section className="bg-background-dark py-[38px] px-[45px]">
        <div className="max-w-[1320px] mx-auto grid md:grid-cols-4 gap-[30px]">
          <div className="flex flex-col items-start gap-4">
            <div className="w-[43px] h-[43px] text-primary flex items-center justify-center">
              <i className="fa-solid fa-shield-halved text-[43px] stroke-[2]"></i>
            </div>
            <h3 className="text-[13px] font-heading font-extrabold text-white uppercase tracking-[0.8px]">Quality You Can Trust</h3>
            <p className="text-[12px] text-[#D1D4D8] leading-[1.6]">Every vehicle includes full service history, original documentation, and independent inspection reports.</p>
          </div>
          <div className="flex flex-col items-start gap-4 md:border-l md:border-divider/40 md:pl-[30px]">
            <div className="w-[43px] h-[43px] text-primary flex items-center justify-center">
              <i className="fa-solid fa-percent text-[43px] stroke-[2]"></i>
            </div>
            <h3 className="text-[13px] font-heading font-extrabold text-white uppercase tracking-[0.8px]">Best Price Guarantee</h3>
            <p className="text-[12px] text-[#D1D4D8] leading-[1.6]">Transparent pricing with no hidden fees. We match verified market rates for comparable vehicles.</p>
          </div>
          <div className="flex flex-col items-start gap-4 md:border-l md:border-divider/40 md:pl-[30px]">
            <div className="w-[43px] h-[43px] text-primary flex items-center justify-center">
              <i className="fa-solid fa-hand-holding-dollar text-[43px] stroke-[2]"></i>
            </div>
            <h3 className="text-[13px] font-heading font-extrabold text-white uppercase tracking-[0.8px]">Flexible Financing</h3>
            <p className="text-[12px] text-[#D1D4D8] leading-[1.6]">Bespoke leasing and ownership structures tailored to your portfolio, not a bank's standard form.</p>
          </div>
          <div className="flex flex-col items-start gap-4 md:border-l md:border-divider/40 md:pl-[30px]">
            <div className="w-[43px] h-[43px] text-primary flex items-center justify-center">
              <i className="fa-solid fa-headset text-[43px] stroke-[2]"></i>
            </div>
            <h3 className="text-[13px] font-heading font-extrabold text-white uppercase tracking-[0.8px]">Expert Support</h3>
            <p className="text-[12px] text-[#D1D4D8] leading-[1.6]">Dedicated concierge service from first inquiry through delivery and beyond.</p>
          </div>
        </div>
      </section>

      {/* Promotions */}
      <section className="grid md:grid-cols-2 min-h-[290px]">
        {/* Financing */}
        <div className="relative overflow-hidden bg-[#F1F2F3]">
          <img src="https://images.unsplash.com/photo-1580273916550-e323a81f9e5e?q=80&w=800&auto=format&fit=crop" alt="Luxury sedan" className="absolute right-0 top-1/2 -translate-y-1/2 w-[55%] h-full object-cover object-center opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F1F2F3] via-[rgba(241,242,243,0.85)] to-transparent"></div>
          <div className="relative p-10 z-10 flex flex-col justify-center h-full max-w-[480px]">
            <p className="text-[12px] font-heading font-extrabold text-primary uppercase tracking-[0.8px] mb-2">Financing</p>
            <h2 className="font-heading text-[28px] font-extrabold text-text-primary uppercase tracking-[-1px] mb-3">Drive With Confidence</h2>
            <p className="text-[13px] text-text-secondary mb-5">Flexible leasing from 2.9% APR. Tailored monthly plans with zero down-payment options available for qualified buyers.</p>
            <a href="#contact" className="inline-flex items-center bg-primary text-white px-6 py-3 rounded-[3px] text-[11px] font-heading font-bold uppercase tracking-[0.8px] hover:bg-primary-hover transition shadow-card w-fit">Explore Financing</a>
          </div>
        </div>

        {/* Trade-In */}
        <div className="relative overflow-hidden bg-background-dark">
          <img src="https://images.unsplash.com/photo-1568602471122-783e4b5c9e57?q=80&w=800&auto=format&fit=crop" alt="Car keys and luxury vehicle" className="absolute inset-0 w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(8,14,20,0.88)] via-[rgba(8,14,20,0.88)] to-[rgba(8,14,20,0.12)]"></div>
          <div className="relative p-10 z-10 flex flex-col justify-center h-full max-w-[480px]">
            <p className="text-[12px] font-heading font-extrabold text-primary uppercase tracking-[0.8px] mb-2">Trade-In</p>
            <h2 className="font-heading text-[28px] font-extrabold text-white uppercase tracking-[-1px] mb-3">Upgrade Your Ride</h2>
            <p className="text-[13px] text-[#D1D4D8] mb-5">Get an instant appraisal and apply your vehicle's value directly toward your new purchase. No obligation, no pressure.</p>
            <a href="#contact" className="inline-flex items-center border border-white/20 text-white px-6 py-3 rounded-[3px] text-[11px] font-heading font-bold uppercase tracking-[0.8px] hover:bg-white hover:text-text-primary transition w-fit">Get Appraisal</a>
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="bg-white py-[30px] px-[40px]">
        <h3 className="text-center text-[16px] font-heading font-extrabold text-text-primary uppercase tracking-[1px]">Trusted Manufacturers</h3>
        <div className="max-w-[1320px] mx-auto flex flex-wrap justify-center items-center gap-[35px] mt-6">
          {["BMW", "Mercedes-Benz", "Audi", "Porsche", "Lexus", "Jaguar", "Land Rover", "Tesla"].map((brand) => (
            <span key={brand} className="text-[14px] font-heading font-extrabold text-text-secondary/60 uppercase tracking-[1px] hover:text-text-primary transition cursor-default">{brand}</span>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-background-alt py-[70px] px-10">
        <div className="max-w-[1320px] mx-auto text-center">
          <h2 className="font-heading text-[32px] md:text-[42px] font-extrabold text-text-primary uppercase tracking-[-1px] mb-3">Experience <span className="italic normal-case text-primary">AbujaCars</span></h2>
          <p className="text-[15px] text-text-muted mb-8">Private showroom appointments available Monday — Saturday.</p>
          <form onSubmit={(e) => { e.preventDefault(); const btn = e.currentTarget.querySelector('button') as HTMLButtonElement; btn.innerText = 'Thank You — We Will Contact You Shortly'; btn.disabled = true; btn.classList.add('bg-success'); btn.classList.remove('bg-primary'); }} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" required placeholder="your@email.com" className="flex-1 px-5 py-3 rounded-[3px] bg-white border border-border text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/13 transition text-[14px]" />
            <button type="submit" className="bg-primary text-white px-6 py-3 rounded-[3px] text-[11px] font-heading font-bold uppercase tracking-[0.8px] hover:bg-primary-hover transition shadow-card">Request Consultation</button>
          </form>
        </div>
      </section>
    </main>
  );
}
