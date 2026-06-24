import { BRAND, SectionTitle } from "../constants";

export default function About() {

  return (
    <section
      id="about"
      className="relative py-24 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #1a061e 0%, #0f0314 100%)" }}
    >
      {/* Watermark */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                   font-black whitespace-nowrap pointer-events-none select-none z-0"
        style={{
          fontFamily: "var(--font-cinzel)",
          fontSize: "clamp(80px, 15vw, 160px)",
          color: "rgba(212,175,55,0.025)",
          letterSpacing: "20px",
        }}
      >
        {BRAND.name}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="reveal">
          <SectionTitle
            sub="Our Legacy"
            title="Crafted with Passion, Served with Grace"
            desc="For over 15 years, we have been the silent architects behind India's most unforgettable celebrations."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Founder image */}
          <div className="reveal relative">
            <div
              className="relative w-full rounded-xl overflow-hidden flex items-center
                         justify-center text-8xl"
              style={{
                aspectRatio: "4/5",
                background: "linear-gradient(135deg, rgba(59,10,69,0.8), rgba(26,6,30,0.9))",
                border: "1px solid rgba(212,175,55,0.2)",
              }}
            >
              👨‍🍳
              <div
                className="absolute bottom-0 left-0 right-0 p-6"
                style={{ background: "linear-gradient(to top, rgba(59,10,69,0.95), transparent)" }}
              >
                <p
                  className="text-lg font-bold"
                  style={{ fontFamily: "var(--font-cinzel)", color: "var(--color-gold)" }}
                >
                  Surendra Sahu
                </p>
                <p
                  className="text-[11px] tracking-widest"
                  style={{ color: "rgba(248,244,227,0.5)" }}
                >
                  FOUNDER
                </p>
              </div>
              <div className="corner-tl" /><div className="corner-br" />
            </div>

            {/* Experience badge */}
            <div
              className="absolute -top-5 -right-5 w-24 h-24 rounded-full flex flex-col
                         items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #D4AF37, #a8891e)",
                boxShadow: "0 8px 30px rgba(212,175,55,0.4)",
              }}
            >
              <span
                className="text-3xl font-black leading-none"
                style={{ fontFamily: "var(--font-cinzel)", color: "#1a1a1a" }}
              >
                15
              </span>
              <span className="text-[9px] font-bold tracking-wider" style={{ color: "#1a1a1a" }}>
                YEARS
              </span>
            </div>
          </div>

          {/* Story */}
          <div className="reveal" style={{ animationDelay: "0.2s" }}>
            <p
              className="text-xl italic tracking-widest mb-4"
              style={{ fontFamily: "var(--font-cormorant)", color: "var(--color-gold)" }}
            >
              "Food is our love language"
            </p>
            <h3
              className="font-bold leading-snug mb-5"
              style={{
                fontFamily: "var(--font-cinzel)",
                color: "var(--color-ivory)",
                fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
              }}
            >
              A Journey from Home Kitchen to Royal Courts
            </h3>
            <div className="gold-divider w-20 mb-6" />

            <p
              className="text-lg leading-relaxed mb-4"
              style={{
                fontFamily: "var(--font-cormorant)",
                color: "rgba(248,244,227,0.7)",
              }}
            >
              Born in the heart of Indore's royal culinary tradition, Surendra  began
              his journey in his grandmother's kitchen — where every spice told a story and every
              dish carried an emotion. 
            </p>

            <p
              className="text-lg leading-relaxed mb-8"
              style={{
                fontFamily: "var(--font-cormorant)",
                color: "rgba(248,244,227,0.7)",
              }}
            >
              Today,Kruti Caterers stands as a symbol of trust, taste, and timeless Indian
              hospitality — having served royalty, celebrities, and thousands of families across
              Indore .
            </p>

            <div className="grid grid-cols-2 gap-4">
              {BRAND.stats.map(({ number, label }) => (
                <div key={label} className="stat-box">
                  <div
                    className="text-2xl font-black"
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
      </div>
    </section>
  );
}