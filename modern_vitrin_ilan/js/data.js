// Gerçek yüksek çözünürlüklü emlak ve vasıta fotoğrafları
const FALLBACK_IMAGES = {
  vasita: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85",
  emlak: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85"
};

const INITIAL_LISTINGS = [
  // ==================== VASITA İLANLARI (9 ADET) ====================
  {
    id: 101,
    category: "vasita",
    subType: "Otomobil",
    title: "2023 BMW 320i M Sport — Hatasız & Boyasız",
    price: 2185000,
    city: "İstanbul",
    location: "Bakırköy / İstanbul",
    date: "Bugün",
    featured: true,
    chips: ["2023", "28.500 km", "Benzin", "Otomatik"],
    specs: {
      "Marka / Seri": "BMW 3 Serisi 320i M Sport",
      "Model Yılı": "2023",
      "Kilometre": "28.500 km",
      "Yakıt & Vites": "Benzin / 8 İleri Otomatik",
      "Motor Gücü": "170 HP",
      "Ekspertiz": "Hatasız, Boyasız, Tramer Kaydı Yok"
    },
    seller: { name: "Kuzey Otomotiv", phone: "0532 410 88 20", verified: true },
    description: "Yetkili servis bakımlı, kapalı garaj aracı. M Sport dış ve iç tasarım paketi, Harman Kardon ses sistemi, lazer farlar ve ısıtmalı ön koltuklar mevcuttur.",
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: 102,
    category: "vasita",
    subType: "Otomobil",
    title: "2022 Mercedes-Benz C 200 4MATIC AMG",
    price: 2540000,
    city: "İstanbul",
    location: "Beşiktaş / İstanbul",
    date: "Bugün",
    featured: true,
    chips: ["2022", "34.200 km", "Benzin", "9G-Tronic"],
    specs: {
      "Marka / Seri": "Mercedes-Benz C 200 AMG",
      "Model Yılı": "2022",
      "Kilometre": "34.200 km",
      "Yakıt & Vites": "Benzin / 9G-Tronic Otomatik",
      "Çekiş": "4MATIC (4x4)",
      "Ekspertiz": "Değişensiz, Boyasız"
    },
    seller: { name: "Boğaziçi Motors", phone: "0533 780 14 92", verified: true },
    description: "Panoramik cam tavan, Burmester surround ses sistemi, 360 derece kamera ve hafızalı elektrikli koltuklara sahip kusursuz kondisyonda AMG paket.",
    images: [
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: 103,
    category: "vasita",
    subType: "SUV & Arazi",
    title: "2024 Audi Q8 50 TDI Quattro S-Line",
    price: 5890000,
    city: "İstanbul",
    location: "Sarıyer / İstanbul",
    date: "1 gün önce",
    featured: true,
    chips: ["2024", "14.200 km", "Dizel", "Quattro"],
    specs: {
      "Marka / Seri": "Audi Q8 50 TDI Quattro",
      "Model Yılı": "2024",
      "Kilometre": "14.200 km",
      "Yakıt & Vites": "Dizel / Tiptronic Otomatik",
      "Süspansiyon": "Adaptif Havalı Süspansiyon",
      "Ekspertiz": "Sıfır Ayarında, Boyasız"
    },
    seller: { name: "Emre Karahan", phone: "0535 612 34 78", verified: true },
    description: "Doğuş Oto çıkışlı, garantisi devam etmektedir. Matrix LED farlar, vakumlu kapılar, gece görüş asistanı ve 22 inç S-Line jantlar dahildir.",
    images: [
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: 104,
    category: "vasita",
    subType: "Spor & Coupe",
    title: "2021 Porsche 911 Carrera S PDK — Özel Sipariş",
    price: 10450000,
    city: "İstanbul",
    location: "Etiler / İstanbul",
    date: "2 gün önce",
    featured: true,
    chips: ["2021", "19.800 km", "Benzin", "450 HP"],
    specs: {
      "Marka / Seri": "Porsche 911 (992) Carrera S",
      "Model Yılı": "2021",
      "Kilometre": "19.800 km",
      "Yakıt & Vites": "Benzin / 8 İleri PDK",
      "Motor Gücü": "450 HP",
      "Ekspertiz": "Tamamen Orijinal, PPF Kaplamalı"
    },
    seller: { name: "Prestige Auto Collection", phone: "0532 900 11 00", verified: true },
    description: "Sport Chrono paketi, spor egzoz sistemi, arka aks yönlendirme ve komple şeffaf PPF koruma kaplamalı koleksiyonluk Porsche 911 Carrera S.",
    images: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: 105,
    category: "vasita",
    subType: "SUV & Arazi",
    title: "2023 Land Rover Range Rover Evoque R-Dynamic",
    price: 3690000,
    city: "İstanbul",
    location: "Kadıköy / İstanbul",
    date: "2 gün önce",
    featured: false,
    chips: ["2023", "21.400 km", "Hibrit", "4x4"],
    specs: {
      "Marka / Seri": "Range Rover Evoque R-Dynamic SE",
      "Model Yılı": "2023",
      "Kilometre": "21.400 km",
      "Yakıt & Vites": "Benzin + Hibrit / Otomatik",
      "İç Döşeme": "Windsor Deri",
      "Ekspertiz": "Hatasız, Boyasız"
    },
    seller: { name: "Anadolu Premium Galeri", phone: "0536 310 45 60", verified: true },
    description: "Borusan çıkışlı, tüm bakımları zamanında yapılmış. Meridian ses sistemi, kablosuz şarj, şerit takip ve adaptif hız sabitleyici mevcut.",
    images: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: 106,
    category: "vasita",
    subType: "Spor & Coupe",
    title: "2022 Ford Mustang 2.3 EcoBoost Fastback",
    price: 3280000,
    city: "Ankara",
    location: "Çankaya / Ankara",
    date: "3 gün önce",
    featured: false,
    chips: ["2022", "29.000 km", "Benzin", "317 HP"],
    specs: {
      "Marka / Seri": "Ford Mustang Fastback",
      "Model Yılı": "2022",
      "Kilometre": "29.000 km",
      "Yakıt & Vites": "Benzin / 10 İleri Otomatik",
      "Motor Gücü": "317 HP",
      "Ekspertiz": "Değişensiz, Tramersiz"
    },
    seller: { name: "Başkent Performans", phone: "0532 544 71 23", verified: true },
    description: "Hayalet gösterge ekranı, Recaro spor koltuklar, aktif valfli performans egzozu ve 4 farklı sürüş modu ile dikkat çeken ikonik Fastback.",
    images: [
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: 107,
    category: "vasita",
    subType: "SUV & Arazi",
    title: "2023 Volvo XC90 B5 Inscription 7 Kişilik",
    price: 4290000,
    city: "İzmir",
    location: "Karşıyaka / İzmir",
    date: "3 gün önce",
    featured: false,
    chips: ["2023", "31.500 km", "Dizel Hibrit", "AWD"],
    specs: {
      "Marka / Seri": "Volvo XC90 B5 Inscription",
      "Model Yılı": "2023",
      "Kilometre": "31.500 km",
      "Yakıt & Vites": "Dizel Hibrit / Geartronic",
      "Koltuk Kapasitesi": "7 Kişilik",
      "Ekspertiz": "Tamamen Orijinal"
    },
    seller: { name: "Ege Filo & Galeri", phone: "0530 222 89 41", verified: true },
    description: "Bowers & Wilkins ses sistemi, kristal vites topuzu, masajlı ve soğutmalı Nappa deri koltuklar ve Pilot Assist otonom sürüş desteği.",
    images: [
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: 108,
    category: "vasita",
    subType: "Otomobil",
    title: "2021 Mercedes-Benz E 220d Exclusive",
    price: 2980000,
    city: "İstanbul",
    location: "Ataşehir / İstanbul",
    date: "4 gün önce",
    featured: false,
    chips: ["2021", "54.000 km", "Dizel", "9G-Tronic"],
    specs: {
      "Marka / Seri": "Mercedes-Benz E 220d Exclusive",
      "Model Yılı": "2021",
      "Kilometre": "54.000 km",
      "Yakıt & Vites": "Dizel / 9 İleri Otomatik",
      "Donanım": "Vakumlu Kapılar + Widescreen",
      "Ekspertiz": "Hatasız, Boyasız"
    },
    seller: { name: "Murat Özdemir", phone: "0542 619 30 55", verified: false },
    description: "Uzun yol konforunda rakipsiz. Geniş çift ekran kokpit, 64 renk ambiyans aydınlatma, elektrikli bagaj ve arka makam perdeleri eksiksizdir.",
    images: [
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: 109,
    category: "vasita",
    subType: "Otomobil",
    title: "2020 Volkswagen Passat 1.5 TSI Elegance",
    price: 1545000,
    city: "İstanbul",
    location: "Büyükçekmece / İstanbul",
    date: "5 gün önce",
    featured: false,
    chips: ["2020", "62.000 km", "Benzin", "DSG"],
    specs: {
      "Marka / Seri": "VW Passat 1.5 TSI ACT Elegance",
      "Model Yılı": "2020",
      "Kilometre": "62.000 km",
      "Yakıt & Vites": "Benzin / 7 İleri DSG",
      "Far Sistemi": "IQ.Light LED Matrix",
      "Ekspertiz": "1 Parça Lokal Boya, Değişensiz"
    },
    seller: { name: "Marmara Oto", phone: "0537 884 12 67", verified: true },
    description: "Aile kullanımında özenle korunmuş, periyodik bakımları yeni yapılmış, lastikleri sıfır ayarında masrafsız Elegance paket Passat.",
    images: [
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=85"
    ]
  },

  // ==================== EMLAK İLANLARI (9 ADET) ====================
  {
    id: 201,
    category: "emlak",
    subType: "Villa & Müstakil",
    title: "Çatalca Doğa İçinde Özel Havuzlu Müstakil Villa",
    price: 18500000,
    city: "İstanbul",
    location: "Çatalca / İstanbul",
    date: "Bugün",
    featured: true,
    chips: ["5+2", "380 m²", "Müstakil Havuz", "2 Dönüm Arsa"],
    specs: {
      "Emlak Tipi": "Satılık Müstakil Villa",
      "Oda Sayısı": "5+2",
      "Brüt / Net Alan": "380 m² / 340 m²",
      "Arsa Payı": "2.000 m² Özel Peyzaj",
      "Isıtma": "Yerden Isıtma + Şömine",
      "Tapu Durumu": "Kat Mülkiyetli, Krediye Uygun"
    },
    seller: { name: "Trakya & İstanbul Gayrimenkul", phone: "0532 340 99 10", verified: true },
    description: "Şehrin gürültüsünden uzak, 2 dönüm müstakil bahçe içerisinde ısıtmalı yüzme havuzu, kış bahçesi, akıllı ev otomasyonu ve 4 araçlık kapalı otoparklı özel mimari villa.",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: 202,
    category: "emlak",
    subType: "Daire",
    title: "Büyükçekmece Sahil Hattında Deniz Manzaralı 4+1 Dubleks",
    price: 11250000,
    city: "İstanbul",
    location: "Büyükçekmece / İstanbul",
    date: "Bugün",
    featured: true,
    chips: ["4+1", "225 m²", "6. Kat", "Full Deniz Manzarası"],
    specs: {
      "Emlak Tipi": "Satılık Çatı Dubleks Daire",
      "Oda Sayısı": "4+1",
      "Brüt / Net Alan": "225 m² / 195 m²",
      "Bulunduğu Kat": "6. Kat (Asansörlü)",
      "Bina Yaşı": "2 Yaşında",
      "Özellik": "35 m² Panoramik Teras"
    },
    seller: { name: "Mavi Yaka Emlak", phone: "0533 615 70 44", verified: true },
    description: "Kapanmaz Marmara Denizi manzarasına sahip, geniş teraslı, ebeveyn banyolu, giyinme odalı ve kapalı otoparklı lüks aile dubleksi.",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: 203,
    category: "emlak",
    subType: "Rezidans & Loft",
    title: "Bakırköy Merkezde Akıllı Ev Sistemli 3+1 Rezidans",
    price: 8450000,
    city: "İstanbul",
    location: "Bakırköy / İstanbul",
    date: "1 gün önce",
    featured: true,
    chips: ["3+1", "165 m²", "12. Kat", "7/24 Güvenlik"],
    specs: {
      "Emlak Tipi": "Satılık Rezidans Dairesi",
      "Oda Sayısı": "3+1",
      "Brüt / Net Alan": "165 m² / 142 m²",
      "Bulunduğu Kat": "12 / 18",
      "Sosyal Tesis": "Kapalı Havuz, Spa, Fitness",
      "Ulaşım": "Marmaray & Metroya 3 Dk"
    },
    seller: { name: "Elit Portföy Danışmanlık", phone: "0532 812 55 30", verified: true },
    description: "Bakırköy sahil ve toplu taşıma akslarına yürüme mesafesinde, concierge hizmetli, ankastre mutfaklı ve yüksek kira getirili modern rezidans dairesi.",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: 204,
    category: "emlak",
    subType: "Villa & Müstakil",
    title: "Zekeriyaköy Orman Manzaralı 6+2 Modern Malikhane",
    price: 26500000,
    city: "İstanbul",
    location: "Sarıyer / İstanbul",
    date: "2 gün önce",
    featured: true,
    chips: ["6+2", "460 m²", "3 Katlı", "Özel Güvenlikli Site"],
    specs: {
      "Emlak Tipi": "Satılık Müstakil Villa",
      "Oda Sayısı": "6+2",
      "Brüt / Net Alan": "460 m² / 410 m²",
      "Kat Sayısı": "3 Katlı",
      "Ekstra": "Sauna, Sinema Odası, Müştemilat",
      "Tapu Durumu": "İskanlı & Kat Mülkiyetli"
    },
    seller: { name: "Sarıyer Luxury Estates", phone: "0532 700 44 19", verified: true },
    description: "Belgrad Ormanı komşuluğunda, yüksek tavanlı galeri boşluğuna sahip, özel havuzlu ve 7/24 güvenlikli butik site içerisinde prestijli yaşam alanı.",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: 205,
    category: "emlak",
    subType: "Daire",
    title: "Kadıköy Moda Yakını Yeni Binada Ferah 3+1 Ara Kat",
    price: 6850000,
    city: "İstanbul",
    location: "Kadıköy / İstanbul",
    date: "2 gün önce",
    featured: false,
    chips: ["3+1", "140 m²", "4. Kat", "Kapalı Otopark"],
    specs: {
      "Emlak Tipi": "Satılık Daire",
      "Oda Sayısı": "3+1",
      "Brüt / Net Alan": "140 m² / 122 m²",
      "Bulunduğu Kat": "4. Kat",
      "Bina Yaşı": "1 Yaşında (Deprem Yönetmeliğine Uygun)",
      "Isıtma": "Kombi (Doğalgaz)"
    },
    seller: { name: "Moda Konut Ofisi", phone: "0535 449 18 22", verified: true },
    description: "Ağaçlı sakin sokakta, önü açık güney cepheli, elektrikli panjurlu, Siemens 3'lü ankastre setli ve kapalı otoparklı sıfır ayarında daire.",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: 206,
    category: "emlak",
    subType: "Rezidans & Loft",
    title: "Cihangir'de Yüksek Tavanlı Tasarım 2+1 Loft Daire",
    price: 8900000,
    city: "İstanbul",
    location: "Beyoğlu / İstanbul",
    date: "3 gün önce",
    featured: false,
    chips: ["2+1", "130 m²", "4.2m Tavan", "Tasarım Dekorasyon"],
    specs: {
      "Emlak Tipi": "Satılık Loft Daire",
      "Oda Sayısı": "2+1",
      "Brüt / Net Alan": "130 m² / 115 m²",
      "Tavan Yüksekliği": "4.20 Metre",
      "Durumu": "İç Mimar Tasarımlı",
      "Tapu Durumu": "Kat Mülkiyetli"
    },
    seller: { name: "Selin Arslan", phone: "0532 918 63 05", verified: false },
    description: "Endüstriyel ve modern çizgilerin buluştuğu, masif meşe parkeli, özel aydınlatma tasarımlı ve geniş salonlu benzersiz loft konut.",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: 207,
    category: "emlak",
    subType: "Villa & Müstakil",
    title: "Bodrum Yalıkavak'ta Gün Batımı Manzaralı Sıfır Villa",
    price: 19400000,
    city: "Muğla",
    location: "Bodrum / Muğla",
    date: "4 gün önce",
    featured: false,
    chips: ["4+1", "290 m²", "Sonsuzluk Havuzu", "Yaz-Kış Yaşam"],
    specs: {
      "Emlak Tipi": "Satılık Müstakil Villa",
      "Oda Sayısı": "4+1",
      "Brüt / Net Alan": "290 m² / 255 m²",
      "Isıtma / Soğutma": "VRF Klima + Yerden Isıtma",
      "Mesafe": "Marinaya 5 Dakika",
      "Bina Yaşı": "0 (Yeni Teslim)"
    },
    seller: { name: "Peninsula Bodrum Emlak", phone: "0532 505 77 88", verified: true },
    description: "Yalıkavak koyuna hakim konumda, sonsuzluk havuzlu, doğal taş cepheli ve dört mevsim oturuma uygun lüks müstakil taş villa.",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: 208,
    category: "emlak",
    subType: "Daire",
    title: "Başakşehir Vadi Manzaralı Güvenlikli Sitede 4+1 Daire",
    price: 6450000,
    city: "İstanbul",
    location: "Başakşehir / İstanbul",
    date: "4 gün önce",
    featured: false,
    chips: ["4+1", "195 m²", "8. Kat", "Çift Otopark"],
    specs: {
      "Emlak Tipi": "Satılık Site İçi Daire",
      "Oda Sayısı": "4+1",
      "Brüt / Net Alan": "195 m² / 172 m²",
      "Bulunduğu Kat": "8. Kat",
      "Otopark": "2 Araçlık Kapalı Otopark + Depo",
      "Sosyal Alan": "Yürüyüş Parkuru, Havuz, Hamam"
    },
    seller: { name: "Kayaşehir Yatırım Ortaklığı", phone: "0538 712 40 90", verified: true },
    description: "Geniş aileler için ideal planlanmış, çift banyolu, kiler odalı, geniş balkonlu ve kesintisiz vadi peyzaj manzaralı daire.",
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: 209,
    category: "emlak",
    subType: "Villa & Müstakil",
    title: "Urla Kekliktepe'de Geniş Teraslı Modern Mimari Konut",
    price: 14800000,
    city: "İzmir",
    location: "Urla / İzmir",
    date: "5 gün önce",
    featured: false,
    chips: ["4+2", "310 m²", "Müstakil Bahçe", "Akıllı Ev"],
    specs: {
      "Emlak Tipi": "Satılık Müstakil Ev",
      "Oda Sayısı": "4+2",
      "Brüt / Net Alan": "310 m² / 275 m²",
      "Bahçe Alanı": "650 m² Zeytin Ağaçlı",
      "Enerji": "Güneş Enerjisi Altyapısı Hazır",
      "Tapu Durumu": "Kat Mülkiyetli"
    },
    seller: { name: "Urla Bağ & Konut", phone: "0532 490 16 75", verified: true },
    description: "Zeytin ağaçları arasında modern çizgilerle inşa edilmiş, geniş cam cepheli, yüksek tavanlı ve veranda alanlı huzurlu müstakil konut.",
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=85"
    ]
  }
];
