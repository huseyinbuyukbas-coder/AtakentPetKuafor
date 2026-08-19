import React, { useState, useEffect } from "react";
import { Phone, MessageCircle, Menu, X, Clock, MapPin, Scissors, Sparkles, Heart } from "lucide-react";
import { BUSINESS } from "../data/business";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Ana Sayfa", href: "#hero" },
    { label: "Hizmetler", href: "#hizmetler" },
    { label: "Hakkımızda", href: "#hakkimizda" },
    { label: "Neden Biz?", href: "#neden-biz" },
    { label: "Yorumlar", href: "#yorumlar" },
    { label: "Galeri", href: "#galeri" },
    { label: "İletişim", href: "#iletisim" },
  ];

  return (
    <>
      {/* Top micro bar for quick trust information */}
      <div className="bg-[#4A3728] text-[#F1EDE4] text-xs py-2 px-4 border-b border-[#5A4332] hidden sm:block">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-[#D4C8B8]">
              <Clock className="w-3.5 h-3.5 text-[#98A382]" />
              <span>{BUSINESS.statusText}</span>
            </span>
            <span className="flex items-center gap-1.5 text-[#D4C8B8]">
              <MapPin className="w-3.5 h-3.5 text-[#E6C994]" />
              <span>{BUSINESS.district}, İstanbul</span>
            </span>
          </div>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <span className="text-[#E6C994] font-semibold">★ {BUSINESS.googleRating}</span>
              <span className="text-[#C5B7A5]">({BUSINESS.googleReviewCount} Google Yorumu)</span>
            </span>
            <a
              href={BUSINESS.phoneLink}
              id="header-top-phone"
              className="font-medium text-[#F1EDE4] hover:text-[#E6C994] transition-colors flex items-center gap-1"
            >
              <Phone className="w-3 h-3 text-[#98A382]" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        id="main-header"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-[#E5E1D8] py-3"
            : "bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#E5E1D8] py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#hero" id="brand-logo" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-[#798066] flex items-center justify-center text-white shadow-md shadow-[#798066]/25 group-hover:scale-105 transition-transform">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <div className="font-heading font-extrabold text-lg sm:text-xl tracking-tight text-[#4A3728] uppercase flex items-center gap-1.5">
                <span>Atakent</span>
                <span className="text-[#798066]">Pet Kuaför</span>
              </div>
              <p className="text-[11px] text-[#6B5A4D] font-medium tracking-wide">
                Anestezisiz Kedi & Köpek Bakımı
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#4A3728] hover:text-[#798066] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={BUSINESS.phoneLink}
              id="header-call-btn"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold text-[#4A3728] bg-[#F1EDE4] hover:bg-[#E5E0D5] transition-colors border border-[#E5E1D8]"
              title="Telefonla Ulaşın"
            >
              <Phone className="w-3.5 h-3.5 text-[#798066]" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>

            <a
              href={BUSINESS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              id="header-whatsapp-btn"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-[#25D366] hover:bg-[#128C7E] active:scale-95 shadow-md shadow-[#25D366]/20 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Randevu Al</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={BUSINESS.phoneLink}
              className="sm:hidden w-10 h-10 rounded-full bg-[#F1EDE4] text-[#4A3728] flex items-center justify-center border border-[#E5E1D8]"
              aria-label="Telefonla Ara"
            >
              <Phone className="w-4 h-4 text-[#798066]" />
            </a>

            <button
              type="button"
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#4A3728] hover:bg-[#F1EDE4] transition-colors focus:outline-none"
              aria-label="Menüyü Aç/Kapat"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer-overlay"
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            id="mobile-drawer-content"
            className="fixed top-0 right-0 w-4/5 max-w-sm h-full bg-[#FDFBF7] shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E1D8]">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#798066] flex items-center justify-center text-white">
                    <Scissors className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="font-bold text-sm text-[#4A3728] uppercase">ATAKENT PET KUAFÖR</h2>
                    <p className="text-[11px] text-[#6B5A4D]">İstanbul Pet Bakım</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-[#6B5A4D] hover:bg-[#F1EDE4]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-2 mt-2">
                <div className="bg-[#F1EDE4] rounded-2xl p-3 text-xs text-[#4A3728] mb-4">
                  <p className="font-semibold flex items-center gap-1.5 text-[#4A3728]">
                    <Sparkles className="w-3.5 h-3.5 text-[#798066]" />
                    Anestezisiz Kedi & Köpek Tıraşı
                  </p>
                  <p className="text-[11px] text-[#6B5A4D] mt-1">
                    {BUSINESS.statusText}
                  </p>
                </div>

                <nav className="flex flex-col space-y-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3 py-2.5 rounded-xl text-base font-medium text-[#4A3728] hover:bg-[#F1EDE4] hover:text-[#798066] transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5E1D8] space-y-3">
              <a
                href={BUSINESS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full text-sm font-bold text-white bg-[#25D366] hover:bg-[#128C7E] shadow-sm"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                WhatsApp'tan Randevu Al
              </a>

              <a
                href={BUSINESS.phoneLink}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full text-sm font-semibold text-[#4A3728] bg-[#F1EDE4] hover:bg-[#E5E0D5]"
              >
                <Phone className="w-4 h-4 text-[#798066]" />
                Şimdi Ara: {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
