export type MenuCategoryId = "coffee" | "non-coffee" | "snacks" | "heavy";

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  nameId: string;
  nameEn: string;
  subtitleId: string;
  subtitleEn: string;
  badgeId?: string;
  badgeEn?: string;
  price: string;
  photo: string;
  ingredientsId: string[];
  ingredientsEn: string[];
  descriptionId: string;
  descriptionEn: string;
  tastingNotesId: string;
  tastingNotesEn: string;
}

export interface MenuCategory {
  id: MenuCategoryId;
  labelId: string;
  labelEn: string;
  taglineId: string;
  taglineEn: string;
}

export const HERO_NAV_ITEMS = [
  { href: "#tentang", labelId: "TENTANG", labelEn: "ABOUT" },
  { href: "#menu", labelId: "MENU", labelEn: "MENU" },
  { href: "#cerita", labelId: "CERITA", labelEn: "STORIES" },
  { href: "#lokasi", labelId: "LOKASI", labelEn: "LOCATION" },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "coffee",
    labelId: "SIGNATURE KOPI",
    labelEn: "SIGNATURE COFFEE",
    taglineId: "Racikan kopi susu signature Diruma dan seduhan klasik harian.",
    taglineEn: "Diruma's signature milk coffees and classic daily brews.",
  },
  {
    id: "non-coffee",
    labelId: "NON-KOPI",
    labelEn: "NON-COFFEE",
    taglineId: "Matcha ceremonial, teh panggang hojicha, cokelat pekat, dan minuman segar.",
    taglineEn: "Ceremonial matcha, roasted hojicha, dark cocoa, and bright refreshers.",
  },
  {
    id: "snacks",
    labelId: "CEMILAN",
    labelEn: "SNACKS",
    taglineId: "Teman ngobrol renyah dari dapur Diruma untuk sore yang santai.",
    taglineEn: "Crispy sharing bites fresh from Diruma's kitchen.",
  },
  {
    id: "heavy",
    labelId: "MAKANAN BERAT",
    labelEn: "HEAVY MEALS",
    taglineId: "Hidangan hangat mengenyangkan, cocok untuk makan siang atau nugas malam.",
    taglineEn: "Hearty warm plates for lunch breaks or evening study sessions.",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // 1. SIGNATURE KOPI
  {
    id: "diruma-tetangga",
    category: "coffee",
    nameId: "Diruma Tetangga",
    nameEn: "Diruma Tetangga",
    subtitleId: "Kopi Susu Gula Aren",
    subtitleEn: "Palm Sugar Iced Latte",
    badgeId: "SIGNATURE",
    badgeEn: "SIGNATURE",
    price: "22K",
    photo: "/images/kopi-susu.jpg",
    ingredientsId: ["Espresso House Blend", "Gula Aren Banyumas", "Susu Segar", "Krimer Lembut"],
    ingredientsEn: ["House Blend Espresso", "Banyumas Palm Sugar", "Fresh Milk", "Creamer"],
    descriptionId:
      "Kopi susu gula aren andalan Diruma dengan manis legit aren lokal dan espresso Arabika yang lembut di lidah.",
    descriptionEn:
      "Our signature iced palm sugar coffee balancing local Banyumas palm sugar with smooth Arabica espresso.",
    tastingNotesId: "Legit • Creamy • Ramah di Lambung",
    tastingNotesEn: "Caramel-Sweet • Creamy • Smooth",
  },
  {
    id: "diruma-mertua",
    category: "coffee",
    nameId: "Diruma Mertua",
    nameEn: "Diruma Mertua",
    subtitleId: "Kopi Susu Klepon",
    subtitleEn: "Klepon Pandan Coffee",
    badgeId: "SIGNATURE",
    badgeEn: "SIGNATURE",
    price: "25K",
    photo: "/images/matcha.jpg",
    ingredientsId: ["Espresso Arabika", "Ekstrak Pandan Klepon", "Gula Merah Cair", "Susu Creamy"],
    ingredientsEn: ["Arabica Espresso", "Pandan Klepon Extract", "Liquid Palm Sugar", "Creamy Milk"],
    descriptionId:
      "Perpaduan unik aroma pandan wangi, manis gula merah klepon, dan kopi susu creamy yang bikin kangen masakan rumah.",
    descriptionEn:
      "Fragrant pandan, brown palm sugar, and velvety milk coffee inspired by classic Indonesian klepon.",
    tastingNotesId: "Wangi Pandan • Gurih • Unik",
    tastingNotesEn: "Fragrant Pandan • Rich • Nostalgic",
  },
  {
    id: "diruma-mantan",
    category: "coffee",
    nameId: "Diruma Mantan",
    nameEn: "Diruma Mantan",
    subtitleId: "Kopi Susu Vanilla Hazelnut",
    subtitleEn: "Vanilla Hazelnut Latte",
    badgeId: "FAVORIT",
    badgeEn: "FAVORITE",
    price: "25K",
    photo: "/images/iced-latte2.jpg",
    ingredientsId: ["Espresso Arabika", "Sirup Vanilla", "Kacang Hazelnut Panggang", "Susu Segar"],
    ingredientsEn: ["Arabica Espresso", "Vanilla Syrup", "Roasted Hazelnut", "Fresh Milk"],
    descriptionId:
      "Rasa manis hangat vanilla berpadu gurihnya hazelnut panggang dan espresso pilihan—manisnya susah dilupakan.",
    descriptionEn:
      "Warm vanilla and toasted hazelnut layered over smooth espresso and chilled milk.",
    tastingNotesId: "Nutty • Harum Vanilla • Halus",
    tastingNotesEn: "Toasted Nutty • Vanilla • Silky",
  },
  {
    id: "manual-brew-v60",
    category: "coffee",
    nameId: "Manual Brew V60",
    nameEn: "Manual Brew V60",
    subtitleId: "Seduh Manual Single Origin",
    subtitleEn: "Single Origin Pour-Over",
    price: "26K",
    photo: "/images/v60.jpg",
    ingredientsId: ["Single Origin Gayo / Java", "Air Mineral 92°C", "Filter V60"],
    ingredientsEn: ["Gayo / Java Single Origin", "92°C Filtered Water", "V60 Dripper"],
    descriptionId:
      "Seduhan pour-over jernih menonjolkan karakter floral dan buah alami biji kopi Nusantara.",
    descriptionEn:
      "Clean pour-over highlight showcasing natural floral and citrus notes of Indonesian beans.",
    tastingNotesId: "Jernih • Floral • Ringan",
    tastingNotesEn: "Clean • Floral • Bright",
  },
  {
    id: "cappuccino-diruma",
    category: "coffee",
    nameId: "Cappuccino Diruma",
    nameEn: "Diruma Cappuccino",
    subtitleId: "Espresso + Microfoam Hangat",
    subtitleEn: "Espresso + Warm Microfoam",
    price: "24K",
    photo: "/images/story-laptop3.jpg",
    ingredientsId: ["Espresso", "Susu Steam Hangat", "Microfoam Tebal"],
    ingredientsEn: ["Espresso", "Steamed Milk", "Silky Microfoam"],
    descriptionId:
      "Kehangatan klasik di cangkir keramik dengan busa susu lembut untuk pagi yang tenang.",
    descriptionEn:
      "Classic ceramic-cup warmth crowned with thick, velvety steamed milk foam.",
    tastingNotesId: "Hangat • Seimbang • Klasik",
    tastingNotesEn: "Warm • Balanced • Classic",
  },
  {
    id: "americano",
    category: "coffee",
    nameId: "Americano",
    nameEn: "Americano",
    subtitleId: "Double Shot Espresso Dingin / Panas",
    subtitleEn: "Hot / Iced Double Espresso",
    price: "20K",
    photo: "/images/v60.jpg",
    ingredientsId: ["Double Shot Arabika", "Air Murni", "Es Batu Kristal"],
    ingredientsEn: ["Double Arabica Shot", "Filtered Water", "Crystal Ice"],
    descriptionId:
      "Tanpa gula tambahan, jernih dan menyegarkan untuk menemani fokus bekerja atau nugas.",
    descriptionEn:
      "Zero added sugar, crisp and focused for long work or study mornings.",
    tastingNotesId: "Bold • Bersih • Zero Sugar",
    tastingNotesEn: "Bold • Crisp • Zero Sugar",
  },

  // 2. NON-KOPI
  {
    id: "artisanal-matcha-latte",
    category: "non-coffee",
    nameId: "Artisanal Matcha Latte",
    nameEn: "Artisanal Matcha Latte",
    subtitleId: "Uji Matcha & Susu Segar",
    subtitleEn: "Uji Matcha & Fresh Milk",
    badgeId: "BEST SELLER",
    badgeEn: "BEST SELLER",
    price: "26K",
    photo: "/images/matcha.jpg",
    ingredientsId: ["Uji Ceremonial Matcha", "Susu Segar", "Madu Hutan Tipis"],
    ingredientsEn: ["Uji Ceremonial Matcha", "Fresh Milk", "Touch of Honey"],
    descriptionId:
      "Dikocok manual dengan chasen bambu hingga berbusa halus dengan karakter umami segar.",
    descriptionEn:
      "Hand-whisked with bamboo chasen for a creamy, earthy cup without bitterness.",
    tastingNotesId: "Umami • Creamy • Earthy",
    tastingNotesEn: "Umami • Creamy • Earthy",
  },
  {
    id: "hojicha-latte",
    category: "non-coffee",
    nameId: "Hojicha Latte",
    nameEn: "Roasted Hojicha Latte",
    subtitleId: "Teh Hijau Panggang Hangat/Dingin",
    subtitleEn: "Roasted Green Tea Latte",
    price: "26K",
    photo: "/images/story-laptop3.jpg",
    ingredientsId: ["Uji Roasted Hojicha", "Susu Creamy", "Gula Tebu"],
    ingredientsEn: ["Roasted Hojicha", "Creamy Milk", "Cane Sugar"],
    descriptionId:
      "Aroma teh panggang yang rendah kafein dan menenangkan, nyaman dinikmati hingga malam.",
    descriptionEn:
      "Low-caffeine toasted tea aroma, ideal for slow afternoons and cozy evenings.",
    tastingNotesId: "Smoky • Nutty • Rendah Kafein",
    tastingNotesEn: "Toasty • Nutty • Low Caffeine",
  },
  {
    id: "chocolate-signature",
    category: "non-coffee",
    nameId: "Chocolate Signature",
    nameEn: "Dark Chocolate Signature",
    subtitleId: "Kakao Pekat 70%",
    subtitleEn: "70% Pure Dark Cocoa",
    price: "24K",
    photo: "/images/story-laptop1.jpg",
    ingredientsId: ["Kakao Murni 70%", "Susu Segar", "Sejumput Garam Laut"],
    ingredientsEn: ["70% Dark Cocoa", "Fresh Milk", "Pinch of Sea Salt"],
    descriptionId:
      "Cokelat asli yang kental dan hangat memeluk, jadi favorit anak-anak hingga orang tua.",
    descriptionEn:
      "Real dark chocolate ganache melted into milk—loved by kids and grown-ups alike.",
    tastingNotesId: "Pekat • Lembut • Comforting",
    tastingNotesEn: "Rich • Velvety • Comforting",
  },
  {
    id: "artisan-tea",
    category: "non-coffee",
    nameId: "Artisan Tea Selection",
    nameEn: "Artisan Tea Selection",
    subtitleId: "Seduhan Melati / Chamomile",
    subtitleEn: "Jasmine / Chamomile Leaf Tea",
    price: "21K",
    photo: "/images/v60.jpg",
    ingredientsId: ["Teh Daun Utuh", "Kelopak Bunga Melati", "Irisan Lemon"],
    ingredientsEn: ["Whole Tea Leaves", "Jasmine Blossoms", "Lemon Slice"],
    descriptionId:
      "Seduhan daun teh utuh dengan wangi botani alami yang menyegarkan pikiran.",
    descriptionEn:
      "Whole-leaf infusion with gentle floral aromatics for calm afternoon breaks.",
    tastingNotesId: "Harum Bunga • Segar • Ringan",
    tastingNotesEn: "Floral • Refreshing • Light",
  },

  // 3. CEMILAN
  {
    id: "french-fries",
    category: "snacks",
    nameId: "French Fries",
    nameEn: "Crispy French Fries",
    subtitleId: "Kentang Goreng Renyah + Saus Sambal/Keju",
    subtitleEn: "Golden Fries + Chili & Garlic Mayo",
    badgeId: "FAVORIT",
    badgeEn: "FAVORITE",
    price: "20K",
    photo: "/images/french-fries.jpg",
    ingredientsId: ["Kentang Shoestring Pilihan", "Garam Laut", "Saus Cocol Rumah"],
    ingredientsEn: ["Crispy Shoestring Potatoes", "Sea Salt", "House Dipping Sauce"],
    descriptionId:
      "Kentang goreng keemasan yang renyah di luar dan empuk di dalam, pas untuk meja kerja maupun kumpul.",
    descriptionEn:
      "Golden crispy fries seasoned with sea salt and served with warm house dipping sauce.",
    tastingNotesId: "Renyah • Gurih • Porsi Sharing",
    tastingNotesEn: "Crispy • Savory • Shareable",
  },
  {
    id: "otak-otak",
    category: "snacks",
    nameId: "Otak-Otak Goreng",
    nameEn: "Crispy Otak-Otak",
    subtitleId: "Otak-Otak Ikan Gurih + Sambal Kacang/Rujak",
    subtitleEn: "Savory Fish Cake Fritters + Dip",
    badgeId: "BEST SELLER",
    badgeEn: "BEST SELLER",
    price: "20K",
    photo: "/images/snack-crispy.jpg",
    ingredientsId: ["Otak-Otak Ikan Tenggiri", "Daun Bawang", "Saus Sambal Asam Pedas"],
    ingredientsEn: ["Mackerel Fish Cake", "Scallions", "Tangy Chili Dip"],
    descriptionId:
      "Camilan renyah kenyal khas Nusantara dengan rasa ikan tenggiri gurih dan cocolan pedas manis.",
    descriptionEn:
      "Savory crispy-chewy fish cake fritters paired with tangy sweet-spicy dipping sauce.",
    tastingNotesId: "Gurih Ikan • Kenyal • Nagih",
    tastingNotesEn: "Savory Fish • Crispy • Crowd Pleaser",
  },
  {
    id: "pisang-goreng-gula-aren",
    category: "snacks",
    nameId: "Pisang Goreng Gula Aren",
    nameEn: "Palm Sugar Crispy Banana",
    subtitleId: "Pisang Kepok Renyah + Sirup Aren",
    subtitleEn: "Crispy Kepok Banana + Palm Sugar",
    price: "20K",
    photo: "/images/cemilan.jpg",
    ingredientsId: ["Pisang Kepok Matang", "Adonan Renyah", "Saus Gula Aren"],
    ingredientsEn: ["Ripe Kepok Banana", "Crisp Batter", "Warm Palm Sugar"],
    descriptionId:
      "Pasangan paling akrab untuk Diruma Tetangga saat sore hari di teras taman.",
    descriptionEn:
      "Golden crispy plantain drizzled with warm palm sugar—the classic coffee pairing.",
    tastingNotesId: "Manis Legit • Renyah • Hangat",
    tastingNotesEn: "Caramelized • Crisp • Warm",
  },
  {
    id: "croissant-pastry",
    category: "snacks",
    nameId: "Croissant & Pastry",
    nameEn: "Artisan Croissant & Pastry",
    subtitleId: "Panggang Segar Setiap Pagi",
    subtitleEn: "Fresh Morning Butter Bake",
    price: "24K",
    photo: "/images/cemilan.jpg",
    ingredientsId: ["Adonan 27 Lapis", "Mentega Prancis", "Panggang Harian"],
    ingredientsEn: ["27-Layer Dough", "French Butter", "Daily Bake"],
    descriptionId:
      "Berlapis-lapis renyah dengan aroma mentega panggang hangat setiap pukul 07.00 WIB.",
    descriptionEn:
      "Flaky golden pastry baked fresh every morning at 7 AM.",
    tastingNotesId: "Flaky • Buttery • Harum",
    tastingNotesEn: "Flaky • Buttery • Aromatic",
  },

  // 4. MAKANAN BERAT
  {
    id: "chicken-with-rice",
    category: "heavy",
    nameId: "Chicken with Rice",
    nameEn: "Chicken with Rice",
    subtitleId: "Best Seller Dapur Diruma (Sambal Matah / Blackpepper)",
    subtitleEn: "Diruma Best Seller (Sambal Matah / Blackpepper)",
    badgeId: "BEST SELLER",
    badgeEn: "BEST SELLER",
    price: "34K",
    photo: "/images/chicken-bowl.jpg",
    ingredientsId: ["Ayam Fillet Krispi Juicy", "Nasi Putih Pulen", "Saus Sambal Matah / Lada Hitam", "Telur"],
    ingredientsEn: ["Juicy Crispy Chicken", "Steamed Rice", "Sambal Matah / Blackpepper", "Egg"],
    descriptionId:
      "Menu makan paling laris di Diruma! Ayam krispi berbumbu hangat disajikan di atas nasi pulen dengan pilihan saus.",
    descriptionEn:
      "Diruma's top-selling comfort plate! Juicy golden crispy chicken over warm rice with your choice of sauce.",
    tastingNotesId: "Krispi • Gurih • Mengenyangkan",
    tastingNotesEn: "Crispy • Savory • Hearty",
  },
  {
    id: "nasi-goreng-diruma",
    category: "heavy",
    nameId: "Nasi Goreng Diruma",
    nameEn: "Diruma Fried Rice",
    subtitleId: "Nasi Goreng Smokey + Ayam & Telur",
    subtitleEn: "Wok-Seared Fried Rice + Egg",
    price: "34K",
    photo: "/images/makanan.jpg",
    ingredientsId: ["Nasi Wajan Smokey", "Bumbu Rempah Ebi", "Ayam Suwir", "Telur & Acar"],
    ingredientsEn: ["Wok-Seared Rice", "Aromatic Spices", "Shredded Chicken", "Egg & Pickles"],
    descriptionId:
      "Resep rumahan dengan aroma wajan panas, acar segar, dan kerupuk renyah.",
    descriptionEn:
      "Homestyle wok-seared fried rice served with fresh pickles and crispy crackers.",
    tastingNotesId: "Smokey • Rempah • Rumahan",
    tastingNotesEn: "Smokey • Spiced • Homestyle",
  },
  {
    id: "mie-tek-tek-purwokerto",
    category: "heavy",
    nameId: "Mie Tek-Tek Purwokerto",
    nameEn: "Purwokerto Mie Tek-Tek",
    subtitleId: "Pilihan Kuah Nyemek atau Goreng",
    subtitleEn: "Saucy Nyemek or Stir-Fried",
    price: "30K",
    photo: "/images/chicken-rice.jpg",
    ingredientsId: ["Mie Telur", "Kaldu Kemiri Hangat", "Ayam & Sawi Hijau", "Telur"],
    ingredientsEn: ["Egg Noodles", "Candlenut Broth", "Chicken & Greens", "Egg"],
    descriptionId:
      "Cita rasa hangat khas malam Banyumas yang paling pas disantap saat hujan di Purwokerto Selatan.",
    descriptionEn:
      "Warm Banyumas comforting noodles cooked to order—ideal for rainy evenings.",
    tastingNotesId: "Hangat • Berkaldu • Khas Lokal",
    tastingNotesEn: "Warm • Comforting • Local Classic",
  },
  {
    id: "pasta-aglio-olio",
    category: "heavy",
    nameId: "Pasta Aglio Olio",
    nameEn: "Smoked Beef Aglio Olio",
    subtitleId: "Spaghetti Olive Oil & Bawang Panggang",
    subtitleEn: "Garlic Olive Oil Spaghetti",
    price: "35K",
    photo: "/images/ricebowl.jpg",
    ingredientsId: ["Spaghetti Al Dente", "Minyak Zaitun", "Smoked Beef", "Keju Parmesan"],
    ingredientsEn: ["Al Dente Spaghetti", "Olive Oil", "Smoked Beef", "Parmesan"],
    descriptionId:
      "Ringan namun mengenyangkan dengan aroma parsley segar dan bawang putih panggang.",
    descriptionEn:
      "Light yet satisfying, finished with fresh parsley and grated parmesan.",
    tastingNotesId: "Wangi Bawang • Al Dente • Gurih",
    tastingNotesEn: "Garlicky • Al Dente • Savory",
  },
];

