import { BRAND, Icons } from "../constants";

// ─── FLOATING BUTTONS ────────────────────────────────────────────────────────
// WhatsApp bubble (bottom-right, always visible)
// Sticky mobile CTA bar (bottom, mobile only)

export default function FloatingButtons() {
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  const waLink = `https://wa.me/${BRAND.whatsapp}?text=Hi! I'd like to inquire about catering services.`;

  return (
    <>
      {/* ── WhatsApp bubble ── */}
      <a
        href={waLink}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-24 right-6 z-50 w-14 h-14 rounded-full flex items-center
                   justify-center shadow-[0_6px_30px_rgba(37,211,102,0.45)]
                   hover:scale-110 transition-transform duration-300 animate-pulseGold"
        style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}
        aria-label="Chat on WhatsApp"
      >
        <Icons.Whatsapp />
      </a>

      {/* ── Sticky mobile CTA bar (hidden on md+) ── */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex gap-3 px-4 py-3
                   border-t border-gold/25"
        style={{ background: "linear-gradient(135deg, #25062c, #3B0A45)" }}
      >
        <a
          href={`tel:${BRAND.phone}`}
          className="flex-1 no-underline"
        >
          <button className="btn-outline w-full py-3.5 rounded-lg text-[11px] tracking-widest">
            📞 Call Now
          </button>
        </a>
        <button
          className="btn-primary flex-[2] py-3.5 rounded-lg text-[11px] tracking-widest"
          onClick={scrollToContact}
        >
          Book Free Consultation
        </button>
      </div>
    </>
  );
}