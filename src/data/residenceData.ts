export interface PriceListItem {
  kavling: string;
  lb: number;
  lt: number;
  harga: number;
  hargaFormatted: string;
  booking: number;
  freeDp: number;
  plafon: number;
  angsuran10Th: number;
  angsuran15Th: number;
  angsuran20Th: number;
  angsuran25Th: number;
}

export interface ResidenceUnit {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  price: number;
  priceFormatted: string;
  landSize: number;
  buildingSize: number;
  bedrooms: number;
  bathrooms: number;
  garages: number;
  floors: number;
  description: string;
  conceptNote: string;
  features: string[];
  specifications: {
    category: string;
    details: { label: string; value: string }[];
  }[];
  floorPlans: {
    level: string;
    title: string;
    description: string;
    rooms: { name: string; size: string; notes?: string }[];
  }[];
  accentColor: string;
  image?: string;
  gallery?: string[];
}

export interface EstateLot {
  id: string;
  code: string;
  block: 'A' | 'B' | 'C' | 'RUKO';
  lb: number;
  lt: number;
  harga: number;
  hargaFormatted: string;
  bookingFee: number;
  freeDp: number;
  plafon: number;
  angsuran10Th: number;
  angsuran15Th: number;
  angsuran20Th: number;
  angsuran25Th: number;
  status: 'Ready Stock' | 'Booking' | 'Sudah Terjual' | 'Sudah Dihuni';
  orientation: string;
  posX: number; // percentage from left
  posY: number; // percentage from top
  width?: number;
  height?: number;
  image?: string;
}

export const PHONE_NUMBER = '081320150418';
export const PHONE_DISPLAY = '0813-2015-0418';
export const WA_LINK =
  'https://wa.me/6281320150418?text=Halo%20The%20Big%20Trees%20Residence,%20saya%20tertarik%20dengan%20koleksi%20unit%20dan%20simulasi%20KPR%20Bank%20Rekanan%20(BTN,%20BSN,%20Bank%20DKI,%20BRI,%20Mandiri,%20BNI)';

export const MAPS_URL =
  'https://www.google.com/maps/place/Big+trees+residence/@-7.0388362,107.5500728,17z/data=!3m1!4b1!4m6!3m5!1s0x2e68ed00578b7051:0xc2aaca9775f3b006!8m2!3d-7.0388362!4d107.5500728!16s%2Fg%2F11lv7h5r7k?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D';

export const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=-7.0388362,107.5500728&hl=id&z=15&output=embed';

export const SITE_PLAN_IMAGE_PATH = '/assets/siteplan_fix_web.jpg';
export const SITE_PLAN_ORIGINAL_IMAGE = '/assets/siteplan_fix_web.jpg';
export const ELEVATION_IMAGE_PATH = '/assets/elevation_official.jpg';

export const PDF_SITE_PLAN_PATH =
  '/assets/aistudio/SITE_PLAN_BIG_TREES_fix_91d4d24e.pdf';

export interface ResidentTestimonial {
  id: string;
  name: string;
  role: string;
  lotCode: string;
  avatarText: string;
  rating: number;
  highlight: string;
  quote: string;
  housePhoto: string;
  interiorPhoto: string;
  moveInDate: string;
  tags: string[];
}

export const RESIDENT_TESTIMONIALS: ResidentTestimonial[] = [
  {
    id: 'testi-1',
    name: 'Bpk. Hendra Wijaya & Ibu Ratna',
    role: 'Penghuni Blok A-05 · Tipe 90/98',
    lotCode: 'A-05',
    avatarText: 'HW',
    rating: 5,
    highlight: 'Kualitas Bangunan Kokoh & Udara Pegunungan Sejuk',
    quote:
      'Kami pindah ke The Big Trees Residence mencari ketenangan dan lingkungan yang sehat untuk anak-anak. Kualitas bangunannya luar biasa kokoh, dinding bata merah rapi, dan sirkulasi udara pegunungan Soreang sangat sejuk. Promo Free DP dari developer benar-benar nyata tanpa ada biaya tersembunyi.',
    housePhoto: '/assets/real/facade_front_night.jpg',
    interiorPhoto: '/assets/real/living_room_tv.jpg',
    moveInDate: 'Dihuni sejak Oktober 2024',
    tags: ['Free DP Nyata', 'Konstruksi Kokoh', 'Bebas Banjir']
  },
  {
    id: 'testi-2',
    name: 'dr. Reza Pratama, Sp.A',
    role: 'Penghuni Blok A-08 · Tipe 90/98',
    lotCode: 'A-08',
    avatarText: 'RP',
    rating: 5,
    highlight: '8 Menit ke Tol Soroja & RSUD Otista, One Gate 24 Jam',
    quote:
      'Sebagai dokter spesialis anak di RSUD Soreang, akses jalan sangat krusial. Dari The Big Trees ke RSUD Otista dan gerbang Tol Soroja hanya sekitar 7–8 menit saja. One gate system dengan pos keamanan 24 jam membuat saya tenang saat bertugas piket malam. Boulevard ROW 8 meter cor beton sangat leluasa untuk papasan 2 mobil.',
    housePhoto: '/assets/real/row_houses_twilight.jpg',
    interiorPhoto: '/assets/real/bedroom_master.jpg',
    moveInDate: 'Dihuni sejak Januari 2025',
    tags: ['Akses Tol Soroja', 'Keamanan 24 Jam', 'Boulevard ROW 8M']
  },
  {
    id: 'testi-3',
    name: 'Ibu Maya Anggraini & Keluarga',
    role: 'Penghuni Blok B-13 · Tipe 90/91 (Hook)',
    lotCode: 'B-13',
    avatarText: 'MA',
    rating: 5,
    highlight: 'Courtyard Taman Belakang & Plafon Tinggi Sangat Sejuk',
    quote:
      'Tata ruang rumah 2 lantainya sangat lega. Courtyard taman di belakang jadi tempat favorit keluarga untuk santai sore sambil ngopi. Desain pencahayaannya mewah dan plafonnya tinggi sehingga rumah tidak terasa pengap. Sumber air sumur bor artesisnya jernih dan melimpah sepanjang tahun.',
    housePhoto: '/assets/real/courtyard_garden.jpg',
    interiorPhoto: '/assets/real/living_room_kitchen.jpg',
    moveInDate: 'Dihuni sejak Desember 2024',
    tags: ['Courtyard Asri', 'Air Artesis Jernih', 'Plafon Tinggi']
  },
  {
    id: 'testi-4',
    name: 'Bpk. Dian Kusuma & Ibu Anita',
    role: 'Pemilik Unit Blok A-04 · Tipe 90/98',
    lotCode: 'A-04',
    avatarText: 'DK',
    rating: 5,
    highlight: 'Proses KPR Cepat & Didampingi Hingga Serah Terima',
    quote:
      'Proses pengajuan KPR Bunga 4.25% dibantu tuntas oleh tim marketing dan developer PT Baraya Cikal Abadi sampai serah terima kunci. Komunikasi sangat transparan mengenai berkas dan legalitas SHM & PBG. Senang sekali bisa punya rumah 2 lantai premium di Bandung Selatan dengan cicilan seringan ini.',
    housePhoto: '/assets/real/boulevard_twilight.jpg',
    interiorPhoto: '/assets/real/bedroom_vanity.jpg',
    moveInDate: 'Serah Terima Unit 2025',
    tags: ['KPR Bunga 4.25%', 'Legalitas SHM Aman', 'Pelayanan Ramah']
  },
  {
    id: 'testi-5',
    name: 'Ibu Siti Nurhaliza, M.Pd',
    role: 'Penghuni Blok A-01 · Tipe 90/98',
    lotCode: 'A-01',
    avatarText: 'SN',
    rating: 5,
    highlight: 'Pencahayaan Kawasan Cantik & Lingkungan Guyub',
    quote:
      'Pemandangan malam hari di komplek ini sangat cantik dengan lampu taman warm-white dan gerbang ikonik Big Trees. Suasana tetangga sangat guyub dan ramah. Double carport muat 2 mobil tanpa mengganggu jalan. Kami sangat bersyukur memilih hunian di sini.',
    housePhoto: '/assets/real/row_houses_night.jpg',
    interiorPhoto: '/assets/real/living_room_high_angle.jpg',
    moveInDate: 'Dihuni sejak November 2024',
    tags: ['Double Carport', 'Komunitas Asri', 'Suasana Tenang']
  }
];

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Eksterior' | 'Interior' | 'Kawasan' | 'Gambar Kerja' | 'Denah & Rumah Contoh';
  imageSrc?: string;
  type?: 'hero' | 'grand' | 'pine' | 'cedar' | 'gate' | 'nature';
  description: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  // Foto Asli Rumah & Kawasan
  {
    id: 'gal-real-facade-night',
    title: 'Tampak Fasad Rumah 2 Lantai Malam Hari',
    category: 'Eksterior',
    imageSrc: '/assets/real/facade_front_night.jpg',
    description: 'Fasad nyata rumah 2 lantai The Big Trees Residence dengan pencahayaan warm-white, double carport, dan balkon atas.'
  },
  {
    id: 'gal-real-boulevard-twilight',
    title: 'Boulevard Utama ROW 8M Malam Hari',
    category: 'Kawasan',
    imageSrc: '/assets/real/boulevard_twilight.jpg',
    description: 'Suasana boulevard jalan cor beton lebar 8 meter dengan deretan rumah 2 lantai, pencahayaan kanopi, dan view bukit Soreang.'
  },
  {
    id: 'gal-real-gate-entrance',
    title: 'Gerbang Utama One Gate System & Pos Jaga',
    category: 'Kawasan',
    imageSrc: '/assets/real/gate_entrance.jpg',
    description: 'Gerbang megah BIG TREES RESIDENCE dengan barrier gate otomatis, pos keamanan 24 jam, dan pohon ikonik berlampu.'
  },
  {
    id: 'gal-real-living-tv',
    title: 'Living Room dengan Wall Panel Wood Slat',
    category: 'Interior',
    imageSrc: '/assets/real/living_room_tv.jpg',
    description: 'Interior ruang tamu open-concept dengan wall panel marmer dan aksen wood slat, drop ceiling dengan indirect LED.'
  },
  {
    id: 'gal-real-living-kitchen',
    title: 'Ruang Keluarga & Kitchen Island Modern',
    category: 'Interior',
    imageSrc: '/assets/real/living_room_kitchen.jpg',
    description: 'Integrasi ruang makan dan dapur bersih dengan kitchen island granit, lantai granit 60x60, dan bukaan kaca ke taman.'
  },
  {
    id: 'gal-real-courtyard',
    title: 'Inner Courtyard Taman Belakang & Area Santai',
    category: 'Eksterior',
    imageSrc: '/assets/real/courtyard_garden.jpg',
    description: 'Taman belakang terbuka dengan rumput sintetis, skylight atap kaca, dinding aksen kayu, wastafel, dan bangku santai.'
  },
  {
    id: 'gal-real-bedroom-master',
    title: 'Kamar Tidur Utama Bernuansa Hangat',
    category: 'Interior',
    imageSrc: '/assets/real/bedroom_master.jpg',
    description: 'Master bedroom lantai 2 dengan headboard kayu fluted panel, pencahayaan tersembunyi, dan jendela tinggi menghadap pemandangan.'
  },
  {
    id: 'gal-real-bedroom-vanity',
    title: 'Meja Rias & Cermin LED Kamar Utama',
    category: 'Interior',
    imageSrc: '/assets/real/bedroom_vanity.jpg',
    description: 'Area rias terintegrasi dengan cermin LED vertikal, panel kayu elegan, dan drop ceiling ambient warm-white.'
  },
  {
    id: 'gal-real-bedroom-study',
    title: 'Meja Kerja & Lemari Pakaian Terintegrasi',
    category: 'Interior',
    imageSrc: '/assets/real/bedroom_study.jpg',
    description: 'Pemanfaatan ruang fungsional dengan lemari built-in dan meja kerja modern di kamar lantai 2.'
  },
  {
    id: 'gal-real-drone',
    title: 'Foto Udara Kompleks The Big Trees & Sawah Asri',
    category: 'Kawasan',
    imageSrc: '/assets/real/aerial_drone.jpg',
    description: 'Foto udara drone memperlihatkan gerbang akses Jl. Raya Soreang - Banjaran, deretan atap rumah 2 lantai, dan persawahan hijau sekeliling.'
  },
  {
    id: 'gal-real-row-night',
    title: 'Deretan Rumah di Bawah Langit Malam & Rembulan',
    category: 'Eksterior',
    imageSrc: '/assets/real/row_houses_night.jpg',
    description: 'Pemandangan malam hari deretan rumah 2 lantai The Big Trees Residence beratap kanopi putih dan paving block rapi.'
  },
  {
    id: 'gal-real-row-twilight',
    title: 'Suasana Deretan Unit Menjelang Petang',
    category: 'Eksterior',
    imageSrc: '/assets/real/row_houses_twilight.jpg',
    description: 'Deretan rumah 2 lantai saat senja dengan lampu dinding menyala dan suasana komplek yang asri.'
  },

  // Gambar Kerja Resmi DPUPR
  {
    id: 'gal-siteplan',
    title: 'Site Plan Rencana Tapak Resmi DPUPR (Fix)',
    category: 'Gambar Kerja',
    imageSrc: '/assets/siteplan_fix_web.jpg',
    description: 'Rencana tapak pengesahan Dinas PUPR Kabupaten Bandung Skala 1:500 dengan pembagian Blok A, Blok B, Blok C, dan Ruko.'
  },
  {
    id: 'gal-potongan',
    title: 'Gambar Kerja Potongan A - A\' & B - B\'',
    category: 'Gambar Kerja',
    imageSrc: '/assets/elevation_official.jpg',
    description: 'Arsitektur tampak elevasi rumah 2 lantai Blok A dan Blok B dari dokumen resmi pengembang PT. Baraya Cikal Abadi.'
  },
  {
    id: 'gal-denah-layout-official',
    title: 'Denah Layout Arsitektur Resmi 2 Lantai (14 Zona Ruang)',
    category: 'Denah & Rumah Contoh',
    imageSrc: '/assets/denah_layout_arsitektur_official.jpg',
    description: 'Denah tata ruang arsitektur resmi Lantai 1 & Lantai 2 rumah contoh The Big Trees Residence dengan 14 titik zona penataan ruang.'
  },
  {
    id: 'gal-showunit-alt1-living',
    title: 'Rumah Contoh Alt. 1 — Living Room Modern Classic',
    category: 'Denah & Rumah Contoh',
    imageSrc: '/assets/denah_page_02.jpg',
    description: 'Desain ruang tamu mewah bergaya French Modern Classic dengan aksen marmer hitam, wall molding, dan jendela lengkung.'
  },
  {
    id: 'gal-showunit-alt1-dining',
    title: 'Rumah Contoh Alt. 1 — Dapur Klasik & Meja Makan Marmer',
    category: 'Denah & Rumah Contoh',
    imageSrc: '/assets/denah_page_07.jpg',
    description: 'Dapur bersih shaker-style putih dengan backsplash marmer dan meja makan marmer mewah menghadap taman.'
  },
  {
    id: 'gal-showunit-alt1-courtyard',
    title: 'Rumah Contoh Alt. 1 — Zen Courtyard & Kolam Ikan',
    category: 'Denah & Rumah Contoh',
    imageSrc: '/assets/denah_page_11.jpg',
    description: 'Inner courtyard taman belakang dengan dinding batu alam travertine, tanaman merambat, kolam hias, dan bangku santai.'
  },
  {
    id: 'gal-showunit-alt1-master',
    title: 'Rumah Contoh Alt. 1 — Master Suite Plafon Baki',
    category: 'Denah & Rumah Contoh',
    imageSrc: '/assets/denah_page_21.jpg',
    description: 'Kamar tidur utama termewah dengan coffered ceiling bertingkat, drop LED ambient warm-white, dan walk-in wardrobe.'
  },
  {
    id: 'gal-showunit-alt2-living',
    title: 'Rumah Contoh Alt. 2 — Living & Dining Minimalis Calacatta',
    category: 'Denah & Rumah Contoh',
    imageSrc: '/assets/minimalis_page_02.jpg',
    description: 'Konsep open-plan minimalis modern dengan panel Calacatta marble gold, kitchen island kayu, dan pencahayaan warm ambient.'
  },
  {
    id: 'gal-showunit-alt2-courtyard',
    title: 'Rumah Contoh Alt. 2 — Taman Belakang & Coffee Lounge',
    category: 'Denah & Rumah Contoh',
    imageSrc: '/assets/minimalis_page_07.jpg',
    description: 'Area outdoor courtyard minimalis dengan lantai batu alam, bench santai built-in, coffee bar counter, dan taman tropis.'
  },
  {
    id: 'gal-showunit-alt2-master',
    title: 'Rumah Contoh Alt. 2 — Master Suite Wood Slats & Marble',
    category: 'Denah & Rumah Contoh',
    imageSrc: '/assets/minimalis_page_19.jpg',
    description: 'Kamar tidur utama lantai 2 bernuansa hotel bintang lima dengan backdrop marmer emas dan panel kisi kayu alami.'
  }
];

