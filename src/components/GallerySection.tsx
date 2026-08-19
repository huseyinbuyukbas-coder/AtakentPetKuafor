import React, { useState } from "react";
import { Camera, X, ZoomIn, Sparkles, MessageCircle } from "lucide-react";
import { GALLERY_ITEMS, GALLERY_CATEGORIES, GalleryPhoto } from "../data/gallery";
import { BUSINESS, generateDirectWhatsAppUrl } from "../data/business";

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("Tümü");
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  const filteredPhotos = GALLERY_ITEMS.filter((item) => {
    if (selectedCategory === "Tümü") return true;
    return item.category === selectedCategory;
  });

  return (
    <section id="galeri" className="py-16 sm:py-20 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-block px-3.5 py-1.5 bg-[#F1EDE4] text-[#798066] text-xs font-bold rounded-md uppercase tracking-widest mb-3">
            Fotoğraf Galerisi
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#4A3728] tracking-tight">
            Mutlu Patiler & Özenli Sonuçlar
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B5A4D] leading-relaxed">
            Salonumuzda sevgi ve sabırla gerçekleştirdiğimiz tıraş ve bakım anlarından özenle seçilmiş kareler.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#798066] text-white shadow-md shadow-[#798066]/20"
                  : "bg-[#F1EDE4] text-[#4A3728] hover:bg-[#E5E0D5]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setActivePhoto(photo)}
              className="group relative rounded-2xl overflow-hidden bg-[#F1EDE4] aspect-square cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 border-4 border-white"
            >
              <img
                src={photo.imageUrl}
                alt={photo.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Tag Pill */}
              <span className="absolute top-3.5 left-3.5 bg-[#4A3728]/90 backdrop-blur-md text-[#E6C994] text-[11px] font-bold px-2.5 py-1 rounded-md">
                {photo.tag}
              </span>

              {/* Zoom icon on hover */}
              <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/30 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </div>

              {/* Caption */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-bold text-sm leading-snug">{photo.title}</p>
                <p className="text-[11px] text-[#D4C8B8] mt-0.5">{photo.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Lightbox */}
        {activePhoto && (
          <div
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActivePhoto(null)}
          >
            <div
              className="relative max-w-2xl w-full bg-[#38291E] rounded-3xl overflow-hidden shadow-2xl border border-[#5A4332]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                aria-label="Kapat"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[4/3] bg-stone-900 overflow-hidden">
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.alt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#2D2017]">
                <div>
                  <span className="text-xs text-[#E6C994] font-semibold">{activePhoto.tag}</span>
                  <h3 className="font-bold text-lg text-white mt-0.5">{activePhoto.title}</h3>
                </div>

                <a
                  href={generateDirectWhatsAppUrl(`Merhaba, galeride gördüğüm "${activePhoto.title}" işlemi gibi bir bakım için randevu almak istiyorum.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#25D366] hover:bg-[#128C7E] text-white transition-colors shrink-0 shadow-md"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  Benzer Bakım İçin Yazın
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
