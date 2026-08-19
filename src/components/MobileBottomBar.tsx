import React from "react";
import { MessageCircle, Phone, Navigation } from "lucide-react";
import { BUSINESS } from "../data/business";

export const MobileBottomBar: React.FC = () => {
  return (
    <div
      id="mobile-fixed-cta-bar"
      className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-[#E5E1D8] p-2.5 sm:hidden shadow-2xl safe-area-pb"
    >
      <div className="grid grid-cols-3 gap-2">
        {/* WhatsApp Button */}
        <a
          href={BUSINESS.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          id="mobile-bottom-whatsapp"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#25D366] active:bg-[#128C7E] text-white shadow-xs"
        >
          <MessageCircle className="w-5 h-5 fill-current mb-0.5" />
          <span className="text-[11px] font-bold tracking-tight">WhatsApp</span>
        </a>

        {/* Call Button */}
        <a
          href={BUSINESS.phoneLink}
          id="mobile-bottom-call"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#4A3728] active:bg-[#38291E] text-white shadow-xs"
        >
          <Phone className="w-5 h-5 mb-0.5 text-[#E6C994]" />
          <span className="text-[11px] font-bold tracking-tight">Şimdi Ara</span>
        </a>

        {/* Directions Button */}
        <a
          href={BUSINESS.mapsSearchLink}
          target="_blank"
          rel="noopener noreferrer"
          id="mobile-bottom-directions"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#F1EDE4] active:bg-[#E5E0D5] text-[#4A3728] border border-[#E5E1D8]"
        >
          <Navigation className="w-5 h-5 mb-0.5 text-[#798066]" />
          <span className="text-[11px] font-bold tracking-tight">Yol Tarifi</span>
        </a>
      </div>
    </div>
  );
};
