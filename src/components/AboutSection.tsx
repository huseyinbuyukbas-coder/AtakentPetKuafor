import React from "react";
import { Heart, Sparkles, ShieldCheck, Clock, Users, Scissors } from "lucide-react";
import { BUSINESS } from "../data/business";

export const AboutSection: React.FC = () => {
  return (
    <section id="hakkimizda" className="py-16 sm:py-20 bg-[#F1EDE4] relative overflow-hidden">
      {/* Decorative background subtle glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-[#E5E1D8]/60 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual Collage */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-md">
              {/* Main Photo with 8px border */}
              <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-white aspect-[4/4.5]">
                <img
                  src="https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&q=80&w=1000"
                  alt="Atakent Pet Kuaför Sevgi Dolu Bakım"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Floating Reassurance Badge */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-[#E5E1D8] max-w-xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F1EDE4] text-[#798066] flex items-center justify-center font-bold shrink-0">
                    <Heart className="w-5 h-5 fill-[#798066] text-[#798066]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-[#4A3728]">Aile Sıcaklığı ve Sabır</h3>
                    <p className="text-[11px] text-[#6B5A4D]">Her dostumuz ailemizin bir parçası</p>
                  </div>
                </div>
              </div>

              {/* Floating Top Tag */}
              <div className="absolute -top-4 -right-4 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-[#E5E1D8] text-center hidden sm:block">
                <p className="text-[11px] font-bold text-[#798066]">Bülent Bey & Ailesi</p>
                <p className="text-[10px] text-[#6B5A4D]">Özenli Pet Kuaför Hizmeti</p>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Content */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="inline-block px-3.5 py-1.5 bg-white text-[#798066] text-xs font-bold rounded-md uppercase tracking-widest border border-[#E5E1D8] shadow-xs">
              Biz Kimiz?
            </div>

            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#4A3728] tracking-tight">
              Bir Kuaförden Daha Fazlası
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#6B5A4D] leading-relaxed">
              <p>
                <strong className="text-[#4A3728] font-semibold">Atakent Pet Kuaför</strong>, patili dostlarımızı sadece bir müşteri olarak değil, ailemizin bir parçası gibi gören sıcak ve samimi bir işletmedir.
              </p>

              <p>
                Bülent Bey ve eşi, kedi ve köpeklerin bakım ve tıraş ihtiyaçlarında sabır, özen ve hayvan sevgisini ön planda tutmaktadır.
              </p>

              <p>
                Özellikle <strong className="text-[#798066]">anestezisiz kedi tıraşı</strong> konusunda işletmeye duyulan güven, yüzlerce müşteri yorumunda sıkça vurgulanmaktadır.
              </p>

              <p>
                Her patili dostun karakterinin ve ihtiyaçlarının farklı olduğuna inanıyor, işlemler sırasında mümkün olduğunca sakin, dikkatli ve özenli bir yaklaşım benimsiyoruz.
              </p>
            </div>

            {/* Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-[#E5E1D8] shadow-xs">
                <ShieldCheck className="w-5 h-5 text-[#798066] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-xs text-[#4A3728]">Güvenli ve Sakin Ortam</h3>
                  <p className="text-[11px] text-[#6B5A4D]">Stresten uzak, dostlarımızın temposunda bakım</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-[#E5E1D8] shadow-xs">
                <Clock className="w-5 h-5 text-[#798066] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-xs text-[#4A3728]">Her Gün Hizmetinizde</h3>
                  <p className="text-[11px] text-[#6B5A4D]">Haftanın her günü 09:00 - 20:00 saatleri arası</p>
                </div>
              </div>
            </div>

            {/* Quick Contact Line */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-white bg-[#25D366] hover:bg-[#128C7E] transition-colors shadow-md"
              >
                Tanışmak & Randevu Almak İçin Yazın
              </a>
              <a
                href={BUSINESS.phoneLink}
                className="text-xs font-bold text-[#4A3728] hover:text-[#798066] transition-colors flex items-center gap-1.5"
              >
                <Scissors className="w-3.5 h-3.5 text-[#798066]" />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
