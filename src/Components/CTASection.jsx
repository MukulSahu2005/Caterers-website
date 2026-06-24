// ─── CTA SECTION ─────────────────────────────────────────────────────────────
export default function CTASection() {
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      className="relative py-24 px-6 text-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #3B0A45 0%, #25062c 50%, #3B0A45 100%)" }}
    >
      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.1) 0%, transparent 70%)" }}
      />
      {/* Decorative rings */}
      <div className="absolute top-[-50%] left-[-10%] w-[500px] h-[500px] rounded-full
                      border border-gold/[0.07] pointer-events-none" />
      <div className="absolute bottom-[-30%] right-[-5%] w-[400px] h-[400px] rounded-full
                      border border-gold/[0.05] pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto">

        {/* Ornament */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="ornament-line-l" />
          <span className="font-cinzel text-gold text-[11px] tracking-[4px] uppercase">Limited Slots</span>
          <div className="ornament-line-r" />
        </div>

        <h2
          className="font-cinzel text-ivory font-black leading-tight mb-2 reveal"
          style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}
        >
          Make Your Event
        </h2>
        <h2
          className="font-cinzel font-black leading-tight mb-7 text-gold-shimmer reveal"
          style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}
        >
          Truly Royal
        </h2>

        <p className="font-cormorant text-ivory/70 text-xl leading-relaxed mb-4 reveal">
          Join over 500 families who trusted Regal Bites to craft their most cherished memories.
          Let us design a culinary experience your guests will talk about for years.
        </p>

        {/* Urgency */}
        <p className="flex items-center justify-center gap-2 mb-10 reveal">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulseGold" />
          <span className="font-cinzel text-red-400 text-[11px] tracking-[2px]">
            Only 3 booking slots remaining for December 2025
          </span>
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 justify-center reveal">
          <button
            className="btn-primary animate-pulseGold px-12 py-5 rounded text-sm tracking-widest"
            onClick={scrollToContact}
          >
            Get Free Consultation
          </button>
          <a href="tel:+919999999999" className="no-underline">
            <button className="btn-outline px-8 py-5 rounded text-sm tracking-widest">
              📞 Call Now
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}