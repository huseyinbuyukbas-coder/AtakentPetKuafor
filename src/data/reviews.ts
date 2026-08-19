export interface CustomerReview {
  id: string;
  author: string;
  petInfo: string;
  source: "Google" | "Yandex";
  rating: number;
  dateText: string;
  quote: string;
  highlight: string;
}

export const REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    author: "Gizem T.",
    petInfo: "Bonnie (3 Yıldır Müşteri)",
    source: "Google",
    rating: 5,
    dateText: "Google Yorumu",
    quote: "Bonnie üç senedir benimle birlikte, biz de üç senedir Bülent Bey ve çok kıymetli eşi ile birlikteyiz.",
    highlight: "3 Yıldır Güvenle Tercih Edilen Aile İşletmesi"
  },
  {
    id: "rev-2",
    author: "Murat S.",
    petInfo: "Kedi Sahibi",
    source: "Google",
    rating: 5,
    dateText: "Google Yorumu",
    quote: "Aneztezisiz traş yapan ve güven veren çok tatlı bir işletme.",
    highlight: "Anestezisiz Tıraş & Güven Veren İlgi"
  },
  {
    id: "rev-3",
    author: "Elif & Can K.",
    petInfo: "Ürkek Kedi Sahibi",
    source: "Google",
    rating: 5,
    dateText: "Google Yorumu",
    quote: "Anestezisiz kedi tıraşı zordur, hele de kediniz ürkek ve hırçınsa. Sabırla, kediyi de olabildiğince zorlamadan traş yapıyorlar.",
    highlight: "Sabır ve Sevgiyle Yaklaşım"
  },
  {
    id: "rev-4",
    author: "Büşra A.",
    petInfo: "Pomeranian Sahibi",
    source: "Google",
    rating: 5,
    dateText: "Google Yorumu",
    quote: "Pomarian cinsi köpeğimin makas tıraşını daha önce götürdüğüm kuaförlerden hiç memnun kalmamıştım. Bülent bey ve değerli ekibini tanıdıktan sonra tamamen buraya emanetiz.",
    highlight: "Usta Makas Tıraşı İşçiliği"
  },
  {
    id: "rev-5",
    author: "Emre D.",
    petInfo: "Köpek Sahibi",
    source: "Google",
    rating: 5,
    dateText: "Google Yorumu",
    quote: "Çok ilgili ve işini severek yapan bir aile işletmesi.",
    highlight: "İşini Sevgiyle Yapan Sıcak Ortam"
  },
  {
    id: "rev-6",
    author: "Selin V.",
    petInfo: "2 Kedi Sahibi",
    source: "Google",
    rating: 5,
    dateText: "Google Yorumu",
    quote: "İki kedimin traşı için tercih ettim burada ilk traşları olacağı için çekincelerim vardı ancak gerçekten profesyonel yaklaşımları yoğun ilgileri ve hızlı ve sorunsuz traş için çok teşekkür ediyorum.",
    highlight: "İlk Tıraşta Sorunsuz ve Rahat Deneyim"
  }
];

export const WHY_US_ITEMS = [
  {
    icon: "Heart",
    title: "Hayvan Sevgisi",
    desc: "Patili dostlarımıza sevgi, şefkat ve büyük bir sabırla yaklaşıyoruz."
  },
  {
    icon: "Scissors",
    title: "Özenli Tıraş",
    desc: "Her dostumuzun tüy yapısına, ırk standardına ve ihtiyacına uygun çalışıyoruz."
  },
  {
    icon: "Cat",
    title: "Anestezisiz Kedi Tıraşı",
    desc: "Kedilerde mümkün olduğunca anestezi olmadan, sakin ve kontrollü bakım yaklaşımı."
  },
  {
    icon: "Home",
    title: "Aile İşletmesi",
    desc: "Bülent Bey ve eşinin öncülüğünde sıcak, samimi ve güven veren bir aile ortamı."
  },
  {
    icon: "Sparkles",
    title: "Hijyen ve Temizlik",
    desc: "Her seans öncesi ve sonrası dezenfekte edilen aletlerle temiz bir ortamda hizmet."
  },
  {
    icon: "ShieldCheck",
    title: "Güven ve Memnuniyet",
    desc: "Yüzlerce mutlu patili dostumuz ve ailelerinin yıllardır sürdürdüğü güçlü memnuniyet."
  }
];
