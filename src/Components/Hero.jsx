import { BRAND } from "../constants";

export default function Hero() {
  const goContact  = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  const goServices = () => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });

  return (

    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden mt-[8px]"
      style={{
        background:
          "radial-gradient(ellipse at 30% 50%, rgba(212,175,55,0.06) 0%, transparent 60%)," +
          "radial-gradient(ellipse at 70% 30%, rgba(59,10,69,0.7) 0%, transparent 50%)," +
          "linear-gradient(135deg, #1a061e 0%, #3B0A45 40%, #1a061e 100%)",
      }}
    >
      {/* Decorative rings */}
      <div
        className="absolute rounded-full pointer-events-none animate-rotateSlow"
        style={{
          top: "-20%", right: "-10%", width: "600px", height: "600px",
          border: "1px solid rgba(212,175,55,0.07)",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          top: "-5%", right: "-5%", width: "400px", height: "400px",
          border: "1px solid rgba(212,175,55,0.1)",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          bottom: "10%", left: "-5%", width: "300px", height: "300px",
          border: "1px solid rgba(212,175,55,0.05)",
        }}
      />

      {/* Right visual panel — desktop only */}
      <div
        className="hidden xl:flex absolute top-1/2 -translate-y-1/2 right-[4%]
                   rounded-xl items-center justify-center overflow-hidden mt-10"
        style={{
          width: "42%", maxWidth: "520px", aspectRatio: "4/5",
          background: "linear-gradient(135deg, rgba(212,175,55,0.12), rgba(59,10,69,0.3))",
          border: "1px solid rgba(212,175,55,0.2)",
        }}
      >
        <div className="corner-tl" /><div className="corner-tr" />
        <div className="corner-bl" /><div className="corner-br" />
        <div className="text-center p-10">
          <div className="text-8xl mb-5">🍽️</div>
          <p
            className="text-[11px] tracking-[4px]"
            style={{ fontFamily: "var(--font-cinzel)", color: "rgba(212,175,55,0.5)" }}
          >
            ROYAL FEAST AWAITS
          </p>
          <div className="grid grid-cols-2 gap-3 mt-5">
            {["🥘", "🍛", "🫕", "🍰"].map((e, i) => (
              <div
                key={i}
                className="p-4 rounded-lg text-3xl flex items-center justify-center"
                style={{
                  background: "rgba(212,175,55,0.07)",
                  border: "1px solid rgba(212,175,55,0.15)",
                }}
              >
                {e}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-16 w-full">
        <div style={{ maxWidth: "580px" }}>

          {/* Trust badge */}
          <div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-7 animate-fadeIn"
            style={{
              border: "1px solid rgba(212,175,55,0.3)",
              background: "rgba(212,175,55,0.07)",
            }}
          >
            <span
              className="text-[10px] tracking-[3px]"
              style={{ fontFamily: "var(--font-cinzel)", color: "var(--color-gold)" }}
            >
              ✦ INDORE'S PREMIUM CATERERS ✦
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-black leading-[1.1] mb-2 animate-fadeUp "
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "clamp(2.8rem, 5.5vw, 4.5rem)",
              color: "var(--color-ivory)",
              animationDelay: "0.1s",
              // lineHeight:"50px" 
            }}
          >
            जहां स्वाद बनता है
          </h1>

          <h1
            className="font-black leading-[1.1] mt-2 mb-2 text-gold-shimmer animate-fadeUp overflow-visible"
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "clamp(2.8rem, 5.5vw, 4.5rem)",
              animationDelay: "0.25s",
              // lineHeight:"50px" 
            }}
          >
            आपकी खुशियों 
          </h1>

          <h1
            className="font-black leading-[1.1] mb-6 animate-fadeUp"
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "clamp(2.8rem, 5.5vw, 4.5rem)",
              color: "var(--color-ivory)",
              animationDelay: "0.4s",
            }}
          >
            का हिस्सा...
          </h1>

          <p
            className="text-xl leading-relaxed mb-4 animate-fadeUp"
            style={{
              fontFamily: "var(--font-cormorant)",
              color: "rgba(248,244,227,0.7)",
              animationDelay: "0.5s",
            }}
          >
            Crafting unforgettable culinary experiences for weddings, corporate events &amp;
            celebrations across Indore.
          </p>

          {/* Scarcity */}
          <div className="flex items-center gap-2 mb-9 animate-fadeUp" style={{ animationDelay: "0.6s" }}>
            <span
              className="w-2 h-2 rounded-full animate-pulseGold"
              style={{ background: "#ef4444" }}
            />
            <span
              className="text-[11px] tracking-[2px]"
              style={{ fontFamily: "var(--font-cinzel)", color: "#ef4444" }}
            >
              LIMITED BOOKING SLOTS AVAILABLE FOR 2026
            </span>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 animate-fadeUp" style={{ animationDelay: "0.7s" }}>
            <button
              className="btn-primary animate-pulseGold px-9 py-4 rounded text-[13px]"
              onClick={goContact}
            >
              Book Your Royal Event
            </button>

            <button
              className="btn-outline px-9 py-4 rounded text-[13px]"
              onClick={goServices}
            >
              {/* View Our Menu */}
              View Gallery
            </button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-10 mt-12 animate-fadeUp" style={{ animationDelay: "0.85s" }}>
            {BRAND.stats.slice(0, 3).map(({ number, label }) => (
              <div key={label}>
                <div
                  className="text-3xl font-black"
                  style={{ fontFamily: "var(--font-cinzel)", color: "var(--color-gold)" }}
                >
                  {number}
                </div>
                <div
                  className="text-[10px] tracking-widest uppercase mt-1"
                  style={{ color: "rgba(248,244,227,0.45)" }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <span
          className="text-[10px] tracking-[3px]"
          style={{ color: "rgba(212,175,55,0.4)" }}
        >
          SCROLL
        </span>
        <div
          className="w-px h-10"
          style={{ background: "linear-gradient(to bottom, #D4AF37, transparent)" }}
        />
      </div>
    </section>
  );
}