export const STORY_FEED = [
  {
    id: "ig-1",
    handle: "@nadia.unsoed",
    location: "Sudut Kaca Diruma",
    photo: "/images/story-laptop2.jpg",
    captionId:
      "Skripsi bab empat tuntas ditemani Diruma Tetangga. Wi-Fi kencang dan suasananya tenang banget.",
    captionEn:
      "Finished thesis chapter 4 with Diruma Tetangga. Fast Wi-Fi and peaceful morning light.",
    aspect: "aspect-[4/5]",
  },
  {
    id: "ig-2",
    handle: "@tetangga.teluk",
    location: "Meja Kayu Utama",
    photo: "/images/friends.jpg",
    captionId:
      "Pesan Chicken with Rice plus sharing Otak-Otak & French Fries tiap kumpul di Sultan Agung No. 255.",
    captionEn:
      "Chicken with Rice plus sharing Otak-Otak & French Fries every meetup on Sultan Agung 255.",
    aspect: "aspect-square",
  },
  {
    id: "ig-3",
    handle: "@dimas.design",
    location: "Area WFC Indoor",
    photo: "/images/story-laptop1.jpg",
    captionId:
      "Meeting pagi ditemani Diruma Mantan (Vanilla Hazelnut) yang bikin fokus seharian.",
    captionEn:
      "Morning design calls paired with smooth Vanilla Hazelnut Diruma Mantan.",
    aspect: "aspect-[4/5]",
  },
  {
    id: "ig-4",
    handle: "@raka.purwokerto",
    location: "Bar Teras Pagi",
    photo: "/images/story-laptop3.jpg",
    captionId:
      "Pukul 07.15 pagi mampir nyobain Diruma Mertua rasa klepon. Unik dan nagih banget!",
    captionEn:
      "7:15 AM stop for the klepon-flavored Diruma Mertua. Uniquely comforting!",
    aspect: "aspect-square",
  },
  {
    id: "ig-5",
    handle: "@kopi.banyumas",
    location: "Bar V60 Diruma",
    photo: "/images/v60.jpg",
    captionId:
      "Nyobain seduhan V60 single origin minggu ini sambil ngobrol santai sama baristanya.",
    captionEn:
      "Trying this week's single origin V60 pour-over while chatting with the baristas.",
    aspect: "aspect-[4/5]",
  },
];

