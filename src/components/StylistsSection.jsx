import { Check, Star, UserCheck } from "lucide-react";
import { STYLISTS } from "../data/salonData";

export default function StylistsSection({ selectedStylist, onSelectStylist }) {
  return (
    <section
      id="stylists"
      className="border-t border-white/8 bg-[#110F0E] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]">
              Senior Artists
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#F7F3EC] sm:text-4xl">
              Meet Our Master Stylists
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A8A29E]">
            Prefer a specific expert? Tap <strong className="text-[#F7F3EC]">Book with Stylist</strong> to lock them directly into your WhatsApp booking.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {STYLISTS.map((stylist) => {
            const isSelected = selectedStylist === stylist.name;
            return (
              <div
                key={stylist.id}
                className={`group overflow-hidden rounded-3xl border transition-all ${
                  isSelected
                    ? "border-[#D4AF6A] bg-[#1E1B18] ring-1 ring-[#D4AF6A]/40"
                    : "border-white/10 bg-[#161412] hover:border-white/25"
                }`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={stylist.image}
                    alt={`${stylist.name} — ${stylist.role}`}
                    loading="lazy"
                    className="aspect-[4/4.5] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-[#0C0B0A]/80 px-2.5 py-1 text-xs font-semibold text-[#D4AF6A] backdrop-blur-sm">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {stylist.rating}
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]">
                    {stylist.role}
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold text-[#F7F3EC]">
                    {stylist.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#A8A29E]">
                    {stylist.experience}
                  </p>
                  <p className="mt-2.5 text-sm text-[#D6D3D1]">
                    {stylist.specialty}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectStylist(stylist.name)}
                    className={`mt-5 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-emerald-500 text-white"
                        : "border border-[#D4AF6A]/45 bg-[#D4AF6A]/10 text-[#D4AF6A] hover:bg-[#D4AF6A] hover:text-[#0C0B0A]"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-4 w-4" />
                        Selected for Booking
                      </>
                    ) : (
                      <>
                        <UserCheck className="h-4 w-4" />
                        Book with {stylist.name.split(" ")[0]}
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
