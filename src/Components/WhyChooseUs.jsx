import { Icons, SectionTitle } from "../constants";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const REASONS = [
  { icon: "🧼", title: "FSSAI Certified Kitchen",   desc: "State-of-the-art kitchen meeting the highest hygiene standards with FSSAI certification and regular audits." },
  { icon: "🌿", title: "Freshest Ingredients",       desc: "Farm-fresh, seasonal ingredients sourced daily from trusted vendors. No compromises on freshness — ever." },
  { icon: "👔", title: "Professional Staff",          desc: "Uniformed, trained team ensuring impeccable service — from elegant setup to spotless cleanup." },
  { icon: "⏰", title: "On-Time Guarantee",           desc: "We treat your timeline as sacred. Everything is ready before the first guest arrives — always." },
  { icon: "📋", title: "Customizable Menus",          desc: "From Jain to vegan, 50 guests to 5,000 — every menu is crafted for your palate and preferences." },
  { icon: "🏆", title: "500+ Successful Events",      desc: "A proven track record of excellence across weddings, corporate events, and private celebrations." },
  { icon: "💰", title: "Transparent Pricing",         desc: "No hidden charges. No surprises. Detailed quotes — and we stick to them. Your trust is our priority." },
  { icon: "🎨", title: "Aesthetic Presentation",      desc: "Food is art. Every platter, buffet, and live station is a visual delight your guests will remember." },
];

const TRUST_BADGES = [
  "FSSAI Certified",
  "ISO 9001:2015",
  "Best Caterer Award 2023",
  "Google 4.9 ★",
  "Trusted by 500+ Families",
];

// ─── WHY CHOOSE US ────────────────────────────────────────────────────────────
export default function WhyChooseUs() {
  return (
    <section
      className="py-24"
      style={{ background: "linear-gradient(180deg, #0f0314 0%, #1a061e 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="reveal">
          <SectionTitle
            sub="Our Promise"
            title="Why Families Choose Us"
            desc="Built on trust, delivered with love — these are the pillars of Regal Bites."
          />
        </div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {REASONS.map((r, i) => (
            <div
              key={r.title}
              className="why-item reveal"
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              {/* Icon box */}
              <div
                className="w-12 h-12 min-w-[48px] rounded-xl flex items-center justify-center
                           text-2xl border border-gold/30"
                style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(212,175,55,0.05))" }}
              >
                {r.icon}
              </div>
              <div>
                <h4 className="font-cinzel text-gold text-[11px] font-bold tracking-wide mb-1.5">
                  {r.title}
                </h4>
                <p className="font-raleway text-ivory/55 text-[13px] leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust strip */}
        <div
          className="reveal mt-14 px-8 py-7 rounded-xl border border-gold/20
                     flex flex-wrap gap-5 items-center justify-center"
          style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.07), rgba(59,10,69,0.4))" }}
        >
          {TRUST_BADGES.map((badge) => (
            <div key={badge} className="flex items-center gap-2">
              <Icons.Check />
              <span className="font-cinzel text-ivory text-[11px] tracking-wide">{badge}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}