import React from "react";
import { Heart, Scissors, ShieldCheck, Home, Sparkles, Handshake, Check } from "lucide-react";
import { WHY_US_ITEMS } from "../data/reviews";

export const WhyUsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Heart":
        return <Heart className="w-5 h-5 text-[#798066]" />;
      case "Scissors":
        return <Scissors className="w-5 h-5 text-[#798066]" />;
      case "Cat":
        return <ShieldCheck className="w-5 h-5 text-[#798066]" />;
      case "Home":
        return <Home className="w-5 h-5 text-[#798066]" />;
      case "Sparkles":
        return <Sparkles className="w-5 h-5 text-[#798066]" />;
      case "ShieldCheck":
        return <Handshake className="w-5 h-5 text-[#798066]" />;
      default:
        return <Check className="w-5 h-5 text-[#798066]" />;
    }
  };

  return (
    <section id="neden-biz" className="py-16 sm:py-20 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-block px-3.5 py-1.5 bg-[#F1EDE4] text-[#798066] text-xs font-bold rounded-md uppercase tracking-widest mb-3">
            Değerlerimiz & Yaklaşımımız
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#4A3728] tracking-tight">
            Neden Atakent Pet Kuaför?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B5A4D] leading-relaxed">
            Patili dostlarımızın sağlığını, konforunu ve mutluluğunu her şeyin üzerinde tutuyoruz.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_US_ITEMS.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-[#E5E1D8] hover:border-[#798066]/50 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col gap-3"
            >
              <div className="w-11 h-11 rounded-lg bg-[#FDFBF7] group-hover:bg-[#F1EDE4] border border-[#E5E1D8] flex items-center justify-center transition-colors">
                {getIcon(item.icon)}
              </div>
              <h3 className="font-heading font-bold text-lg text-[#4A3728] group-hover:text-[#798066] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#6B5A4D] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
