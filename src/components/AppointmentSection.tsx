import React, { useState } from "react";
import { MessageCircle, Phone, Info } from "lucide-react";
import { BUSINESS, AppointmentFormData, generateWhatsAppAppointmentUrl } from "../data/business";
import { SERVICES } from "../data/services";

export const AppointmentSection: React.FC = () => {
  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: "",
    phone: "",
    petName: "",
    petType: "Kedi",
    breed: "",
    service: "Anestezisiz Kedi Tıraşı",
    preferredDate: "",
    preferredTime: "11:00",
    note: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = generateWhatsAppAppointmentUrl(formData);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handlePetTypeChange = (type: "Kedi" | "Köpek" | "Diğer") => {
    let defaultService = "Kedi Tıraşı";
    if (type === "Kedi") defaultService = "Anestezisiz Kedi Tıraşı";
    if (type === "Köpek") defaultService = "Köpek Tıraşı (Makas & Makine)";
    if (type === "Diğer") defaultService = "Tırnak & Genel Bakım";

    setFormData({
      ...formData,
      petType: type,
      service: defaultService,
    });
  };

  const timeOptions = [
    "09:30", "10:30", "11:30", "13:00", "14:00", "15:30", "17:00", "18:30"
  ];

  return (
    <section id="randevu" className="py-16 sm:py-20 bg-[#F1EDE4] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E5E1D8] shadow-lg">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-block px-3.5 py-1.5 bg-[#F1EDE4] text-[#798066] text-xs font-bold rounded-md uppercase tracking-widest mb-3">
              Hızlı & Kolay Randevu
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#4A3728] tracking-tight">
              Patili Dostunuz İçin Randevu Oluşturalım
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#6B5A4D] leading-relaxed">
              Bilgi almak veya uygun randevu zamanı için formu doldurarak bizimle WhatsApp üzerinden doğrudan iletişime geçebilirsiniz.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Pet Type Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#798066] mb-2">
                1. Evcil Hayvan Türü
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(["Kedi", "Köpek", "Diğer"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handlePetTypeChange(type)}
                    className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all border cursor-pointer ${
                      formData.petType === type
                        ? "bg-[#798066] text-white border-[#798066] shadow-sm"
                        : "bg-[#FDFBF7] text-[#4A3728] border-[#E5E1D8] hover:bg-[#F1EDE4]"
                    }`}
                  >
                    {type === "Kedi" ? "🐱 Kedi" : type === "Köpek" ? "🐶 Köpek" : "🐾 Diğer"}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Owner and Pet Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#4A3728] mb-1.5" htmlFor="fullName">
                  Adınız ve Soyadınız <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  required
                  placeholder="Örn: Ahmet Yılmaz"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#E5E1D8] text-sm text-[#4A3728] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#798066]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A3728] mb-1.5" htmlFor="phone">
                  Telefon Numaranız <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  required
                  placeholder="Örn: 05XX XXX XX XX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#E5E1D8] text-sm text-[#4A3728] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#798066]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A3728] mb-1.5" htmlFor="petName">
                  Evcil Hayvanınızın Adı
                </label>
                <input
                  type="text"
                  id="petName"
                  placeholder="Örn: Duman, Pamuk, Max"
                  value={formData.petName}
                  onChange={(e) => setFormData({ ...formData, petName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#E5E1D8] text-sm text-[#4A3728] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#798066]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A3728] mb-1.5" htmlFor="breed">
                  Irkı / Cinsi
                </label>
                <input
                  type="text"
                  id="breed"
                  placeholder="Örn: British Shorthair, Pomeranian, Tekir"
                  value={formData.breed}
                  onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#E5E1D8] text-sm text-[#4A3728] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#798066]"
                />
              </div>
            </div>

            {/* Step 3: Service Selection */}
            <div>
              <label className="block text-xs font-bold text-[#4A3728] mb-1.5" htmlFor="service">
                Alınacak Hizmet
              </label>
              <select
                id="service"
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#E5E1D8] text-sm text-[#4A3728] focus:outline-none focus:ring-2 focus:ring-[#798066]"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="Tırnak & Kulak Hijyen Bakımı">Tırnak & Kulak Hijyen Bakımı</option>
                <option value="Özel Bakım / Danışma">Özel Bakım / Danışma</option>
              </select>
            </div>

            {/* Step 4: Preferred Date and Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#4A3728] mb-1.5" htmlFor="preferredDate">
                  Tercih Edilen Tarih
                </label>
                <input
                  type="date"
                  id="preferredDate"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#E5E1D8] text-sm text-[#4A3728] focus:outline-none focus:ring-2 focus:ring-[#798066]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A3728] mb-1.5" htmlFor="preferredTime">
                  Tercih Edilen Saat Aralığı
                </label>
                <select
                  id="preferredTime"
                  value={formData.preferredTime}
                  onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#E5E1D8] text-sm text-[#4A3728] focus:outline-none focus:ring-2 focus:ring-[#798066]"
                >
                  {timeOptions.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 5: Note */}
            <div>
              <label className="block text-xs font-bold text-[#4A3728] mb-1.5" htmlFor="note">
                Notunuz (Tüy durumu, kıtık varlığı, kedinizin ürkeklik durumu vb.)
              </label>
              <textarea
                id="note"
                rows={3}
                placeholder="Örn: Kedim ilk kez tıraş olacak, biraz ürkektir. Lütfen sakin seans ayarlayalım."
                value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#E5E1D8] text-sm text-[#4A3728] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#798066]"
              />
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                id="appointment-submit-btn"
                className="w-full inline-flex items-center justify-center gap-3 py-4 px-6 rounded-xl text-base font-bold text-white bg-[#25D366] hover:bg-[#128C7E] active:scale-98 shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>WhatsApp'tan Randevu İste</span>
              </button>
            </div>

            {/* Alternative Phone Notice */}
            <div className="p-4 rounded-xl bg-[#F1EDE4] border border-[#E5E1D8] text-center space-y-1">
              <p className="text-xs text-[#6B5A4D] font-medium flex items-center justify-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-[#798066] shrink-0" />
                WhatsApp açılamadıysa veya hemen görüşmek isterseniz:
              </p>
              <p className="text-xs">
                <a
                  href={BUSINESS.phoneLink}
                  className="font-bold text-[#4A3728] hover:text-[#798066] inline-flex items-center gap-1"
                >
                  <Phone className="w-3 h-3 text-[#798066]" />
                  {BUSINESS.phoneDisplay} numarasını doğrudan arayabilirsiniz.
                </a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
