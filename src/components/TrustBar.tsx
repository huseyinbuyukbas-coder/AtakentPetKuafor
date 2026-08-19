import React from "react";
import { Star, ShieldCheck, Heart, Users, Sparkles } from "lucide-react";
import { BUSINESS } from "../data/business";

export const TrustBar: React.FC = () => {
  return (
    <section className="py-8 bg-[#F1EDE4] border-y border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Short central reassurance banner */}
        <div className="text-center mb-6">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#798066] flex items-center justify-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Patili dostlarımızı yıllardır sevgi ve güvenle ağırlıyoruz</span>
            <Sparkles className="w-3.5 h-3.5" />
          </p>
        </div>

        {/* 4 Trust Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {/* Card 1: Google Rating */}
          <div className="bg-white rounded-2xl p-5 border border-[#E5E1D8] shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FDFBF7] text-[#798066] mb-2 border border-[#E5E1D8]">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div className="font-black text-2xl sm:text-3xl text-[#798066]">
              4.8 <span className="text-sm font-semibold text-[#6B5A4D]">/ 5</span>
            </div>
            <div className="text-xs font-bold text-[#4A3728] mt-1">Google Puanı</div>
            <div className="text-[11px] text-[#A8A29E] mt-0.5">148 Müşteri Yorumu</div>
          </div>

          {/* Card 2: Google Reviews */}
          <div className="bg-white rounded-2xl p-5 border border-[#E5E1D8] shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FDFBF7] text-[#798066] mb-2 border border-[#E5E1D8]">
              <Users className="w-5 h-5" />
            </div>
            <div className="font-black text-2xl sm:text-3xl text-[#798066]">
              148+
            </div>
            <div className="text-xs font-bold text-[#4A3728] mt-1">Doğrulanmış Deneyim</div>
            <div className="text-[11px] text-[#A8A29E] mt-0.5">Google İşletme Profili</div>
          </div>

          {/* Card 3: Yandex Rating */}
          <div className="bg-white rounded-2xl p-5 border border-[#E5E1D8] shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FDFBF7] text-[#798066] mb-2 border border-[#E5E1D8]">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div className="font-black text-2xl sm:text-3xl text-[#798066]">
              5 <span className="text-sm font-semibold text-[#6B5A4D]">/ 5</span>
            </div>
            <div className="text-xs font-bold text-[#4A3728] mt-1">Yandex Puanı</div>
            <div className="text-[11px] text-[#A8A29E] mt-0.5">15 Değerlendirme</div>
          </div>

          {/* Card 4: Anestezisiz Kedi Tıraşı */}
          <div className="bg-white rounded-2xl p-5 border border-[#E5E1D8] shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FDFBF7] text-[#798066] mb-2 border border-[#E5E1D8]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="font-black text-xl sm:text-2xl text-[#798066] leading-tight">
              Anestezisiz
            </div>
            <div className="text-xs font-bold text-[#4A3728] mt-1">Kedi Tıraşı</div>
            <div className="text-[11px] text-[#A8A29E] mt-0.5">Sakin ve Kontrollü Bakım</div>
          </div>
        </div>
      </div>
    </section>
  );
};