export const MERCH_ITEMS = [
  {
    id: "merch-kaos",
    nameId: "Kaos Diruma Coffee & Living",
    nameEn: "Diruma Coffee & Living Tee",
    price: "Rp 150.000",
    photo: "/images/merch-kaos.jpg",
  },
  {
    id: "merch-tumbler",
    nameId: "Tumbler Hijau Diruma",
    nameEn: "Diruma Forest Green Tumbler",
    price: "Rp 85.000",
    photo: "/images/merch-tumbler.jpg",
  },
  {
    id: "merch-totebag",
    nameId: "Totebag Kanvas Diruma",
    nameEn: "Diruma Canvas Totebag",
    price: "Rp 95.000",
    photo: "/images/tote-test.jpg",
  },
];

export const LOCATION_INFO = {
  name: "DIRUMA COFFEE & LIVING",
  addressShort: "JL. SULTAN AGUNG NO. 255, PURWOKERTO",
  addressFull:
    "Jl. Sultan Agung No. 255, Karang Malang, Teluk, Kec. Purwokerto Selatan, Kab. Banyumas, Jawa Tengah 53145",
  hours: "07.00 - 22.00 WIB",
  phoneDisplay: "+62 821 4340 233",
  whatsappUrl:
    "https://wa.me/628214340233?text=Halo%20Diruma%20Coffee%20%26%20Living%2C%20saya%20ingin%20bertanya%20tentang%20pesanan%20atau%20reservasi.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Jl.+Sultan+Agung+No.+255,+Karang+Malang,+Teluk,+Purwokerto+Selatan,+Banyumas+53145",
  instagramHandle: "@dirumacoffeeliving",
  instagramUrl: "https://instagram.com/dirumacoffeeliving",
  tiktokUrl: "https://tiktok.com/@dirumacoffeeliving",
};
