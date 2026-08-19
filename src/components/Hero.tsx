import React from "react";
import { MessageCircle, Phone, Star, ShieldCheck, Heart, Sparkles, MapPin } from "lucide-react";
import { BUSINESS } from "../data/business";

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative overflow-hidden pt-6 pb-16 lg:py-20 bg-[#FDFBF7]">
      {/* Background ambient accents */}
      <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-[#F1EDE4]/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -z-10 w-80 h-80 bg-[#E5E1D8]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Core Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Eyebrow badge */}
            <div className="inline-block px-3.5 py-1.5 bg-[#F1EDE4] text-[#798066] text-xs font-bold rounded-md uppercase tracking-widest shadow-xs">
              Atakent'in En Sevilen Pet Kuaförü
            </div>

            {/* Main Headline */}
            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight text-[#4A3728] leading-[1.1]">
              Patili Dostlarınız <br className="hidden sm:inline" />
              <span className="text-[#798066] underline decoration-[#E5E1D8] underline-offset-8">
                Emin Ellerde
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-[#6B5A4D] max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Anestezisiz kedi tıraşı, köpek tıraşı ve özenli bakım hizmetleriyle patili dostlarınız için güvenilir bir aile işletmesi.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href={BUSINESS.phoneLink}
                id="hero-phone-cta"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-bold text-white bg-[#4A3728] hover:bg-[#38291E] active:scale-98 shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <Phone className="w-5 h-5 text-[#E6C994]" />
                <span>Hemen Arayın</span>
              </a>

              <a
                href={BUSINESS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-whatsapp-cta"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl text-base font-bold text-white bg-[#25D366] hover:bg-[#128C7E] active:scale-98 shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>WhatsApp'tan Randevu Al</span>
              </a>
            </div>

            {/* Fast WhatsApp Support Text */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-1">
              <div className="flex flex-col text-left">
                <span className="text-[11px] font-bold text-[#A8A29E] uppercase tracking-wider">
                  Doğrudan İletişim & WhatsApp Hattı
                </span>
                <span className="text-sm font-extrabold text-[#4A3728] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  {BUSINESS.phoneDisplay}
                </span>
              </div>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#E5E1D8] pt-6 text-left">
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-[#798066]">4.8/5</span>
                <span className="text-xs font-medium text-[#6B5A4D]">148 Google Yorumu</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-[#798066]">5/5</span>
                <span className="text-xs font-medium text-[#6B5A4D]">Yandex Puanı</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-[#798066]">Anestezisiz</span>
                <span className="text-xs font-medium text-[#6B5A4D]">Kedi Tıraşı Yaklaşımı</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Photo Showcase & Floating Testimonial Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Image Frame with 8px crisp border and deep shadow */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-[#F1EDE4] aspect-[4/4.4]">
                <img
                  src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800"
                  alt="Atakent Pet Kuaför - Patili Dostlarımız Emin Ellerde"
                  className="w-full h-full object-cover object-center transform hover:scale-103 transition-transform duration-700"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent z-10" />
                
                {/* Photo quote overlay */}
                <div className="absolute bottom-6 left-6 right-6 z-20 text-white">
                  <p className="italic text-sm opacity-95 font-serif leading-relaxed">
                    "Bülent Bey ve eşi, sabır ve sevgiyle yaklaşıyorlar. Gözümüz arkada kalmıyor."
                  </p>
                  <p className="text-xs font-bold mt-2 uppercase tracking-widest text-[#E6C994]">
                    — Bonnie'nin Ailesi (Google Yorumu)
                  </p>
                </div>
              </div>

              {/* Floating Google Rating Pill */}
              <div className="absolute -top-4 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-xl border border-[#E5E1D8] flex items-center gap-3 z-30">
                <div className="w-10 h-10 rounded-full bg-[#F1EDE4] flex items-center justify-center text-[#798066] font-extrabold text-sm">
                  ★
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="font-extrabold text-sm text-[#4A3728]">4.8 / 5</span>
                    <span className="text-[10px] bg-[#F1EDE4] text-[#798066] font-bold px-1.5 py-0.5 rounded">
                      Google
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6B5A4D] font-medium">148 Mutlu Yorum</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