export interface ArchitecturalRoomPoint {
  num: number;
  floor: 'Lantai 1' | 'Lantai 2';
  name: string;
  size: string;
  category: string;
  description: string;
}

export const ARCHITECTURAL_ROOM_POINTS: ArchitecturalRoomPoint[] = [
  {
    num: 1,
    floor: 'Lantai 1',
    name: 'Carport 2 Mobil & Teras Depan',
    size: '5.0 m × 4.8 m',
    category: 'Eksterior / Akses',
    description: 'Area parkir berkapasitas 2 kendaraan roda empat dengan rabat beton/paving block, kanopi kokoh, dan teras penerima tamu.'
  },
  {
    num: 2,
    floor: 'Lantai 1',
    name: 'Ruang Tamu & Ruang Keluarga (Living Room)',
    size: '3.6 m × 3.5 m',
    category: 'Area Bersama',
    description: 'Area santai keluarga open-concept dengan pencahayaan alami optimal dari pintu utama dan jendela depan.'
  },
  {
    num: 3,
    floor: 'Lantai 1',
    name: 'Kamar Tidur Bawah (Tamu / Orang Tua)',
    size: '3.2 m × 3.0 m',
    category: 'Kamar Tidur',
    description: 'Kamar tidur di lantai dasar yang ramah lansia/orang tua atau tamu, berdampingan dengan kamar mandi bawah.'
  },
  {
    num: 4,
    floor: 'Lantai 1',
    name: 'Ruang Makan Terbuka (Open Dining)',
    size: '3.0 m × 2.8 m',
    category: 'Area Bersama',
    description: 'Posisi sentral menghadap inner courtyard taman belakang, menciptakan suasana bersantap yang asri dan sejuk.'
  },
  {
    num: 5,
    floor: 'Lantai 1',
    name: 'Dapur Bersih (Kitchen)',
    size: '2.5 m × 2.0 m',
    category: 'Area Servis',
    description: 'Kitchen counter berbentuk L dengan sink cuci piring, kompor tanam, dan sirkulasi udara langsung ke taman belakang.'
  },
  {
    num: 6,
    floor: 'Lantai 1',
    name: 'Kamar Mandi Lantai 1',
    size: '1.8 m × 1.5 m',
    category: 'Sanitasi',
    description: 'Dilengkapi kloset duduk American Standard / setara, shower, dan exhaust fan sirkulasi udara.'
  },
  {
    num: 7,
    floor: 'Lantai 1',
    name: 'Tangga Menuju Lantai 2 & Gudang Bawah Tangga',
    size: '3.0 m × 1.2 m',
    category: 'Sirkulasi',
    description: 'Tangga kokoh bertingkat nyaman dengan bordes aman serta ruang penyimpanan fungsional di bawah tangga.'
  },
  {
    num: 8,
    floor: 'Lantai 1',
    name: 'Inner Courtyard / Taman Belakang & Kolam Zen',
    size: '4.8 m × 3.2 m',
    category: 'Taman / Ruang Terbuka',
    description: 'Oase hijau privat dengan rumput, kolam ikan mini, outdoor sitting area, dan ventilasi silang ke seluruh lantai dasar.'
  },
  {
    num: 9,
    floor: 'Lantai 2',
    name: 'Foyer Luar & Balkon Depan',
    size: '3.0 m × 1.5 m',
    category: 'Balkon / Teras',
    description: 'Balkon lantai atas dengan railing modern dan kisi kayu, menghadap ke pemandangan perbukitan asri Soreang.'
  },
  {
    num: 10,
    floor: 'Lantai 2',
    name: 'Ruang Cuci & Jemur (Laundry Room)',
    size: '2.4 m × 2.0 m',
    category: 'Area Servis',
    description: 'Area cuci terdedikasi di lantai atas dengan instalasi air bersih, drainase, dan bukaan sirkulasi udara optimal.'
  },
  {
    num: 11,
    floor: 'Lantai 2',
    name: 'Kamar Tidur Anak / Kamar 2',
    size: '3.0 m × 2.8 m',
    category: 'Kamar Tidur',
    description: 'Kamar anak dengan pencahayaan jendela alami, fleksibel untuk kasur single bed, lemari pakaian, dan meja belajar.'
  },
  {
    num: 12,
    floor: 'Lantai 2',
    name: 'Kamar Mandi Lantai 2',
    size: '2.0 m × 1.6 m',
    category: 'Sanitasi',
    description: 'Kamar mandi utama lantai 2 dengan sanitary ware premium, water heater ready, dan dinding keramik elegan.'
  },
  {
    num: 13,
    floor: 'Lantai 2',
    name: 'Kamar Tidur Utama (Master Bedroom Suite)',
    size: '4.2 m × 3.6 m',
    category: 'Kamar Tidur',
    description: 'Kamar utama paling lega dengan wardrobe nook, meja rias, drop ceiling LED ambient, dan akses ke balkon depan.'
  },
  {
    num: 14,
    floor: 'Lantai 2',
    name: 'Kamar Tidur 3 / Ruang Kerja Mandiri (Home Office)',
    size: '3.2 m × 3.0 m',
    category: 'Kamar Tidur / Kerja',
    description: 'Ruangan multifungsi fleksibel untuk ruang kerja WFH, ruang kreasi, atau kamar tidur anak kedua.'
  }
];

export interface ShowUnitItem {
  id: string;
  pageNumber: number;
  title: string;
  roomCategory: 'Ruang Tamu & Foyer' | 'Dapur & Ruang Makan' | 'Courtyard & Taman' | 'Kamar Tidur & Kerja' | 'Balkon & Servis' | 'Denah Blueprint';
  imageSrc: string;
  description: string;
  highlights: string[];
}

export interface ShowUnitConcept {
  id: 'alt1-classic' | 'alt2-minimalis';
  name: string;
  tagline: string;
  style: string;
  description: string;
  accentColor: string;
  badge: string;
  pdfPath: string;
  items: ShowUnitItem[];
}

