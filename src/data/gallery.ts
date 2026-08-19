export interface GalleryPhoto {
  id: string;
  title: string;
  category: "Kediler" | "Köpekler" | "Tıraş" | "Bakım" | "İşletme";
  imageUrl: string;
  tag: string;
  alt: string;
}

// Not: Bu fotoğraflar temsilî, yüksek kaliteli ve doğal pet kuaförü görselleridir.
// İşletme sahibi kendi salon fotoğraflarını buradaki listeden tek tıkla değiştirebilir.
export const GALLERY_ITEMS: GalleryPhoto[] = [
  {
    id: "g-1",
    title: "Anestezisiz Kedi Tüy Bakımı & Tıraşı",
    category: "Kediler",
    imageUrl: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1000&auto=format&fit=crop",
    tag: "Kedi Tıraşı",
    alt: "Kedi tıraşı ve bakım örneği"
  },
  {
    id: "g-2",
    title: "Pomeranian Özel Makas Tıraşı",
    category: "Köpekler",
    imageUrl: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1000&auto=format&fit=crop",
    tag: "Makas Tıraşı",
    alt: "Pomeranian ırkı estetik makas tıraşı"
  },
  {
    id: "g-3",
    title: "Poodle Teddy Bear Şekillendirme",
    category: "Tıraş",
    imageUrl: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=1000&auto=format&fit=crop",
    tag: "Köpek Tıraşı",
    alt: "Poodle ırkı model tıraşı"
  },
  {
    id: "g-4",
    title: "British Shorthair Tüy Dökülme Bakımı",
    category: "Kediler",
    imageUrl: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=1000&auto=format&fit=crop",
    tag: "Tüy Bakımı",
    alt: "British Shorthair tüy bakımı"
  },
  {
    id: "g-5",
    title: "Hassas Pati ve Tırnak Bakımı",
    category: "Bakım",
    imageUrl: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?q=80&w=1000&auto=format&fit=crop",
    tag: "Tırnak & Pati",
    alt: "Pet tırnak bakımı"
  },
  {
    id: "g-6",
    title: "Özel Pet Şampuanı ile Rahatlatıcı Yıkama",
    category: "Bakım",
    imageUrl: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=1000&auto=format&fit=crop",
    tag: "Yıkama & Fön",
    alt: "Köpek yıkama ve fön bakımı"
  },
  {
    id: "g-7",
    title: "Yoğun Kıtık Açma ve Nazik Tarama",
    category: "Tıraş",
    imageUrl: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?q=80&w=1000&auto=format&fit=crop",
    tag: "Kıtık Açma",
    alt: "Tüy açma ve tarama işlemi"
  },
  {
    id: "g-8",
    title: "Sıcak ve Hijyenik Kuaför Ortamı",
    category: "İşletme",
    imageUrl: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?q=80&w=1000&auto=format&fit=crop",
    tag: "Salon & Hijyen",
    alt: "Pet kuaför ve pet shop salon ortamı"
  },
  {
    id: "g-9",
    title: "Scottish Fold Sakin Bakım Seansı",
    category: "Kediler",
    imageUrl: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?q=80&w=1000&auto=format&fit=crop",
    tag: "Anestezisiz",
    alt: "Scottish fold kedi kuaför bakımı"
  }
];

export const GALLERY_CATEGORIES = ["Tümü", "Kediler", "Köpekler", "Tıraş", "Bakım", "İşletme"] as const;
