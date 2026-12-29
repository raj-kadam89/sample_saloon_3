import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  Clock,
  MessageCircle,
  Sparkles,
  User,
  UserCheck,
  X,
} from "lucide-react";
import {
  PACKAGES,
  QUICK_NOTE_CHIPS,
  SALON_CONFIG,
  SERVICES,
  STYLISTS,
  TIME_SLOTS,
  buildWhatsAppUrl,
} from "../data/salonData";

function getUpcomingDates(count = 6) {
  const days = [];
  const now = new Date();
  for (let i = 0; i < count; i += 1) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const iso = d.toISOString().split("T")[0];
    const shortLabel =
      i === 0
        ? "Today"
        : i === 1
        ? "Tomorrow"
        : d.toLocaleDateString("en-IN", { weekday: "short" });
    const dateLabel = d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });
    const fullLabel = d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
    days.push({ iso, shortLabel, dateLabel, fullLabel });
  }
  return days;
}

const STYLIST_CHOICES = ["Any Available Expert", ...STYLISTS.map((s) => s.name)];

export default function BookingSection({
  selectedServiceIds,
  onToggleService,
  selectedPackageId,
  onClearPackage,
  onSelectPackageOnly,
  selectedStylist,
  onChangeStylist,
}) {
  const upcomingDates = useMemo(() => getUpcomingDates(6), []);

  const [selectedDate, setSelectedDate] = useState(upcomingDates[0].iso);
  const [selectedSlot, setSelectedSlot] = useState("11:00 AM");
  const [selectedNotes, setSelectedNotes] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [showAllServices, setShowAllServices] = useState(false);

  const selectedServices = useMemo(
    () => SERVICES.filter((s) => selectedServiceIds.includes(s.id)),
    [selectedServiceIds]
  );

  const selectedPackage = useMemo(
    () => PACKAGES.find((p) => p.id === selectedPackageId) || null,
    [selectedPackageId]
  );

  const totalAmount = useMemo(() => {
    const servicesSum = selectedServices.reduce((sum, s) => sum + s.price, 0);
    return servicesSum + (selectedPackage ? selectedPackage.price : 0);
  }, [selectedServices, selectedPackage]);

  const formattedDate = useMemo(() => {
    const preset = upcomingDates.find((d) => d.iso === selectedDate);
    if (preset) return `${preset.shortLabel} (${preset.fullLabel})`;
    if (!selectedDate) return "Not selected";
    const parsed = new Date(`${selectedDate}T00:00:00`);
    return parsed.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }, [selectedDate, upcomingDates]);

  const toggleNote = (note) => {
    setSelectedNotes((prev) =>
      prev.includes(note) ? prev.filter((item) => item !== note) : [...prev, note]
    );
  };

  const visibleServices = showAllServices ? SERVICES : SERVICES.slice(0, 8);

  const handleConfirmWhatsApp = (e) => {
    e.preventDefault();
    if (selectedServices.length === 0 && !selectedPackage) {
      setErrorMsg("Please tap at least 1 service or package above.");
      return;
    }
    if (!customerName.trim()) {
      setErrorMsg("Please enter your name to reserve your slot.");
      return;
    }
    const cleanPhone = customerPhone.replace(/\D/g, "");
    if (cleanPhone.length > 0 && cleanPhone.length < 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number (or leave blank).");
      return;
    }

    setErrorMsg("");

    const itemLines = [];
    if (selectedPackage) {
      itemLines.push(`• Package: ${selectedPackage.name} (₹${selectedPackage.price})`);
    }
    selectedServices.forEach((service) => {
      itemLines.push(`• ${service.name} (₹${service.price})`);
    });

    const messageLines = [
      `Hello *${SALON_CONFIG.name}*! I would like to book an appointment.`,
      "",
      `*Client:* ${customerName.trim()}`,
      cleanPhone ? `*Mobile:* ${cleanPhone}` : null,
      `*Preferred Stylist:* ${selectedStylist}`,
      `*Date:* ${formattedDate}`,
      `*Time Slot:* ${selectedSlot}`,
      "",
      `*Selected Services:*`,
      ...itemLines,
      "",
      `*Estimated Total:* ₹${totalAmount.toLocaleString("en-IN")}`,
      selectedNotes.length > 0 ? `*Notes:* ${selectedNotes.join(", ")}` : null,
      "",
      `Please confirm my slot. Thank you!`,
    ].filter((line) => line !== null);

    window.open(buildWhatsAppUrl(messageLines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="booking"
      className="border-t border-white/8 bg-[#110F0E] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]">
            Instant WhatsApp Booking
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[#F7F3EC] sm:text-4xl">
            Tap, Confirm &amp; Walk Right In
          </h2>
          <p className="mt-2 text-sm text-[#A8A29E]">
            Minimal typing — choose your services, stylist, date &amp; time slot with one tap. Sends directly to WhatsApp ({SALON_CONFIG.rawPhone}).
          </p>
        </div>

        <form
          onSubmit={handleConfirmWhatsApp}
          className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start"
          noValidate
        >
          <div className="space-y-6 rounded-3xl border border-white/10 bg-[#161412] p-5 sm:p-7 lg:col-span-7">
            {/* Step 1: Services & Packages */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label className="text-sm font-semibold text-[#F7F3EC]">
                  1. Tap Services or Ritual Package
                </label>
                <span className="text-xs text-[#A8A29E]">Multi-select</span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {PACKAGES.map((pkg) => {
                  const active = selectedPackageId === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() =>
                        active ? onClearPackage() : onSelectPackageOnly(pkg.id)
                      }
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                        active
                          ? "border-[#D4AF6A] bg-[#D4AF6A] text-[#0C0B0A]"
                          : "border-[#D4AF6A]/40 bg-[#D4AF6A]/10 text-[#D4AF6A] hover:border-[#D4AF6A]"
                      }`}
                    >
                      <Sparkles className="h-3 w-3" />
                      {pkg.name} • ₹{pkg.price}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {visibleServices.map((service) => {
                  const active = selectedServiceIds.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => onToggleService(service.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                        active
                          ? "border-[#F7F3EC] bg-[#F7F3EC] text-[#0C0B0A]"
                          : "border-white/12 bg-[#0C0B0A] text-[#D6D3D1] hover:border-white/35"
                      }`}
                    >
                      {active && <Check className="h-3 w-3 text-[#0C0B0A]" />}
                      <span>{service.name}</span>
                      <span className={active ? "text-[#0C0B0A]/75" : "text-[#A8A29E]"}>
                        ₹{service.price}
                      </span>
                    </button>
                  );
                })}
              </div>

              {SERVICES.length > 8 && (
                <button
                  type="button"
                  onClick={() => setShowAllServices((prev) => !prev)}
                  className="mt-2.5 text-xs font-semibold text-[#D4AF6A] hover:underline"
                >
                  {showAllServices
                    ? "Show fewer services"
                    : `+ Show all ${SERVICES.length} services`}
                </button>
              )}
            </div>

            {/* Step 2: Stylist Preference */}
            <div className="border-t border-white/10 pt-5">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F7F3EC]">
                <UserCheck className="h-4 w-4 text-[#D4AF6A]" />
                2. Preferred Stylist
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {STYLIST_CHOICES.map((name) => {
                  const active = selectedStylist === name;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => onChangeStylist(name)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                        active
                          ? "border-[#D4AF6A] bg-[#D4AF6A] text-[#0C0B0A]"
                          : "border-white/12 bg-[#0C0B0A] text-[#D6D3D1] hover:border-[#D4AF6A]/50"
                      }`}
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Date */}
            <div className="border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="noir-custom-date"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F7F3EC]"
                >
                  <Calendar className="h-4 w-4 text-[#D4AF6A]" />
                  3. Pick Date
                </label>
                <input
                  id="noir-custom-date"
                  type="date"
                  min={upcomingDates[0].iso}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="rounded-lg border border-white/15 bg-[#0C0B0A] px-2.5 py-1 text-xs font-medium text-[#F7F3EC] [color-scheme:dark] focus:border-[#D4AF6A] focus:outline-none"
                />
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {upcomingDates.map((day) => {
                  const active = selectedDate === day.iso;
                  return (
                    <button
                      key={day.iso}
                      type="button"
                      onClick={() => setSelectedDate(day.iso)}
                      className={`rounded-xl border px-2 py-2.5 text-center transition-all ${
                        active
                          ? "border-[#D4AF6A] bg-[#D4AF6A] text-[#0C0B0A]"
                          : "border-white/10 bg-[#0C0B0A] text-[#F7F3EC] hover:border-white/30"
                      }`}
                    >
                      <span className="block text-[11px] font-semibold uppercase tracking-wide opacity-80">
                        {day.shortLabel}
                      </span>
                      <span className="mt-0.5 block text-xs font-bold">
                        {day.dateLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Time Slot */}
            <div className="border-t border-white/10 pt-5">
              <label className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F7F3EC]">
                <Clock className="h-4 w-4 text-[#D4AF6A]" />
                4. Pick Time Slot
              </label>

              <div className="mt-3 space-y-3">
                {Object.entries(TIME_SLOTS).map(([period, slots]) => (
                  <div key={period} className="flex flex-wrap items-center gap-2">
                    <span className="w-20 text-xs font-semibold text-[#A8A29E]">
                      {period}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {slots.map((slot) => {
                        const active = selectedSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                              active
                                ? "border-[#F7F3EC] bg-[#F7F3EC] text-[#0C0B0A]"
                                : "border-white/12 bg-[#0C0B0A] text-[#D6D3D1] hover:border-white/35"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 5: Minimal Details */}
            <div className="border-t border-white/10 pt-5">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F7F3EC]">
                <User className="h-4 w-4 text-[#D4AF6A]" />
                5. Your Name &amp; Optional Mobile
              </span>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="noir-name"
                    className="mb-1 block text-xs font-medium text-[#A8A29E]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="noir-name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="e.g. Rohan / Ananya"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (errorMsg) setErrorMsg("");
                    }}
                    className="w-full rounded-xl border border-white/15 bg-[#0C0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC] placeholder:text-[#A8A29E]/60 focus:border-[#D4AF6A] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="noir-phone"
                    className="mb-1 block text-xs font-medium text-[#A8A29E]"
                  >
                    Mobile Number (Optional)
                  </label>
                  <input
                    id="noir-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value.replace(/[^\d]/g, ""));
                      if (errorMsg) setErrorMsg("");
                    }}
                    className="w-full rounded-xl border border-white/15 bg-[#0C0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC] placeholder:text-[#A8A29E]/60 focus:border-[#D4AF6A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <span className="block text-xs font-medium text-[#A8A29E]">
                  Optional Quick Notes (Tap to add):
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {QUICK_NOTE_CHIPS.map((chip) => {
                    const active = selectedNotes.includes(chip);
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => toggleNote(chip)}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                          active
                            ? "border-[#D4AF6A] bg-[#D4AF6A]/15 text-[#D4AF6A]"
                            : "border-white/10 bg-[#0C0B0A] text-[#A8A29E] hover:border-white/30"
                        }`}
                      >
                        {active ? `✓ ${chip}` : `+ ${chip}`}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Sticky Gold-Accented Booking Summary */}
          <div className="rounded-3xl border border-[#D4AF6A]/35 bg-gradient-to-b from-[#1E1B16] to-[#141210] p-6 shadow-2xl lg:sticky lg:top-24 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF6A]">
                  Reservation Slip
                </p>
                <h3 className="mt-1 text-2xl font-semibold text-[#F7F3EC]">
                  {SALON_CONFIG.name}
                </h3>
              </div>
              <span className="rounded-full border border-[#D4AF6A]/30 bg-[#D4AF6A]/10 px-3 py-1 text-xs font-semibold text-[#D4AF6A]">
                Pay at Salon
              </span>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between text-[#A8A29E]">
                <span>Stylist</span>
                <span className="font-semibold text-[#F7F3EC]">{selectedStylist}</span>
              </div>
              <div className="flex items-center justify-between text-[#A8A29E]">
                <span>Date</span>
                <span className="font-semibold text-[#F7F3EC]">{formattedDate}</span>
              </div>
              <div className="flex items-center justify-between text-[#A8A29E]">
                <span>Time Slot</span>
                <span className="font-semibold text-[#F7F3EC]">{selectedSlot}</span>
              </div>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A8A29E]">
                Selected Services
              </p>

              {selectedServices.length === 0 && !selectedPackage ? (
                <p className="mt-2 rounded-xl border border-dashed border-white/15 p-3 text-xs text-[#A8A29E]">
                  Tap any service or package on the left to build your booking.
                </p>
              ) : (
                <ul className="mt-2.5 space-y-2">
                  {selectedPackage && (
                    <li className="flex items-center justify-between gap-2 rounded-xl bg-white/6 px-3 py-2 text-xs">
                      <div>
                        <span className="font-semibold text-[#D4AF6A]">Ritual: </span>
                        <span className="text-[#F7F3EC]">{selectedPackage.name}</span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="font-semibold text-[#F7F3EC]">
                          ₹{selectedPackage.price}
                        </span>
                        <button
                          type="button"
                          onClick={onClearPackage}
                          aria-label={`Remove ${selectedPackage.name}`}
                          className="text-[#A8A29E] hover:text-white"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  )}

                  {selectedServices.map((service) => (
                    <li
                      key={service.id}
                      className="flex items-center justify-between gap-2 rounded-xl bg-white/6 px-3 py-2 text-xs"
                    >
                      <span className="text-[#F7F3EC]">{service.name}</span>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="font-semibold text-[#F7F3EC]">
                          ₹{service.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleService(service.id)}
                          aria-label={`Remove ${service.name}`}
                          className="text-[#A8A29E] hover:text-white"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-5 flex items-baseline justify-between border-t border-white/10 pt-4">
              <span className="text-sm text-[#A8A29E]">Estimated Total</span>
              <span className="text-2xl font-bold text-[#D4AF6A]">
                ₹{totalAmount.toLocaleString("en-IN")}
              </span>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-red-400/40 bg-red-500/15 px-3.5 py-2.5 text-xs font-medium text-red-200"
              >
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-600"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Confirm Slot on WhatsApp</span>
            </button>

            <p className="mt-3 text-center text-[11px] text-[#A8A29E]">
              Instant confirmation via {SALON_CONFIG.displayPhone}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