export const SHOW_UNIT_CONCEPTS: ShowUnitConcept[] = [
  {
    id: 'alt1-classic',
    name: 'Alternatif 1: Modern Classic Luxury',
    tagline: 'Kemewahan Abadi Bernuansa European French Classic',
    style: 'Modern Classic / French Contemporary',
    badge: 'Desain Interior Resmi Alternatif 1',
    pdfPath: '/assets/aistudio/INTERIOR_RUMAH_CONTOH_BIG_TREES_RESIDENCE_ALTERNATIF_1_ed7e43ee.pdf',
    accentColor: '#c9a463', // Champagne Gold
    description: 'Mengedepankan sentuhan wall molding klasik Perancis, ceiling baki bertingkat (coffered ceiling), aksen baja hitam melengkung, serta lantai herringbone kayu dan marmer yang megah.',
    items: [
      {
        id: 'alt1-p01',
        pageNumber: 1,
        title: 'Open Living & Dining Modern Classic',
        roomCategory: 'Ruang Tamu & Foyer',
        imageSrc: '/assets/denah_page_01.jpg',
        description: 'Tampilan terintegrasi ruang tamu, ruang makan, dan dapur dengan drop ceiling elegan dan chandelier kristal.',
        highlights: ['Plafon Coffered Putih', 'Chandelier Gantung Kristal', 'Lantai Parquet Herringbone']
      },
      {
        id: 'alt1-p02',
        pageNumber: 2,
        title: 'Ruang Tamu dengan Backdrop Marmer Hitam & TV Nook',
        roomCategory: 'Ruang Tamu & Foyer',
        imageSrc: '/assets/denah_page_02.jpg',
        description: 'Backdrop TV terintegrasi dengan lemari buku hitam matte, perapian dekoratif, dan panel kaca lengkung.',
        highlights: ['Wall Panel Hitam Dof', 'TV Nook & Rak Buku Built-in', 'Jendela Kaca Lengkung Klasik']
      },
      {
        id: 'alt1-p03',
        pageNumber: 3,
        title: 'Perspektif Ruang Tamu Menghadap Foyer Pintu Masuk',
        roomCategory: 'Ruang Tamu & Foyer',
        imageSrc: '/assets/denah_page_03.jpg',
        description: 'Pemandangan dari area santai menuju pintu masuk utama dengan lampu dinding antik dan cermin lengkung pembagi ruang.',
        highlights: ['French Arched Glass Partition', 'Lampu Dinding Warm Brass', 'Sofa Velvet Lembut']
      },
      {
        id: 'alt1-p04',
        pageNumber: 4,
        title: 'Sudut Pandang Terbuka ke Ruang Makan & Taman',
        roomCategory: 'Ruang Tamu & Foyer',
        imageSrc: '/assets/denah_page_04.jpg',
        description: 'Bukaan jendela kaca besar menghubungkan ruang duduk dengan cahaya alami dan pemandangan hijau halaman belakang.',
        highlights: ['Sirkulasi Cahaya Alami Melimpah', 'Bukaan Pintu Kaca Grid Klasik', 'Sofa Minimalis Abu-abu']
      },
      {
        id: 'alt1-p05',
        pageNumber: 5,
        title: 'Ruang Keluarga dengan Wall Molding Putih Elegan',
        roomCategory: 'Ruang Tamu & Foyer',
        imageSrc: '/assets/denah_page_05.jpg',
        description: 'Kombinasi wall molding klasik putih dengan lukisan kontemporer dan sofa berlengan velvet.',
        highlights: ['Profil Wainscoting Rapih', 'Artwork Dinding Berpenerangan', 'Double Coffee Table Marmer']
      },
      {
        id: 'alt1-p06',
        pageNumber: 6,
        title: 'Area Santai & Pemandangan Jendela Taman',
        roomCategory: 'Ruang Tamu & Foyer',
        imageSrc: '/assets/denah_page_06.jpg',
        description: 'Pencahayaan sore hari yang hangat melalui jendela tinggi berbingkai hitam arsitektural.',
        highlights: ['Tirai Drapery Tinggi Penuh', 'Kombinasi Kursi Armchair Kulit', 'Ambiance Hangat Elegan']
      },
      {
        id: 'alt1-p07',
        pageNumber: 7,
        title: 'Meja Makan Marmer Putih & Lemari Dapur Bersih',
        roomCategory: 'Dapur & Ruang Makan',
        imageSrc: '/assets/denah_page_07.jpg',
        description: 'Set meja makan marmer Carrara dengan 6 kursi berlapis kain beige, berdekatan dengan kitchen island.',
        highlights: ['Meja Makan Marmer Mewah', 'Pintu Partisi Kaca ke Taman', 'Dekorasi Vas Bunga Segar']
      },
      {
        id: 'alt1-p08',
        pageNumber: 8,
        title: 'Kitchen Set Klasik Putih & Kulkas Terintegrasi',
        roomCategory: 'Dapur & Ruang Makan',
        imageSrc: '/assets/denah_page_08.jpg',
        description: 'Kabinet dapur bersih dengan panel shaker klasik putih, backsplash marmer hitam, dan kompor tanam modern.',
        highlights: ['Shaker Style Cabinets', 'Backsplash Marmer Nero Marquina', 'Akses Menuju Tangga Lantai 2']
      },
      {
        id: 'alt1-p09',
        pageNumber: 9,
        title: 'Sudut Meja Makan Menghadap Pintu Geser Belakang',
        roomCategory: 'Dapur & Ruang Makan',
        imageSrc: '/assets/denah_page_09.jpg',
        description: 'Suasana sarapan pagi menghadap ke taman dalam yang menyegarkan dengan pencahayaan alami.',
        highlights: ['Pintu Sliding Glass Grid', 'Akses Langsung ke Taman Belakang', 'Meja Marmer Bulat / Oval']
      },
      {
        id: 'alt1-p10',
        pageNumber: 10,
        title: 'Inner Courtyard Zen Sanctuary & Tanaman Rambat Ivy',
        roomCategory: 'Courtyard & Taman',
        imageSrc: '/assets/denah_page_10.jpg',
        description: 'Taman belakang privat berdinding batu alam bertekstur kasar dengan hiasan dedaunan ivy merambat.',
        highlights: ['Dinding Travertine Kasar Eksotis', 'Vertical Ivy Greens', 'Lantai Rumput & Semak Pangkas']
      },
      {
        id: 'alt1-p11',
        pageNumber: 11,
        title: 'Area Duduk Santai Outdoor & Kolam Air Alami',
        roomCategory: 'Courtyard & Taman',
        imageSrc: '/assets/denah_page_11.jpg',
        description: 'Dilengkapi sepasang kursi santai outdoor, kolam ikan berbatu alami, dan pohon bonsai zen.',
        highlights: ['Kolam Air Alami Berbatuan', 'Kursi Santai Outdoor Minimalis', 'Lampu Dinding Klasik Tahan Cuaca']
      },
      {
        id: 'alt1-p12',
        pageNumber: 12,
        title: 'Pemandangan Kolam & Topiary Hijau Asri',
        roomCategory: 'Courtyard & Taman',
        imageSrc: '/assets/denah_page_12.jpg',
        description: 'Perspektif sudut taman memperlihatkan vegetasi bulat topiary dan kejernihan air kolam yang menenangkan.',
        highlights: ['Bonsai Zen & Topiary Bulat', 'Dinding Alami Setinggi 3 Meter', 'Privasi Penuh Bebas Intipan']
      },
      {
        id: 'alt1-p13',
        pageNumber: 13,
        title: 'Pintu Geser Ruang Makan Menghadap Courtyard',
        roomCategory: 'Courtyard & Taman',
        imageSrc: '/assets/denah_page_13.jpg',
        description: 'Integrasi sempurna indoor-outdoor living, memungkinkan udara sejuk Soreang mengalir bebas ke dalam rumah.',
        highlights: ['Sistem Pintu Geser Aluminium Hitam', 'Bebas Nyamuk & Sirkulasi Maksimal', 'Transisi Lantai Mulus']
      },
      {
        id: 'alt1-p14',
        pageNumber: 14,
        title: 'Foyer Lantai 2 dengan Meja Konsol & Cermin Klasik',
        roomCategory: 'Ruang Tamu & Foyer',
        imageSrc: '/assets/denah_page_14.jpg',
        description: 'Area transisi lantai 2 dengan meja rias/konsol hitam, cermin berukir klasik, dan tanaman indoor.',
        highlights: ['Konsol Meja Klasik Hitam Emas', 'Cermin Ornamen Ukir Baroque', 'Pintu Kamar Minimalis Hitam']
      },
      {
        id: 'alt1-p15',
        pageNumber: 15,
        title: 'Area Koridor Foyer & Lemari Servis Tersembunyi',
        roomCategory: 'Balkon & Servis',
        imageSrc: '/assets/denah_page_15.jpg',
        description: 'Ruang efisien di lantai 2 dengan lemari servis built-in dan akses mesin cuci front-load.',
        highlights: ['Lemari Penyimpanan Built-in', 'Integrasi Mesin Cuci Elegan', 'Ventilasi Jendela Atas']
      },
      {
        id: 'alt1-p16',
        pageNumber: 16,
        title: 'Hallway Lantai 2 dengan Lampu Gantung Pendant',
        roomCategory: 'Ruang Tamu & Foyer',
        imageSrc: '/assets/denah_page_16.jpg',
        description: 'Koridor penghubung antar kamar tidur lantai 2 dengan pencahayaan pendant ball chandelier.',
        highlights: ['Pendant Sphere Lights', 'Railing Tangga Besi & Kaca', 'Plafon Drop Ceiling LED']
      },
      {
        id: 'alt1-p17',
        pageNumber: 17,
        title: 'Pintu Masuk Kamar Tidur Berbingkai Hitam Modern',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/denah_page_17.jpg',
        description: 'Pintu-pintu kamar tidur lantai 2 dengan aksen garis horizontal modern berpadu dinding wainscoting.',
        highlights: ['Pintu Solid Wood Aksen Garis', 'Handle Pintu Brass Modern', 'Dinding Panel Putih Mewah']
      },
      {
        id: 'alt1-p18',
        pageNumber: 18,
        title: 'Area Tangga & Lemari Pakaian Built-in Hitam',
        roomCategory: 'Balkon & Servis',
        imageSrc: '/assets/denah_page_18.jpg',
        description: 'Lemari pakaian besar bertinggi penuh dengan pegangan kuningan vertikal di area transisi kamar.',
        highlights: ['Wardrobe Full Height', 'Handle Kuningan Mewah', 'Pencahayaan Alami Jendela Skylight']
      },
      {
        id: 'alt1-p19',
        pageNumber: 19,
        title: 'Pintu Akses Menuju Balkon Depan Lantai Atas',
        roomCategory: 'Balkon & Servis',
        imageSrc: '/assets/denah_page_19.jpg',
        description: 'Pintu ganda berbingkai hitam membuka langsung ke balkon depan dengan pemandangan pohon hijau.',
        highlights: ['Double French Doors', 'Pemandangan Terbuka Boulevard', 'Pencahayaan Mentari Pagi']
      },
      {
        id: 'alt1-p20',
        pageNumber: 20,
        title: 'Teras Balkon dengan Pemandangan Deretan Rumah & Pohon',
        roomCategory: 'Balkon & Servis',
        imageSrc: '/assets/denah_page_20.jpg',
        description: 'Area balkon terbuka lantai 2 untuk menikmati udara pegunungan sejuk dan pemandangan boulevard.',
        highlights: ['Railing Kaca & Stainless Steel', 'Lantai Kayu Decking Tahan Cuaca', 'Pemandangan Pepohonan Asri']
      },
      {
        id: 'alt1-p21',
        pageNumber: 21,
        title: 'Kamar Tidur Utama (Master Suite) Plafon Baki Mewah',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/denah_page_21.jpg',
        description: 'Kamar tidur utama dengan plafon baki (coffered ceiling), lampu drop LED tersembunyi, dan tempat tidur king-size.',
        highlights: ['Master Bed King Size', 'Coffered Ceiling Bertingkat', 'Lampu Dinding Sconce Emas']
      },
      {
        id: 'alt1-p22',
        pageNumber: 22,
        title: 'Dinding Kamar Tidur Utama dengan TV Mount & Panel',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/denah_page_22.jpg',
        description: 'Dinding kamar dengan panel klasik berbingkai dan instalasi TV layar datar built-in.',
        highlights: ['TV Wall Mount Rapi', 'Plafon Bertingkat Bernuansa Warm', 'Jendela Kaca ke Samping']
      },
      {
        id: 'alt1-p23',
        pageNumber: 23,
        title: 'Walk-in Wardrobe Kamar Tidur Utama Shaker Putih',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/denah_page_23.jpg',
        description: 'Lemari pakaian bertingkat penuh warna putih bersih dengan cermin rias dan meja nakas.',
        highlights: ['Wardrobe Full Plafon Shaker White', 'Meja Rias & Cermin Ukir', 'Jendela Kaca Grid Hitam']
      },
      {
        id: 'alt1-p24',
        pageNumber: 24,
        title: 'Sudut Kamar Utama Menghadap Cahaya Jendela Pagi',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/denah_page_24.jpg',
        description: 'Kombinasi kemewahan dan ketenangan istirahat dengan material kain linen lembut dan pencahayaan alami.',
        highlights: ['Linen Bedding Lembut', 'Pencahayaan Alami Sehat', 'Insulasi Suara Tenang']
      }
    ]
  },
  {
    id: 'alt2-minimalis',
    name: 'Alternatif 2: Modern Minimalis Japandi',
    tagline: 'Ketenangan Hangat Material Kayu Alami & Marmer Calacatta',
    style: 'Modern Minimalis / Japandi Warm Wood',
    badge: 'Desain Interior Resmi Alternatif 2',
    pdfPath: '/assets/aistudio/INTERIOR_RUMAH_CONTOH_MINIMALIS-1_cae01acd.pdf',
    accentColor: '#10b981', // Emerald
    description: 'Mengedepankan efisiensi ruang optimal, perpaduan kayu oak alami hangat, marmer Calacatta berurat emas, panel kisi-kisi kayu (wood slats), cermin bevel artistik, serta inner courtyard zen dengan bangku santai kayu dan outdoor coffee corner.',
    items: [
      {
        id: 'alt2-p01',
        pageNumber: 1,
        title: 'Denah Layout Arsitektur Resmi Lantai 1 & Lantai 2',
        roomCategory: 'Denah Blueprint',
        imageSrc: '/assets/denah_layout_arsitektur_official.jpg',
        description: 'Gambar blueprint penataan tata ruang resmi lantai 1 dan 2 dengan indikator 14 titik ruangan arsitektur.',
        highlights: ['Denah Lengkap Lantai 1 & 2', '14 Titik Zona Ruang', 'Sirkulasi Udara & Cahaya Terbuka']
      },
      {
        id: 'alt2-p02',
        pageNumber: 2,
        title: 'Living Room dengan Wall Panel Marmer Calacatta Gold',
        roomCategory: 'Ruang Tamu & Foyer',
        imageSrc: '/assets/minimalis_page_02.jpg',
        description: 'Backdrop TV marmer bookmatched Calacatta emas berpadu dengan panel kayu oak dan sofa fabric minimalis.',
        highlights: ['Slab Marmer Calacatta Gold', 'Panel Kisi Kayu Natural Oak', 'Lampu Strip LED Tersembunyi']
      },
      {
        id: 'alt2-p03',
        pageNumber: 3,
        title: 'Perspektif Dapur Bersih & Meja Makan Kayu Terintegrasi',
        roomCategory: 'Dapur & Ruang Makan',
        imageSrc: '/assets/minimalis_page_03.jpg',
        description: 'Area makan terpadu dengan dapur bersih, meja makan kayu solid untuk 4-6 orang, dan kitchen island fungsional.',
        highlights: ['Meja Makan Solid Wood Minimalis', 'Kitchen Cabinet Two-Tone Kayu-Abu', 'Kulkas Multi-Door Built-in']
      },
      {
        id: 'alt2-p04',
        pageNumber: 4,
        title: 'Open-Space Living, Dining, & Kitchen Area',
        roomCategory: 'Ruang Tamu & Foyer',
        imageSrc: '/assets/minimalis_page_04.jpg',
        description: 'Konsep tata ruang tanpa sekat yang membuat rumah 2 lantai terasa sangat lapang, terang, dan lega.',
        highlights: ['Bebas Sekat & Lapang', 'Plafon Drop Ceiling LED', 'Lantai Granit Tile Mewah']
      },
      {
        id: 'alt2-p05',
        pageNumber: 5,
        title: 'Ruang Duduk dengan Dinding Aksen Cermin Bevel Artistik',
        roomCategory: 'Ruang Tamu & Foyer',
        imageSrc: '/assets/minimalis_page_05.jpg',
        description: 'Dinding cermin geometris beraksen bevel yang memberikan efek pantulan luas dan pencahayaan dobel.',
        highlights: ['Beveled Mirror Wall', 'Sofa Two-Seater Minimalis Hijau Sage', 'Wall Molding Modern Tipis']
      },
      {
        id: 'alt2-p06',
        pageNumber: 6,
        title: 'Sudut Tangga Menuju Lantai 2 & Akses Kaca Taman Belakang',
        roomCategory: 'Ruang Tamu & Foyer',
        imageSrc: '/assets/minimalis_page_06.jpg',
        description: 'Tangga dengan railing kaca tempered dan pintu kaca geser aluminium menuju inner courtyard.',
        highlights: ['Railing Tangga Tempered Glass', 'Pintu Geser Full Kaca ke Taman', 'Pot Tanaman Indoor Tropis']
      },
      {
        id: 'alt2-p07',
        pageNumber: 7,
        title: 'Inner Courtyard Zen dengan Bench Kayu & Tanaman Tropis',
        roomCategory: 'Courtyard & Taman',
        imageSrc: '/assets/minimalis_page_07.jpg',
        description: 'Taman belakang dengan lantai batu alam acak, bangku santai kayu memanjang dengan lampu LED bawah, dan rumput hijau.',
        highlights: ['Bench Kayu Duduk Panjang', 'Paving Batu Alam Alami', 'Tanaman Calathea & Palem Tropis']
      },
      {
        id: 'alt2-p08',
        pageNumber: 8,
        title: 'Outdoor Coffee Bar & Wastafel Cuci Tangan Taman',
        roomCategory: 'Courtyard & Taman',
        imageSrc: '/assets/minimalis_page_08.jpg',
        description: 'Fasilitas coffee bar mini outdoor dengan wastafel batu teraso dan mesin kopi untuk bersantai di pagi/sore hari.',
        highlights: ['Outdoor Coffee Station', 'Wastafel Teraso Minimalis', 'Dinding Panel Kayu Outdoor Tahan Cuaca']
      },
      {
        id: 'alt2-p09',
        pageNumber: 9,
        title: 'Dinding Panel Kayu Vertikal & Area Bar Courtyard',
        roomCategory: 'Courtyard & Taman',
        imageSrc: '/assets/minimalis_page_09.jpg',
        description: 'Sentuhan kayu vertikal memberi nuansa resort villa Bali yang menenangkan di dalam rumah.',
        highlights: ['Wood Slat Feature Wall', 'Lampu LED Downlight Hangat', 'Koneksi Pintu Geser ke Dapur']
      },
      {
        id: 'alt2-p10',
        pageNumber: 10,
        title: 'Lounge Santai Taman Belakang dengan Tanaman Rimbun',
        roomCategory: 'Courtyard & Taman',
        imageSrc: '/assets/minimalis_page_10.jpg',
        description: 'Sudut relaksasi outdoor privat yang sempurna untuk membaca buku, bekerja dengan laptop, atau menikmati kopi.',
        highlights: ['Bangku Duduk Panjang Nyaman', 'Dinding Cat Putih Minimalis Bersih', 'Bebas Polusi Udara Soreang']
      },
      {
        id: 'alt2-p11',
        pageNumber: 11,
        title: 'Kamar Tidur Tamu Lantai 1 dengan Dinding Kayu Hangat',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/minimalis_page_11.jpg',
        description: 'Kamar tidur lantai dasar dengan panel kayu dinding penuh, meja nakas, dan pintu geser kaca hitam.',
        highlights: ['Full Wood Accent Wall', 'Headboard Minimalis', 'Lampu Meja Hangat']
      },
      {
        id: 'alt2-p12',
        pageNumber: 12,
        title: 'Kamar Tidur dengan Lemari Pakaian Kayu & Meja Rias',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/minimalis_page_12.jpg',
        description: 'Pemanfaatan ruang vertikal dengan lemari pakaian kayu setinggi plafon dan meja kerja fungsional.',
        highlights: ['Lemari Kayu Built-in Plafon Penuh', 'Meja Rias / Meja Kerja Terpadu', 'Jendela Kaca Sirkulasi']
      },
      {
        id: 'alt2-p13',
        pageNumber: 13,
        title: 'Kamar Tidur Tamu dengan Panel Dinding Shaker Lembut',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/minimalis_page_13.jpg',
        description: 'Perpaduan aksen shaker wall molding dengan lemari penyimpanan kayu terang dan gorden blackout.',
        highlights: ['Dinding Molding Minimalis', 'Linen Bedding Bernuansa Earthy', 'Sirkulasi Alami']
      },
      {
        id: 'alt2-p14',
        pageNumber: 14,
        title: 'Kamar Tidur Anak / Tamu dengan Headboard Slat Kayu',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/minimalis_page_14.jpg',
        description: 'Headboard kayu bergaris vertikal dengan lampu meja malam dan cermin bevel pemantul cahaya.',
        highlights: ['Fluted Timber Headboard', 'Lukisan Dinding Minimalis Gold', 'Dinding Aksen Cermin Berlian']
      },
      {
        id: 'alt2-p15',
        pageNumber: 15,
        title: 'Sudut Kamar dengan Cermin Dinding Bevel Mewah',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/minimalis_page_15.jpg',
        description: 'Cermin dinding berpola belah ketupat yang memantulkan cahaya dan memperbesar ilusi ruang kamar.',
        highlights: ['Diamond Bevel Mirrors', 'Wainscot Wall Panel', 'Pintu Masuk Hitam Elegan']
      },
      {
        id: 'alt2-p16',
        pageNumber: 16,
        title: 'Kamar Tidur Anak dengan Headboard Slat & Artwork',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/minimalis_page_16.jpg',
        description: 'Suasana kamar anak yang rapi dan nyaman dengan pencahayaan hangat dan lemari belajar.',
        highlights: ['Dekorasi Artwork Alam', 'Pencahayaan LED Tersembunyi', 'Tempat Tidur Nyaman']
      },
      {
        id: 'alt2-p17',
        pageNumber: 17,
        title: 'Meja Belajar / Kerja Terintegrasi Lemari dan Rak Buku',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/minimalis_page_17.jpg',
        description: 'Stasiun belajar terpadu dengan meja komputer, kursi puff bulat, dan rak pajangan buku gantung.',
        highlights: ['Integrated Study Station', 'Rak Buku Terbuka', 'Pemanfaatan Ruang Ergonomis']
      },
      {
        id: 'alt2-p18',
        pageNumber: 18,
        title: 'Perspektif Meja Belajar dengan Cermin Bevel',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/minimalis_page_18.jpg',
        description: 'Tampilan sudut kerja/belajar menghadap cermin bevel dan pintu masuk kamar berprofil rapi.',
        highlights: ['Desain Multifungsi', 'Furnitur Kayu Tahan Lama', 'Kombinasi Warna Putih & Kayu']
      },
      {
        id: 'alt2-p19',
        pageNumber: 19,
        title: 'Master Bedroom Suite Lantai 2 dengan Backdrop Calacatta & Kayu',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/minimalis_page_19.jpg',
        description: 'Kamar tidur utama termewah di lantai atas dengan backdrop marmer Calacatta emas diapit panel slat kayu.',
        highlights: ['Backdrop Marmer Calacatta Mewah', 'Twin Wood Slat Panels', 'Jendela Kaca Hitam Penuh ke Balkon']
      },
      {
        id: 'alt2-p20',
        pageNumber: 20,
        title: 'Master Suite dengan Cahaya Alami Melimpah',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/minimalis_page_20.jpg',
        description: 'Bukaan jendela besar lantai-ke-plafon mengalirkan sinar matahari alami yang menyehatkan setiap pagi.',
        highlights: ['Floor-to-Ceiling Windows', 'Pencahayaan Alami Maksimal', 'Suasana Hotel Bintang Lima']
      },
      {
        id: 'alt2-p21',
        pageNumber: 21,
        title: 'Meja Kerja & Dressing Area Kamar Tidur Utama',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/minimalis_page_21.jpg',
        description: 'Sudut rias dan kerja yang terpadu dengan kabinet dinding atas dan cermin dinding lebar.',
        highlights: ['Dressing & Work Desk Nook', 'Lemari Gantung Kayu', 'Pencahayaan Lembut']
      },
      {
        id: 'alt2-p22',
        pageNumber: 22,
        title: 'Daybed Santai Kamar & Lemari Pakaian Hitam Elegan',
        roomCategory: 'Kamar Tidur & Kerja',
        imageSrc: '/assets/minimalis_page_22.jpg',
        description: 'Sofa daybed santai untuk membaca santai dengan lemari pakaian hitam matte berpegangan kuningan.',
        highlights: ['Built-in Daybed Sofa Nook', 'Lemari Pakaian Hitam Matte', 'Jendela Ventilasi Sudut']
      },
      {
        id: 'alt2-p23',
        pageNumber: 23,
        title: 'Ruang Laundry / Cuci & Jemur Dedicated di Lantai 2',
        roomCategory: 'Balkon & Servis',
        imageSrc: '/assets/minimalis_page_23.jpg',
        description: 'Area cuci pakaian terdedikasi dengan kabinet khusus mesin cuci front-load, rak detergen, dan jendela sirkulasi.',
        highlights: ['Dedicated Laundry Station', 'Kabinet Built-in Mesin Cuci', 'Jendela Ventilasi Udara Luar']
      }
    ]
  }
];

