import { useMemo, useState } from "react";
import { Check, Clock, Plus, Search, X } from "lucide-react";
import { AUDIENCE_FILTERS, SERVICES } from "../data/salonData";

export default function ServicesSection({ selectedIds, onToggleService }) {
  const [audience, setAudience] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((service) => {
      const matchesAudience = audience === "all" || service.audience === audience;
      const matchesQuery =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q);
      return matchesAudience && matchesQuery;
    });
  }, [audience, searchQuery]);

  return (
    <section
      id="services"
      className="border-t border-white/8 bg-[#110F0E] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]">
              Curated Menu
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#F7F3EC] sm:text-4xl">
              Tailored Services for Every Look
            </h2>
          </div>

          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A8A29E]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search haircut, facial, beard..."
              aria-label="Search salon services"
              className="w-full rounded-full border border-white/12 bg-[#161412] py-2.5 pl-10 pr-9 text-sm text-[#F7F3EC] placeholder:text-[#A8A29E]/70 focus:border-[#D4AF6A] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A8A29E] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Audience Quick Switch */}
        <div
          className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Filter services by audience"
        >
          {AUDIENCE_FILTERS.map((filter) => {
            const active = audience === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setAudience(filter.id)}
                className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#D4AF6A] text-[#0C0B0A]"
                    : "border border-white/12 bg-[#161412] text-[#A8A29E] hover:border-[#D4AF6A]/40 hover:text-[#F7F3EC]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {filteredServices.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#161412] p-8 text-center">
            <p className="text-sm text-[#A8A29E]">
              No matching service found for &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setAudience("all");
                setSearchQuery("");
              }}
              className="mt-3 text-xs font-semibold text-[#D4AF6A] hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => {
              const isSelected = selectedIds.includes(service.id);
              return (
                <div
                  key={service.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                    isSelected
                      ? "border-[#D4AF6A] bg-[#1E1B18] ring-1 ring-[#D4AF6A]/35"
                      : "border-white/8 bg-[#161412] hover:border-white/20"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF6A]">
                        {service.category}
                      </span>
                      {service.popular && (
                        <span className="rounded-full bg-[#D4AF6A]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#D4AF6A]">
                          Popular
                        </span>
                      )}
                    </div>

                    <div className="mt-2 flex items-start justify-between gap-3">
                      <h3 className="font-sans text-base font-semibold text-[#F7F3EC]">
                        {service.name}
                      </h3>
                      <span className="shrink-0 text-base font-bold text-[#F7F3EC]">
                        ₹{service.price.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[#A8A29E]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#A8A29E]">
                      <Clock className="h-3.5 w-3.5 text-[#D4AF6A]" />
                      {service.duration}
                    </span>

                    <button
                      type="button"
                      onClick={() => onToggleService(service.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                        isSelected
                          ? "bg-emerald-500 text-white"
                          : "border border-[#D4AF6A]/40 bg-[#D4AF6A]/10 text-[#D4AF6A] hover:bg-[#D4AF6A] hover:text-[#0C0B0A]"
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Selected
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          Select
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
