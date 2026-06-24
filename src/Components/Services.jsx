import { SectionTitle } from "../constants";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const SERVICES = [
  {
    icon: "💍",
    image:"https://images.stockcake.com/public/4/8/8/4887d274-37a8-49ac-a2f0-9af46b06fe57_large/traditional-indian-wedding-stockcake.jpg",
    title: "Wedding Catering",
    desc: "Transforming your dream wedding into a culinary masterpiece. From intimate ceremonies to grand royal receptions.",
    badge: "MOST POPULAR",
  },
  {
    icon: "🏢",
    image:"servicesPhotos/1.jpg",
    title: "Corporate Events",
    desc: "Professional catering that impresses clients and motivates teams. Conferences, launches, and business dinners.",
    badge: null,
  },
  {
    icon: "🎂",
    image:"servicesPhotos/2.jpg",
    title: "Birthday Parties",
    desc: "Making milestones memorable with custom menus, live stations, and premium presentation.",
    badge: null,
  },
  {
    icon: "",
    image:"servicesPhotos/3.jpg",
    title: "Festival Catering",
    desc: "Authentic festive flavors for Diwali, Holi, Navratri, Eid and all celebrations across India.",
    badge: null,
  },
  {
    icon: "🥂",
    image:"servicesPhotos/4.jpg",
    title: "Luxury Private Dining",
    desc: "Exclusive chef-at-home experiences with curated menus and white-glove service.",
    badge: "PREMIUM",
  },
  {
    icon: "🎪",
    image:"servicesPhotos/5.jpg",
    title: "Outdoor & Destination",
    desc: "Seamless catering for outdoor weddings and destination celebrations across India.",
    badge: null,
  },
];
const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

// ─── SERVICES ─────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────────────────
// INFINITE HORIZONTAL SCROLL — UNIVERSAL TEMPLATE
// ─────────────────────────────────────────────────────────────────────────────
//
// HOW IT WORKS (3 moving parts):
//
//  1. DUPLICATE your data array  →  [...ITEMS, ...ITEMS]
//     Why? The strip is twice as wide as it looks. The animation only moves
//     it by -50%, so when the first copy slides out, the second is already
//     in place — making the loop invisible.
//
//  2. TRACK (outer div)  →  overflow: hidden  +  width: 100%
//     This is the "window". It clips everything outside, so no scrollbar
//     ever appears. The mask-image adds a soft fade at both edges.
//
//  3. INNER STRIP  →  display: flex  +  width: max-content  +  animation
//     The strip is as wide as all cards combined. The CSS animation slides
//     it left by exactly -50% (one full copy) then jumps back to 0 — the
//     jump is invisible because copy-1 and copy-2 look identical.
//
// DIRECTION CHEAT-SHEET:
//   Scroll LEFT  →  translateX(0)      → translateX(-50%)   (normal)
//   Scroll RIGHT →  translateX(-50%)   → translateX(0)      (reverse)
//
// SPEED:  change the seconds in `animation: scrollLeft Xs linear infinite`
//         Slower number = faster scroll. 20s is fast, 40s is slow.
//
// PAUSE ON HOVER:  add this CSS to the track:
//   .track:hover .inner { animation-play-state: paused; }
//
// CARD SIZE:  just change width/height on .marquee-card
//
// TO ADD A SECOND ROW going the other way, copy the track div and use
//   marquee-right class on the inner div instead.
// ─────────────────────────────────────────────────────────────────────────────