export const RESIDENCE_COLLECTION: ResidenceUnit[] = [
  {
    id: 'tipe-90-98-grand',
    name: 'Tipe 90/98 (The Grand Botanica)',
    subtitle: 'Hunian 2 Lantai Premium Blok A dengan Halaman Luas & Lebar Jalan ROW 8 Meter',
    badge: 'Kavling Utama Blok A',
    price: 1710000000,
    priceFormatted: 'Rp 1,71 Miliar',
    landSize: 98,
    buildingSize: 90,
    bedrooms: 3,
    bathrooms: 2,
    garages: 2,
    floors: 2,
    description:
      'Unit 2 lantai paling lapang di The Big Trees Residence Blok A. Memiliki lebar muka tanah lega dengan taman depan dan halaman belakang luas. Terhubung langsung ke jalan utama ROW 8 meter cor beton.',
    conceptNote:
      'Promo Istimewa: FREE DP UNIT sebesar Rp 243 Juta. Cukup bayar Booking Fee Rp 5 Juta langsung proses KPR Bunga Spesial 4.25% fixed.',
    features: [
      'FREE DP Unit Rp 243.000.000 disubsidi langsung oleh developer',
      'Suku Bunga Promo KPR 4.25% dengan cicilan mulai Rp 7,9 Juta/bulan',
      'Desain Modern Tropical 2 Lantai dengan Bukaan Jendela Lega & Sirkulasi Silang',
      'Carport Muat 2 Mobil & Taman Hijau Depan Belakang',
      'Plafon Ruang Tamu Tinggi & Selasar Keluarga Lantai 2',
      'Akses Langsung ke Boulevard ROW 8 Cor Beton Dekat Pos Jaga Utama'
    ],
    specifications: [
      {
        category: 'Struktur & Pondasi',
        details: [
          { label: 'Pondasi', value: 'Batu Kali & Cakar Ayam Beton Bertulang' },
          { label: 'Struktur', value: 'Beton Bertulang Standard SNI Tahan Gempa' },
          { label: 'Dinding', value: 'Bata Ringan Hebel Diplester, Diaci & Dicat Weatherproof' },
          { label: 'Rangka Atap', value: 'Baja Ringan Zincalume dengan Genteng Beton Flat Minimalis' }
        ]
      },
      {
        category: 'Finishing & Interior',
        details: [
          { label: 'Lantai Utama', value: 'Granit Tile 60x60 cm Polished Nano Anti-Gores' },
          { label: 'Lantai Kamar Mandi', value: 'Keramik 30x30 cm Anti-Slip & Dinding 30x60 cm' },
          { label: 'Kusen & Jendela', value: 'Kusen Aluminium Powder Coating Hitam & Kaca Tempered' },
          { label: 'Pintu', value: 'Pintu Utama Solid Engineering Wood Modern Finishing Duco' }
        ]
      },
      {
        category: 'Sanitair & Utilitas',
        details: [
          { label: 'Sanitair', value: 'Kloset Duduk TOTO/American Standard & Hand/Rain Shower' },
          { label: 'Daya Listrik', value: 'PLN 2.200 VA Instalasi Kabel Standar PLN' },
          { label: 'Sumber Air', value: 'Submersible Pump Sumur Bor Artesis dengan Toren & Filter' },
          { label: 'Saluran Pembuangan', value: 'Biofilter & Bak Penampungan Limbah Terpadu Resapan' }
        ]
      }
    ],
    floorPlans: [
      {
        level: 'Lantai 1',
        title: 'Level Living, Dining & Garden Oasis',
        description:
          'Tata ruang open-concept menyatukan ruang tamu luas, ruang makan, dapur bersih, 1 kamar tidur tamu/orang tua, kamar mandi, serta taman belakang asri.',
        rooms: [
          { name: 'Carport 2 Mobil', size: '5.0m × 4.8m' },
          { name: 'Taman Depan Asri', size: '3.0m × 2.0m' },
          { name: 'Living & Dining Room', size: '6.0m × 3.8m' },
          { name: 'Kamar Tidur 1 (Ground Floor)', size: '3.5m × 3.0m' },
          { name: 'Kamar Mandi 1', size: '2.0m × 1.6m' },
          { name: 'Dapur Bersih', size: '2.8m × 2.2m' },
          { name: 'Taman Belakang (Courtyard)', size: '4.5m × 2.5m' }
        ]
      },
      {
        level: 'Lantai 2',
        title: 'Level Master Suite & Private Balcony',
        description:
          'Lantai privat untuk keluarga dengan Kamar Tidur Utama berpemandangan balkon hijau pegunungan Bandung Selatan, 1 kamar tidur anak, kamar mandi kedua, dan selasar santai.',
        rooms: [
          { name: 'Kamar Tidur Utama (Master Bedroom)', size: '4.5m × 3.8m' },
          { name: 'Balkon Kaca & Kisi Kayu Tropis', size: '3.2m × 1.2m' },
          { name: 'Kamar Tidur Anak', size: '3.5m × 3.0m' },
          { name: 'Kamar Mandi 2 Lantai Atas', size: '2.0m × 1.8m' },
          { name: 'Selasar / Ruang Santai Keluarga', size: '3.2m × 2.4m' }
        ]
      }
    ],
    accentColor: '#15803d',
    image: '/assets/real/facade_front_night.jpg',
    gallery: [
      '/assets/real/facade_front_night.jpg',
      '/assets/real/living_room_tv.jpg',
      '/assets/real/bedroom_master.jpg',
      '/assets/real/courtyard_garden.jpg'
    ]
  },
  {
    id: 'tipe-90-84-pine',
    name: 'Tipe 90/84 - 90/88 (The Pine Villa)',
    subtitle: 'Hunian 2 Lantai Efisien Blok B Depan Menghadap Jalan ROW 7 Meter',
    badge: 'Favorit Keluarga Muda',
    price: 1570000000,
    priceFormatted: 'Rp 1,57 Miliar',
    landSize: 84,
    buildingSize: 90,
    bedrooms: 3,
    bathrooms: 2,
    garages: 2,
    floors: 2,
    description:
      'Kombinasi ideal antara luas bangunan 90 m² yang fungsional dengan luas tanah terjangkau. Terletak di Blok B yang tenang, berdampingan dengan area fasos fasum dan jalur air Cisalak yang sejuk.',
    conceptNote:
      'Promo FREE DP UNIT Rp 210 Juta - Rp 225 Juta. Angsuran KPR 4.25% hanya Rp 7,3 Juta/bulan untuk tenor 25 tahun.',
    features: [
      'FREE DP Unit Rp 210.000.000 - Rp 225.000.000',
      'Plafon KPR Rp 1.360.000.000 dengan angsuran mulai Rp 7.367.600/bln',
      '3 Kamar Tidur Nyaman untuk Keluarga Berkembang',
      'Row Jalan Lebar 7 Meter Cor Beton Bebas Berpapasan',
      'One Gate System & Pos Keamanan 24 Jam',
      'Dekat Area Hijau RTH dan Saluran Biofilter Ramah Lingkungan'
    ],
    specifications: [
      {
        category: 'Struktur & Pondasi',
        details: [
          { label: 'Pondasi', value: 'Batu Kali & Footplate Beton Bertulang' },
          { label: 'Dinding', value: 'Bata Ringan Diaci Halus & Cat Dulux/Mowilex' },
          { label: 'Plafon', value: 'Rangka Hollow Galvanis & Gypsum Board 9mm' },
          { label: 'Atap', value: 'Baja Ringan Anti Karat & Genteng Beton Warna' }
        ]
      },
      {
        category: 'Finishing & Lantai',
        details: [
          { label: 'Lantai Ruang Utama', value: 'Granite Tile 60x60 cm Glazed Polished' },
          { label: 'Kusen', value: 'Aluminium Powder Coating 3 Inchi' },
          { label: 'Sanitair', value: 'Kloset Duduk & Shower Set Standard SNI' },
          { label: 'Carport', value: 'Rabat Beton Aksen Paving Block & Batu Sikat' }
        ]
      },
      {
        category: 'Daya & Pasokan',
        details: [
          { label: 'Listrik', value: 'PLN 2.200 VA Prabayar' },
          { label: 'Air Bersih', value: 'Sumur Bor Dalam Air Pegunungan Jernih' },
          { label: 'Legalitas', value: 'SHM Pecah & PBG Siap Akad Bank' },
          { label: 'Drainase', value: 'Saluran Tertutup Bawah Tanah (Underground Drainage)' }
        ]
      }
    ],
    floorPlans: [
      {
        level: 'Lantai 1',
        title: 'Level Living & Dapur Terbuka',
        description:
          'Tata letak efisien memadukan carport, ruang keluarga, ruang makan, dapur, 1 kamar tidur, dan halaman sirkulasi udara di belakang.',
        rooms: [
          { name: 'Carport Mobil', size: '4.8m × 4.5m' },
          { name: 'Taman Depan', size: '2.5m × 1.5m' },
          { name: 'Ruang Keluarga & Tamu', size: '5.2m × 3.5m' },
          { name: 'Dapur & Meja Makan', size: '3.2m × 2.5m' },
          { name: 'Kamar Tidur Bawah', size: '3.2m × 3.0m' },
          { name: 'Kamar Mandi 1', size: '1.8m × 1.5m' },
          { name: 'Yard Belakang', size: '3.5m × 2.0m' }
        ]
      },
      {
        level: 'Lantai 2',
        title: 'Level Ruang Tidur Privat',
        description:
          'Dua kamar tidur berlantai granit dengan ventilasi alami dan view sejuk perbukitan Soreang.',
        rooms: [
          { name: 'Kamar Tidur Utama', size: '4.2m × 3.5m' },
          { name: 'Balkon Depan', size: '3.0m × 1.0m' },
          { name: 'Kamar Tidur Anak', size: '3.2m × 3.0m' },
          { name: 'Kamar Mandi 2', size: '1.8m × 1.6m' }
        ]
      }
    ],
    accentColor: '#16a34a',
    image: '/assets/real/row_houses_twilight.jpg',
    gallery: [
      '/assets/real/row_houses_twilight.jpg',
      '/assets/real/living_room_kitchen.jpg',
      '/assets/real/bedroom_vanity.jpg'
    ]
  },
  {
    id: 'tipe-90-72-cedar',
    name: 'Tipe 90/72 & 90/78 (The Cedar Suite)',
    subtitle: 'Hunian 2 Lantai Paling Terjangkau Blok C & B Belakang dengan Cicilan 6 Jutaan',
    badge: 'Best Value For Money',
    price: 1450000000,
    priceFormatted: 'Rp 1,45 Miliar',
    landSize: 72,
    buildingSize: 90,
    bedrooms: 3,
    bathrooms: 2,
    garages: 1,
    floors: 2,
    description:
      'Pilihan paling ekonomis dengan spesifikasi bangunan 2 lantai 90 m² penuh. Cocok untuk profesional muda dan keluarga yang mencari rumah 2 lantai siap huni di kawasan Bandung Selatan dengan cicilan KPR sangat ringan.',
    conceptNote:
      'Promo FREE DP UNIT Rp 200 Juta. Plafon KPR Rp 1,25 Miliar, angsuran 25 tahun hanya Rp 6.771.700 per bulan!',
    features: [
      'Harga Terbaik Mulai Rp 1.450.000.000',
      'FREE DP Unit Rp 200.000.000 Subsidi Pengembang',
      'Angsuran KPR Bunga 4.25% Hanya Rp 6,7 Jutaan/bulan',
      'Desain 2 Lantai Minimalis Elegan dengan 3 Kamar Tidur',
      'Booking Fee Hanya Rp 5 Juta (Refundable 100% jika KPR ditolak)',
      'Akses Mudah ke Jl. Raya Soreang - Banjaran & Gerbang Tol Soroja'
    ],
    specifications: [
      {
        category: 'Struktur Bangunan',
        details: [
          { label: 'Pondasi', value: 'Batu Kali & Beton Bertulang' },
          { label: 'Dinding', value: 'Bata Ringan Plester Aci Cat Eksterior Tahan Cuaca' },
          { label: 'Lantai', value: 'Granit Tile 60x60 cm' },
          { label: 'Atap', value: 'Baja Ringan & Genteng Beton' }
        ]
      },
      {
        category: 'Interior & Jendela',
        details: [
          { label: 'Pintu', value: 'Pintu Kayu Panel & Daun Pintu Fabrikasi' },
          { label: 'Jendela', value: 'Kaca Bening 5mm dengan Kusen Aluminium Hitam' },
          { label: 'Kamar Mandi', value: 'Kloset Duduk & Hand Shower' },
          { label: 'Dapur', value: 'Meja Dapur Keramik dengan Kitchen Sink Stainless Steel' }
        ]
      },
      {
        category: 'Fasilitas & Daya',
        details: [
          { label: 'Listrik', value: '2.200 VA Token Prabayar' },
          { label: 'Air', value: 'Artesis Bersih Siap Pakai' },
          { label: 'Carport', value: '1 Mobil + 1 Sepeda Motor' },
          { label: 'Sertifikat', value: 'SHM & Persetujuan Bangunan Gedung (PBG)' }
        ]
      }
    ],
    floorPlans: [
      {
        level: 'Lantai 1',
        title: 'Level Living & Dapur Kompak',
        description:
          'Tata ruang cerdas memaksimalkan sirkulasi udara dengan ruang santai dan kamar tidur di lantai dasar.',
        rooms: [
          { name: 'Carport', size: '4.5m × 3.5m' },
          { name: 'Ruang Tamu / Keluarga', size: '4.5m × 3.2m' },
          { name: 'Kamar Tidur Lantai 1', size: '3.0m × 3.0m' },
          { name: 'Dapur & Ruang Makan', size: '3.0m × 2.4m' },
          { name: 'Kamar Mandi', size: '1.8m × 1.5m' },
          { name: 'Taman Belakang', size: '3.0m × 1.5m' }
        ]
      },
      {
        level: 'Lantai 2',
        title: 'Level Kamar Tidur & Balkon',
        description: 'Dua kamar tidur dengan pencahayaan optimal dari jendela depan dan belakang.',
        rooms: [
          { name: 'Kamar Tidur Utama + Balkon', size: '3.8m × 3.2m' },
          { name: 'Kamar Tidur 3', size: '3.0m × 2.8m' },
          { name: 'Kamar Mandi Lantai 2', size: '1.8m × 1.5m' }
        ]
      }
    ],
    accentColor: '#10b981',
    image: '/assets/real/boulevard_twilight.jpg',
    gallery: [
      '/assets/real/boulevard_twilight.jpg',
      '/assets/real/bedroom_study.jpg',
      '/assets/real/living_room_high_angle.jpg',
      '/assets/real/aerial_drone.jpg'
    ]
  }
];

