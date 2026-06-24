import { useState, useEffect } from "react";
import { Icons, SectionTitle } from "../constants";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: "Priya & Arjun Sharma",
    event: "Grand Wedding, New Delhi",
    avatar: "👰",
    text: "Regal Bites made our wedding absolutely magical. The food was divine — every guest kept asking who the caterer was. Chef Ramesh and his team went above and beyond. We will cherish these memories forever.",
  },
  {
    name: "Kavita Mehta",
    event: "Corporate Gala, Mumbai",
    avatar: "👩‍💼",
    text: "We hired Regal Bites for our annual company gala for 800 guests. The professionalism, quality, and presentation exceeded every expectation. Our clients were thoroughly impressed.",
  },
  {
    name: "Rajveer Singh Rathore",
    event: "Royal Birthday, Jaipur",
    avatar: "🎩",
    text: "Truly a royal experience! The live Mughlai station was spectacular. Every dish was authentic, aromatic, and presented like artwork. Will absolutely book again for our daughter's wedding.",
  },
  {
    name: "Ananya & Rohan Gupta",
    event: "Destination Wedding, Udaipur",
    avatar: "💑",
    text: "Managing catering at a destination wedding seemed daunting but Regal Bites handled everything flawlessly. The Rajasthani thali and live chaat station were highlights of the evening.",
  },
  {
    name: "Dr. Suresh Patel",
    event: "Anniversary Dinner, Ahmedabad",
    avatar: "👨‍⚕️",
    text: "The chef-at-home luxury dining experience was extraordinary. Fine dining quality in the comfort of our home — perfectly personalized, impeccably served. A truly regal evening.",
  },
];

// ─── STAR ROW ─────────────────────────────────────────────────────────────────
const Stars = ({ count = 5 }) => (
  <div className="flex gap-1 justify-center">
    {[...Array(count)].map((_, i) => <Icons.Star key={i} />)}
  </div>
);

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
export default function Testimonials() {
  const [active, setActive] = useState(0);

  // Auto-slide every 5s
  useEffect(() => {
    const t = setInterval(
      () => setActive((a) => (a + 1) % TESTIMONIALS.length),
      5000
    );
    return () => clearInterval(t);
  }, []);

  const cur = TESTIMONIALS[active];

  return (
    <section
      id="testimonials"
      className="py-24 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #1a061e 0%, #0f0314 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="reveal">
          <SectionTitle
            sub="Client Stories"
            title="What Our Guests Say"
            desc="The real measure of our success is the joy on our clients' faces."
          />
        </div>

        {/* ── Main card ── */}
        <div className="max-w-3xl mx-auto reveal">
          <div
            className="relative rounded-2xl p-10 md:p-14 border border-gold/20 min-h-[280px]"
            style={{ background: "linear-gradient(135deg, rgba(59,10,69,0.5), rgba(26,6,30,0.8))" }}
          >
            {/* Corner accents */}
            <div className="corner-tl" /><div className="corner-br" />

            {/* Big quote mark */}
            <div className="absolute top-6 left-6 opacity-30">
              <Icons.Quote />
            </div>

            {/* Stars */}
            <Stars />

            {/* Quote text — transitions via key change */}
            <p
              key={active}
              className="font-cormorant text-ivory/80 text-xl md:text-2xl leading-relaxed
                         text-center my-7 animate-fadeIn"
            >
              "{cur.text}"
            </p>

            {/* Author */}
            <div className="text-center">
              <div className="text-4xl mb-2">{cur.avatar}</div>
              <p className="font-cinzel text-gold font-bold">{cur.name}</p>
              <p className="font-raleway text-ivory/40 text-[11px] tracking-widest mt-1">
                {cur.event}
              </p>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-7">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full border-0 cursor-pointer transition-all duration-300
                  ${i === active ? "bg-gold w-7" : "bg-gold/20 w-2"}`}
              />
            ))}
          </div>
        </div>

        {/* ── Mini review cards ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-12">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`text-left p-4 rounded-xl border transition-all duration-300 cursor-pointer
                bg-transparent w-full
                ${i === active
                  ? "border-gold bg-gold/8"
                  : "border-gold/15 hover:border-gold/35"
                }`}
            >
              <Stars count={5} />
              <p className="font-cinzel text-ivory/80 text-[11px] mt-2 leading-snug">{t.name}</p>
              <p className="font-raleway text-ivory/35 text-[10px] mt-1">{t.event}</p>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}