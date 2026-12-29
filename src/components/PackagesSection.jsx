import { Check, Sparkles } from "lucide-react";
import { PACKAGES } from "../data/salonData";

export default function PackagesSection({ selectedPackageId, onSelectPackage }) {
  return (
    <section id="packages" className="border-t border-white/8 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]">
            Signature Combos
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[#F7F3EC] sm:text-4xl">
            Curated Rituals with Extra Value
          </h2>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {PACKAGES.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;
            const savings = pkg.originalPrice - pkg.price;

            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-3xl border p-6 transition-all ${
                  pkg.featured
                    ? "border-[#D4AF6A] bg-gradient-to-b from-[#211C14] to-[#161412] shadow-xl shadow-[#D4AF6A]/10"
                    : "border-white/10 bg-[#161412]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                        pkg.featured
                          ? "bg-[#D4AF6A] text-[#0C0B0A]"
                          : "bg-white/8 text-[#D4AF6A]"
                      }`}
                    >
                      <Sparkles className="h-3 w-3" />
                      {pkg.audience}
                    </span>
                    <span className="text-xs font-semibold text-emerald-400">
                      Save ₹{savings}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold text-[#F7F3EC]">
                    {pkg.name}
                  </h3>

                  <div className="mt-3 flex items-baseline gap-2.5">
                    <span className="text-3xl font-bold text-[#F7F3EC]">
                      ₹{pkg.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-sm text-[#A8A29E]/60 line-through">
                      ₹{pkg.originalPrice.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs text-[#A8A29E]">• {pkg.duration}</span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" />
                        <span className="text-[#D6D3D1]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.id)}
                  className={`mt-7 w-full rounded-full py-3 text-sm font-semibold transition-all ${
                    isSelected
                      ? "bg-emerald-500 text-white"
                      : pkg.featured
                      ? "bg-[#D4AF6A] text-[#0C0B0A] hover:bg-[#E2C285]"
                      : "border border-white/15 bg-white/5 text-[#F7F3EC] hover:border-[#D4AF6A] hover:bg-[#D4AF6A] hover:text-[#0C0B0A]"
                  }`}
                >
                  {isSelected ? "Package Selected ✓" : "Book This Ritual"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