// Exact Lots from Official Site Plan & Price List (Calibrated to siteplan_fix_web.jpg)
export const ESTATE_LOTS: EstateLot[] = [
  // AREA RUKO KAVLING 112.5 (Menghadap Jl. Raya Soreang - Banjaran)
  {
    id: 'lot-ruko-01',
    code: 'RUKO 01',
    block: 'RUKO',
    lb: 110,
    lt: 112.5,
    harga: 1950000000,
    hargaFormatted: 'Rp 1.950.000.000',
    bookingFee: 10000000,
    freeDp: 280000000,
    plafon: 1670000000,
    angsuran10Th: 17109200,
    angsuran15Th: 12564200,
    angsuran20Th: 10342300,
    angsuran25Th: 9048100,
    status: 'Ready Stock',
    orientation: 'Menghadap Jl. Raya Soreang - Banjaran',
    posX: 56.6,
    posY: 33.5,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-ruko-02',
    code: 'RUKO 02',
    block: 'RUKO',
    lb: 110,
    lt: 112.5,
    harga: 1950000000,
    hargaFormatted: 'Rp 1.950.000.000',
    bookingFee: 10000000,
    freeDp: 280000000,
    plafon: 1670000000,
    angsuran10Th: 17109200,
    angsuran15Th: 12564200,
    angsuran20Th: 10342300,
    angsuran25Th: 9048100,
    status: 'Ready Stock',
    orientation: 'Menghadap Jl. Raya Soreang - Banjaran',
    posX: 61.2,
    posY: 34.0,
    image: '/assets/foto_fasad_a.jpg'
  },

  // BLOK A: ROW 8M (Sisi Kiri: A-01 s/d A-08) — LT 98, LB 90
  {
    id: 'lot-a01',
    code: 'A-01',
    block: 'A',
    lb: 90,
    lt: 98,
    harga: 1710000000,
    hargaFormatted: 'Rp 1.710.000.000',
    bookingFee: 5000000,
    freeDp: 243000000,
    plafon: 1467000000,
    angsuran10Th: 15027600,
    angsuran15Th: 11035900,
    angsuran20Th: 9084200,
    angsuran25Th: 7947300,
    status: 'Sudah Terjual',
    orientation: 'Menghadap ROW 8 (Timur)',
    posX: 58.0,
    posY: 41.5,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-a02',
    code: 'A-02',
    block: 'A',
    lb: 90,
    lt: 98,
    harga: 1710000000,
    hargaFormatted: 'Rp 1.710.000.000',
    bookingFee: 5000000,
    freeDp: 243000000,
    plafon: 1467000000,
    angsuran10Th: 15027600,
    angsuran15Th: 11035900,
    angsuran20Th: 9084200,
    angsuran25Th: 7947300,
    status: 'Sudah Terjual',
    orientation: 'Menghadap ROW 8 (Timur)',
    posX: 56.8,
    posY: 44.5,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-a03',
    code: 'A-03',
    block: 'A',
    lb: 90,
    lt: 98,
    harga: 1710000000,
    hargaFormatted: 'Rp 1.710.000.000',
    bookingFee: 5000000,
    freeDp: 243000000,
    plafon: 1467000000,
    angsuran10Th: 15027600,
    angsuran15Th: 11035900,
    angsuran20Th: 9084200,
    angsuran25Th: 7947300,
    status: 'Sudah Terjual',
    orientation: 'Menghadap ROW 8 (Timur)',
    posX: 55.6,
    posY: 47.6,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-a04',
    code: 'A-04',
    block: 'A',
    lb: 90,
    lt: 98,
    harga: 1710000000,
    hargaFormatted: 'Rp 1.710.000.000',
    bookingFee: 5000000,
    freeDp: 243000000,
    plafon: 1467000000,
    angsuran10Th: 15027600,
    angsuran15Th: 11035900,
    angsuran20Th: 9084200,
    angsuran25Th: 7947300,
    status: 'Sudah Terjual',
    orientation: 'Menghadap ROW 8 (Timur)',
    posX: 54.4,
    posY: 50.7,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-a05',
    code: 'A-05',
    block: 'A',
    lb: 90,
    lt: 98,
    harga: 1710000000,
    hargaFormatted: 'Rp 1.710.000.000',
    bookingFee: 5000000,
    freeDp: 243000000,
    plafon: 1467000000,
    angsuran10Th: 15027600,
    angsuran15Th: 11035900,
    angsuran20Th: 9084200,
    angsuran25Th: 7947300,
    status: 'Sudah Dihuni',
    orientation: 'Menghadap ROW 8 (Timur)',
    posX: 53.2,
    posY: 53.8,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-a06',
    code: 'A-06',
    block: 'A',
    lb: 90,
    lt: 98,
    harga: 1710000000,
    hargaFormatted: 'Rp 1.710.000.000',
    bookingFee: 5000000,
    freeDp: 243000000,
    plafon: 1467000000,
    angsuran10Th: 15027600,
    angsuran15Th: 11035900,
    angsuran20Th: 9084200,
    angsuran25Th: 7947300,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 8 (Timur)',
    posX: 52.0,
    posY: 56.9,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-a07',
    code: 'A-07',
    block: 'A',
    lb: 90,
    lt: 98,
    harga: 1710000000,
    hargaFormatted: 'Rp 1.710.000.000',
    bookingFee: 5000000,
    freeDp: 243000000,
    plafon: 1467000000,
    angsuran10Th: 15027600,
    angsuran15Th: 11035900,
    angsuran20Th: 9084200,
    angsuran25Th: 7947300,
    status: 'Sudah Terjual',
    orientation: 'Menghadap ROW 8 (Timur)',
    posX: 50.8,
    posY: 60.0,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-a08',
    code: 'A-08',
    block: 'A',
    lb: 90,
    lt: 98,
    harga: 1710000000,
    hargaFormatted: 'Rp 1.710.000.000',
    bookingFee: 5000000,
    freeDp: 243000000,
    plafon: 1467000000,
    angsuran10Th: 15027600,
    angsuran15Th: 11035900,
    angsuran20Th: 9084200,
    angsuran25Th: 7947300,
    status: 'Sudah Dihuni',
    orientation: 'Menghadap ROW 8 (Timur)',
    posX: 49.6,
    posY: 63.1,
    image: '/assets/foto_fasad_a.jpg'
  },

  // BLOK A: ROW 8M (Sisi Kanan: A-09 s/d A-15) — LT 84 - 91, LB 90
  {
    id: 'lot-a09',
    code: 'A-09',
    block: 'A',
    lb: 90,
    lt: 87,
    harga: 1599000000,
    hargaFormatted: 'Rp 1.599.000.000',
    bookingFee: 5000000,
    freeDp: 220800000,
    plafon: 1378200000,
    angsuran10Th: 14118000,
    angsuran15Th: 10368000,
    angsuran20Th: 8534400,
    angsuran25Th: 7465700,
    status: 'Booking',
    orientation: 'Menghadap ROW 8 (Barat)',
    posX: 68.2,
    posY: 42.0,
    image: '/assets/foto_fasad_b.jpg'
  },
  {
    id: 'lot-a10',
    code: 'A-10',
    block: 'A',
    lb: 90,
    lt: 84,
    harga: 1570000000,
    hargaFormatted: 'Rp 1.570.000.000',
    bookingFee: 5000000,
    freeDp: 215000000,
    plafon: 1355000000,
    angsuran10Th: 13880500,
    angsuran15Th: 10193400,
    angsuran20Th: 8390700,
    angsuran25Th: 7340000,
    status: 'Sudah Terjual',
    orientation: 'Menghadap ROW 8 (Barat)',
    posX: 67.5,
    posY: 44.6,
    image: '/assets/foto_fasad_b.jpg'
  },
  {
    id: 'lot-a11',
    code: 'A-11',
    block: 'A',
    lb: 90,
    lt: 84,
    harga: 1570000000,
    hargaFormatted: 'Rp 1.570.000.000',
    bookingFee: 5000000,
    freeDp: 215000000,
    plafon: 1355000000,
    angsuran10Th: 13880500,
    angsuran15Th: 10193400,
    angsuran20Th: 8390700,
    angsuran25Th: 7340000,
    status: 'Booking',
    orientation: 'Menghadap ROW 8 (Barat)',
    posX: 66.8,
    posY: 47.2,
    image: '/assets/foto_fasad_b.jpg'
  },
  {
    id: 'lot-a12',
    code: 'A-12',
    block: 'A',
    lb: 90,
    lt: 84,
    harga: 1570000000,
    hargaFormatted: 'Rp 1.570.000.000',
    bookingFee: 5000000,
    freeDp: 215000000,
    plafon: 1355000000,
    angsuran10Th: 13880500,
    angsuran15Th: 10193400,
    angsuran20Th: 8390700,
    angsuran25Th: 7340000,
    status: 'Booking',
    orientation: 'Menghadap ROW 8 (Barat)',
    posX: 66.0,
    posY: 49.8,
    image: '/assets/foto_fasad_b.jpg'
  },
  {
    id: 'lot-a13',
    code: 'A-13',
    block: 'A',
    lb: 90,
    lt: 84,
    harga: 1570000000,
    hargaFormatted: 'Rp 1.570.000.000',
    bookingFee: 5000000,
    freeDp: 215000000,
    plafon: 1355000000,
    angsuran10Th: 13880500,
    angsuran15Th: 10193400,
    angsuran20Th: 8390700,
    angsuran25Th: 7340000,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 8 (Barat)',
    posX: 65.2,
    posY: 52.6,
    image: '/assets/foto_fasad_b.jpg'
  },
  {
    id: 'lot-a14',
    code: 'A-14',
    block: 'A',
    lb: 90,
    lt: 84,
    harga: 1570000000,
    hargaFormatted: 'Rp 1.570.000.000',
    bookingFee: 5000000,
    freeDp: 215000000,
    plafon: 1355000000,
    angsuran10Th: 13880500,
    angsuran15Th: 10193400,
    angsuran20Th: 8390700,
    angsuran25Th: 7340000,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 8 (Barat)',
    posX: 64.5,
    posY: 55.4,
    image: '/assets/foto_fasad_b.jpg'
  },
  {
    id: 'lot-a15',
    code: 'A-15',
    block: 'A',
    lb: 90,
    lt: 91,
    harga: 1639000000,
    hargaFormatted: 'Rp 1.639.000.000',
    bookingFee: 5000000,
    freeDp: 228800000,
    plafon: 1410200000,
    angsuran10Th: 14445800,
    angsuran15Th: 10608700,
    angsuran20Th: 8732600,
    angsuran25Th: 7639100,
    status: 'Sudah Terjual',
    orientation: 'Menghadap ROW 8 (Barat)',
    posX: 63.6,
    posY: 58.0,
    image: '/assets/foto_fasad_b.jpg'
  },

  // BLOK B: ROW 7M (Sisi Atas: B-01 s/d B-06) — LT 84 - 88, LB 90
  {
    id: 'lot-b01',
    code: 'B-01',
    block: 'B',
    lb: 90,
    lt: 88,
    harga: 1609000000,
    hargaFormatted: 'Rp 1.609.000.000',
    bookingFee: 5000000,
    freeDp: 222800000,
    plafon: 1386200000,
    angsuran10Th: 14199900,
    angsuran15Th: 10428100,
    angsuran20Th: 8583900,
    angsuran25Th: 7509100,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 7 (Selatan)',
    posX: 44.0,
    posY: 62.4,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-b02',
    code: 'B-02',
    block: 'B',
    lb: 90,
    lt: 84,
    harga: 1570000000,
    hargaFormatted: 'Rp 1.570.000.000',
    bookingFee: 5000000,
    freeDp: 215000000,
    plafon: 1355000000,
    angsuran10Th: 13880500,
    angsuran15Th: 10193400,
    angsuran20Th: 8390700,
    angsuran25Th: 7340000,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 7 (Selatan)',
    posX: 40.5,
    posY: 61.9,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-b03',
    code: 'B-03',
    block: 'B',
    lb: 90,
    lt: 84,
    harga: 1570000000,
    hargaFormatted: 'Rp 1.570.000.000',
    bookingFee: 5000000,
    freeDp: 215000000,
    plafon: 1355000000,
    angsuran10Th: 13880500,
    angsuran15Th: 10193400,
    angsuran20Th: 8390700,
    angsuran25Th: 7340000,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 7 (Selatan)',
    posX: 36.8,
    posY: 61.4,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-b04',
    code: 'B-04',
    block: 'B',
    lb: 90,
    lt: 84,
    harga: 1570000000,
    hargaFormatted: 'Rp 1.570.000.000',
    bookingFee: 5000000,
    freeDp: 215000000,
    plafon: 1355000000,
    angsuran10Th: 13880500,
    angsuran15Th: 10193400,
    angsuran20Th: 8390700,
    angsuran25Th: 7340000,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 7 (Selatan)',
    posX: 33.2,
    posY: 60.9,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-b05',
    code: 'B-05',
    block: 'B',
    lb: 90,
    lt: 84,
    harga: 1570000000,
    hargaFormatted: 'Rp 1.570.000.000',
    bookingFee: 5000000,
    freeDp: 215000000,
    plafon: 1355000000,
    angsuran10Th: 13880500,
    angsuran15Th: 10193400,
    angsuran20Th: 8390700,
    angsuran25Th: 7340000,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 7 (Selatan)',
    posX: 29.0,
    posY: 60.4,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-b06',
    code: 'B-06',
    block: 'B',
    lb: 90,
    lt: 88,
    harga: 1609000000,
    hargaFormatted: 'Rp 1.609.000.000',
    bookingFee: 5000000,
    freeDp: 222800000,
    plafon: 1386200000,
    angsuran10Th: 14199900,
    angsuran15Th: 10428100,
    angsuran20Th: 8583900,
    angsuran25Th: 7509100,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 7 (Hook)',
    posX: 25.2,
    posY: 59.9,
    image: '/assets/foto_fasad_a.jpg'
  },

  // BLOK B: ROW 7M (Sisi Bawah: B-07 s/d B-13) — LT 78 - 92, LB 90
  {
    id: 'lot-b07',
    code: 'B-07',
    block: 'B',
    lb: 90,
    lt: 92,
    harga: 1650000000,
    hargaFormatted: 'Rp 1.650.000.000',
    bookingFee: 5000000,
    freeDp: 231000000,
    plafon: 1419000000,
    angsuran10Th: 14535900,
    angsuran15Th: 10674900,
    angsuran20Th: 8787100,
    angsuran25Th: 7686800,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 7 (Utara)',
    posX: 28.2,
    posY: 65.5,
    image: '/assets/foto_fasad_b.jpg'
  },
  {
    id: 'lot-b08',
    code: 'B-08',
    block: 'B',
    lb: 90,
    lt: 78,
    harga: 1510000000,
    hargaFormatted: 'Rp 1.510.000.000',
    bookingFee: 5000000,
    freeDp: 203000000,
    plafon: 1307000000,
    angsuran10Th: 13388800,
    angsuran15Th: 9832300,
    angsuran20Th: 8093500,
    angsuran25Th: 7079900,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 7 (Utara)',
    posX: 32.5,
    posY: 66.2,
    image: '/assets/foto_fasad_b.jpg'
  },
  {
    id: 'lot-b09',
    code: 'B-09',
    block: 'B',
    lb: 90,
    lt: 78,
    harga: 1510000000,
    hargaFormatted: 'Rp 1.510.000.000',
    bookingFee: 5000000,
    freeDp: 203000000,
    plafon: 1307000000,
    angsuran10Th: 13388800,
    angsuran15Th: 9832300,
    angsuran20Th: 8093500,
    angsuran25Th: 7079900,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 7 (Utara)',
    posX: 36.5,
    posY: 66.8,
    image: '/assets/foto_fasad_b.jpg'
  },
  {
    id: 'lot-b10',
    code: 'B-10',
    block: 'B',
    lb: 90,
    lt: 78,
    harga: 1510000000,
    hargaFormatted: 'Rp 1.510.000.000',
    bookingFee: 5000000,
    freeDp: 203000000,
    plafon: 1307000000,
    angsuran10Th: 13388800,
    angsuran15Th: 9832300,
    angsuran20Th: 8093500,
    angsuran25Th: 7079900,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 7 (Utara)',
    posX: 40.5,
    posY: 67.4,
    image: '/assets/foto_fasad_b.jpg'
  },
  {
    id: 'lot-b11',
    code: 'B-11',
    block: 'B',
    lb: 90,
    lt: 78,
    harga: 1510000000,
    hargaFormatted: 'Rp 1.510.000.000',
    bookingFee: 5000000,
    freeDp: 203000000,
    plafon: 1307000000,
    angsuran10Th: 13388800,
    angsuran15Th: 9832300,
    angsuran20Th: 8093500,
    angsuran25Th: 7079900,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 7 (Utara)',
    posX: 44.4,
    posY: 67.9,
    image: '/assets/foto_fasad_b.jpg'
  },
  {
    id: 'lot-b12',
    code: 'B-12',
    block: 'B',
    lb: 90,
    lt: 78,
    harga: 1510000000,
    hargaFormatted: 'Rp 1.510.000.000',
    bookingFee: 5000000,
    freeDp: 203000000,
    plafon: 1307000000,
    angsuran10Th: 13388800,
    angsuran15Th: 9832300,
    angsuran20Th: 8093500,
    angsuran25Th: 7079900,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 7 (Utara)',
    posX: 47.8,
    posY: 68.4,
    image: '/assets/foto_fasad_b.jpg'
  },
  {
    id: 'lot-b13',
    code: 'B-13',
    block: 'B',
    lb: 90,
    lt: 91,
    harga: 1639000000,
    hargaFormatted: 'Rp 1.639.000.000',
    bookingFee: 5000000,
    freeDp: 228800000,
    plafon: 1410200000,
    angsuran10Th: 14445800,
    angsuran15Th: 10608700,
    angsuran20Th: 8732600,
    angsuran25Th: 7639100,
    status: 'Sudah Dihuni',
    orientation: 'Menghadap ROW 7 (Hook)',
    posX: 51.5,
    posY: 68.9,
    image: '/assets/foto_fasad_b.jpg'
  },

  // BLOK C: ROW 6M (C-01 s/d C-08) — LT 72, LB 90
  {
    id: 'lot-c01',
    code: 'C-01',
    block: 'C',
    lb: 90,
    lt: 72,
    harga: 1450000000,
    hargaFormatted: 'Rp 1.450.000.000',
    bookingFee: 5000000,
    freeDp: 191000000,
    plafon: 1259000000,
    angsuran10Th: 12897100,
    angsuran15Th: 9471300,
    angsuran20Th: 7796200,
    angsuran25Th: 6819800,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 6 (Selatan)',
    posX: 25.5,
    posY: 74.8,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-c02',
    code: 'C-02',
    block: 'C',
    lb: 90,
    lt: 72,
    harga: 1450000000,
    hargaFormatted: 'Rp 1.450.000.000',
    bookingFee: 5000000,
    freeDp: 191000000,
    plafon: 1259000000,
    angsuran10Th: 12897100,
    angsuran15Th: 9471300,
    angsuran20Th: 7796200,
    angsuran25Th: 6819800,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 6 (Selatan)',
    posX: 29.8,
    posY: 75.4,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-c03',
    code: 'C-03',
    block: 'C',
    lb: 90,
    lt: 72,
    harga: 1450000000,
    hargaFormatted: 'Rp 1.450.000.000',
    bookingFee: 5000000,
    freeDp: 191000000,
    plafon: 1259000000,
    angsuran10Th: 12897100,
    angsuran15Th: 9471300,
    angsuran20Th: 7796200,
    angsuran25Th: 6819800,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 6 (Selatan)',
    posX: 33.5,
    posY: 76.0,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-c04',
    code: 'C-04',
    block: 'C',
    lb: 90,
    lt: 72,
    harga: 1450000000,
    hargaFormatted: 'Rp 1.450.000.000',
    bookingFee: 5000000,
    freeDp: 191000000,
    plafon: 1259000000,
    angsuran10Th: 12897100,
    angsuran15Th: 9471300,
    angsuran20Th: 7796200,
    angsuran25Th: 6819800,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 6 (Selatan)',
    posX: 38.6,
    posY: 76.8,
    image: '/assets/foto_fasad_a.jpg'
  },
  {
    id: 'lot-c05',
    code: 'C-05',
    block: 'C',
    lb: 90,
    lt: 72,
    harga: 1450000000,
    hargaFormatted: 'Rp 1.450.000.000',
    bookingFee: 5000000,
    freeDp: 191000000,
    plafon: 1259000000,
    angsuran10Th: 12897100,
    angsuran15Th: 9471300,
    angsuran20Th: 7796200,
    angsuran25Th: 6819800,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 6 (Utara)',
    posX: 36.0,
    posY: 81.8,
    image: '/assets/foto_fasad_b.jpg'
  },
  {
    id: 'lot-c06',
    code: 'C-06',
    block: 'C',
    lb: 90,
    lt: 72,
    harga: 1450000000,
    hargaFormatted: 'Rp 1.450.000.000',
    bookingFee: 5000000,
    freeDp: 191000000,
    plafon: 1259000000,
    angsuran10Th: 12897100,
    angsuran15Th: 9471300,
    angsuran20Th: 7796200,
    angsuran25Th: 6819800,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 6 (Utara)',
    posX: 32.0,
    posY: 81.1,
    image: '/assets/foto_fasad_b.jpg'
  },
  {
    id: 'lot-c07',
    code: 'C-07',
    block: 'C',
    lb: 90,
    lt: 72,
    harga: 1450000000,
    hargaFormatted: 'Rp 1.450.000.000',
    bookingFee: 5000000,
    freeDp: 191000000,
    plafon: 1259000000,
    angsuran10Th: 12897100,
    angsuran15Th: 9471300,
    angsuran20Th: 7796200,
    angsuran25Th: 6819800,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 6 (Utara)',
    posX: 28.6,
    posY: 80.5,
    image: '/assets/foto_fasad_b.jpg'
  },
  {
    id: 'lot-c08',
    code: 'C-08',
    block: 'C',
    lb: 90,
    lt: 72,
    harga: 1450000000,
    hargaFormatted: 'Rp 1.450.000.000',
    bookingFee: 5000000,
    freeDp: 191000000,
    plafon: 1259000000,
    angsuran10Th: 12897100,
    angsuran15Th: 9471300,
    angsuran20Th: 7796200,
    angsuran25Th: 6819800,
    status: 'Ready Stock',
    orientation: 'Menghadap ROW 6 (Utara)',
    posX: 25.0,
    posY: 80.0,
    image: '/assets/foto_fasad_b.jpg'
  }
];

