import React from "react";
import { Scissors, Phone, MessageCircle, MapPin, Clock, Instagram, Heart, Star } from "lucide-react";
import { BUSINESS } from "../data/business";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white text-[#4A3728] pt-16 pb-24 sm:pb-16 border-t border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#E5E1D8]">
          {/* Brand & Intro Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#798066] text-white flex items-center justify-center shadow-sm">
                <Scissors className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-lg text-[#4A3728] uppercase tracking-tight">
                  ATAKENT <span className="text-[#798066]">PET KUAFÖR</span>
                </h3>
                <p className="text-xs text-[#6B5A4D]">Pet Kuaförü & Pet Shop</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#6B5A4D] leading-relaxed">
              Patili dostlarınızı kendi ailemizin bir parçası gibi görerek sabır, özen ve sevgiyle yaklaşıyoruz. Anestezisiz kedi tıraşı ve ırka özel köpek tıraşında güvenilir adresiniz.
            </p>

            <div className="flex items-center gap-2 text-xs">
              <div className="flex text-[#798066]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="font-bold text-[#4A3728]">4.8 / 5</span>
              <span className="text-[#A8A29E]">(148 Google Yorumu)</span>
            </div>

            <div className="pt-2">
              <a
                href={BUSINESS.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#4A3728] hover:text-[#798066] transition-colors bg-[#F1EDE4] hover:bg-[#E5E0D5] px-4 py-2 rounded-full border border-[#E5E1D8]"
              >
                <Instagram className="w-4 h-4 text-[#798066]" />
                <span>Instagram'da Takip Edin</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#798066]">
              Hızlı Bağlantılar
            </h4>
            <ul className="space-y-2 text-xs text-[#6B5A4D]">
              <li>
                <a href="#hero" className="hover:text-[#798066] transition-colors">
                  Ana Sayfa
                </a>
              </li>
              <li>
                <a href="#hizmetler" className="hover:text-[#798066] transition-colors">
                  Hizmetlerimiz
                </a>
              </li>
              <li>
                <a href="#hakkimizda" className="hover:text-[#798066] transition-colors">
                  Biz Kimiz?
                </a>
              </li>
              <li>
                <a href="#neden-biz" className="hover:text-[#798066] transition-colors">
                  Neden Biz?
                </a>
              </li>
              <li>
                <a href="#yorumlar" className="hover:text-[#798066] transition-colors">
                  Müşteri Yorumları
                </a>
              </li>
              <li>
                <a href="#galeri" className="hover:text-[#798066] transition-colors">
                  Fotoğraf Galerisi
                </a>
              </li>
              <li>
                <a href="#randevu" className="hover:text-[#798066] transition-colors">
                  Randevu Al
                </a>
              </li>
            </ul>
          </div>

          {/* Services Quick View */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#798066]">
              Başlıca Hizmetler
            </h4>
            <ul className="space-y-2 text-xs text-[#6B5A4D]">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#798066]" />
                Anestezisiz Kedi Tıraşı
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#798066]" />
                Köpek Makas & Makine Tıraşı
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#798066]" />
                Pomeranian & Poodle Özel Kesimi
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#798066]" />
                Tüy Bakımı & Kıtık Açma
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#798066]" />
                Tırnak ve Kulak Hijyen Bakımı
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#798066]" />
                Yıkama ve Fönleme Hizmeti
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#798066]" />
                Pet Shop Bakım Ürünleri
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#798066]">
              İletişim & Konum
            </h4>
            <div className="space-y-2.5 text-xs text-[#6B5A4D]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#798066] shrink-0 mt-0.5" />
                <span>{BUSINESS.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#798066] shrink-0" />
                <span>{BUSINESS.workingHours}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#798066] shrink-0" />
                <a href={BUSINESS.phoneLink} className="text-[#4A3728] hover:text-[#798066] font-bold">
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0 fill-current" />
                <a
                  href={BUSINESS.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:underline font-bold"
                >
                  WhatsApp: {BUSINESS.whatsappDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Local SEO keywords bar */}
        <div className="py-6 border-b border-[#E5E1D8] text-[11px] text-[#A8A29E] leading-relaxed">
          <p>
            <strong className="text-[#6B5A4D]">Hizmet Noktaları:</strong> İstanbul Pet Kuaför, Küçükçekmece Pet Kuaför, Atakent Pet Kuaför, Halkalı Pet Kuaför, Cennet Mahallesi Kedi Tıraşı, Sefaköy Köpek Tıraşı, Başakşehir Anestezisiz Kedi Tıraşı, Avcılar Pet Kuaför, Beylikdüzü Pet Kuaför, Poodle Makas Tıraşı, Pomeranian Tıraşı, Maltese Tıraşı, Scottish Fold Kedi Tıraşı, British Shorthair Kedi Bakımı.
          </p>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8A29E]">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. Tüm hakları saklıdır.
          </p>
          <p className="flex items-center gap-1.5 text-[11px]">
            <span>Patili dostlarımıza sevgiyle</span>
            <Heart className="w-3 h-3 text-[#798066] fill-current" />
            <span>hazırlanmıştır</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
