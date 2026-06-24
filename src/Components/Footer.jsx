import { BRAND, Icons } from "../constants";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const QUICK_LINKS = ["Home", "About Us", "Our Services", "Menu Highlights", "Gallery", "Testimonials", "Contact Us"];
const SERVICES    = ["Wedding Catering", "Corporate Events", "Birthday Parties", "Festival Catering", "Luxury Dining", "Destination Events"];

// ─── FOOTER ───────────────────────────────────────────────────────────────────
export default function Footer() {
  const scrollTo = (id) => {
    const clean = id.toLowerCase().replace(/\s.*/,"");
    if (clean === "home") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    document.getElementById(clean)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="border-t border-gold/15"
      style={{ background: "#07000d" }}
    >
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-0">

        {/* ── 4-column grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand column */}
          <div>
            <div className="font-cinzel text-gold text-2xl font-black tracking-[3px] mb-1">
              {BRAND.name}
            </div>
            <div className="font-raleway text-gold/40 text-[9px] tracking-[5px] uppercase mb-5">
              {BRAND.tagline}
            </div>
            <p className="font-cormorant text-ivory/45 text-lg leading-relaxed mb-6">
              India's most trusted premium catering brand — crafting royal experiences since {BRAND.founded}.
            </p>
            <div className="flex gap-3">
              {[Icons.Instagram, Icons.Facebook, Icons.Youtube].map((Icon, i) => (
                <button key={i} className="social-btn"><Icon /></button>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <FooterLinkColumn title="QUICK LINKS" items={QUICK_LINKS} onClick={scrollTo} />

          {/* Services */}
          <FooterLinkColumn title="OUR SERVICES" items={SERVICES} onClick={scrollTo} />

          {/* Contact */}
          <div>
            <h4 className="font-cinzel text-gold text-[11px] tracking-[3px] mb-6">CONTACT</h4>
            <div className="flex flex-col gap-4">
              <ContactRow Icon={Icons.MapPin} text={BRAND.address} href="#" />
              <ContactRow Icon={Icons.Phone}  text={BRAND.phone}   href={`tel:${BRAND.phone}`} />
              <ContactRow Icon={Icons.Mail}   text={BRAND.email}   href={`mailto:${BRAND.email}`} />
            </div>
            <div
              className="mt-5 p-4 rounded-xl border border-gold/20"
              style={{ background: "rgba(212,175,55,0.06)" }}
            >
              <p className="font-cinzel text-gold text-[10px] tracking-widest mb-1">HOURS</p>
              <p className="font-raleway text-ivory/55 text-sm">{BRAND.hours}</p>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="gold-divider-full" />
        <div className="flex flex-wrap justify-between items-center gap-4 py-6">
          <p className="font-raleway text-ivory/25 text-xs">
            © {new Date().getFullYear()} Regal Bites Royal Catering Co. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((l) => (
              <a
                key={l}
                href="#"
                className="font-raleway text-ivory/25 text-xs no-underline
                           hover:text-gold transition-colors duration-200"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function FooterLinkColumn({ title, items, onClick }) {
  return (
    <div>
      <h4 className="font-cinzel text-gold text-[11px] tracking-[3px] mb-6">{title}</h4>
      <ul className="space-y-3 list-none p-0 m-0">
        {items.map((item) => (
          <li key={item}>
            <button
              onClick={() => onClick(item)}
              className="font-raleway text-ivory/45 text-sm flex items-center gap-2 bg-transparent
                         border-0 cursor-pointer p-0 hover:text-gold transition-colors duration-200"
            >
              <span className="text-gold/35">›</span> {item}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactRow({ Icon, text, href }) {
  return (
    <a href={href} className="flex gap-3 items-start no-underline group">
      <span className="text-gold mt-0.5 group-hover:scale-110 transition-transform">
        <Icon />
      </span>
      <span className="font-raleway text-ivory/45 text-sm leading-relaxed">{text}</span>
    </a>
  );
}