export const CONNECTIVITY_HIGHLIGHTS = [
  {
    category: 'Akses Tol & Transportasi Utama',
    items: [
      { name: 'Jl. Raya Soreang - Banjaran (Akses Utama Kawasan)', distance: '0 Meter', time: 'Akses Langsung Gerbang' },
      { name: 'Gerbang Tol Soreang (Tol Soroja / Soreang - Pasir Koja)', distance: '4.8 km', time: '8 Menit' },
      { name: 'Stasiun Kereta Api Cicalengka / Kopo Arterial', distance: '14.5 km', time: '25 Menit' },
      { name: 'Bandara Husein Sastranegara / Stasiun KCIC Whoosh via Tol', distance: '22.0 km', time: '35 Menit' }
    ]
  },
  {
    category: 'Fasilitas Publik & Pemerintahan Kabupaten Bandung',
    items: [
      { name: 'Komplek Perkantoran Pemkab Bandung Soreang', distance: '4.5 km', time: '8 Menit' },
      { name: 'RSUD Otto Iskandardinata (RSUD Otista Soreang Terbesar)', distance: '3.9 km', time: '7 Menit' },
      { name: 'Stadion Si Jalak Harupat (Standar FIFA Internasional)', distance: '7.8 km', time: '13 Menit' },
      { name: 'Alun-Alun Soreang & Masjid Agung Soreang', distance: '4.2 km', time: '8 Menit' }
    ]
  },
  {
    category: 'Pusat Perbelanjaan & Wisata Alam Pegunungan',
    items: [
      { name: 'Pusat Niaga & Pasar Modern Banjaran', distance: '2.8 km', time: '5 Menit' },
      { name: 'Transmart Buah Batu & Miko Mall Kopo via Tol Soroja', distance: '16.0 km', time: '20 Menit' },
      { name: 'Kawasan Wisata Ciwidey (Kawah Putih, Glamping Lakeside)', distance: '28.0 km', time: '40 Menit' },
      { name: 'Ranca Upas & Kebun Teh Rancabali', distance: '30.0 km', time: '45 Menit' }
    ]
  }
];

