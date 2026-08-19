import React from "react";
import { 
  MapPin, 
  Phone, 
  MessageCircle, 
  Clock, 
  Navigation, 
  Instagram, 
  Sparkles,
  ExternalLink 
} from "lucide-react";
import { BUSINESS } from "../data/business";

export const ContactAndMapSection: React.FC = () => {
  const serviceAreas = [
    "Küçükçekmece",
    "Atakent",
    "Halkalı",
    "Cennet Mahallesi",
    "Sefaköy",
    "Başakşehir",
    "Avcılar",
    "Beylikdüzü",
    "Florya & Bakırköy",
  ];

  return (
    <section id="iletisim" className="py-16 sm:py-20 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-block px-3.5 py-1.5 bg-[#F1EDE4] text-[#798066] text-xs font-bold rounded-md uppercase tracking-widest mb-3">
            Adres & İletişim
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#4A3728] tracking-tight">
            Bize Ulaşın & Ziyaret Edin
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#6B5A4D]">
            Patili dostunuzun bakımı için salonumuza bekliyoruz veya hemen arayıp bilgi alabilirsiniz.
          </p>
        </div>

        {/* 2-Column Info & Location Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Info Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            {/* Address Card */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5E1D8] shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#F1EDE4] text-[#798066] flex items-center justify-center shrink-0 border border-[#E5E1D8]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#4A3728]">Salon Adresimiz</h3>
                  <p className="text-xs sm:text-sm text-[#6B5A4D] mt-1 font-medium leading-relaxed">
                    {BUSINESS.address}
                  </p>
                  <div className="mt-3">
                    <a
                      href={BUSINESS.mapsSearchLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      id="maps-directions-btn"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-[#4A3728] hover:bg-[#38291E] text-white transition-colors shadow-sm"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      Yol Tarifi Al (Google Maps)
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Working Hours Card */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5E1D8] shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#F1EDE4] text-[#798066] flex items-center justify-center shrink-0 border border-[#E5E1D8]">
                  <Clock className="w-5 h-5 text-[#798066]" />
                </div>
                <div className="w-full">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-[#4A3728]">Çalışma Saatleri</h3>
                    <span className="text-[10px] font-bold bg-[#F1EDE4] text-[#798066] px-2 py-0.5 rounded">
                      Her Gün Açık
                    </span>
                  </div>
                  <div className="mt-2 space-y-1 text-xs sm:text-sm text-[#6B5A4D]">
                    <div className="flex justify-between font-medium">
                      <span>Pazartesi – Pazar</span>
                      <span className="font-bold text-[#4A3728]">09:00 – 20:00</span>
                    </div>
                    <p className="text-[11px] text-[#A8A29E] pt-1">
                      * Kesintisiz hizmet vermekteyiz.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Contact Buttons Card */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5E1D8] shadow-sm space-y-3">
              <h3 className="font-bold text-xs uppercase tracking-wider text-[#798066]">
                Doğrudan İletişim Kanalları
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BUSINESS.phoneLink}
                  id="contact-call-btn"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#FDFBF7] hover:bg-[#F1EDE4] transition-colors border border-[#E5E1D8]"
                >
                  <Phone className="w-5 h-5 text-[#798066]" />
                  <div>
                    <p className="text-[11px] text-[#A8A29E]">Telefon Arama</p>
                    <p className="font-bold text-xs text-[#4A3728]">{BUSINESS.phoneDisplay}</p>
                  </div>
                </a>

                <a
                  href={BUSINESS.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-whatsapp-btn"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#FDFBF7] hover:bg-[#F1EDE4] transition-colors border border-[#E5E1D8]"
                >
                  <MessageCircle className="w-5 h-5 text-[#25D366] fill-[#25D366]" />
                  <div>
                    <p className="text-[11px] text-[#A8A29E]">WhatsApp Hattı</p>
                    <p className="font-bold text-xs text-[#4A3728]">{BUSINESS.whatsappDisplay}</p>
                  </div>
                </a>
              </div>

              {/* Instagram Button */}
              <a
                href={BUSINESS.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-instagram-btn"
                className="w-full flex items-center justify-between p-3.5 rounded-xl bg-[#FDFBF7] hover:bg-[#F1EDE4] transition-all border border-[#E5E1D8] text-xs font-semibold text-[#4A3728]"
              >
                <span className="flex items-center gap-2">
                  <Instagram className="w-4 h-4 text-[#798066]" />
                  Instagram Profilimizden Takip Edin
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-[#798066]" />
              </a>
            </div>
          </div>

          {/* Right Column: Visual Map Card & Surrounding Districts */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="h-full bg-white rounded-2xl p-6 border border-[#E5E1D8] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#798066]" />
                    <h3 className="font-bold text-sm text-[#4A3728]">Harita ve Konum</h3>
                  </div>
                  <span className="text-xs text-[#6B5A4D]">Küçükçekmece / Atakent</span>
                </div>

                {/* Google Maps Interactive Iframe */}
                <div className="relative rounded-xl overflow-hidden border border-[#E5E1D8] aspect-[16/9] bg-[#FDFBF7]">
                  <iframe
                    title="Atakent Pet Kuaför Konum Haritası"
                    src="https://maps.google.com/maps?q=İstasyon,+1428.+Sk.+No:47/A,+34303+Küçükçekmece+/+İstanbul&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  />
                </div>
              </div>

              {/* Surrounding Service Areas for Local SEO */}
              <div className="mt-6 pt-4 border-t border-[#F1EDE4]">
                <p className="text-xs font-bold text-[#798066] mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  Hizmet Verdiğimiz Çevre Bölgeler:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {serviceAreas.map((area) => (
                    <span
                      key={area}
                      className="text-[11px] font-medium bg-[#F1EDE4] text-[#4A3728] px-2.5 py-1 rounded-md border border-[#E5E1D8]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
