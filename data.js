export const formatRupiah = (number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(number);
};

export const loadProductsFromStorage = () => {
  const saved = localStorage.getItem('adminProducts');
  if (saved) {
    const savedProducts = JSON.parse(saved);
    // Auto-sync: if default has more products, merge new ones
    if (savedProducts.length < defaultProducts.length) {
      const existingIds = new Set(savedProducts.map(p => p.id));
      const newProducts = defaultProducts.filter(p => !existingIds.has(p.id));
      const merged = [...savedProducts, ...newProducts];
      saveProductsToStorage(merged);
      return merged;
    }
    return savedProducts;
  }
  return defaultProducts;
};

export const saveProductsToStorage = (products) => {
  localStorage.setItem('adminProducts', JSON.stringify(products));
};

export const defaultProducts = [
  {
    id: 1,
    name: "Traktor Quick G1000 Boxer",
    category: "Traktor Roda Dua",
    price: 32500000,
    rating: 0,
    reviews: 0,
    stock: 12,
    image: "https://images.unsplash.com/photo-1587417241929-e31de3d38afe?q=80&w=600&auto=format&fit=crop",
    fallbackImage: "G1000Boxer.png",
    desc: "Traktor Quick G1000 Boxer adalah pionir traktor tangan tugas berat yang didesain khusus untuk menaklukkan medan ekstrem. Material bodi terbuat dari paduan besi cor tebal yang anti-retak, dipadukan dengan mesin diesel bertenaga tinggi yang siap dioperasikan non-stop hingga 12 jam/hari. Sistem keseimbangan bajaknya presisi sehingga mengurangi kelelahan operator.",
    specs: {
      "Kegunaan Utama": "Membajak lahan persawahan basah (lumpur dalam) dan lahan kering secara agresif, serta menarik trailer hasil panen.",
      "Dimensi": "2730 x 1140 x 1370 mm",
      "Berat": "285 kg",
      "Sistem Transmisi": "Kombinasi (Gear-Chain)",
      "Kapasitas Pelumas": "5.5 Liter",
      "Mesin Penggerak": "Kubota RD 85 DI-1S"
    }
  },
  {
    id: 2,
    name: "Cultivator Quick Cakar Baja",
    category: "Cultivator",
    price: 14200000,
    rating: 0,
    reviews: 0,
    stock: 8,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07f4ee?q=80&w=600&auto=format&fit=crop",
    fallbackImage: "Cakar Baja.png",
    desc: "Mesin pengolah tanah modern yang ringan, lincah, dan sarat akan tenaga. Cultivator Quick Cakar Baja dibekali sistem transmisi canggih untuk manuver di lahan sempit maupun miring. Mata pisau (blade) berkualitas premium sanggup mencacah bongkahan tanah keras menjadi gembur sempurna, sehingga asupan air bagi akar tanaman lebih maksimal.",
    specs: {
      "Kegunaan Utama": "Pembuatan bedengan, pencacahan dan penggemburan lahan kebun, penyiangan gulma liar, serta pencampuran pupuk dasar awal.",
      "Dimensi": "1450 x 670 x 1100 mm",
      "Berat": "93.5 kg",
      "Kecepatan": "2 Kecepatan Maju, 1 Mundur",
      "Lebar Kerja": "900 mm",
      "Mesin Penggerak": "Honda GX 200"
    }
  },
  {
    id: 3,
    name: "Mesin Panen Padi Combine Harvester QH",
    category: "Mesin Panen",
    price: 150000000,
    rating: 0,
    reviews: 0,
    stock: 2,
    image: "https://images.unsplash.com/photo-1623348633722-1d59cb873286?q=80&w=600&auto=format&fit=crop",
    fallbackImage: "Combine.png",
    desc: "Sebuah revolusi dalam skala pemanenan pertanian. Combine Harvester QH merupakan mesin panen all-in-one yang secara otomatis memotong padi, memisahkan bulir gabah dari batangnya (threshing), membersihkan kotoran, dan menampungnya ke dalam tangki berjalan. Dilengkapi roda krawler karet khusus yang dirancang tidak mudah amblas meski dioperasikan pada petak sawah yang tergenang lumpur dalam.",
    specs: {
      "Kegunaan Utama": "Memanen padi dan jagung berskala luas secara mekanis dalam 1 kali jalan, menekan kehilangan gabah (losses) hingga < 2%, serta mengurangi ongkos tenaga kerja panen.",
      "Dimensi": "4300 x 2100 x 2600 mm",
      "Berat": "1950 kg",
      "Sistem Transmisi": "HST (Hydrostatic Transmission)",
      "Kapasitas Tangki Padi": "1 Ton",
      "Mesin Penggerak": "Diesel 100 HP"
    }
  },
  {
    id: 4,
    name: "Mesin Tanam Padi Transplanter TPR",
    category: "Mesin Tanam",
    price: 65000000,
    rating: 0,
    reviews: 0,
    stock: 5,
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?q=80&w=600&auto=format&fit=crop",
    fallbackImage: "RiceTPR.jpeg",
    desc: "Mesin tanam bibit padi presisi tinggi bertipe 'riding' (dikendarai langsung). Transplanter TPR dipersenjatai lengan robotik penanam yang sanggup mencabut dan menancapkan bibit secara seragam—baik kedalaman maupun jarak tanam antar rumpunnya. Sensor hidrolik otomatis membaca topografi tanah untuk menjaga stabilitas jalur tanam lurus memanjang.",
    specs: {
      "Kegunaan Utama": "Menanam bibit padi (sistem pindah tanam dapog) dengan kecepatan ekstrem dan jarak akurat (pola jajar legowo), melancarkan sirkulasi udara dan cahaya sehingga panen melonjak tajam.",
      "Tipe": "Riding (Naik)",
      "Baris Tanam": "6 Baris",
      "Jarak Tanam": "30 cm x 15 cm",
      "Kecepatan Operasi": "0.4 - 0.7 m/s",
      "Tenaga": "Bensin 20 HP"
    }
  },
  {
    id: 5,
    name: "Mesin Potong Rumput Dorong Tasco",
    category: "Mesin Kebun",
    price: 2500000,
    rating: 0,
    reviews: 0,
    stock: 25,
    image: "https://images.unsplash.com/photo-1563910756-ed4bbeef1b60?q=80&w=600&auto=format&fit=crop",
    fallbackImage: "Tasco.jpg",
    desc: "Mesin pemotong rumput dorong bensin otomatis Tasco dirancang untuk perawatan area hijau skala menengah dengan performa tinggi. Teknologi mulai otomatis dan pemotong pisau ganda memastikan hasil pemotongan yang rapi dan ekspedisi operasi sampai 2.5 jam per tank bahan bakar.",
    specs: {
      "Kegunaan Utama": "Memotong rumput, penyiangan area taman dan lapangan dengan lebar potong hingga 40 cm dan tinggi regulasi 2-8 cm.",
      "Lebar Potong": "40 cm",
      "Tinggi Potong": "2 - 8 cm",
      "Berat": "45 kg",
      "Mesin": "Bensin 5.5 HP",
      "Kapasitas Tangki": "1.5 Liter"
    }
  },
  {
    id: 6,
    name: "Pompa Air Irigasi Kubota WL",
    category: "Pompa & Irigasi",
    price: 8900000,
    rating: 0,
    reviews: 0,
    stock: 15,
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=600&auto=format&fit=crop",
    fallbackImage: "Pompa.png",
    desc: "Pompa air irigasi bermerek Kubota dengan jenis sentrifugal lapisan kering yang presisi dan handal untuk kebutuhan irigasi pertanian skala menengah-besar. Kapasitas debit tinggi dengan head tekanan optimal menjamin distribusi air merata ke seluruh area persawahan.",
    specs: {
      "Kegunaan Utama": "Pompanisasi air untuk irigasi pertanian, pemeliharaan kolam dan tangki air dengan pressure konstan.",
      "Tipe Pompa": "Centrifugal Sentripetal",
      "Kapasitas": "120 m³/jam",
      "Head": "25 meter",
      "Mesin Penggerak": "Diesel 15 HP",
      "Ukuran Outlet": "2 inchi"
    }
  },
  {
    id: 7,
    name: "Mesin Giling Gabah Miller Pro",
    category: "Mesin Pasca Panen",
    price: 12500000,
    rating: 0,
    reviews: 0,
    stock: 7,
    image: "https://images.unsplash.com/photo-1574489944554-f1b34d457aa5?q=80&w=600&auto=format&fit=crop",
    fallbackImage: "Miller.png",
    desc: "Mesin giling gabah presisi tinggi Miller Pro mampu mengolah gabah menjadi beras berkualitas super dengan hilang giling minimal dan selektifitas tinggi. Sistem pemisahan otomatis tersendiri untuk sekam dan batu sehingga hasil beras sesuai standar perdagangan nasional.",
    specs: {
      "Kegunaan Utama": "Menggiling gabah menjadi beras dengan kualitas tinggi dan efisiensi bahan baku maksimal untuk skala UKM dan pertanian.",
      "Kapasitas": "500 kg/jam",
      "Dimensi": "1800 x 1000 x 1500 mm",
      "Berat": "450 kg",
      "Mesin Penggerak": "Bensin 15 HP",
      "Sistem Otomatis": "Kontrol Kualitas Digital"
    }
  },
  {
    id: 8,
    name: "Traktor Roda Empat Massey Ferguson 390",
    category: "Traktor Roda Empat",
    price: 280000000,
    rating: 0,
    reviews: 0,
    stock: 3,
    image: "https://images.unsplash.com/photo-1587417241929-e31de3d38afe?q=80&w=600&auto=format&fit=crop",
    fallbackImage: "MF390.png",
    desc: "Traktor pertanian roda empat presisi tinggi seri 390 dari Massey Ferguson dengan tenaga besar, transmisi manual 12 gigi terdepan dan 3 mundur, cocok untuk pengolahan tanah besar. Kapasitas PTO mampu menggerakkan berbagai alat pertanian berukuran besar.",
    specs: {
      "Kegunaan Utama": "Pengolahan lahan skala besar, pertautan alat berat pertanian, serta kegiatan operasi pertanian intensif ekstensif.",
      "Tenaga Mesin": "90 HP",
      "Transmisi": "Manual 12F + 3R",
      "Tipe Transmisi": "Gear Box",
      "Kapasitas PTO": "65 HP",
      "Berat": "4200 kg"
    }
  },
  {
    id: 9,
    name: "Pemotong Tebu Motoris SK90",
    category: "Mesin Khusus",
    price: 18500000,
    rating: 0,
    reviews: 0,
    stock: 4,
    image: "https://images.unsplash.com/photo-1533341519431-2bfbfb9e5a2d?q=80&w=600&auto=format&fit=crop",
    fallbackImage: "SK90.png",
    desc: "Mesin pemotong tebu motoris dengan sistem piringan berputar presisi tinggi yang mampu memotong batang tebu bersih tanpa tertinggal kulitnya, menghasilkan bobot netto tinggi untuk hasil gula maksimal.",
    specs: {
      "Kegunaan Utama": "Pemanenan dan pemotongan tebu untuk industri gula, menghasilkan potongan tebu berkualitas tinggi dengan kehilangan minimal.",
      "Kapasitas": "5 ton/jam",
      "Dimensi": "2000 x 1500 x 1800 mm",
      "Berat": "350 kg",
      "Mesin": "Bensin 18 HP",
      "Tipe Pisau": "Piringan Berputar Otomatis"
    }
  },
  {
    id: 10,
    name: "Mesin Pengering Gabah Dryer 500",
    category: "Mesin Pasca Panen",
    price: 45000000,
    rating: 0,
    reviews: 0,
    stock: 5,
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?q=80&w=600&auto=format&fit=crop",
    fallbackImage: "Dryer.png",
    desc: "Mesin pengering gabah berkapasitas besar Dryer 500 dengan teknologi heat pump modern yang hemat energi dan ramah lingkungan. Kontrol suhu otomatis menjaga kualitas gabah tetap prima dengan kadar air optimal 14%.",
    specs: {
      "Kegunaan Utama": "Pengeringan gabah hasil panen hingga kadar air 14% dengan pelestarian mutu gabah untuk penyimpanan jangka panjang.",
      "Kapasitas": "5 ton/siklus",
      "Waktu Pengeringan": "4 - 6 jam",
      "Teknologi": "Heat Pump Inverse",
      "Kontrol": "Thermostat Digital",
      "Konsumsi Energi": "Hemat 40% dibanding pengering konvensional"
    }
  },
  {
    id: 11,
    name: "Mesin Pembuat Kompos RapidCompose",
    category: "Mesin Lingkungan",
    price: 9800000,
    rating: 0,
    reviews: 0,
    stock: 10,
    image: "https://images.unsplash.com/photo-1559567482-87612bec3f91?q=80&w=600&auto=format&fit=crop",
    fallbackImage: "Kompos.png",
    desc: "Mesin pembuat kompos cepat RapidCompose mengubah limbah pertanian dan sampah organik menjadi pupuk kompos matang dalam waktu singkat menggunakan teknologi aerasi terkontrol dan pemanas bio-enzyme.",
    specs: {
      "Kegunaan Utama": "Pengolahan limbah pertanian dan sampah organik menjadi kompos berkualitas tinggi untuk pupuk alami pertanian berkelanjutan.",
      "Kapasitas Input": "500 kg/hari",
      "Output Kompos": "200 kg/proses",
      "Waktu Proses": "14 hari",
      "Dimensi": "2200 x 1500 x 1800 mm",
      "Berat": "280 kg"
    }
  },
  {
    id: 12,
    name: "Sprayer Pertanian Agro 20L",
    category: "Mesin Semprot",
    price: 1200000,
    rating: 0,
    reviews: 0,
    stock: 50,
    image: "https://images.unsplash.com/photo-1591195853831-cd251bd1a121?q=80&w=600&auto=format&fit=crop",
    fallbackImage: "Sprayer.png",
    desc: "Sprayer pertanian bermerek Agro berkapasitas 20 liter dengan semprotan presisi untuk aplikasi pestisida dan pupuk cair. Dilengkapi selang fleksibel dan nozzle adjustable untuk hasil semprotan optimal.",
    specs: {
      "Kegunaan Utama": "Penyemprotan pestisida, fungisida dan pupuk cair pada tanaman dengan jangkauan luas dan distribusi merata.",
      "Kapasitas Tangki": "20 Liter",
      "Tipe Semprotan": "Adjustable",
      "Jangkauan": "5 - 8 meter",
      "Berat Kosong": "2.5 kg",
      "Material Tangki": "Plastik Food-Grade"
    }
  },
  {
    id: 13,
    name: "Traktor Mini Kubota B1400 Compact",
    category: "Traktor Mini",
    price: 55000000,
    rating: 0,
    reviews: 0,
    stock: 6,
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad576?q=80&w=600&auto=format&fit=crop",
    fallbackImage: "Kubota.png",
    desc: "Traktor mini kompak Kubota B1400 dengan desain ergonomis dan efisiensi bahan bakar tinggi, ideal untuk pertanian skala kecil-menengah serta perawatan taman luas. Transmisi manual dengan pilihan 8 gigi maju dan 2 mundur.",
    specs: {
      "Kegunaan Utama": "Pengolahan lahan kecil-menengah, perawatan taman, transportasi, dan berbagai pekerjaan pertanian ringan hingga sedang.",
      "Tenaga Mesin": "14 HP",
      "Transmisi": "Manual 8F + 2R",
      "Kapasitas PTO": "10 HP",
      "Berat": "850 kg",
      "Tipe Bahan Bakar": "Diesel"
    }
  },
  {
    id: 14,
    name: "Generator Listrik Pertanian 5KW Genset",
    category: "Perlengkapan Listrik",
    price: 4500000,
    rating: 0,
    reviews: 0,
    stock: 18,
    image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?q=80&w=600&auto=format&fit=crop",
    fallbackImage: "Genset.png",
    desc: "Generator listrik portabel berkapasitas 5KW dengan mesin diesel hemat bahan bakar, cocok untuk kebutuhan listrik operasional mesin pertanian dan perlengkapan lapang saat tidak ada aliran PLN.",
    specs: {
      "Kegunaan Utama": "Penyediaan tenaga listrik untuk operasional mesin pertanian, penerangan lapang, dan kebutuhan portable listrik di lokasi terpencil.",
      "Daya Output": "5 KW",
      "Tipe Mesin": "Diesel 4 Tak",
      "Bahan Bakar": "Solar Diesel",
      "Kapasitas Tangki": "6 Liter",
      "Runtime": "8 - 10 jam per tangki penuh"
    }
  },
  {
    id: 15, name: "Disc Plough 3 Piringan", category: "Alat Olah Tanah", price: 18500000, rating: 0, reviews: 0, stock: 4,
    image: "", fallbackImage: "disc_plough.png",
    desc: "Bajak piringan 3 mata untuk pengolahan tanah keras dan pembukaan lahan baru. Konstruksi baja heavy-duty dengan bearing tahan beban tinggi.",
    specs: { "Kegunaan Utama": "Pembajakan lahan keras, pembukaan lahan baru", "Jumlah Piringan": "3 buah", "Diameter Piringan": "26 inchi", "Berat": "320 kg", "Kedalaman Kerja": "25 cm", "Koneksi": "Three-point hitch Cat II" }
  },
  {
    id: 16, name: "Rotary Tiller RT-150", category: "Alat Olah Tanah", price: 12800000, rating: 0, reviews: 0, stock: 7,
    image: "", fallbackImage: "rotary_tiller.png",
    desc: "Rotary tiller lebar kerja 150cm untuk penggemburan tanah secara merata. Pisau L-blade tahan aus cocok untuk berbagai jenis tanah.",
    specs: { "Kegunaan Utama": "Penggemburan dan pencampuran tanah", "Lebar Kerja": "150 cm", "Jumlah Pisau": "36 buah", "Kecepatan PTO": "540 rpm", "Berat": "280 kg", "Kedalaman": "15-20 cm" }
  },
  {
    id: 17, name: "Mesin Diesel Kubota RD-85", category: "Mesin Penggerak", price: 9500000, rating: 0, reviews: 0, stock: 20,
    image: "", fallbackImage: "mesin_diesel_kubota.png",
    desc: "Mesin diesel horizontal serbaguna Kubota RD-85 dengan tenaga 8.5 HP. Andalan petani Indonesia untuk menggerakkan berbagai peralatan pertanian.",
    specs: { "Kegunaan Utama": "Penggerak traktor, pompa air, dan mesin pertanian", "Tenaga": "8.5 HP", "Tipe": "Diesel 1 Silinder Horizontal", "Pendingin": "Hopper / Air", "Konsumsi BBM": "1.5 L/jam", "Berat": "95 kg" }
  },
  {
    id: 18, name: "Pencacah Rumput Mulcher MP-600", category: "Mesin Kebun", price: 7200000, rating: 0, reviews: 0, stock: 9,
    image: "", fallbackImage: "pencacah_rumput.png",
    desc: "Mesin pencacah rumput dan sisa tanaman untuk pembuatan mulsa dan pakan ternak. Kapasitas besar dengan pisau pemotong ganda.",
    specs: { "Kegunaan Utama": "Pencacahan rumput, jerami, dan limbah tanaman", "Kapasitas": "600 kg/jam", "Mesin": "Bensin 6.5 HP", "Ukuran Output": "2-5 cm", "Berat": "85 kg", "Dimensi": "1200 x 600 x 900 mm" }
  },
  {
    id: 19, name: "Pompa Submersible Deep Well 3\"", category: "Pompa & Irigasi", price: 5400000, rating: 0, reviews: 0, stock: 14,
    image: "", fallbackImage: "pompa_submersible.png",
    desc: "Pompa submersible untuk sumur dalam dengan material stainless steel anti karat. Cocok untuk irigasi dan suplai air bersih pertanian.",
    specs: { "Kegunaan Utama": "Pemompaan air dari sumur dalam untuk irigasi", "Daya": "1.5 HP", "Head Maksimal": "80 meter", "Debit": "3.6 m³/jam", "Diameter": "3 inchi", "Material": "Stainless Steel 304" }
  },
  {
    id: 20, name: "Sprayer Manual Tasco 16L", category: "Mesin Semprot", price: 450000, rating: 0, reviews: 0, stock: 60,
    image: "", fallbackImage: "sprayer_manual.png",
    desc: "Sprayer manual gendong kapasitas 16 liter dengan pompa tangan ergonomis. Nozzle 4 lubang untuk penyemprotan pestisida dan pupuk cair.",
    specs: { "Kegunaan Utama": "Penyemprotan pestisida dan pupuk cair", "Kapasitas": "16 Liter", "Tekanan": "2-4 bar", "Jangkauan": "4-6 meter", "Berat Kosong": "1.8 kg", "Nozzle": "4 lubang adjustable" }
  },
  {
    id: 21, name: "Electric Sprayer Knapsack 20L", category: "Mesin Semprot", price: 1850000, rating: 0, reviews: 0, stock: 22,
    image: "", fallbackImage: "Electric Sprayer.jpg",
    desc: "Sprayer elektrik gendong berkapasitas 20 liter dengan baterai lithium rechargeable. Tekanan konsisten tanpa perlu pompa manual.",
    specs: { "Kegunaan Utama": "Penyemprotan pestisida otomatis dengan baterai", "Kapasitas": "20 Liter", "Baterai": "12V 8Ah Lithium", "Tekanan": "4-6 bar", "Durasi Spray": "4-5 jam", "Berat Kosong": "3.2 kg" }
  },
  {
    id: 22, name: "Power Thresher PT-3000", category: "Mesin Pasca Panen", price: 8500000, rating: 0, reviews: 0, stock: 6,
    image: "", fallbackImage: "Power Thresher.png",
    desc: "Mesin perontok padi bertenaga mesin bensin dengan kapasitas 3 ton/hari. Efisiensi perontokan tinggi dengan losses minimal.",
    specs: { "Kegunaan Utama": "Perontokan padi dan jagung dari tangkainya", "Kapasitas": "3 ton/hari", "Mesin": "Bensin 5.5 HP", "Berat": "120 kg", "Efisiensi": "99%", "Dimensi": "1500 x 800 x 1000 mm" }
  },
  {
    id: 23, name: "Kunci Inggris Adjustable 12\"", category: "Perkakas Tangan", price: 185000, rating: 0, reviews: 0, stock: 40,
    image: "", fallbackImage: "Kunci inggris.jpg",
    desc: "Kunci inggris adjustable 12 inchi dari baja chrome vanadium dengan rahang presisi. Cocok untuk perawatan dan perbaikan mesin pertanian.",
    specs: { "Kegunaan Utama": "Perawatan dan perbaikan mesin pertanian", "Panjang": "12 inchi (300mm)", "Bukaan Max": "36 mm", "Material": "Chrome Vanadium Steel", "Finishing": "Chrome Plated", "Berat": "450 gram" }
  },
  {
    id: 24, name: "Set Kunci Ring Pas 8-24mm", category: "Perkakas Tangan", price: 320000, rating: 0, reviews: 0, stock: 35,
    image: "", fallbackImage: "Kunci ring.jpg",
    desc: "Set kunci ring pas kombinasi 14 pcs ukuran 8-24mm. Material baja CR-V anti karat dengan box penyimpanan praktis.",
    specs: { "Kegunaan Utama": "Pembongkaran dan pemasangan baut pada mesin", "Jumlah": "14 pcs", "Ukuran": "8-24 mm", "Material": "CR-V Steel", "Finishing": "Mirror Polish", "Garansi": "Seumur Hidup" }
  },
  {
    id: 25, name: "Kotak Baut & Mur Assortment 240pcs", category: "Perkakas Tangan", price: 145000, rating: 0, reviews: 0, stock: 50,
    image: "", fallbackImage: "Kotak baut.jpg",
    desc: "Set baut, mur, dan ring assortment 240 pcs dalam kotak organizer. Berbagai ukuran M3-M10 untuk kebutuhan bengkel dan pertanian.",
    specs: { "Kegunaan Utama": "Perbaikan dan perakitan komponen mesin", "Jumlah": "240 pcs", "Ukuran": "M3-M10", "Material": "Baja Galvanis", "Kotak": "18 Kompartemen", "Tipe": "Hex Bolt, Nut, Washer" }
  },
  {
    id: 26, name: "Socket Wrench Set 24pcs 1/2\"", category: "Perkakas Tangan", price: 475000, rating: 0, reviews: 0, stock: 28,
    image: "", fallbackImage: "Socket24pcs.jpg",
    desc: "Set kunci socket 24 pcs drive 1/2 inchi dengan ratchet handle dan extension bar. Ideal untuk servis mesin diesel dan traktor.",
    specs: { "Kegunaan Utama": "Servis mesin diesel, traktor, dan alat berat", "Jumlah": "24 pcs", "Drive": "1/2 inchi", "Ukuran Socket": "10-32 mm", "Material": "CR-V Steel", "Ratchet": "72 Teeth Quick Release" }
  },
  {
    id: 27, name: "Pompa Air Sawah Alkon 2\"", category: "Pompa & Irigasi", price: 3200000, rating: 0, reviews: 0, stock: 12,
    image: "", fallbackImage: "Pompa Air.jpg",
    desc: "Pompa air alkon 2 inchi untuk irigasi sawah dengan self-priming system. Mesin bensin 5.5 HP hemat bahan bakar dan mudah dipindahkan.",
    specs: { "Kegunaan Utama": "Irigasi sawah dan pengairan lahan pertanian", "Ukuran": "2 inchi", "Mesin": "Bensin 5.5 HP", "Debit Max": "36 m³/jam", "Head Max": "26 meter", "Berat": "28 kg" }
  },
  {
    id: 28, name: "Penggiling Padi Mini Portable", category: "Mesin Pasca Panen", price: 6800000, rating: 0, reviews: 0, stock: 8,
    image: "", fallbackImage: "Penggiling Padi.jpg",
    desc: "Mesin penggiling padi skala kecil portable untuk petani dan UKM. Hasil gilingan bersih dengan persentase beras utuh tinggi.",
    specs: { "Kegunaan Utama": "Penggilingan gabah menjadi beras skala rumah tangga", "Kapasitas": "200 kg/jam", "Mesin": "Bensin 6.5 HP", "Berat": "65 kg", "Rendemen": "60-65%", "Dimensi": "800 x 500 x 700 mm" }
  },
  {
    id: 29, name: "Traktor Roda 4 Kubota L4508", category: "Traktor Roda Empat", price: 350000000, rating: 0, reviews: 0, stock: 2,
    image: "", fallbackImage: "Roda4.png",
    desc: "Traktor roda empat Kubota L4508 bertenaga 45 HP dengan kabin AC, cocok untuk pertanian skala besar. Transmisi sinkron 8+8 gear.",
    specs: { "Kegunaan Utama": "Pengolahan lahan besar dan operasi pertanian intensif", "Tenaga": "45 HP", "Transmisi": "Synchro Shuttle 8F+8R", "PTO": "35 HP", "Berat": "2100 kg", "Kapasitas Tangki": "42 Liter" }
  },
  {
    id: 30, name: "Mesin Pemotong Padi Reaper Binder", category: "Mesin Panen", price: 42000000, rating: 0, reviews: 0, stock: 3,
    image: "", fallbackImage: "Combine.png",
    desc: "Mesin pemotong padi sekaligus pengikat otomatis (reaper binder). Efisiensi panen meningkat 5x lipat dibanding manual.",
    specs: { "Kegunaan Utama": "Pemotongan dan pengikatan padi otomatis", "Lebar Potong": "120 cm", "Mesin": "Diesel 8 HP", "Kapasitas": "0.5 ha/jam", "Berat": "350 kg", "Sistem Ikat": "Tali Otomatis" }
  },
  {
    id: 31, name: "Mesin Penyiang Gulma Weeder", category: "Alat Olah Tanah", price: 3500000, rating: 0, reviews: 0, stock: 15,
    image: "", fallbackImage: "rotary_tiller.png",
    desc: "Mesin penyiang gulma bermotor untuk lahan sawah. Roda sisir khusus mencabut gulma tanpa merusak tanaman padi.",
    specs: { "Kegunaan Utama": "Penyiangan gulma di lahan sawah", "Mesin": "Bensin 2 HP", "Lebar Kerja": "30 cm", "Berat": "12 kg", "Jarak Baris": "20-30 cm", "Kedalaman": "3-5 cm" }
  },
  {
    id: 32, name: "Drone Sprayer Pertanian 10L", category: "Mesin Semprot", price: 35000000, rating: 0, reviews: 0, stock: 3,
    image: "", fallbackImage: "Electric Sprayer.jpg",
    desc: "Drone pertanian untuk penyemprotan pestisida dan pupuk dari udara. GPS auto-pilot dan sensor ketinggian untuk presisi maksimal.",
    specs: { "Kegunaan Utama": "Penyemprotan pestisida dan pupuk dari udara", "Kapasitas Tank": "10 Liter", "Jangkauan": "10 meter lebar spray", "Cakupan": "1 ha/10 menit", "Baterai": "Li-Po 22000mAh", "Berat Take-off": "25 kg" }
  },
  {
    id: 33, name: "Mesin Pencacah Kompos Organik", category: "Mesin Lingkungan", price: 11500000, rating: 0, reviews: 0, stock: 5,
    image: "", fallbackImage: "pencacah_rumput.png",
    desc: "Mesin pencacah bahan kompos multifungsi untuk limbah daun, ranting, dan sisa panen. Output halus siap fermentasi.",
    specs: { "Kegunaan Utama": "Pencacahan bahan kompos organik", "Kapasitas": "800 kg/jam", "Mesin": "Diesel 12 HP", "Output": "1-3 cm", "Dimensi": "1500 x 800 x 1200 mm", "Berat": "180 kg" }
  },
  {
    id: 34, name: "Selang Irigasi Drip Tape 1000m", category: "Pompa & Irigasi", price: 850000, rating: 0, reviews: 0, stock: 30,
    image: "", fallbackImage: "pompa_submersible.png",
    desc: "Selang irigasi tetes (drip tape) 1000 meter untuk efisiensi air maksimal. Jarak emitter 20cm, cocok untuk sayuran dan buah.",
    specs: { "Kegunaan Utama": "Irigasi tetes hemat air untuk tanaman hortikultura", "Panjang": "1000 meter", "Diameter": "16 mm", "Jarak Emitter": "20 cm", "Debit Emitter": "1.5 L/jam", "Tekanan Kerja": "0.5-1.0 bar" }
  },
  {
    id: 35, name: "Traktor Quick G3000 Zeva", category: "Traktor Roda Dua", price: 28500000, rating: 0, reviews: 0, stock: 8,
    image: "", fallbackImage: "G1000Boxer.png",
    desc: "Traktor tangan seri G3000 Zeva dengan desain modern dan mesin bertenaga tinggi. Cocok untuk berbagai kondisi lahan.",
    specs: { "Kegunaan Utama": "Pengolahan lahan sawah dan ladang serbaguna", "Mesin": "Kubota RD 85 DI-2S", "Transmisi": "Gear-Chain", "Berat": "265 kg", "Lebar Kerja": "60-80 cm", "Dimensi": "2600 x 1100 x 1300 mm" }
  },
  {
    id: 36, name: "Mesin Pengemas Vakum Pangan", category: "Mesin Pasca Panen", price: 4200000, rating: 0, reviews: 0, stock: 10,
    image: "", fallbackImage: "Penggiling Padi.jpg",
    desc: "Mesin pengemas vakum untuk produk pangan hasil pertanian. Memperpanjang masa simpan beras, kopi, dan hasil tani lainnya.",
    specs: { "Kegunaan Utama": "Pengemasan vakum produk hasil pertanian", "Lebar Seal": "30 cm", "Pompa Vakum": "120W", "Tekanan Vakum": "-0.8 bar", "Material Body": "Stainless Steel", "Berat": "15 kg" }
  },
  {
    id: 37, name: "Cultivator Mini Honda GX160", category: "Cultivator", price: 8900000, rating: 0, reviews: 0, stock: 11,
    image: "", fallbackImage: "Cakar Baja.png",
    desc: "Cultivator mini dengan mesin Honda GX160 yang tangguh dan irit bahan bakar. Ideal untuk lahan kebun sempit dan bedengan.",
    specs: { "Kegunaan Utama": "Penggemburan lahan kebun dan pembuatan bedengan", "Mesin": "Honda GX160 5.5 HP", "Lebar Kerja": "60 cm", "Kedalaman": "15-25 cm", "Berat": "55 kg", "Transmisi": "1 Maju + 1 Mundur" }
  },
  {
    id: 38, name: "Chain Saw Mesin Potong Kayu 22\"", category: "Mesin Kebun", price: 3800000, rating: 0, reviews: 0, stock: 16,
    image: "", fallbackImage: "Tasco.jpg",
    desc: "Chain saw profesional 22 inchi untuk penebangan dan pemotongan kayu besar. Mesin 2-tak bertenaga dengan anti-vibration system.",
    specs: { "Kegunaan Utama": "Pemotongan kayu dan penebangan pohon", "Bar": "22 inchi", "Mesin": "2-Tak 58cc", "Tenaga": "3.5 HP", "Berat": "6.2 kg", "Kapasitas Tangki": "550 ml" }
  },
  {
    id: 39, name: "Mesin Perah Susu Portable 2 Unit", category: "Mesin Khusus", price: 15500000, rating: 0, reviews: 0, stock: 4,
    image: "", fallbackImage: "pompa_submersible.png",
    desc: "Mesin perah susu portable 2 unit untuk peternakan sapi perah skala kecil-menengah. Sistem vakum lembut aman untuk hewan.",
    specs: { "Kegunaan Utama": "Pemerahan susu sapi secara mekanis", "Unit Perah": "2 buah", "Kapasitas": "10-12 ekor/jam", "Pompa Vakum": "750W", "Ember Susu": "25 Liter SS", "Berat": "45 kg" }
  },
  {
    id: 40, name: "Mesin Penepung Disk Mill FFC-45", category: "Mesin Pasca Panen", price: 5600000, rating: 0, reviews: 0, stock: 7,
    image: "", fallbackImage: "Penggiling Padi.jpg",
    desc: "Mesin penepung serbaguna untuk biji-bijian, rempah, dan bahan pangan kering. Hasil tepung halus 80-200 mesh.",
    specs: { "Kegunaan Utama": "Penggilingan biji-bijian menjadi tepung halus", "Kapasitas": "300 kg/jam", "Kehalusan": "80-200 mesh", "Mesin": "Diesel 8 HP", "Berat": "95 kg", "Material Disk": "Baja Mangan" }
  },
  {
    id: 41, name: "Seed Planter Mesin Tanam Jagung", category: "Mesin Tanam", price: 22000000, rating: 0, reviews: 0, stock: 5,
    image: "", fallbackImage: "RiceTPR.jpeg",
    desc: "Mesin tanam jagung presisi 4 baris dengan sistem penjatahan benih otomatis. Jarak tanam konsisten untuk hasil panen optimal.",
    specs: { "Kegunaan Utama": "Penanaman benih jagung dan kedelai otomatis", "Baris Tanam": "4 baris", "Jarak Baris": "70 cm", "Jarak Benih": "20-30 cm", "Hopper": "4 x 15 Liter", "Koneksi": "Three-point hitch" }
  },
  {
    id: 42, name: "Genset Diesel Silent 10KVA", category: "Perlengkapan Listrik", price: 18500000, rating: 0, reviews: 0, stock: 4,
    image: "", fallbackImage: "mesin_diesel_kubota.png",
    desc: "Generator diesel silent 10KVA dengan kanopi kedap suara. Output stabil untuk operasional gudang dan cold storage pertanian.",
    specs: { "Kegunaan Utama": "Sumber listrik cadangan untuk operasional pertanian", "Daya": "10 KVA / 8 KW", "Mesin": "Diesel 2 Silinder", "Noise Level": "65 dB", "Tangki": "25 Liter", "Runtime": "10-12 jam" }
  },
  {
    id: 43, name: "Timbangan Digital Platform 500kg", category: "Perlengkapan Listrik", price: 3200000, rating: 0, reviews: 0, stock: 12,
    image: "", fallbackImage: "Socket24pcs.jpg",
    desc: "Timbangan digital platform kapasitas 500kg untuk penimbangan hasil panen. Display LED besar dengan akurasi 100 gram.",
    specs: { "Kegunaan Utama": "Penimbangan hasil panen dan bahan pertanian", "Kapasitas": "500 kg", "Akurasi": "100 gram", "Platform": "60 x 80 cm", "Display": "LED 6 Digit", "Sumber Daya": "Adaptor + Baterai" }
  },
  {
    id: 44, name: "Mesin Pemipil Jagung Listrik", category: "Mesin Pasca Panen", price: 4800000, rating: 0, reviews: 0, stock: 9,
    image: "", fallbackImage: "Power Thresher.png",
    desc: "Mesin pemipil jagung listrik dengan kapasitas besar. Memisahkan biji jagung dari tongkolnya secara cepat dan bersih.",
    specs: { "Kegunaan Utama": "Pemipilan jagung dari tongkolnya", "Kapasitas": "1.5 ton/jam", "Daya": "2.2 KW / 3 HP", "Berat": "75 kg", "Efisiensi": "98%", "Dimensi": "900 x 500 x 800 mm" }
  },
  {
    id: 45, name: "Greenhouse Tunnel Kit 6x30m", category: "Mesin Lingkungan", price: 25000000, rating: 0, reviews: 0, stock: 3,
    image: "", fallbackImage: "sprayer_manual.png",
    desc: "Paket greenhouse tunnel lengkap ukuran 6x30 meter dengan struktur baja galvanis dan plastik UV. Siap pasang untuk hortikultura.",
    specs: { "Kegunaan Utama": "Budidaya tanaman hortikultura terkontrol", "Ukuran": "6 x 30 meter", "Tinggi": "3.5 meter", "Struktur": "Baja Galvanis", "Penutup": "Plastik UV 200 mikron", "Ventilasi": "Roll-up Side" }
  },
  {
    id: 46, name: "Mesin Pengupas Kopi Pulper", category: "Mesin Pasca Panen", price: 7500000, rating: 0, reviews: 0, stock: 6,
    image: "", fallbackImage: "disc_plough.png",
    desc: "Mesin pengupas kulit ceri kopi (pulper) untuk proses washed coffee. Kapasitas besar dengan pengaturan gap presisi.",
    specs: { "Kegunaan Utama": "Pengupasan kulit ceri kopi proses basah", "Kapasitas": "500 kg/jam", "Mesin": "Bensin 5.5 HP", "Drum": "Stainless Steel", "Berat": "80 kg", "Tipe": "Drum Pulper Adjustable" }
  },
  {
    id: 47, name: "Cangkul Bajak Rotary Mini", category: "Cultivator", price: 6500000, rating: 0, reviews: 0, stock: 13,
    image: "", fallbackImage: "Cakar Baja.png",
    desc: "Cangkul bajak rotary mini portabel untuk pengolahan bedengan kebun sayur. Ringan dan mudah bermanuver di gang sempit.",
    specs: { "Kegunaan Utama": "Pengolahan bedengan kebun sayur dan bunga", "Mesin": "Bensin 2.5 HP", "Lebar Kerja": "35 cm", "Kedalaman": "10-15 cm", "Berat": "18 kg", "Kecepatan": "1 Maju" }
  },
  {
    id: 48, name: "Mesin Sortir Benih Gravity Table", category: "Mesin Pasca Panen", price: 28000000, rating: 0, reviews: 0, stock: 2,
    image: "", fallbackImage: "Combine.png",
    desc: "Mesin sortir benih gravity table untuk pemisahan benih berdasarkan berat jenis. Menghasilkan benih berkualitas tinggi untuk tanam.",
    specs: { "Kegunaan Utama": "Sortasi dan grading benih berdasarkan kualitas", "Kapasitas": "1 ton/jam", "Sistem": "Gravity Separation", "Daya": "3 KW", "Deck": "120 x 60 cm", "Berat": "250 kg" }
  },
  {
    id: 49, name: "Solar Panel Kit Pertanian 1000W", category: "Perlengkapan Listrik", price: 12000000, rating: 0, reviews: 0, stock: 7,
    image: "", fallbackImage: "mesin_diesel_kubota.png",
    desc: "Paket panel surya 1000W untuk kebutuhan listrik pertanian off-grid. Cocok untuk pompa irigasi dan penerangan kandang.",
    specs: { "Kegunaan Utama": "Sumber listrik tenaga surya untuk pertanian", "Daya Panel": "4 x 250W", "Inverter": "1500W Pure Sine", "Baterai": "2 x 100Ah", "Controller": "MPPT 40A", "Garansi Panel": "25 Tahun" }
  },
  {
    id: 50, name: "Mesin Pengering Jagung Batch Dryer", category: "Mesin Pasca Panen", price: 55000000, rating: 0, reviews: 0, stock: 2,
    image: "", fallbackImage: "Power Thresher.png",
    desc: "Mesin pengering jagung tipe batch dryer berkapasitas 5 ton per siklus. Kontrol suhu digital untuk kadar air optimal 14%.",
    specs: { "Kegunaan Utama": "Pengeringan jagung pasca panen untuk penyimpanan", "Kapasitas": "5 ton/siklus", "Bahan Bakar": "LPG/Solar", "Suhu Kerja": "40-60°C", "Waktu Proses": "6-8 jam", "Kontrol": "Thermostat Digital Auto" }
  },
  {
    id: 51,
    name: "Baut Hex M3 Stainless Steel 100pcs",
    category: "Baut & Mur",
    price: 35000,
    rating: 0,
    reviews: 0,
    stock: 200,
    image: "",
    fallbackImage: "baut_hex_kecil.png",
    desc: "Set baut hex head M3 stainless steel 304 isi 100 pcs dengan panjang bervariasi (6mm-20mm). Material anti karat premium cocok untuk perakitan komponen mesin pertanian ringan, peralatan elektronik, dan proyek DIY. Ulir presisi tinggi dengan toleransi ketat menjamin kekuatan genggam optimal.",
    specs: {
      "Kegunaan Utama": "Perakitan komponen mesin ringan dan peralatan",
      "Ukuran": "M3 (Diameter 3mm)",
      "Panjang": "6mm - 20mm (campuran)",
      "Material": "Stainless Steel 304 (SS304)",
      "Jumlah": "100 pcs",
      "Tipe Kepala": "Hex Head (Kepala Segi Enam)"
    }
  },
  {
    id: 52,
    name: "Baut Hex M5 Galvanis 50pcs",
    category: "Baut & Mur",
    price: 42000,
    rating: 0,
    reviews: 0,
    stock: 180,
    image: "",
    fallbackImage: "baut_hex_kecil.png",
    desc: "Baut hex M5 baja galvanis hot-dip isi 50 pcs. Lapisan seng tebal memberikan perlindungan anti korosi superior untuk penggunaan outdoor dan lingkungan lembap. Ideal untuk konstruksi ringan, perakitan rangka greenhouse, dan instalasi peralatan pertanian.",
    specs: {
      "Kegunaan Utama": "Konstruksi ringan dan perakitan rangka",
      "Ukuran": "M5 (Diameter 5mm)",
      "Panjang": "10mm - 30mm (campuran)",
      "Material": "Baja Galvanis Hot-Dip",
      "Jumlah": "50 pcs",
      "Kekuatan Tarik": "Grade 8.8 (800 MPa)"
    }
  },
  {
    id: 53,
    name: "Sekrup Self-Tapping Phillips 200pcs",
    category: "Baut & Mur",
    price: 28000,
    rating: 0,
    reviews: 0,
    stock: 300,
    image: "",
    fallbackImage: "baut_self_tapping.png",
    desc: "Set sekrup self-tapping kepala Phillips (cross) isi 200 pcs ukuran campuran. Ujung lancip bor sendiri sehingga tidak perlu pilot hole. Zinc plated untuk ketahanan karat. Sangat praktis untuk pemasangan plat besi tipis, rangka baja ringan, dan panel mesin pertanian.",
    specs: {
      "Kegunaan Utama": "Pemasangan panel, plat besi, dan rangka baja ringan",
      "Ukuran": "#6 - #12 (campuran)",
      "Panjang": "12mm - 50mm",
      "Material": "Carbon Steel Zinc Plated",
      "Jumlah": "200 pcs",
      "Tipe Kepala": "Phillips (Cross) CSK & Pan Head"
    }
  },
  {
    id: 54,
    name: "Mur Hex & Ring Washer Set M4-M8 300pcs",
    category: "Baut & Mur",
    price: 55000,
    rating: 0,
    reviews: 0,
    stock: 150,
    image: "",
    fallbackImage: "baut_hex_kecil.png",
    desc: "Paket lengkap mur hex, flat washer, dan spring washer ukuran M4 sampai M8 totalnya 300 pcs dalam kotak organizer 15 sekat. Setiap ukuran dilengkapi pasangan mur-ring yang presisi. Material galvanis anti karat, cocok untuk perbaikan dan perawatan berkala mesin pertanian.",
    specs: {
      "Kegunaan Utama": "Pendamping baut untuk perbaikan mesin pertanian",
      "Ukuran": "M4, M5, M6, M8 (campuran)",
      "Isi": "Hex Nut + Flat Washer + Spring Washer",
      "Material": "Baja Galvanis",
      "Jumlah": "300 pcs total",
      "Kotak": "Organizer 15 Kompartemen"
    }
  },
  {
    id: 55,
    name: "Baut U-Bolt Pipa 1/2\" - 2\" Set 20pcs",
    category: "Baut & Mur",
    price: 85000,
    rating: 0,
    reviews: 0,
    stock: 75,
    image: "",
    fallbackImage: "baut_u_bolt.png",
    desc: "Set baut U-Bolt galvanis untuk klem pipa ukuran 1/2 inchi sampai 2 inchi, isi 20 pcs lengkap dengan mur dan pelat saddle. Ideal untuk instalasi pipa irigasi, pengikat selang besar, dan pemasangan pipa pada rangka mesin atau kendaraan pertanian.",
    specs: {
      "Kegunaan Utama": "Klem dan pengikat pipa irigasi pertanian",
      "Ukuran Pipa": "1/2\" - 2\" (campuran)",
      "Material": "Baja Galvanis Grade 4.6",
      "Kelengkapan": "U-Bolt + 2 Mur + Saddle Plate",
      "Jumlah": "20 set",
      "Finishing": "Hot-Dip Galvanized"
    }
  },
  {
    id: 56,
    name: "Eye Bolt & Wing Nut Set M6-M10 24pcs",
    category: "Baut & Mur",
    price: 68000,
    rating: 0,
    reviews: 0,
    stock: 90,
    image: "",
    fallbackImage: "baut_eye_wing.png",
    desc: "Set eye bolt (baut mata) dan wing nut (mur kupu-kupu) stainless steel isi 24 pcs ukuran M6, M8, dan M10. Eye bolt berguna untuk titik angkat dan pengait, sedangkan wing nut memudahkan pemasangan-pelepasan tanpa kunci. Cocok untuk peralatan pertanian yang sering dibongkar pasang.",
    specs: {
      "Kegunaan Utama": "Titik angkat, pengait, dan sambungan cepat lepas",
      "Ukuran": "M6, M8, M10",
      "Material": "Stainless Steel 304",
      "Isi": "12 Eye Bolt + 12 Wing Nut",
      "Jumlah": "24 pcs",
      "Beban Kerja Aman": "50-200 kg (tergantung ukuran)"
    }
  },
  {
    id: 57,
    name: "Anchor Bolt Expansion M8-M12 30pcs",
    category: "Baut & Mur",
    price: 95000,
    rating: 0,
    reviews: 0,
    stock: 100,
    image: "",
    fallbackImage: "baut_anchor.png",
    desc: "Set anchor bolt ekspansi (fischer/dynabolt) ukuran M8, M10, dan M12, isi 30 pcs. Dirancang untuk pemasangan mesin pertanian berat pada lantai beton atau dinding semen. Mekanisme ekspansi sleeve menjamin daya cengkram kuat pada material keras seperti beton dan batu bata.",
    specs: {
      "Kegunaan Utama": "Pemasangan mesin berat pada lantai beton",
      "Ukuran": "M8, M10, M12 (campuran)",
      "Material": "Carbon Steel Zinc Plated",
      "Panjang": "60mm - 120mm",
      "Jumlah": "30 pcs",
      "Daya Tarik": "500-1500 kg (tergantung ukuran)"
    }
  },
  {
    id: 58,
    name: "Baut Carriage M6 Galvanis 50pcs",
    category: "Baut & Mur",
    price: 48000,
    rating: 0,
    reviews: 0,
    stock: 120,
    image: "",
    fallbackImage: "Kotak baut.jpg",
    desc: "Baut carriage (baut payung/baut kepala bulat) M6 galvanis isi 50 pcs. Kepala bulat halus dengan square neck di bawahnya mencegah baut berputar saat dikencangkan dari sisi mur. Sangat cocok untuk perakitan kayu-logam seperti rangka gudang, pagar, dan peralatan pertanian outdoor.",
    specs: {
      "Kegunaan Utama": "Perakitan kayu-logam dan konstruksi pertanian",
      "Ukuran": "M6 (Diameter 6mm)",
      "Panjang": "20mm - 60mm (campuran)",
      "Material": "Baja Galvanis",
      "Jumlah": "50 pcs",
      "Tipe Kepala": "Round Head + Square Neck"
    }
  },
  {
    id: 59,
    name: "Baut Flange M8 Grade 10.9 High Tensile 40pcs",
    category: "Baut & Mur",
    price: 72000,
    rating: 0,
    reviews: 0,
    stock: 85,
    image: "",
    fallbackImage: "Kotak baut.jpg",
    desc: "Baut flange M8 high tensile grade 10.9 isi 40 pcs. Kepala flange terintegrasi berfungsi seperti washer built-in sehingga distribusi tekanan lebih merata tanpa perlu ring tambahan. Kekuatan tarik sangat tinggi (1040 MPa), ideal untuk sambungan kritis pada mesin diesel, traktor, dan alat berat pertanian.",
    specs: {
      "Kegunaan Utama": "Sambungan kritis pada mesin berat pertanian",
      "Ukuran": "M8 (Diameter 8mm)",
      "Panjang": "16mm - 50mm (campuran)",
      "Material": "Alloy Steel Grade 10.9",
      "Jumlah": "40 pcs",
      "Kekuatan Tarik": "1040 MPa (Grade 10.9)"
    }
  },
  {
    id: 60,
    name: "Baut L (Hex Socket) M4-M8 Allen Key Set 150pcs",
    category: "Baut & Mur",
    price: 62000,
    rating: 0,
    reviews: 0,
    stock: 130,
    image: "",
    fallbackImage: "baut_hex_kecil.png",
    desc: "Set baut L (hex socket / Allen bolt) ukuran M4, M5, M6, dan M8 isi 150 pcs lengkap dengan kunci L (Allen key). Kepala socket memungkinkan pemasangan di ruang sempit yang sulit dijangkau kunci biasa. Material baja hitam grade 12.9 dengan kekuatan tarik tertinggi, pilihan utama untuk mesin presisi dan komponen vibration-resistant.",
    specs: {
      "Kegunaan Utama": "Perakitan mesin presisi dan komponen anti-getar",
      "Ukuran": "M4, M5, M6, M8 (campuran)",
      "Panjang": "8mm - 40mm",
      "Material": "Alloy Steel Grade 12.9 Black Oxide",
      "Jumlah": "150 pcs + 4 Allen Key",
      "Kekuatan Tarik": "1220 MPa (Grade 12.9)"
    }
  }
];
