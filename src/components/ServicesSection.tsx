import React, { useState } from "react";
import { 
  Scissors, 
  Sparkles, 
  HeartHandshake, 
  Bath, 
  ShoppingBag, 
  CheckCircle2, 
  MessageCircle, 
  ShieldCheck,
  ChevronRight,
  Info
} from "lucide-react";
import { SERVICES, ServiceItem } from "../data/services";
import { BUSINESS, generateDirectWhatsAppUrl } from "../data/business";

export const ServicesSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filters = [
    { id: "all", label: "Tüm Hizmetler" },
    { id: "cat", label: "Kedi Bakımı" },
    { id: "dog", label: "Köpek Bakımı" },
    { id: "care", label: "Hijyen & Tüy Bakımı" },
    { id: "shop", label: "Pet Shop" },
  ];

  const filteredServices = SERVICES.filter((service) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "cat") return service.petType === "cat" || service.petType === "all";
    if (activeFilter === "dog") return service.petType === "dog" || service.petType === "all";
    if (activeFilter === "care") return service.id.includes("bakim") || service.id.includes("tirnak") || service.id.includes("yikama");
    if (activeFilter === "shop") return service.id === "pet-shop";
    return true;
  });

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "Cat":
      case "HeartHandshake":
        return <HeartHandshake className="w-5 h-5 text-[#798066]" />;
      case "Dog":
      case "Scissors":
        return <Scissors className="w-5 h-5 text-[#798066]" />;
      case "Bath":
        return <Bath className="w-5 h-5 text-[#798066]" />;
      case "ShoppingBag":
        return <ShoppingBag className="w-5 h-5 text-[#798066]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#798066]" />;
    }
  };

  return (
    <section id="hizmetler" className="py-16 sm:py-20 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-block px-3.5 py-1.5 bg-[#F1EDE4] text-[#798066] text-xs font-bold rounded-md uppercase tracking-widest mb-3">
            Özenli Pet Kuaförü & Bakım Hizmetleri
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#4A3728] tracking-tight">
            Patili Dostlarınız İçin Profesyonel Bakım
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B5A4D] leading-relaxed">
            Kedinizin ve köpeğinizin tüy yapısına, karakterine ve ihtiyaçlarına uygun hijyenik, sakin ve şefkatli bakım çözümleri.
          </p>

          {/* Specialty Highlight Banner for Anestezisiz Kedi Tıraşı */}
          <div className="mt-6 p-5 rounded-2xl bg-white border border-[#E5E1D8] text-left flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm">
            <div className="w-11 h-11 rounded-full bg-[#F1EDE4] text-[#798066] flex items-center justify-center shrink-0 border border-[#E5E1D8]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm text-[#4A3728]">Anestezisiz Kedi Tıraşı Hassasiyetimiz</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#F1EDE4] text-[#798066] px-2 py-0.5 rounded">
                  Önemli Bilgilendirme
                </span>
              </div>
              <p className="text-xs text-[#6B5A4D] mt-1 leading-relaxed">
                Kedinizin güvenliğini ve konforunu ön planda tutarak, mümkün olduğunca sakin ve kontrollü bir şekilde anestezi kullanmadan bakım ve tıraş hizmeti sunuyoruz.
              </p>
            </div>
            <a
              href={generateDirectWhatsAppUrl("Merhaba, anestezisiz kedi tıraşı hakkında bilgi ve randevu almak istiyorum.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold bg-[#25D366] hover:bg-[#128C7E] text-white shrink-0 transition-colors shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              Detaylı Bilgi Al
            </a>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeFilter === f.id
                  ? "bg-[#798066] text-white shadow-md shadow-[#798066]/20"
                  : "bg-[#F1EDE4] text-[#4A3728] hover:bg-[#E5E0D5]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => {
            const isSpecialty = service.isSpecialty;
            const whatsappMsg = `Merhaba, Atakent Pet Kuaför'den "${service.title}" hizmeti için bilgi ve randevu almak istiyorum.`;

            return (
              <div
                key={service.id}
                className={`group flex flex-col justify-between bg-white rounded-2xl overflow-hidden border transition-all duration-300 ${
                  isSpecialty
                    ? "border-2 border-[#798066] shadow-md relative"
                    : "border-[#E5E1D8] hover:border-[#798066]/50 shadow-sm hover:shadow-md"
                }`}
              >
                <div>
                  {/* Service Photo with Badge */}
                  <div className="relative h-44 sm:h-48 overflow-hidden bg-[#F1EDE4]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    
                    {/* Top Tag */}
                    {service.badge && (
                      <span className="absolute top-3 left-3 bg-[#4A3728]/90 backdrop-blur-md text-[#E6C994] text-[11px] font-bold px-2.5 py-1 rounded-md border border-[#E6C994]/20">
                        {service.badge}
                      </span>
                    )}

                    {/* Icon floating */}
                    <div className="absolute bottom-3 right-3 w-9 h-9 rounded-lg bg-white/95 backdrop-blur-md text-[#798066] flex items-center justify-center shadow-sm border border-[#E5E1D8]">
                      {getServiceIcon(service.iconName)}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <h3 className="font-heading font-bold text-lg text-[#4A3728] group-hover:text-[#798066] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-[#6B5A4D] mt-2 leading-relaxed line-clamp-3">
                      {service.description}
                    </p>

                    {/* Feature bullet list */}
                    <ul className="mt-4 space-y-1.5 pt-3 border-t border-[#F1EDE4]">
                      {service.features.slice(0, 3).map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#4A3728]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#798066] shrink-0 mt-0.5" />
                          <span className="leading-tight">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card CTA Footer */}
                <div className="p-5 pt-0">
                  <a
                    href={generateDirectWhatsAppUrl(whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-[#4A3728] bg-[#F1EDE4] hover:bg-[#798066] hover:text-white border border-[#E5E1D8] transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#798066] group-hover:text-white fill-current" />
                    <span>Randevu & Bilgi Al</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom prompt */}
        <div className="mt-12 text-center bg-white rounded-2xl p-6 border border-[#E5E1D8] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="font-bold text-sm sm:text-base text-[#4A3728]">
              Hangi hizmetin patili dostunuz için uygun olduğundan emin değil misiniz?
            </h4>
            <p className="text-xs text-[#6B5A4D] mt-0.5">
              Dostunuzun ırkı, tüy yapısı ve ihtiyaçları hakkında bize yazın, en doğru bakım sürecini birlikte planlayalım.
            </p>
          </div>
          <a
            href={BUSINESS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-white bg-[#25D366] hover:bg-[#128C7E] transition-all shrink-0 shadow-md"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            WhatsApp'tan Danışın
          </a>
        </div>
      </div>
    </section>
  );
};
