import { SectionTitle } from "../constants";

// ─── DATA ─────────────────────────────────────────────────────────────────────
// tall = spans 2 rows in the masonry-style grid
const GALLERY = [
  { emoji: "/Photos/KC-1.jpeg", label: "Grand Wedding Setup",   tall: true  },
  { emoji: "/Photos/KC-2.jpeg", label: "Royal Table Setting",   tall: false },
  { emoji: "/Photos/KC-3.jpeg",  label: "Live Food Stations",    tall: false },
  { emoji: "💒",  label: "Wedding Buffet",        tall: true  },
  { emoji: "🎂",  label: "Dessert Display",       tall: false },
  { emoji: "🪔",  label: "Festive Decoration",    tall: false },
  { emoji: "👨‍🍳", label: "Master Chef Team",      tall: false },
  { emoji: "🌹",  label: "Floral Arrangements",   tall: true  },
];

// ─── GALLERY ──────────────────────────────────────────────────────────────────
export default function Gallery() {
  // Duplicate the array so the marquee can loop seamlessly
  const marqueeItems = [...GALLERY, ...GALLERY];

  return (
    <section
      id="gallery"
      className="py-24"
      style={{ background: "linear-gradient(180deg, #0f0314 0%, #1a061e 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="reveal">
          <SectionTitle
            sub="Visual Stories"
            title="Our Royal Gallery"
            desc="Every frame tells a story of love, celebration, and culinary excellence."
          />
        </div>

        {/* ── DESKTOP: Masonry-style CSS Grid ── */}
        <div className="gallery-desktop">
          <div
            className="grid gap-4"
            style={{
              gridTemplateColumns: "repeat(4, 1fr)",
              gridAutoRows: "160px",
            }}
          >
            {GALLERY.map((item, i) => (
              <div
                key={i}
                className="gallery-item reveal border border-gold/10"
                style={{
                  gridRow: item.tall ? "span 2" : "span 1",
                  background: `linear-gradient(${135 + i * 15}deg, rgba(59,10,69,0.8), rgba(26,6,30,0.95))`,
                  animationDelay: `${i * 0.08}s`,
                }}
              >
                <div
                  className="w-full h-full flex items-center justify-center"
                  style={{ fontSize: item.tall ? "56px" : "38px" }}
                >
                  <img src={item.emoji} alt="" />
                  {/* {item.emoji} */}
                </div>
                <div className="gallery-overlay">
                  <div className="text-center">
                    <div className="text-gold text-2xl mb-2">✦</div>
                    <p className="font-cinzel text-ivory text-xs tracking-widest">{item.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>


        {/* ── MOBILE: Infinite auto-scroll marquee ── */}
        <div className="gallery-mobile">
          
          {/* Row 1 — scrolls left */}
          <div className="marquee-track">

            <div className="marquee-inner marquee-left">
              {marqueeItems.map((item, i) => (

                <div
                  key={i}
                  className="marquee-card border border-gold/10"
                  style={{
                    background: `linear-gradient(${135 + i * 15}deg, rgba(59,10,69,0.8), rgba(26,6,30,0.95))`,
                  }}
                >
                  <div className="flex items-center justify-center w-full h-full" style={{ fontSize: "40px" }}>
                    <img src={item.emoji} alt="" />
                    {/* {item.emoji} */}
                  </div>
                  <div className="gallery-overlay">
                    <div className="text-center">
                      <div className="text-gold text-xl mb-1">✦</div>
                      <p className="font-cinzel text-ivory text-xs tracking-widest">{item.label}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 — scrolls right for visual variety */}
          <div className="marquee-track" style={{ marginTop: "12px" }}>
            <div className="marquee-inner marquee-right">

              {[...marqueeItems].reverse().map((item, i) => (
                <div
                  key={i}
                  className="marquee-card border border-gold/10"
                  style={{
                    background: `linear-gradient(${200 + i * 13}deg, rgba(59,10,69,0.8), rgba(26,6,30,0.95))`,
                  }}
                >
                  <div className="flex items-center justify-center w-full h-full" style={{ fontSize: "40px" }}>
                    {/* {item.emoji} */}
                    <img src={item.emoji} alt="" />
                  </div>
                  <div className="gallery-overlay">
                    <div className="text-center">
                      <div className="text-gold text-xl mb-1">✦</div>
                      <p className="font-cinzel text-ivory text-xs tracking-widest">{item.label}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="font-cormorant text-ivory/35 text-center mt-8 text-lg italic reveal">
          ✦ Replace placeholders with your actual event photographs ✦
        </p>
      </div>

      <style>{`
        /* ── Visibility toggles ── */
        .gallery-desktop { display: none; }
        .gallery-mobile  { display: block;  }

        @media (min-width: 769px) {
          .gallery-desktop { display: none;  }
          .gallery-mobile  { display: block; }
        }

        /* ── Marquee container — clips & hides any scrollbar ── */
        .marquee-track {
          overflow: hidden;
          width: 100%;
          position: relative;
          /* Soft ghost-fade at both edges */
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 8%,
            black 92%,
            transparent 100%
          );
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 8%,
            black 92%,
            transparent 100%
          );
        }

        /* ── Moving strip ── */
        .marquee-inner {
          display: flex;
          gap: 12px;
          width: max-content;
          will-change: transform;
        }

        .marquee-left {
          animation: scrollLeft 28s linear infinite;
        }
        .marquee-right {
          animation: scrollRight 32s linear infinite;
        }

        /* Pause on hover/touch so the user can admire a card */
        .marquee-track:hover .marquee-inner,
        .marquee-track:active .marquee-inner {
          animation-play-state: paused;
        }

        @keyframes scrollLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scrollRight {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }

        /* ── Cards ── */
        .marquee-card {
          position: relative;
          flex-shrink: 0;
          width: 140px;
          height: 140px;
          border-radius: 8px;
          overflow: hidden;
          cursor: pointer;
        }

        .marquee-card .gallery-overlay {
          position: absolute;
          inset: 0;
          background: rgba(10, 2, 14, 0.75);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .marquee-card:hover .gallery-overlay {
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
