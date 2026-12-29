import { useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServicesSection from "./components/ServicesSection";
import BeforeAfterSection from "./components/BeforeAfterSection";
import StylistsSection from "./components/StylistsSection";
import PackagesSection from "./components/PackagesSection";
import BookingSection from "./components/BookingSection";
import GalleryAndReviews from "./components/GalleryAndReviews";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import { PACKAGES, SERVICES } from "./data/salonData";

export default function App() {
  const [selectedServiceIds, setSelectedServiceIds] = useState(["haircut-women"]);
  const [selectedPackageId, setSelectedPackageId] = useState(null);
  const [selectedStylist, setSelectedStylist] = useState("Any Available Expert");

  const scrollToBooking = () => {
    const el = document.getElementById("booking");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleToggleService = (serviceId) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleSelectPackage = (packageId) => {
    setSelectedPackageId((prev) => (prev === packageId ? null : packageId));
    scrollToBooking();
  };

  const handleSelectStylist = (stylistName) => {
    setSelectedStylist(stylistName);
    scrollToBooking();
  };

  const handleBookKeratin = () => {
    setSelectedServiceIds((prev) =>
      prev.includes("keratin-smooth") ? prev : [...prev, "keratin-smooth"]
    );
    scrollToBooking();
  };

  const selectedCount =
    selectedServiceIds.length + (selectedPackageId ? 1 : 0);

  const totalAmount = useMemo(() => {
    const servicesSum = SERVICES.filter((s) =>
      selectedServiceIds.includes(s.id)
    ).reduce((sum, s) => sum + s.price, 0);
    const pkg = PACKAGES.find((p) => p.id === selectedPackageId);
    return servicesSum + (pkg ? pkg.price : 0);
  }, [selectedServiceIds, selectedPackageId]);

  return (
    <div className="min-h-screen bg-[#0C0B0A] text-[#F7F3EC]">
      <Navbar selectedCount={selectedCount} />
      <main>
        <Hero />
        <ServicesSection
          selectedIds={selectedServiceIds}
          onToggleService={handleToggleService}
        />
        <BeforeAfterSection onBookKeratin={handleBookKeratin} />
        <StylistsSection
          selectedStylist={selectedStylist}
          onSelectStylist={handleSelectStylist}
        />
        <PackagesSection
          selectedPackageId={selectedPackageId}
          onSelectPackage={handleSelectPackage}
        />
        <BookingSection
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          selectedPackageId={selectedPackageId}
          onClearPackage={() => setSelectedPackageId(null)}
          onSelectPackageOnly={(id) => setSelectedPackageId(id)}
          selectedStylist={selectedStylist}
          onChangeStylist={setSelectedStylist}
        />
        <GalleryAndReviews />
        <ContactSection />
      </main>
      <Footer selectedCount={selectedCount} totalAmount={totalAmount} />
    </div>
  );
}
