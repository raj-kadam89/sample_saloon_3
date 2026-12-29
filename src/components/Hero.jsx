import { ArrowRight, Award, ShieldCheck, Sparkles, Star } from "lucide-react";
import { SALON_CONFIG } from "../data/salonData";

const METRICS = [
  { value: "4.9★", label: "480+ Verified Reviews" },
  { value: "9+ Yrs", label: "Senior Stylist Team" },
  { value: "100%", label: "Sanitized Luxury Tools" },
  { value: "20 Sec", label: "WhatsApp Slot Booking" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Subtle champagne ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#D4AF6A]/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:pb-20 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/35 bg-[#D4AF6A]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF6A]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{SALON_CONFIG.tagline}</span>
            </div>

            <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-tight text-[#F7F3EC] sm:text-5xl lg:text-[3.6rem]">
              Where Precision Meets{" "}
              <span className="italic font-medium text-[#D4AF6A]">
                Modern Luxury.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A8A29E] sm:text-lg">
              Step into <strong className="font-semibold text-[#F7F3EC]">{SALON_CONFIG.name}</strong> — an upscale unisex lounge crafted for bespoke haircuts, keratin transformations, hot-towel grooming, and bridal artistry. Pick your stylist &amp; reserve on WhatsApp instantly.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4AF6A] px-6 py-3.5 text-sm font-semibold text-[#0C0B0A] shadow-lg shadow-[#D4AF6A]/15 transition-all hover:bg-[#E2C285]"
              >
                <span>Reserve Your Chair</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#stylists"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-[#F7F3EC] transition-colors hover:border-[#D4AF6A]/50 hover:bg-white/10"
              >
                <span>Meet Our Stylists</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6 text-xs text-[#A8A29E]">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-[#D4AF6A] text-[#D4AF6A]" />
                <strong className="text-[#F7F3EC]">{SALON_CONFIG.rating} Rated</strong> ({SALON_CONFIG.reviewCount} clients)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="h-4 w-4 text-[#D4AF6A]" />
                L&apos;Oréal &amp; Olaplex Certified Studio
              </span>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#161412] shadow-2xl shadow-black/60">
              <img
                src="/images/noir-hero.jpg"
                alt="Sample Saloon dark luxury unisex lounge interior"
                className="aspect-[16/11] w-full object-cover brightness-90 contrast-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0B0A]/75 via-[#0C0B0A]/15 to-[#0C0B0A]/25"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#0C0B0A]/85 px-4 py-3.5 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                      Zero Wait Priority
                    </p>
                    <p className="text-sm font-medium text-[#F7F3EC]">
                      Confirm via WhatsApp • Pay at Salon
                    </p>
                  </div>
                </div>
                <a
                  href="#booking"
                  className="shrink-0 rounded-full bg-[#D4AF6A] px-3.5 py-2 text-xs font-semibold text-[#0C0B0A] hover:bg-[#E2C285]"
                >
                  Book Slot
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 lg:grid-cols-4 lg:gap-4">
          {METRICS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/8 bg-[#161412] px-5 py-4"
            >
              <p className="font-display text-2xl font-semibold text-[#D4AF6A]">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-[#A8A29E]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
