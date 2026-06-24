import { SectionTitle } from "../constants";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const MENUS = [
  {
    icon: "🍛",
    title: "Royal Indian",
    desc: "Dal Makhani, Paneer Tikka Masala, Biryani Royale",
  },
  {
    icon: "🫕",
    title: "Mughlai Feast",
    desc: "Shahi Korma, Raan-e-Sikandari, Dum Biryani",
  },
  {
    icon: "🥗",
    title: "Continental",
    desc: "Caesar Salad, Grilled Tenderloin, Pasta Stations",
  },
  {
    icon: "🔥",
    title: "Live Counters",
    desc: "Live Chaat, Tawa Kebab, Grill & Pasta Bar",
  },
  {
    icon: "🍰",
    title: "Dessert Paradise",
    desc: "Gulab Jamun, Rasmalai, Gajar Halwa, Live Jalebi",
  },
  {
    icon: "🥤",
    title: "Beverage Bar",
    desc: "Fresh Juices, Mocktails, Lassi, Masala Chai",
  },
];

// ─── MENU HIGHLIGHTS ──────────────────────────────────────────────────────────
export default function MenuHighlights() {
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="menu"
      className="py-24"
      style={{ background: "linear-gradient(180deg, #1a061e 0%, #0f0314 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="reveal">
          <SectionTitle
            sub="Signature Menu"
            title="A Culinary Journey"
            desc="Every dish is a masterpiece, crafted with the finest ingredients and generations of expertise."
          />
        </div>

        {/* Grid of menu cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MENUS.map((m, i) => (
            <div
              key={m.title}
              className="menu-card reveal aspect-[4/3]"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Background */}
              <div
                className="absolute inset-0 flex items-center justify-center text-7xl"
                style={{ background: "linear-gradient(135deg, rgba(59,10,69,0.7), rgba(26,6,30,0.9))" }}
              >
                {m.icon}
              </div>

              {/* Default label (always visible) */}
              <div
                className="absolute bottom-0 left-0 right-0 p-5"
                style={{ background: "linear-gradient(to top, rgba(26,6,30,0.95), transparent)" }}
              >
                <h3 className="font-cinzel text-ivory text-lg font-bold">{m.title}</h3>
              </div>

              {/* Hover overlay */}
              <div className="menu-card-overlay" />

              {/* Hover content */}
              <div className="menu-card-content">
                <h3 className="font-cinzel text-gold text-lg font-bold mb-2">{m.title}</h3>
                <p className="font-raleway text-ivory/70 text-sm leading-relaxed">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* {/* MARQUEE TEST */}
        {/* <div className="w-full overflow-hidden whitespace-nowrap  ">
          <div className="flex w-max animate-marquee ml-[50%]">
            <span className="mx-8">🚀 Hello</span>
            <span className="mx-8">⚡ World</span>
            <span className="mx-8">🚀 Hello</span>
            <span className="mx-8">⚡ World</span>
            <span className="mx-8">🚀 Hello</span>
            <span className="mx-8">⚡ World</span>
            <span className="mx-8">🚀 Hello</span>
            <span className="mx-8">⚡ World</span>
            <span className="mx-8">🚀 Hello</span>
            <span className="mx-8">⚡ World</span>
            </div>
        </div>  */}

        {/* <div className="w-full overflow-hidden">
          <div className="flex w-max animate-marquee">
            <div className="flex">
              <span className="mx-8">🚀 Hello</span>
              <span className="mx-8">⚡ World</span>
            </div>

            <div className="flex">
              <span className="mx-8">🚀 Hello</span>
              <span className="mx-8">⚡ World</span>
              <span className="mx-8">🚀 Hello</span>
              <span className="mx-8">⚡ World</span>
              <span className="mx-8">🚀 Hello</span>
              <span className="mx-8">⚡ World</span>
              <span className="mx-8">🚀 Hello</span>
              <span className="mx-8">⚡ World</span>
            </div>
          </div>
        </div> */}


        {/* CTA */}
        <div className="reveal text-center mt-12">
          <button
            className="btn-primary px-12 py-5 rounded text-sm tracking-widest"
            onClick={scrollToContact}
          >
            Request Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}