import React from "react";
import { Star, Quote, ExternalLink, MessageCircle } from "lucide-react";
import { REVIEWS } from "../data/reviews";
import { BUSINESS } from "../data/business";

export const ReviewsSection: React.FC = () => {
  return (
    <section id="yorumlar" className="py-16 sm:py-20 bg-[#F1EDE4] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Ratings Summary */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-block px-3.5 py-1.5 bg-white text-[#798066] text-xs font-bold rounded-md uppercase tracking-widest border border-[#E5E1D8] mb-3">
              Gerçek Müşteri Deneyimleri
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#4A3728] tracking-tight">
              Patili Dostlarımızın Ailelerinden
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#6B5A4D]">
              {BUSINESS.googleRating} / 5 Google puanı ve {BUSINESS.googleReviewCount} yorum ile patili dostlarımıza sunduğumuz özenli hizmet.
            </p>
          </div>

          {/* Social Proof Badges */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Google Pill */}
            <div className="bg-white rounded-2xl px-5 py-3.5 border border-[#E5E1D8] shadow-sm flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#F1EDE4] flex items-center justify-center font-extrabold text-[#798066] text-sm border border-[#E5E1D8]">
                G
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-sm text-[#4A3728]">{BUSINESS.googleRating} / 5</span>
                  <div className="flex text-[#798066]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-[11px] text-[#A8A29E] font-medium">{BUSINESS.googleReviewCount} Google Yorumu</p>
              </div>
            </div>

            {/* Yandex Pill */}
            <div className="bg-white rounded-2xl px-5 py-3.5 border border-[#E5E1D8] shadow-sm flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#F1EDE4] flex items-center justify-center font-extrabold text-[#798066] text-sm border border-[#E5E1D8]">
                Y
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-sm text-[#4A3728]">{BUSINESS.yandexRating} / 5</span>
                  <div className="flex text-[#798066]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-[11px] text-[#A8A29E] font-medium">{BUSINESS.yandexReviewCount} Yandex Yorumu</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-6 border border-[#E5E1D8] shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* Header inside review card */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex text-[#798066]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold text-[#798066] bg-[#F1EDE4] px-2.5 py-0.5 rounded-full">
                    {review.source}
                  </span>
                </div>

                {/* Highlight title */}
                <h3 className="font-bold text-xs text-[#4A3728] mb-2">
                  {review.highlight}
                </h3>

                {/* Quote body */}
                <div className="relative">
                  <Quote className="w-6 h-6 text-[#E5E1D8] absolute -top-1 -left-1 -z-10" />
                  <p className="text-xs sm:text-sm text-[#6B5A4D] leading-relaxed italic">
                    "{review.quote}"
                  </p>
                </div>
              </div>

              {/* Author Footer */}
              <div className="mt-5 pt-4 border-t border-[#F1EDE4] flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs text-[#4A3728]">{review.author}</h4>
                  <p className="text-[11px] text-[#A8A29E]">{review.petInfo}</p>
                </div>
                <div className="w-6 h-6 rounded-full bg-[#F1EDE4] flex items-center justify-center text-[10px] font-bold text-[#798066]">
                  ✓
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View on Google CTA */}
        <div className="mt-10 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={BUSINESS.mapsSearchLink}
            target="_blank"
            rel="noopener noreferrer"
            id="google-reviews-btn"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold text-[#4A3728] bg-white hover:bg-[#FDFBF7] border border-[#E5E1D8] shadow-sm hover:shadow-md transition-all"
          >
            <span>Google'da Tüm Yorumları Görüntüle</span>
            <ExternalLink className="w-4 h-4 text-[#798066]" />
          </a>

          <a
            href={BUSINESS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-[#25D366] hover:bg-[#128C7E] shadow-md transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Memnun Müşterilerimiz Arasına Katılın</span>
          </a>
        </div>
      </div>
    </section>
  );
};
