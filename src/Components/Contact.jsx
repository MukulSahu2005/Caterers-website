import { useState } from "react";
import { BRAND, Icons, SectionTitle } from "../constants";

// ─── CONTACT ──────────────────────────────────────────────────────────────────
export default function Contact() {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", date: "", guests: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // 🔌 INTEGRATION POINT: send `form` to your backend / Formspree / EmailJS here
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: "", phone: "", email: "", date: "", guests: "", message: "" });
  };

  const CONTACT_INFO = [
    { Icon: Icons.Phone,  label: "Call / WhatsApp", value: BRAND.phone,   href: `tel:${BRAND.phone}` },
    { Icon: Icons.Mail,   label: "Email Us",         value: BRAND.email,   href: `mailto:${BRAND.email}` },
    { Icon: Icons.MapPin, label: "Head Office",      value: BRAND.address, href: "#" },
  ];

  return (
    <section
      id="contact"
      className="py-24"
      style={{ background: "linear-gradient(180deg, #0f0314 0%, #1a061e 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="reveal">
          <SectionTitle
            sub="Get In Touch"
            title="Book Your Royal Experience"
            desc="Fill in the details below and our event specialist will reach you within 2 hours."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* ── Left: Contact info ── */}
          <div className="reveal">
            <h3 className="font-cinzel text-gold text-xl font-bold mb-8">
              Let's Create Magic Together
            </h3>

            <div className="flex flex-col gap-6 mb-10">
              {CONTACT_INFO.map(({ Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex gap-4 items-start no-underline group"
                >
                  <div
                    className="w-12 h-12 min-w-[48px] rounded-xl flex items-center justify-center
                               text-gold border border-gold/25 transition-all duration-300
                               group-hover:bg-gold group-hover:text-[#1A1A1A]"
                    style={{ background: "rgba(212,175,55,0.08)" }}
                  >
                    <Icon />
                  </div>
                  <div>
                    <p className="font-raleway text-ivory/40 text-[10px] tracking-widest uppercase mb-1">
                      {label}
                    </p>
                    <p className="font-cormorant text-ivory text-lg leading-snug">{value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social */}
            <div className="gold-divider-full mb-6" />
            <div className="flex gap-3">
              {[Icons.Instagram, Icons.Facebook, Icons.Youtube].map((Icon, i) => (
                <button key={i} className="social-btn">
                  <Icon />
                </button>
              ))}
            </div>

            {/* Hours card */}
            <div
              className="mt-6 p-5 rounded-xl border border-gold/20"
              style={{ background: "rgba(212,175,55,0.07)" }}
            >
              <p className="font-cinzel text-gold text-[11px] tracking-widest mb-1">BUSINESS HOURS</p>
              <p className="font-raleway text-ivory/60 text-sm">{BRAND.hours}</p>
              <p className="font-raleway text-ivory/35 text-xs mt-1">
                Available for urgent inquiries 24/7
              </p>
            </div>
          </div>

          {/* ── Right: Form ── */}
          <div className="reveal" style={{ animationDelay: "0.2s" }}>
            <div
              className="relative rounded-2xl border border-gold/20 p-7 md:p-10"
              style={{ background: "linear-gradient(135deg, rgba(59,10,69,0.4), rgba(26,6,30,0.7))" }}
            >
              <div className="corner-tl" /><div className="corner-br" />

              {submitted ? (
                /* ── Success state ── */
                <div className="text-center py-16">
                  <div className="text-6xl mb-4">✨</div>
                  <h3 className="font-cinzel text-gold text-2xl mb-3">Inquiry Received!</h3>
                  <p className="font-cormorant text-ivory/65 text-lg">
                    Our event specialist will call you within 2 hours to plan your royal celebration.
                  </p>
                </div>
              ) : (
                /* ── Form ── */
                <form onSubmit={handleSubmit} className="space-y-4">

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField label="Full Name *" placeholder="Your Name" value={form.name} onChange={update("name")} required />
                    <FormField label="Phone *" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={update("phone")} required />
                  </div>

                  <FormField label="Email Address" placeholder="your@email.com" type="email" value={form.email} onChange={update("email")} />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField label="Event Date" type="date" value={form.date} onChange={update("date")} />
                    <FormField label="No. of Guests" placeholder="e.g. 300" value={form.guests} onChange={update("guests")} />
                  </div>

                  <div>
                    <label className="block font-raleway text-ivory/45 text-[10px] tracking-widest uppercase mb-2">
                      Your Message
                    </label>
                    <textarea
                      className="form-input resize-y"
                      rows={4}
                      placeholder="Tell us about your event, cuisine preferences, special requirements..."
                      value={form.message}
                      onChange={update("message")}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full py-5 rounded-lg text-sm tracking-widest"
                  >
                    Send Inquiry — Get Free Consultation
                  </button>

                  <p className="font-raleway text-ivory/30 text-[11px] text-center pt-1">
                    🔒 Your details are 100% confidential. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* ── Google Map ── */}
        <div
          className="reveal mt-14 rounded-xl overflow-hidden border-2 border-gold/25"
          style={{ height: "360px", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
        >
          <iframe
            title="Regal Bites Location"
            src={BRAND.mapEmbedSrc}
            width="100%"
            height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

      </div>
    </section>
  );
}

// ─── REUSABLE FORM FIELD ──────────────────────────────────────────────────────
function FormField({ label, placeholder, type = "text", value, onChange, required = false }) {
  return (
    <div>
      <label className="block font-raleway text-ivory/45 text-[10px] tracking-widest uppercase mb-2">
        {label}
      </label>
      <input
        className="form-input"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  );
}