export default function Services() {
  // Step 1 ─ duplicate so the loop is seamless
  const marqueeServices = [...SERVICES, ...SERVICES];

  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  const scrollToGallery= () =>
    document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
  
  return (
    <section
      id="services"
      className="py-24"
      style={{ background: "linear-gradient(180deg, #0f0314 0%, #1a061e 100%)" }}
    >
      {/* use the SectionTitle component */}
      <div className="max-w-7xl mx-auto px-6 ">
        <div className="reveal">
          <SectionTitle
            sub="What We Offer"
            title="Our Royal Services"
            desc="Every service crafted to perfection, tailored to your vision."
          />
        </div>

        {/* ── DESKTOP: original 3-col grid ── */}
        <div 
        className="services-desktop">
          {/* Outer Grid */}
          <div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {SERVICES.map((s, i) => (
              <div
                key={s.title}
                className="service-card reveal"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {s.badge && (
                  <div
                    className="absolute -top-px right-6 font-cinzel font-black text-[#1A1A1A]
                               text-[9px] tracking-widest px-3 py-1 rounded-b-lg"
                    style={{ background: "linear-gradient(135deg, #D4AF37, #a8891e)" }}
                  >
                    {s.badge}
                  </div>
                )}
                
                <div 
                className="text-5xl mb-5">
                  {s.icon}
                </div>
                
                <h3 
                className="font-cinzel text-ivory text-lg font-bold mb-2 tracking-wide">
                  {s.title}
                </h3>

                <div 
                  className="gold-divider mb-4" 
                  style={{ margin: "0 0 16px 0", width: "40px" }} 
                />

                <p 
                className="font-cormorant text-ivory/60 text-lg leading-relaxed mb-6">
                  {s.desc}
                </p>
                
                <button
                  className="flex items-center gap-2 bg-transparent border-0 text-gold
                             font-raleway text-xs font-bold tracking-widest uppercase
                             cursor-pointer transition-all duration-300 hover:gap-4 p-0"
                  onClick={scrollToContact}
                >
                  Learn More 
                  <span> → </span>
                </button>

              </div>
            ))}
          </div>
        </div>


        {/* ── MOBILE: infinite auto-scroll marquee ── */}
        <div 
        className="services-mobile">

          {/* Step 2 ─ TRACK: the clipping "window", no scrollbar */}
          <div 
          className="svc-marquee-track">

            {/* Step 3 ─ INNER STRIP: the moving row of cards */}
            <div 
            className="svc-marquee-inner svc-scroll-left">
            
              {marqueeServices.map((s, i) => (
                <button
                onClick={scrollToGallery}>
                  <div 
                  key={i} 
                  className="svc-marquee-card service-card bg-cover bg-center h-64" 
                  style={{ 
                    position: "relative",
                    backgroundImage:`url(${s.image})`
                   }}>

                  {s.badge && (
                    <div
                      className="absolute -top-px right-4 font-cinzel font-black text-[#1A1A1A]
                                 text-[9px] tracking-widest px-3 py-1 rounded-b-lg"
                      style={{ background: "linear-gradient(135deg, #D4AF37, #a8891e)" }}
                    >
                      {s.badge}
                    </div>
                  )}

                  <div 
                  className="text-4xl mb-4">
                    {s.icon}
                  </div>
                  
                  <h3 
                  className="font-cinzel text-ivory text-sm font-bold mb-2 tracking-wide">
                    {s.title}
                  </h3>
                  
                  <div 
                  className="gold-divider" 
                  style={{ margin: "0 0 12px 0", width: "32px" }} 
                  />
                  
                  <p 
                  className="font-cormorant text-ivory/60 text-base leading-relaxed mb-4 line-clamp-3">
                    {s.desc}
                  </p>
                  
                  <button
                    className="flex items-center gap-2 bg-transparent border-0 text-gold
                               font-raleway text-xs font-bold tracking-widest uppercase
                               cursor-pointer p-0"
                    onClick={scrollToContact}
                  >
                    Learn More <span>→</span>
                  </button>

                </div>
                </button>
                
              ))}
            </div>
          </div>

        </div>
      </div>

      <style>{`
        /* ── Show/hide by breakpoint ── */
        .services-desktop { display: none;  }
        .services-mobile  { display: block; }

        @media (min-width: 769px) {
          .services-desktop { display: block; }
          .services-mobile  { display: none;  }
        }

        /* ────────────────────────────────────────────
           MARQUEE TEMPLATE — copy these 4 blocks for
           any new horizontal scroll section
        ──────────────────────────────────────────── */

        /* 1. TRACK — clips overflow, hides scrollbar, fades edges */
        .svc-marquee-track {
          overflow: hidden;          /* hides the scrollbar */
          width: 100%;
          position: relative;
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,          /* fade-in from left edge */
            black 8%,
            black 92%,
            transparent 100%         /* fade-out at right edge */
          );
          mask-image: linear-gradient(
            to right, transparent 0%, black 8%, black 92%, transparent 100%
          );
        }

        /* 2. INNER STRIP — flex row, as wide as all cards */
        .svc-marquee-inner {
          display: flex;
          gap: 16px;
          width: max-content;        /* grows to fit all cards */
          will-change: transform;    /* GPU hint for smooth animation */
        }

        /* 3. DIRECTION CLASSES */
        .svc-scroll-left  { animation: svcScrollLeft  30s linear infinite; }
        .svc-scroll-right { animation: svcScrollRight 30s linear infinite; }

        /* 4. KEYFRAMES — only moves by -50% (one full copy) */
        
        @keyframes svcScrollLeft  {
          from { transform: translateX(0);    }
          to   { transform: translateX(-50%); }
        }

        @keyframes svcScrollRight {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0);    }
        }

        /* Pause while user is touching a card */
        .svc-marquee-track:hover  .svc-marquee-inner,
        .svc-marquee-track:active .svc-marquee-inner {
          animation-play-state: paused;
        }

        /* 5. CARDS — fixed width so every card is the same size */
        .svc-marquee-card {
          flex-shrink: 0;            /* never squish */
          width: 260px;              /* ← change card width here */
          /* height is auto — card grows with content */
        }
      `}</style>
    </section>
  );
}