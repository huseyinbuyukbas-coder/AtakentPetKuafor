export interface BusinessConfig {
  name: string;
  fullName: string;
  category: string;
  phone: string;
  phoneDisplay: string;
  phoneLink: string;
  whatsapp: string;
  whatsappDisplay: string;
  whatsappLink: string;
  address: string;
  district: string;
  city: string;
  postalCode: string;
  mapsSearchLink: string;
  workingHours: string;
  statusText: string;
  instagramLink: string;
  googleRating: number;
  googleReviewCount: number;
  yandexRating: number;
  yandexReviewCount: number;
}

export const BUSINESS: BusinessConfig = {
  name: "ATAKENT PET KUAFÖR",
  fullName: "İstanbul Pet Kuaför ATAKENT PET KUAFÖR - İstanbul Anestezisiz Kedi Tıraşı - İstanbul Köpek Tıraşı",
  category: "Pet Kuaförü / Pet Shop",
  phone: "05435795077",
  phoneDisplay: "0543 579 50 77",
  phoneLink: "tel:+905435795077",
  whatsapp: "905435795077",
  whatsappDisplay: "0543 579 50 77",
  whatsappLink: "https://wa.me/905435795077",
  address: "İstasyon, 1428. Sk. No:47/A, 34303 Küçükçekmece / İstanbul",
  district: "Küçükçekmece",
  city: "İstanbul",
  postalCode: "34303",
  mapsSearchLink: "https://www.google.com/maps/search/?api=1&query=Atakent+Pet+Kuaf%C3%B6r+%C4%B0stasyon+1428+Sk+47A+K%C3%BC%C3%A7%C3%BCk%C3%A7ekmece+%C4%B0stanbul",
  workingHours: "Her gün 09:00 – 20:00",
  statusText: "Her gün açık • Kapanış 20:00",
  instagramLink: "https://www.instagram.com", // İşletmenin Instagram profil bağlantısı buradan güncellenebilir
  googleRating: 4.8,
  googleReviewCount: 148,
  yandexRating: 5.0,
  yandexReviewCount: 15,
};

export interface AppointmentFormData {
  fullName: string;
  phone: string;
  petName: string;
  petType: "Kedi" | "Köpek" | "Diğer";
  breed: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  note: string;
}

export function generateWhatsAppAppointmentUrl(data: AppointmentFormData): string {
  const messageLines = [
    "Merhaba, Atakent Pet Kuaför'den randevu almak istiyorum.",
    "",
    `👤 Ad Soyad: ${data.fullName || "-"}`,
    `📞 Telefon: ${data.phone || "-"}`,
    `🐾 Evcil Hayvan: ${data.petName || "-"} (${data.petType})`,
    `🐕 Irk: ${data.breed || "-"}`,
    `✂️ Hizmet: ${data.service || "-"}`,
    `📅 Tercih Edilen Tarih: ${data.preferredDate || "-"}`,
    `⏰ Tercih Edilen Saat: ${data.preferredTime || "-"}`,
    `📝 Not: ${data.note || "Belirtilmedi"}`,
  ];

  const fullText = messageLines.join("\n");
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(fullText)}`;
}

export function generateDirectWhatsAppUrl(customMessage?: string): string {
  if (!customMessage) {
    return BUSINESS.whatsappLink;
  }
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(customMessage)}`;
}