export interface PartnerBank {
  id: 'btn' | 'bsn' | 'dki' | 'bri' | 'mandiri' | 'bni';
  code: string;
  name: string;
  fullName: string;
  program: string;
  scheme: 'Konvensional' | 'Syariah' | 'Konvensional & Syariah';
  defaultRate: number;
  rateOptions: number[];
  maxTenor: number;
  accentHex: string;
  highlight: string;
}

export const PARTNER_BANKS: PartnerBank[] = [
  {
    id: 'btn',
    code: 'BTN',
    name: 'Bank BTN',
    fullName: 'PT Bank Tabungan Negara (Persero) Tbk',
    program: 'KPR BTN Platinum',
    scheme: 'Konvensional',
    defaultRate: 4.25,
    rateOptions: [3.99, 4.25, 5.25, 6.75, 8.5],
    maxTenor: 25,
    accentHex: '#00529B',
    highlight: 'Spesialis pembiayaan perumahan dengan tenor panjang hingga 25 tahun'
  },
  {
    id: 'bsn',
    code: 'BSN',
    name: 'Bank BSN',
    fullName: 'Bank Syariah Nasional',
    program: 'KPR Syariah Bebas Riba',
    scheme: 'Syariah',
    defaultRate: 4.5,
    rateOptions: [4.25, 4.5, 5.5, 6.75, 8.25],
    maxTenor: 20,
    accentHex: '#047857',
    highlight: 'Pembiayaan akad syariah dengan margin setara transparan dan cicilan tenang'
  },
  {
    id: 'dki',
    code: 'DKI',
    name: 'Bank DKI',
    fullName: 'PT Bank DKI · Griya Monas',
    program: 'KPR Griya Monas',
    scheme: 'Konvensional & Syariah',
    defaultRate: 4.75,
    rateOptions: [4.5, 4.75, 5.75, 7.0, 8.75],
    maxTenor: 20,
    accentHex: '#B91C1C',
    highlight: 'Proses persetujuan cepat untuk karyawan, ASN, dan profesional dengan opsi syariah'
  },
  {
    id: 'bri',
    code: 'BRI',
    name: 'Bank BRI',
    fullName: 'PT Bank Rakyat Indonesia (Persero) Tbk',
    program: 'KPR BRI Promo Fix',
    scheme: 'Konvensional',
    defaultRate: 3.99,
    rateOptions: [3.99, 4.5, 5.5, 6.95, 8.75],
    maxTenor: 25,
    accentHex: '#00529C',
    highlight: 'Suku bunga promo kompetitif mulai 3.99% fixed dengan jaringan cabang terluas'
  },
  {
    id: 'mandiri',
    code: 'BMRI',
    name: 'Bank Mandiri',
    fullName: 'PT Bank Mandiri (Persero) Tbk',
    program: 'Mandiri KPR Spesial',
    scheme: 'Konvensional',
    defaultRate: 4.25,
    rateOptions: [3.88, 4.25, 5.25, 6.75, 8.5],
    maxTenor: 25,
    accentHex: '#003D79',
    highlight: 'Program promo bunga fixed berjenjang dengan persetujuan cepat nasabah payroll'
  },
  {
    id: 'bni',
    code: 'BNI',
    name: 'Bank BNI',
    fullName: 'PT Bank Negara Indonesia (Persero) Tbk',
    program: 'BNI Griya Fleksibel',
    scheme: 'Konvensional',
    defaultRate: 4.5,
    rateOptions: [4.25, 4.5, 5.5, 6.85, 8.75],
    maxTenor: 25,
    accentHex: '#006677',
    highlight: 'Plafon pembiayaan fleksibel hingga 25 tahun dengan pilihan suku bunga fixed & berjenjang'
  }
];

export const TERMS_CONDITIONS = [
  'Booking Fee sebesar Rp 5.000.000 tidak termasuk ke dalam harga jual',
  'Jika permohonan KPR tidak disetujui Bank, maka Booking Fee KEMBALI 100%',
  'Jika pemohon mengundurkan diri oleh sebab apapun, maka uang yang sudah masuk dianggap hangus',
  'Persyaratan berkas permohonan KPR diserahkan paling lambat 1 minggu setelah membayar booking fee',
  'Pemohon wajib menambah uang muka apabila terjadi penurunan nilai plafon KPR dari pihak perbankan',
  'Uang Muka wajib dibayarkan/dilunasi maksimal 1 hari sebelum proses akad kredit di bank',
  'Suku bunga/margin KPR serta promo bank rekanan (BTN, BSN, Bank DKI, BRI, Mandiri, BNI) mengikuti ketentuan masing-masing bank saat akad kredit'
];
