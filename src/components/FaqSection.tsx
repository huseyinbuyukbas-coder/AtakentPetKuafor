import React, { useState } from "react";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { BUSINESS } from "../data/business";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "Anestezisiz kedi tıraşı işlemi nasıl gerçekleştiriliyor?",
    answer: "Kedinizin güvenliğini ve konforunu ön planda tutarak, tamamen sakin ve kontrollü bir ortamda sabırla işlem yapıyoruz. Kedinin mizacına göre acele etmeden, dinlenme molaları vererek ve şefkatli tutuş teknikleriyle anestezi uygulamadan bakımını tamamlamaya özen gösteriyoruz."
  },
  {
    question: "Tüm kedilere anestezisiz işlem yapılabiliyor mu?",
    answer: "Büyük oranda kediler sabırlı ve sakin bir yaklaşımla uyum sağlamaktadır. Ancak her canlının karakteri, sağlık durumu ve stres toleransı farklıdır. İşlem öncesinde kedinizin genel durumunu değerlendirerek en güvenli ve konforlu süreci belirliyoruz."
  },
  {
    question: "Köpek makas tıraşı hangi ırklar için önerilir?",
    answer: "Pomeranian, Poodle, Toy Poodle, Maltese Terrier, Shih Tzu, Cocker Spaniel gibi yoğun ve estetik tüy yapısına sahip ırklar için makas tıraşı önerilmektedir. Tüyün doğal hacmini ve sağlığını koruyarak ırkına özel modelleme yapılır."
  },
  {
    question: "Randevu almak zorunlu mudur?",
    answer: "Patili dostlarımızın salonda birbirleriyle karşılaşmaması, bekleme stresi yaşamaması ve her birine özel ilgi gösterilebilmesi için randevu usulü çalışmaktayız. WhatsApp veya telefon üzerinden kolayca gün ve saat belirleyebilirsiniz."
  },
  {
    question: "Kıtık ve düğümlenmiş tüyler nasıl açılıyor?",
    answer: "Özel tüy açıcı pet spreyleri ve hassas tarama ekipmanlarıyla deriye zarar vermeden dikkatlice açılır. Açılması mümkün olmayan aşırı sertleşmiş düğümlerde ise can acıtmadan uygun hijyenik kısaltma önerilir."
  },
  {
    question: "Pet kuaförü ziyaretinden önce ne yapmalıyım?",
    answer: "Kedinizin taşıma çantasında güvenle gelmesi, köpeğinizin ise işlem öncesi kısa bir tuvalet yürüyüşü yapması konforlu bir seans için faydalı olacaktır. Özel bir sağlık veya deri hassasiyeti varsa randevu sırasında bize bildirebilirsiniz."
  }
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 sm:py-20 bg-[#F1EDE4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-block px-3.5 py-1.5 bg-white text-[#798066] text-xs font-bold rounded-md uppercase tracking-widest border border-[#E5E1D8] mb-3">
            Merak Edilenler
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#4A3728] tracking-tight">
            Sıkça Sorulan Sorular
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#6B5A4D]">
            Patili dostlarımızın kuaför ve bakım süreciyle ilgili en çok merak edilen konular.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#E5E1D8] overflow-hidden shadow-xs transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#4A3728] hover:text-[#798066] transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#798066] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#6B5A4D] leading-relaxed border-t border-[#F1EDE4]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Reassurance prompt */}
        <div className="mt-8 text-center">
          <p className="text-xs text-[#6B5A4D]">
            Başka bir sorunuz veya danışmak istediğiniz bir konu mu var?
          </p>
          <a
            href={BUSINESS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-xs text-[#798066] hover:underline mt-1"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-current" />
            WhatsApp'tan Bize Danışabilirsiniz
          </a>
        </div>
      </div>
    </section>
  );
};
