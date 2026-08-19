export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  badge?: string;
  isSpecialty?: boolean;
  features: string[];
  petType: "all" | "cat" | "dog";
  iconName: string;
  image: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "anestezisiz-kedi-tirasi",
    title: "Anestezisiz Kedi Tıraşı",
    shortDesc: "Kedinizin güvenliği ve konforunu ön planda tutan sakin ve özenli tıraş.",
    description: "Kedinizin güvenliğini ve konforunu ön planda tutarak, mümkün olduğunca sakin ve kontrollü bir şekilde anestezi kullanmadan bakım ve tıraş hizmeti sunuyoruz. Her kedinin mizacına ve stres eşiğine saygı göstererek, sabırla çalışıyoruz.",
    badge: "Öne Çıkan Uzmanlık",
    isSpecialty: true,
    features: [
      "Anestezi riski olmadan kontrollü yaklaşım",
      "Stresi en aza indiren sakin çalışma ortamı",
      "Mizaç ve karakterine göre sabırlı ilgi",
      "Tüy yapısına uygun hijyenik tıraş"
    ],
    petType: "cat",
    iconName: "Cat",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "kedi-tirasi",
    title: "Kedi Tıraşı",
    shortDesc: "Kedilerin tüy yapısına, karakterine ve ihtiyaçlarına uygun özenli tıraş ve bakım.",
    description: "British Shorthair, Scottish Fold, Chinchilla, Persian ve tüm kedi dostlarımızın tüy yapısına, tüy dökülme dönemlerine ve özel ihtiyaçlarına uygun hassas tıraş ve tüy bakımı.",
    badge: "Kedi Dostu",
    features: [
      "Irk ve tüy tipine uygun kesim",
      "Dönemsel tüy dökülmesini rahatlatan bakım",
      "Kulak ve göz çevresi hijyen temizliği",
      "Hassas ve şefkatli tutuş teknikleri"
    ],
    petType: "cat",
    iconName: "HeartHandshake",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "kopek-tirasi",
    title: "Köpek Tıraşı",
    shortDesc: "Köpeğin ırkına, tüy yapısına ve istenilen modele uygun makas veya makine tıraşı.",
    description: "Her ırk köpeğin tüy karakteristiğine, mevsime ve ailelerinin isteğine göre hijyenik makine tıraşı veya estetik tüy kısaltma işlemleri özenle gerçekleştirilir.",
    features: [
      "Irka özel makine veya hibrit tıraş",
      "Pati altı ve genital hijyen bakımı",
      "Gövde ve tüy dengesini koruyan kesim",
      "Özenli tarama ve havalandırma"
    ],
    petType: "dog",
    iconName: "Dog",
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "makas-tirasi",
    title: "Makas Tıraşı (Irk Modelleri)",
    shortDesc: "Pomeranian, Poodle, Maltese, Shih Tzu ve Cocker gibi dostlarımız için özenli el kesimi.",
    description: "Pomeranian Boo modeli, Poodle teddy bear kesimi, Maltese ve Shih Tzu özel hat şekillendirmeleri gibi el becerisi ve estetik hassasiyet gerektiren özel makas tıraşı hizmetimiz.",
    badge: "Estetik & Stil",
    features: [
      "Poodle, Pomeranian, Maltese özel kesimleri",
      "Doğal tüy hacmini koruyan makas işçiliği",
      "Kafa, pati ve kulak estetik şekillendirme",
      "Tüy yapısını bozmayan profesyonel teknik"
    ],
    petType: "dog",
    iconName: "Scissors",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "tirnak-bakimi",
    title: "Tırnak Bakımı",
    shortDesc: "Kedi ve köpeklerin tırnak bakımının özenli ve güvenli şekilde yapılması.",
    description: "Tırnakların damar hizasına dikkat edilerek doğru açıyla kısaltılması, törpülenmesi ve batık/kırık tırnakların kontrol edilmesi.",
    features: [
      "Can damarına zarar vermeyen hassas kesim",
      "Pati basış konforunu artıran boy ayarlaması",
      "Törpüleme ile keskin kenarların giderilmesi",
      "Pati yastığı yumuşatıcı kontrol"
    ],
    petType: "all",
    iconName: "Sparkles",
    image: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "tuy-bakimi-kitik-acma",
    title: "Tüy Bakımı ve Kıtık Açma",
    shortDesc: "Uzun ve yoğun tüylerde oluşan düğümlenmelerin dikkatle açılması ve taranması.",
    description: "Uzun ve yoğun tüylü kedi ve köpek dostlarımızda oluşan düğümlenme ve kıtıkların, canlarını acıtmadan mümkün olduğunca dikkatli şekilde açılması veya gerekli bölgelerin uygun şekilde kısaltılması.",
    features: [
      "Özel kıtık açıcı spreyler ve profesyonel taraklar",
      "Deri sağlığını koruyan hassas açma tekniği",
      "Ölü tüylerin ve döküntülerin arındırılması",
      "Tüylerin ipeksi parlaklığa kavuşturulması"
    ],
    petType: "all",
    iconName: "Comb",
    image: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "yikama-ve-bakim",
    title: "Yıkama ve Bakım",
    shortDesc: "Evcil hayvanlara özel kaliteli şampuan ve bakım ürünleriyle derinlemesine temizlik.",
    description: "Deri pH dengesine uygun, hipoalerjenik kaliteli pet şampuanları ve kremleriyle yıkama, nazik masaj, özenli fönleme ve tarama aşamaları.",
    features: [
      "Irk ve deri tipine uygun pet şampuanları",
      "Korkutmayan nazik kurutma ve fönleme",
      "Göz ve kulak içi temizlik desteği",
      "Ferahlatıcı, kalıcı ve güvenli koku bakımı"
    ],
    petType: "all",
    iconName: "Bath",
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "pet-shop",
    title: "Pet Shop Ürünleri",
    shortDesc: "Evcil hayvanlar için temel bakım, beslenme ve ihtiyaç ürünleri.",
    description: "Kuaför ziyareti sırasında patili dostunuz için ihtiyaç duyabileceğiniz temel bakım malzemeleri, kaliteli mamalar, ödül mamaları, tasmalar ve hijyen ürünleri.",
    badge: "Mağaza & İhtiyaç",
    features: [
      "Temel bakım ve tarama aksesuarları",
      "Ödül mamaları ve beslenme takviyeleri",
      "Hijyenik kum, ped ve şampuan çeşitleri",
      "Tasma, oyuncak ve seyahat aksesuarları"
    ],
    petType: "all",
    iconName: "ShoppingBag",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?q=80&w=1000&auto=format&fit=crop"
  }
];
