import { useEffect, useState } from "react";
import { CalendarCheck, Menu, Phone, Scissors, X } from "lucide-react";
import { SALON_CONFIG } from "../data/salonData";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#transformations", label: "Results" },
  { href: "#stylists", label: "Stylists" },
  { href: "#packages", label: "Packages" },
  { href: "#booking", label: "Book Slot" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ selectedCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(true);

  useEffect(() => {
    const checkStatus = () => {
      const hour = new Date().getHours();
      setIsOpenNow(hour >= SALON_CONFIG.openHour && hour < SALON_CONFIG.closeHour);
    };
    checkStatus();
    const timer = setInterval(checkStatus, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0C0B0A]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF6A]/40 bg-[#161412] text-[#D4AF6A] transition-transform group-hover:scale-105">
            <Scissors className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="font-display block text-xl font-semibold tracking-wide text-[#F7F3EC]">
              {SALON_CONFIG.name}
            </span>
            <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4AF6A]">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isOpenNow ? "bg-emerald-400" : "bg-amber-400"
                }`}
              />
              {isOpenNow ? "Open Now • Till 9 PM" : "Opens 10 AM"}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A8A29E] transition-colors hover:text-[#F7F3EC]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:+${SALON_CONFIG.whatsappNumber}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-sm font-medium text-[#F7F3EC] transition-colors hover:border-[#D4AF6A]/50 hover:bg-white/5"
          >
            <Phone className="h-4 w-4 text-[#D4AF6A]" />
            <span>{SALON_CONFIG.rawPhone}</span>
          </a>
          <a
            href="#booking"
            className="inline-flex items-center gap-2 rounded-full bg-[#D4AF6A] px-5 py-2.5 text-sm font-semibold text-[#0C0B0A] shadow-sm transition-all hover:bg-[#E2C285]"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>Book Now</span>
            {selectedCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0C0B0A] px-1.5 text-xs font-bold text-[#D4AF6A]">
                {selectedCount}
              </span>
            )}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F7F3EC] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#161412] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#F7F3EC] hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
              <a
                href={`tel:+${SALON_CONFIG.whatsappNumber}`}
                className="flex items-center justify-center gap-1.5 rounded-full border border-white/15 py-2.5 text-sm font-medium text-[#F7F3EC]"
              >
                <Phone className="h-4 w-4 text-[#D4AF6A]" />
                Call Desk
              </a>
              <a
                href="#booking"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#D4AF6A] py-2.5 text-sm font-semibold text-[#0C0B0A]"
              >
                Book Slot {selectedCount > 0 ? `(${selectedCount})` : ""}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
