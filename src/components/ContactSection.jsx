import { useState } from "react";
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import {
  QUICK_QUERIES,
  SALON_CONFIG,
  buildWhatsAppUrl,
} from "../data/salonData";

export default function ContactSection() {
  const [customQuery, setCustomQuery] = useState("");

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    SALON_CONFIG.address
  )}`;

  const handleCustomQuery = (e) => {
    e.preventDefault();
    const message = customQuery.trim()
      ? `Hi ${SALON_CONFIG.name}, I have a query:\n${customQuery.trim()}`
      : `Hi ${SALON_CONFIG.name}, I have a quick question about your services.`;
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="border-t border-white/8 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact + Map Card */}
          <div className="space-y-4 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]">
                Visit the Lounge
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#F7F3EC] sm:text-4xl">
                Direct Desk &amp; Directions
              </h2>
            </div>

            <a
              href={`tel:+${SALON_CONFIG.whatsappNumber}`}
              className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#161412] p-4 transition-colors hover:border-[#D4AF6A]/60"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D4AF6A] text-[#0C0B0A]">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-[#A8A29E]">Call / WhatsApp Booking Desk</p>
                <p className="text-sm font-semibold text-[#F7F3EC]">
                  {SALON_CONFIG.displayPhone}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#161412] p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/8 text-[#D4AF6A]">
                <Clock className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-[#A8A29E]">Salon Hours</p>
                <p className="text-sm font-semibold text-[#F7F3EC]">
                  {SALON_CONFIG.timings}
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#161412]">
              <iframe
                title="Sample Saloon Location Map"
                src="https://maps.google.com/maps?q=Pune%20High%20Street&t=&z=14&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                className="h-44 w-full grayscale invert-[0.9] contrast-110"
              />
              <div className="flex items-center justify-between gap-3 p-4">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" />
                  <p className="text-xs leading-relaxed text-[#D6D3D1]">
                    {SALON_CONFIG.address}
                  </p>
                </div>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#D4AF6A] px-3.5 py-2 text-xs font-semibold text-[#0C0B0A] hover:bg-[#E2C285]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Directions
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: 1-Tap Quick Query on WhatsApp */}
          <div className="rounded-3xl border border-white/10 bg-[#161412] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-sans text-lg font-semibold text-[#F7F3EC]">
                  1-Tap WhatsApp Query
                </h3>
                <p className="text-xs text-[#A8A29E]">
                  Tap any preset question below to message {SALON_CONFIG.rawPhone} instantly.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {QUICK_QUERIES.map((query) => (
                <a
                  key={query}
                  href={buildWhatsAppUrl(query)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#0C0B0A] px-4 py-3.5 text-left text-xs font-medium text-[#F7F3EC] transition-all hover:border-emerald-500/60 hover:bg-emerald-500/10"
                >
                  <span>{query}</span>
                  <Send className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                </a>
              ))}
            </div>

            <form
              onSubmit={handleCustomQuery}
              className="mt-6 border-t border-white/10 pt-5"
            >
              <label
                htmlFor="noir-custom-query"
                className="block text-xs font-semibold uppercase tracking-wider text-[#A8A29E]"
              >
                Or send a quick custom question
              </label>
              <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="noir-custom-query"
                  type="text"
                  placeholder="Type your question (optional)..."
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  className="flex-1 rounded-full border border-white/15 bg-[#0C0B0A] px-4 py-3 text-sm text-[#F7F3EC] placeholder:text-[#A8A29E]/60 focus:border-[#D4AF6A] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-600"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Ask on WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
