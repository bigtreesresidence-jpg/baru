export type ArticleCategory =
  | 'Plus Minus Properti'
  | 'Beli Sekarang'
  | 'Untung Rugi KPR'
  | 'Panduan & Legalitas';

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'Plus Minus Properti',
  'Beli Sekarang',
  'Untung Rugi KPR',
  'Panduan & Legalitas',
];

export interface PropertyArticle {
  id: string;
  title: string;
  category: ArticleCategory;
  summary: string;
  content: string;
  pros: string[];
  cons: string[];
  coverImage: string;
  readTime: string;
  publishedDate: string;
  orderIndex: number;
  published: boolean;
  isCustom?: boolean;
  fromFirestore?: boolean;
}

export interface CoverImageOption {
  label: string;
  url: string;
}

export const ARTICLE_COVER_OPTIONS: CoverImageOption[] = [
  { label: 'Boulevard Utama Sore Hari', url: '/assets/real/boulevard_twilight.jpg' },
  { label: 'Gerbang Utama Cluster', url: '/assets/real/gate_entrance.jpg' },
  { label: 'Fasad Rumah 2 Lantai', url: '/assets/real/facade_front_night.jpg' },
  { label: 'Ruang Keluarga Modern', url: '/assets/real/living_room_tv.jpg' },
  { label: 'Ruang Makan & Dapur Terbuka', url: '/assets/real/living_room_kitchen.jpg' },
  { label: 'Taman Courtyard Asri', url: '/assets/real/courtyard_garden.jpg' },
  { label: 'Kamar Tidur Utama', url: '/assets/real/bedroom_master.jpg' },
  { label: 'Interior Kamar & Vanity', url: '/assets/real/bedroom_vanity.jpg' },
  { label: 'Deretan Rumah Cluster Sore', url: '/assets/real/row_houses_twilight.jpg' },
  { label: 'Suasana Malam Cluster', url: '/assets/real/row_houses_night.jpg' },
  { label: 'Living Room High Ceiling', url: '/assets/real/living_room_high_angle.jpg' },
];

export const DEFAULT_PROPERTY_ARTICLES: PropertyArticle[] = [
  // =========================================================================
  // KATEGORI 1: PLUS MINUS PROPERTI (5 ARTIKEL)
  // =========================================================================
  {
    id: 'artikel-01',
    title: 'Plus Minus Investasi Rumah Tapak di Bandung Selatan vs Apartemen untuk Jangka Panjang',
    category: 'Plus Minus Properti',
    summary:
      'Membandingkan secara objektif keunggulan dan kekurangan memiliki rumah tapak (landed house) dibanding apartemen dari sisi kenaikan nilai tanah, biaya rutin, hingga fleksibilitas renovasi.',
    content: `Bagi keluarga muda maupun investor yang mencari hunian di kawasan penyangga Kota Bandung seperti Soreang dan Banjaran, dilema paling klasik adalah memilih antara rumah tapak (landed house) atau apartemen. Keduanya sama-sama properti, namun memiliki karakter pertumbuhan aset dan biaya kepemilikan yang sangat berbeda dalam jangka 5 hingga 15 tahun ke depan.

Keunggulan paling mendasar dari rumah tapak adalah kepemilikan atas tanah dengan status Sertifikat Hak Milik (SHM). Di kawasan berkembang seperti koridor Soreang–Banjaran yang terkoneksi langsung dengan Tol Soroja, pasokan lahan datar siap bangun semakin terbatas setiap tahunnya. Karena tanah tidak bisa diproduksi ulang, harga rumah tapak cenderung mengalami capital gain yang stabil dan tahan terhadap inflasi.

Selain itu, rumah tapak menawarkan keleluasaan renovasi. Ketika jumlah anggota keluarga bertambah, pemilik bisa menambah kamar, memperluas dapur, atau memanfaatkan area taman belakang tanpa prosedur izin pengelola gedung yang rumit. Privasi juga jauh lebih terjaga karena tidak berbagi dinding lorong atau lift dengan ratusan penghuni lain.

Namun, rumah tapak juga memiliki sisi minus yang patut diperhitungkan sejak awal. Biaya perawatan eksterior seperti pengecatan ulang fasad, perbaikan atap, dan pemeliharaan taman sepenuhnya menjadi tanggung jawab pemilik. Harga awal rumah tapak di lokasi strategis juga umumnya lebih tinggi dibanding apartemen tipe studio, serta membutuhkan waktu tempuh sedikit lebih lama jika kantor berada tepat di pusat kota.

Kesimpulannya, jika target Anda adalah hunian keluarga jangka panjang sekaligus warisan aset yang nilainya terus naik bersama kelangkaan tanah, rumah tapak di cluster bebas banjir adalah pilihan paling rasional.`,
    pros: [
      'Kepemilikan tanah penuh (SHM) dengan potensi kenaikan harga (capital gain) jangka panjang yang solid.',
      'Bebas melakukan renovasi, perluasan bangunan, dan penataan taman sesuai kebutuhan keluarga.',
      'Iuran pengelolaan lingkungan (IPL) bulanan umumnya jauh lebih ringan dibanding service charge apartemen.',
      'Lebih nyaman dan lega untuk tumbuh kembang anak serta privasi keluarga.',
    ],
    cons: [
      'Perawatan atap, cat dinding luar, dan area taman ditanggung sendiri oleh pemilik rumah.',
      'Harga awal pembelian lebih tinggi dibanding apartemen tipe studio atau 1 kamar tidur.',
      'Likuiditas jual kembali butuh waktu lebih sabar dibanding aset finansial seperti saham atau emas.',
    ],
    coverImage: '/assets/real/boulevard_twilight.jpg',
    readTime: '5 menit baca',
    publishedDate: 'Mei 2025',
    orderIndex: 1,
    published: true,
  },
  {
    id: 'artikel-02',
    title: 'Kelebihan dan Kekurangan Tinggal di Rumah Cluster One-Gate System',
    category: 'Plus Minus Properti',
    summary:
      'Mengapa perumahan berkonsep cluster satu gerbang semakin diminati keluarga urban? Simak sisi positif keamanan hingga aturan tata tertib yang perlu Anda ketahui.',
    content: `Konsep hunian cluster dengan sistem satu pintu (one-gate system) kini menjadi standar utama perumahan modern kelas menengah atas. Di kawasan Bandung Raya dan sekitarnya, sistem ini dirancang untuk menjawab dua kebutuhan paling mendasar masyarakat urban: rasa aman dan ketenangan lingkungan.

Dengan hanya satu akses keluar-masuk yang dijaga petugas keamanan 24 jam serta pantauan CCTV, lalu lintas kendaraan yang melintas di dalam perumahan hanya berasal dari penghuni dan tamu yang terdaftar. Jalan boulevard di depan rumah tidak dijadikan jalan pintas umum, sehingga anak-anak dapat bersepeda atau bermain di sore hari dengan risiko lalu lintas yang sangat minim.

Dari sisi estetika, cluster modern umumnya menerapkan desain fasad yang seragam dan harmonis, kabel listrik bawah tanah (underground utilities), serta saluran drainase tertutup. Faktor kerapian kawasan ini secara langsung menjaga harga jual kembali (resale value) tetap tinggi karena lingkungan terlihat terawat meski usia perumahan sudah di atas 10 tahun.

Di sisi lain, tinggal di cluster juga memiliki beberapa kekurangan atau batasan. Pertama, penghuni wajib membayar Iuran Pengelolaan Lingkungan (IPL) bulanan untuk membiayai keamanan 24 jam, kebersihan sampah, dan perawatan taman boulevard. Kedua, renovasi bagian depan (fasad) rumah biasanya dibatasi oleh aturan developer atau paguyuban agar keseragaman estetika kawasan tetap terjaga.

Bagi keluarga yang menghargai keamanan ekstra, lingkungan rapi, dan tetangga dengan profil sosial yang nyaman, manfaat cluster jauh melampaui aturan tata tertib yang menyertainya.`,
    pros: [
      'Keamanan terpadu 24 jam dengan one-gate system, kartu akses, dan pantauan CCTV lingkungan.',
      'Lingkungan tenang, bebas lalu lintas umum, dan aman untuk aktivitas anak-anak.',
      'Utilitas rapi dan estetika kawasan terjaga sehingga mendongkrak nilai jual kembali rumah.',
    ],
    cons: [
      'Ada kewajiban membayar IPL bulanan untuk biaya sekuriti, kebersihan, dan perawatan fasilitas umum.',
      'Aturan renovasi fasad depan cukup ketat agar keseragaman arsitektur cluster tetap terjaga.',
      'Tamu dan kurir wajib melapor di pos keamanan sehingga proses masuk butuh verifikasi singkat.',
    ],
    coverImage: '/assets/real/gate_entrance.jpg',
    readTime: '4 menit baca',
    publishedDate: 'Mei 2025',
    orderIndex: 2,
    published: true,
  },
  {
    id: 'artikel-03',
    title: 'Properti vs Emas & Saham: Plus Minus Menempatkan Dana di Aset Rumah',
    category: 'Plus Minus Properti',
    summary:
      'Setiap instrumen kekayaan memiliki peran berbeda. Kenali kekuatan dan kelemahan properti dibanding emas dan saham sebelum mengambil keputusan finansial.',
    content: `Banyak perencana keuangan menyarankan diversifikasi aset, dan properti hampir selalu menempati porsi terbesar dalam kekayaan bersih keluarga yang mapan. Namun sebelum mengalokasikan dana ke rumah, sangat penting memahami plus minus properti dibanding instrumen likuid seperti emas, deposito, atau saham.

Keunggulan paling unik dari properti adalah fungsi ganda (dual utility). Emas dan saham tidak bisa Anda tinggali bersama keluarga, sedangkan rumah sekaligus menjadi tempat tinggal yang menghemat biaya kontrakan bulanan sekaligus aset yang bertumbuh nilainya. Selain itu, properti dapat dibeli menggunakan daya ungkit (leverage) melalui KPR perbankan dengan modal awal relatif kecil, sementara nilainya naik dihitung dari harga total properti.

Properti juga memiliki volatilitas psikologis yang rendah. Anda tidak perlu panik memantau grafik harga setiap jam seperti di pasar saham, karena nilai tanah dan bangunan di kawasan berkembang seperti koridor Soreang–Banjaran cenderung bergerak stabil dan defensif terhadap inflasi jangka panjang.

Sebaliknya, kelemahan utama properti adalah sifatnya yang tidak likuid (low liquidity). Anda tidak bisa menjual sebagian kecil rumah—misalnya hanya ruang tamunya—saat butuh dana darurat dalam hitungan hari. Selain itu, biaya transaksi jual-beli properti (BPHTB, AJB, notaris, PPh) jauh lebih besar dibanding biaya transaksi saham atau emas.

Oleh sebab itu, strategi terbaik adalah tetap menyiapkan dana darurat likuid minimal 6 bulan pengeluaran sebelum membeli properti, sehingga aset rumah Anda bisa bertumbuh tenang dalam jangka panjang.`,
    pros: [
      'Memiliki fungsi ganda: bisa langsung dihuni keluarga atau disewakan untuk arus kas pasif.',
      'Bisa dibeli dengan leverage KPR sehingga aset bernilai miliaran dapat dimiliki dengan DP terjangkau.',
      'Stabil terhadap fluktuasi harian dan terbukti menjadi pelindung nilai (hedging) inflasi jangka panjang.',
    ],
    cons: [
      'Likuiditas rendah: menjual rumah di harga pasar optimal umumnya membutuhkan waktu 3–12 bulan.',
      'Memerlukan biaya transaksi (pajak & notaris) serta biaya pemeliharaan berkala.',
      'Tidak bisa dicairkan sebagian kecil ketika membutuhkan dana tunai mendadak.',
    ],
    coverImage: '/assets/real/facade_front_night.jpg',
    readTime: '6 menit baca',
    publishedDate: 'Mei 2025',
    orderIndex: 3,
    published: true,
  },
  {
    id: 'artikel-04',
    title: 'Plus Minus Beli Rumah 2 Lantai Dibanding Rumah 1 Lantai untuk Keluarga Muda',
    category: 'Plus Minus Properti',
    summary:
      'Apakah rumah 2 lantai lebih hemat lahan dan lebih prestisius, atau justru melelahkan karena tangga? Berikut analisis menyeluruh sebelum memilih tipe unit.',
    content: `Tren hunian modern di Bandung Selatan semakin bergeser menuju rumah 2 lantai dengan tata ruang efisien. Di atas lahan 72 m² hingga 98 m², desain 2 lantai mampu menghadirkan 3 kamar tidur lega, ruang keluarga luas, carport mobil, sekaligus taman asri yang nyaman.

Kelebihan utama rumah 2 lantai adalah pemisahan zona publik dan zona privat yang sangat jelas. Lantai pertama difokuskan untuk menerima tamu, berkumpul di ruang keluarga, memasak, dan akses taman. Sementara lantai kedua menjadi zona istirahat yang tenang dan lebih pribadi bagi anggota keluarga. Sirkulasi udara serta pencahayaan alami di lantai atas juga biasanya lebih optimal dengan jendela tinggi dan balkon.

Dari sisi ekonomi lahan, membeli rumah 2 lantai di atas tanah kompak jauh lebih terjangkau dibanding mencari rumah 1 lantai dengan jumlah kamar yang sama yang menuntut luas tanah di atas 150 m². Tampilan fasad 2 lantai juga menghadirkan kesan arsitektur modern dan prestise lebih tinggi.

Namun, ada beberapa catatan minus yang wajib dipertimbangkan. Naik-turun tangga setiap hari dapat menjadi tantangan bagi penghuni lansia atau balita jika tidak dilengkapi pengaman tangga. Biaya pendingin ruangan (AC) dan pembersihan area tangga juga sedikit lebih besar. Solusi cerdasnya adalah memilih denah rumah 2 lantai yang tetap menyediakan minimal 1 kamar tidur di lantai dasar untuk orang tua atau tamu.`,
    pros: [
      'Pemisahan area publik (lantai 1) dan area istirahat privat (lantai 2) sangat rapi dan nyaman.',
      'Efisiensi lahan maksimal: bisa mendapatkan 3–4 kamar tidur plus taman tanpa butuh tanah super luas.',
      'Tampilan arsitektur lebih megah dengan pencahayaan alami dan sirkulasi udara yang lebih baik.',
    ],
    cons: [
      'Aktivitas naik-turun tangga kurang ideal untuk lansia jika tidak ada kamar tidur di lantai bawah.',
      'Waktu pembersihan rumah dan kebutuhan daya listrik AC sedikit lebih tinggi.',
      'Biaya renovasi struktur atap atau pengecatan dinding tinggi lebih kompleks dibanding 1 lantai.',
    ],
    coverImage: '/assets/real/living_room_high_angle.jpg',
    readTime: '5 menit baca',
    publishedDate: 'April 2025',
    orderIndex: 4,
    published: true,
  },
  {
    id: 'artikel-05',
    title: 'Plus Minus Membeli Rumah Baru dari Developer vs Rumah Seken (Secondary)',
    category: 'Plus Minus Properti',
    summary:
      'Membandingkan kemudahan promo DP ringan dan garansi bangunan rumah baru melawan keunggulan lingkungan sudah jadi pada rumah seken.',
    content: `Saat berburu rumah di Bandung dan sekitarnya, pembeli sering dihadapkan pada pilihan: membeli rumah baru langsung dari developer (primary) atau membeli rumah seken dari pemilik sebelumnya (secondary). Masing-masing menawarkan kompromi tersendiri.

Membeli rumah baru dari developer menghadirkan ketenangan karena seluruh struktur bangunan, instalasi listrik, perpipaan air bersih, hingga atap berada dalam kondisi 100% baru dan biasanya dilengkapi masa retensi/garansi perawatan dari developer. Selain itu, skema pembayarannya jauh lebih fleksibel: banyak promo free biaya KPR, subsidi DP, hingga kemudahan kerja sama langsung dengan bank-bank besar seperti BTN, BRI, Mandiri, BNI, BSN, dan Bank DKI.

Desain rumah baru juga sudah mengikuti gaya hidup modern seperti konsep open-plan, carport lega untuk mobil SUV, serta tata cahaya alami yang hemat listrik.

Sementara itu, sisi minus rumah baru terutama pada proyek inden adalah Anda harus menunggu masa pembangunan (biasanya 6–12 bulan) sebelum serah terima, serta fasilitas sekitar lingkungan mungkin masih dalam tahap penyempurnaan. Sebaliknya, rumah seken bisa langsung dilihat kondisi lingkungannya dan langsung ditempati, namun menuntut uang tunai lebih besar untuk DP (minimal 15–20%), biaya pajak pembeli penuh, serta dana renovasi tak terduga seperti kebocoran atap atau pipa tua.`,
    pros: [
      'Bangunan 100% baru dengan desain modern, instalasi listrik/air segar, dan garansi retensi developer.',
      'Skema pembayaran jauh lebih ringan berkat promo developer dan kerja sama langsung dengan banyak bank.',
      'Tidak perlu pusing menyiapkan dana renovasi besar setelah serah terima kunci.',
    ],
    cons: [
      'Unit inden membutuhkan waktu tunggu pembangunan sebelum bisa langsung ditempati.',
      'Harga sudah ditetapkan secara standar oleh developer sehingga ruang negosiasi harga lebih kecil.',
      'Pepohonan atau beberapa area komersial sekitar perumahan baru kadang masih dalam tahap tumbuh.',
    ],
    coverImage: '/assets/real/row_houses_twilight.jpg',
    readTime: '5 menit baca',
    publishedDate: 'April 2025',
    orderIndex: 5,
    published: true,
  },

  // =========================================================================
  // KATEGORI 2: BELI SEKARANG (5 ARTIKEL)
  // =========================================================================
  {
    id: 'artikel-06',
    title: 'Kenapa Menunda Beli Rumah 3 Tahun Bisa Membuat Anda Kehilangan Ratusan Juta?',
    category: 'Beli Sekarang',
    summary:
      'Simulasi nyata dampak kenaikan harga properti dan inflasi material bangunan saat Anda menunda pembelian rumah dibanding mengunci harga dari sekarang.',
    content: `Kalimat yang paling sering diucapkan calon pembeli rumah adalah, "Nanti saja, tunggu tabungan terkumpul lebih banyak dulu." Sekilas terdengar bijak, namun dalam pasar properti Bandung Raya, menunda tanpa perhitungan justru sering membuat target harga rumah semakin menjauh dari jangkauan.

Mari kita hitung dengan angka sederhana. Misalkan sebuah rumah 2 lantai di kawasan strategis Soreang–Banjaran hari ini dipasarkan di angka Rp 950 juta. Dengan rata-rata kenaikan harga tanah dan material konstruksi yang konservatif sekitar 7% hingga 10% per tahun di area dekat akses Tol Soroja, dalam 3 tahun ke depan harga unit sejenis sangat mungkin sudah berada di kisaran Rp 1,18 miliar hingga Rp 1,26 miliar.

Artinya, hanya dalam 3 tahun, selisih harga mencapai Rp 230 juta hingga Rp 310 juta. Pertanyaannya: apakah kenaikan tabungan bersih Anda dalam 3 tahun (setelah dikurangi biaya sewa/kontrakan) mampu mengejar kenaikan harga rumah tersebut?

Jika Anda saat ini mengontrak rumah Rp 35 juta per tahun, dalam 3 tahun Anda sudah mengeluarkan Rp 105 juta yang habis begitu saja tanpa membentuk aset. Digabungkan dengan kenaikan harga rumah Rp 230 juta, total "biaya menunda" Anda menembus Rp 335 juta!

Dengan membeli sekarang—memanfaatkan promo DP terjangkau dan mengunci harga hari ini—Anda menghentikan kebocoran uang kontrakan sekaligus membiarkan kenaikan nilai properti bekerja untuk kekayaan Anda, bukan melawan Anda.`,
    pros: [
      'Mengunci harga properti hari ini sebelum terdorong kenaikan NJOP dan harga material bangunan.',
      'Mengubah pengeluaran rutin kontrakan menjadi cicilan aset milik keluarga sendiri.',
      'Mendapatkan pilihan blok, posisi kavling, dan hadap rumah terbaik sebelum unit strategis habis.',
    ],
    cons: [
      'Memerlukan komitmen kedisiplinan arus kas bulanan lebih awal dibanding menunda.',
      'Harus memastikan dana darurat tetap aman agar tidak terganggu saat awal cicilan.',
    ],
    coverImage: '/assets/real/row_houses_night.jpg',
    readTime: '5 menit baca',
    publishedDate: 'Mei 2025',
    orderIndex: 6,
    published: true,
  },
  {
    id: 'artikel-07',
    title: '7 Keuntungan Membeli Properti di Usia Produktif (25–38 Tahun)',
    category: 'Beli Sekarang',
    summary:
      'Usia produktif adalah momen emas persetujuan KPR: tenor bisa maksimal, premi asuransi jiwa lebih murah, dan rumah lunas sebelum pensiun.',
    content: `Banyak orang baru serius memikirkan kepemilikan rumah saat memasuki usia 40 tahun ke atas. Padahal, dari kacamata perbankan dan perencanaan keuangan, rentang usia 25 hingga 38 tahun adalah jendela emas (golden window) untuk membeli properti pertama.

Pertama, perbankan memberikan pilihan tenor KPR paling panjang—hingga 20 sampai 25 tahun—bagi debitur usia produktif karena masih jauh dari batas usia pensiun (55–60 tahun). Tenor panjang ini secara dramatis menurunkan nominal cicilan bulanan, sehingga Anda tetap bisa hidup nyaman tanpa mengorbankan kebutuhan keluarga lain.

Kedua, biaya asuransi jiwa KPR (yang wajib saat akad kredit) dihitung berdasarkan usia dan kondisi kesehatan. Pembeli berusia 28–33 tahun membayar premi asuransi jiwa jauh lebih rendah dibandingkan pembeli berusia 45 tahun untuk plafon pinjaman yang sama.

Ketiga, penghasilan karyawan maupun pengusaha di usia produktif umumnya berada pada tren menanjak. Cicilan rumah yang terasa cukup besar pada tahun pertama akan terasa jauh lebih ringan pada tahun ke-5 hingga ke-10 seiring kenaikan karier dan inflasi gaji.

Keempat, jika Anda membeli rumah di usia 30 tahun dengan tenor 15 atau 20 tahun, maka di usia 45–50 tahun rumah Anda sudah lunas sepenuhnya (debt-free). Masa pensiun Anda pun terjamin tanpa beban cicilan maupun sewa tempat tinggal.`,
    pros: [
      'Akses tenor KPR panjang hingga 20–25 tahun sehingga cicilan bulanan terasa jauh lebih ringan.',
      'Premi asuransi jiwa KPR jauh lebih murah dan proses approval bank cenderung lebih mulus.',
      'Rumah berpotensi lunas sebelum memasuki masa pensiun, menciptakan ketenangan finansial.',
      'Kenaikan gaji tahunan membuat rasio cicilan terhadap pendapatan makin ringan setiap tahun.',
    ],
    cons: [
      'Gaya hidup konsumtif di usia muda harus sedikit dikendalikan untuk menjaga rasio utang sehat.',
      'Perlu mempertimbangkan lokasi kerja jangka panjang agar tidak terlalu jauh bila pindah kantor.',
    ],
    coverImage: '/assets/real/living_room_tv.jpg',
    readTime: '5 menit baca',
    publishedDate: 'Mei 2025',
    orderIndex: 7,
    published: true,
  },
  {
    id: 'artikel-08',
    title: 'Efek Infrastruktur Tol Soroja & Koridor Soreang–Banjaran: Kenapa Beli Sebelum Kawasan Penuh?',
    category: 'Beli Sekarang',
    summary:
      'Memahami hukum emas investasi lokasi: membeli saat akses tol dan fasilitas komersial sedang tumbuh pesat memberikan margin kenaikan harga paling tinggi.',
    content: `Dalam ilmu properti, ada satu prinsip klasik yang selalu terbukti dari dekade ke dekade: "Beli di jalur pertumbuhan infrastruktur sebelum kawasan tersebut mencapai titik jenuh." Fenomena inilah yang sedang berlangsung di koridor Soreang–Banjaran, Kabupaten Bandung.

Keberadaan akses cepat ke Gerbang Tol Soroja serta konektivitas langsung menuju Tol Padaleunyi, kawasan perkantoran Pemkab Bandung, hingga pusat Kota Bandung menjadikan kawasan ini magnet utama bagi keluarga urban dan pekerja profesional yang mencari udara sejuk serta lingkungan bebas macet parah.

Ketika sebuah kawasan masih memiliki lahan pengembangan cluster modern 2 lantai dengan harga kompetitif, pembeli awal (early buyer) menikmati dua keuntungan sekaligus: harga per meter persegi yang masih sangat masuk akal, dan kurva pertumbuhan harga yang tajam begitu pusat perbelanjaan, sekolah unggulan, rumah sakit, dan area kuliner di sekitarnya makin padat.

Begitu seluruh kavling di koridor tersebut habis terbangun dalam 3–5 tahun mendatang, suplai rumah baru nyaris nol. Pembeli yang masuk belakangan hanya bisa membeli di pasar seken dengan harga premium. Karena itu, masuk saat pengembangan kawasan masih bertumbuh adalah langkah strategis paling cerdas.`,
    pros: [
      'Menikmati kurva kenaikan nilai properti paling curam saat kawasan terus berkembang.',
      'Akses Tol Soroja dan konektivitas menuju Kota Bandung mempermudah mobilitas harian keluarga.',
      'Harga per meter persegi saat ini masih jauh lebih kompetitif dibanding pusat kota.',
    ],
    cons: [
      'Di beberapa titik jalan akses utama, kepadatan jam sibuk tetap perlu disiasati dengan pemilihan waktu berangkat.',
      'Memerlukan ketelitian memilih developer dengan legalitas lahan dan rekam jejak pembangunan yang jelas.',
    ],
    coverImage: '/assets/real/boulevard_twilight.jpg',
    readTime: '4 menit baca',
    publishedDate: 'April 2025',
    orderIndex: 8,
    published: true,
  },
  {
    id: 'artikel-09',
    title: 'Sewa Rumah Terus vs Cicil Rumah Sekarang: Perhitungan Jujur 10 Tahun',
    category: 'Beli Sekarang',
    summary:
      'Apakah benar lebih untung mengontrak rumah dan menginvestasikan selisihnya, atau justru mencicil rumah sendiri lebih unggul dalam 10 tahun?',
    content: `Perdebatan "mending ngontrak atau beli rumah" sering ramai di media sosial. Secara teori matematis, mengontrak hanya bisa mengalahkan membeli rumah jika—dan hanya jika—selisih antara cicilan KPR dan biaya sewa benar-benar diinvestasikan dengan disiplin besi setiap bulan ke instrumen berimbal hasil tinggi tanpa pernah terpakai untuk kebutuhan lain.

Namun dalam realita kehidupan rumah tangga, sangat sedikit keluarga yang sanggup menabung selisih tersebut secara konsisten selama 10 tahun penuh tanpa tergoda pengeluaran konsumtif. Di sinilah keunggulan psikologis membeli rumah sekarang melalui KPR: cicilan rumah bekerja sebagai "tabungan paksa" (forced saving) yang secara otomatis membangun kekayaan bersih keluarga.

Mari lihat perbandingan 10 tahunnya. Jika Anda mengontrak rumah layak di kawasan Bandung Selatan seharga Rp 35 juta/tahun dengan kenaikan sewa 5% per tahun, dalam 10 tahun Anda menghabiskan lebih dari Rp 440 juta dan di akhir tahun ke-10 Anda tidak memiliki satu meter pun tanah atas nama sendiri—belum lagi risiko diminta pindah oleh pemilik rumah.

Sebaliknya, dengan mencicil rumah hari ini, di tahun ke-10 nilai properti Anda berpotensi naik signifikan sementara sisa pokok utang terus mengecil. Keluarga pun mendapat rasa aman, stabilitas sekolah anak, dan kebebasan menata rumah sesuai impian.`,
    pros: [
      'Cicilan KPR berfungsi sebagai tabungan paksa (forced saving) yang membentuk aset nyata keluarga.',
      'Bebas dari risiko kenaikan harga sewa tahunan dan kerepotan pindahan rumah berkala.',
      'Memberikan stabilitas emosional dan lingkungan tetap bagi tumbuh kembang anak-anak.',
    ],
    cons: [
      'Arus kas awal bulanan untuk cicilan KPR umumnya lebih besar dibanding biaya sewa bulanan.',
      'Mengurangi fleksibilitas jika pekerjaan Anda mengharuskan berpindah kota setiap 1–2 tahun.',
    ],
    coverImage: '/assets/real/courtyard_garden.jpg',
    readTime: '6 menit baca',
    publishedDate: 'April 2025',
    orderIndex: 9,
    published: true,
  },
  {
    id: 'artikel-10',
    title: 'Membeli Properti Sebagai Pelindung Inflasi & Warisan Aset Generasi',
    category: 'Beli Sekarang',
    summary:
      'Mengapa uang tunai di tabungan tergerus inflasi setiap tahun, sedangkan properti berkualitas justru melindungi daya beli keluarga lintas generasi.',
    content: `Inflasi adalah pajak tersembunyi yang pelan-pelan menggerus nilai uang tunai. Uang Rp 100 juta pada sepuluh tahun lalu mungkin cukup untuk membayar DP rumah mewah, namun hari ini daya belinya menyusut drastis. Menyimpan terlalu banyak uang menganggur di tabungan biasa hanya membuat daya beli Anda turun setiap tahun.

Properti fisik seperti rumah tapak di lokasi strategis merupakan salah satu pelindung nilai (inflation hedge) terkuat sepanjang sejarah ekonomi modern. Ketika inflasi naik, harga semen, besi, upah tukang, hingga nilai tanah ikut terdorong naik—yang berarti nilai rumah yang sudah Anda miliki turut terkerek ke atas secara otomatis.

Lebih jauh lagi, rumah bukan sekadar angka di neraca keuangan. Rumah adalah fondasi ketenangan keluarga dan aset warisan produktif bagi anak-anak. Bahkan jika suatu hari keluarga Anda pindah ke hunian yang lebih besar, rumah pertama tetap dapat disewakan untuk menghasilkan pendapatan pasif bulanan atau dijual sebagai modal pendidikan anak.

Memulai kepemilikan properti dari sekarang berarti memindahkan sebagian kekayaan Anda dari uang tunai yang menyusut nilainya ke aset riil yang terus bertahan melampaui generasi.`,
    pros: [
      'Melindungi daya beli kekayaan keluarga dari gerusan inflasi jangka panjang.',
      'Aset fisik yang nyata, tidak bisa hilang nilainya menjadi nol seperti saham bangkrut.',
      'Dapat diwariskan ke generasi berikutnya atau disewakan untuk sumber passive income.',
    ],
    cons: [
      'Memerlukan perencanaan pajak waris/balik nama dan pemeliharaan fisik agar aset tetap prima.',
      'Harus memilih kawasan bebas banjir dan legalitas bersih agar nilai aset tetap terjaga.',
    ],
    coverImage: '/assets/real/bedroom_master.jpg',
    readTime: '5 menit baca',
    publishedDate: 'Maret 2025',
    orderIndex: 10,
    published: true,
  },

  // =========================================================================
  // KATEGORI 3: UNTUNG RUGI KPR (5 ARTIKEL)
  // =========================================================================
  {
    id: 'artikel-11',
    title: 'Keuntungan KPR vs Minus KPR: Panduan Lengkap Sebelum Tanda Tangan Akad',
    category: 'Untung Rugi KPR',
    summary:
      'Bedah tuntas manfaat terbesar menggunakan fasilitas KPR bank sekaligus risiko dan sisi minus yang wajib diantisipasi agar cicilan tetap aman.',
    content: `Kredit Pemilikan Rumah (KPR) adalah jembatan utama bagi mayoritas keluarga Indonesia untuk memiliki rumah tanpa harus menunggu puluhan tahun mengumpulkan uang tunai ratusan juta hingga miliaran rupiah. Namun, KPR adalah komitmen finansial jangka panjang yang memiliki sisi keuntungan dan sisi minus yang harus dipahami secara jujur.

Keuntungan terbesar KPR adalah daya ungkit finansial (leverage). Anda bisa langsung menghuni rumah impian hanya dengan menyiapkan uang muka (DP) dan biaya akad, sementara sisa 80–95% harga rumah dibiayai bank. Keuntungan kedua yang sering luput disadari adalah perlindungan legalitas: bank rekanan seperti BTN, BRI, Mandiri, BNI, BSN, dan Bank DKI melakukan verifikasi berlapis atas keabsahan sertifikat (SHM/SHGB), IMB/PBG, dan rekam jejak developer sebelum menyetujui kredit. Jadi, rumah yang lolos KPR bank besar umumnya jauh lebih terjamin keamanannya.

Selain itu, KPR wajib dilengkapi asuransi jiwa dan asuransi kebakaran. Jika terjadi risiko tak terduga pada pencari nafkah utama, sisa utang KPR akan dilunasi asuransi dan rumah tetap menjadi milik ahli waris sepenuhnya.

Di sisi minusnya, total uang yang Anda bayarkan hingga akhir tenor akan lebih besar dibanding harga beli tunai karena adanya bunga/margin bank. Risiko lain yang perlu diwaspadai adalah lonjakan cicilan saat masa bunga fixed berakhir dan masuk ke bunga floating, serta denda penalti jika melakukan pelunasan dipercepat sebelum masa tertentu.

Kunci sukses mengambil KPR adalah menjaga total cicilan maksimal 30–35% dari penghasilan bulanan dan memilih bank dengan program bunga berjenjang atau syariah yang transparan.`,
    pros: [
      'Bisa memiliki dan menempati rumah sekarang tanpa harus menunggu tabungan tunai 100% terkumpul.',
      'Legalitas properti ikut diverifikasi ketat oleh tim legal dan appraisal perbankan.',
      'Dilindungi asuransi jiwa kredit (pelunasan otomatis bila debitur wafat) dan asuransi kebakaran.',
      'Arus kas keluarga tetap menyisakan dana likuid untuk usaha, pendidikan, atau dana darurat.',
    ],
    cons: [
      'Total pembayaran akumulatif hingga lunas lebih tinggi dari harga tunai akibat komponen bunga/margin.',
      'Risiko kenaikan cicilan saat memasuki masa suku bunga floating pada KPR konvensional.',
      'Ada biaya awal akad (provisi, administrasi, appraisal, asuransi, notaris) dan potensi penalti pelunasan dipercepat.',
    ],
    coverImage: '/assets/real/living_room_kitchen.jpg',
    readTime: '6 menit baca',
    publishedDate: 'Mei 2025',
    orderIndex: 11,
    published: true,
  },
  {
    id: 'artikel-12',
    title: 'KPR Konvensional vs KPR Syariah (Bank BSN & Unit Syariah): Mana Lebih Untung?',
    category: 'Untung Rugi KPR',
    summary:
      'Memahami perbedaan bunga fixed-floating pada KPR konvensional melawan cicilan tetap (flat) akad murabahah/MMQ pada KPR syariah.',
    content: `Saat ini pembeli rumah memiliki pilihan yang sangat beragam, baik melalui bank konvensional (BTN, Bank DKI, BRI, Mandiri, BNI) maupun perbankan syariah seperti Bank Syariah Nasional (BSN) dan unit usaha syariah. Memilih jenis KPR yang sesuai dengan profil risiko Anda bisa menghemat puluhan juta rupiah.

KPR Konvensional sangat menarik di tahun-tahun awal karena menawarkan promo suku bunga fixed yang sangat rendah—sering kali mulai dari 3,75% hingga 6,5% selama 1 sampai 5 tahun pertama. Cicilan awal Anda menjadi sangat ringan. Namun, kelemahannya muncul setelah masa fixed berakhir: suku bunga berubah menjadi floating mengikuti suku bunga acuan Bank Indonesia (bisa berkisar 10%–13%), sehingga cicilan dapat melonjak cukup tajam.

Sebaliknya, KPR Syariah berbasis akad jual beli (Murabahah) atau sewa-beli berjenjang menawarkan kepastian angsuran. Pada skema Murabahah margin tetap, nominal cicilan Anda dari bulan pertama hingga tahun ke-15 atau ke-20 tidak akan pernah berubah meski suku bunga pasar bergejolak. Selain ketenangan batin sesuai prinsip syariah, perencanaan keuangan keluarga menjadi 100% terukur.

Minusnya, cicilan awal KPR Syariah tetap biasanya tampak sedikit lebih tinggi dibandingkan promo bunga fixed rendah 1–3 tahun milik KPR konvensional. Pilihan terbaik bergantung pada rencana Anda: jika berencana melunasi cepat dalam 5–7 tahun, promo fixed panjang sangat menguntungkan; jika ingin tenang hingga 15–20 tahun tanpa drama floating, skema syariah atau fixed berjenjang patut diprioritaskan.`,
    pros: [
      'KPR Konvensional menawarkan promo bunga fixed awal rendah (mulai ~3,75%–5,99%) yang meringankan tahun awal.',
      'KPR Syariah memberikan kepastian angsuran tetap hingga lunas tanpa risiko lonjakan bunga floating.',
      'Banyak bank kini menyediakan skema bunga berjenjang (tiered fixed) hingga 10 tahun untuk kepastian cicilan.',
    ],
    cons: [
      'KPR Konvensional rentan lonjakan cicilan signifikan saat masa bunga promo fixed berakhir.',
      'Cicilan awal KPR Syariah fixed penuh biasanya sedikit lebih tinggi dibanding bunga promo tahun pertama konvensional.',
      'Skema pindah kredit (take over) antar bank membutuhkan biaya notaris dan appraisal ulang.',
    ],
    coverImage: '/assets/real/facade_front_night.jpg',
    readTime: '6 menit baca',
    publishedDate: 'Mei 2025',
    orderIndex: 12,
    published: true,
  },
  {
    id: 'artikel-13',
    title: 'Bahaya Bunga Floating KPR & 4 Strategi Jitu Mengatasinya Sebelum Terlambat',
    category: 'Untung Rugi KPR',
    summary:
      'Cicilan KPR bisa naik 30–50% saat masuk masa floating. Pelajari simulasi risikonya dan 4 langkah cerdas agar keuangan keluarga tetap stabil.',
    content: `Salah satu "kejutan" terbesar yang dialami banyak nasabah KPR adalah saat memasuki tahun ke-4 atau ke-6 ketika masa suku bunga promo (fixed) berakhir. Di masa bunga floating, suku bunga yang tadinya 5% bisa langsung melompat ke 11% atau 12%, membuat cicilan bulanan membengkak hingga jutaan rupiah per bulan.

Mengapa ini terjadi? Karena porsi pokok utang pada tahun-tahun awal masih sangat besar, sehingga perubahan suku bunga berdampak langsung pada lonjakan nominal bunga bulanan. Jika Anda menghitung kemampuan bayar hanya berpatokan pada cicilan promo tahun pertama tanpa simulasi bunga floating, arus kas keluarga bisa tertekan.

Kabar baiknya, risiko bunga floating sepenuhnya bisa diantisipasi dengan 4 strategi jitu:
1. Selalu lakukan simulasi kalkulator KPR dengan skenario bunga 10%–11% sejak awal sebelum akad—Anda bisa langsung mengujinya menggunakan Kalkulator Multi-Bank di halaman ini.
2. Pilih program bunga Fixed Panjang (5 tahun atau berjenjang 10 tahun) atau skema Syariah agar Anda memiliki waktu panjang membangun kenaikan penghasilan.
3. Ajukan permohonan penyesuaian bunga (restrukturisasi/retensi) ke bank Anda 3 bulan sebelum masa fixed berakhir; banyak bank bersedia menurunkan bunga agar nasabah berkualitas tidak pindah.
4. Lakukan Take Over KPR ke bank rekanan lain yang menawarkan promo fixed baru, atau lakukan pelunasan sebagian pokok (partial prepayment) dari bonus tahunan/THR.`,
    pros: [
      'Mengetahui risiko floating sejak awal membuat Anda memilih tenor dan plafon yang benar-benar aman.',
      'Program take over KPR dan negosiasi bunga retensi dapat menghemat ratusan ribu hingga jutaan per bulan.',
      'Pelunasan sebagian pokok di awal tahun sangat efektif memotong beban bunga jangka panjang.',
    ],
    cons: [
      'Tanpa persiapan, kenaikan cicilan floating 30–50% bisa mengganggu biaya sekolah dan kebutuhan rutin.',
      'Proses take over ke bank lain memerlukan biaya provisi, appraisal, dan notaris baru yang harus dihitung BEP-nya.',
    ],
    coverImage: '/assets/real/living_room_tv.jpg',
    readTime: '5 menit baca',
    publishedDate: 'April 2025',
    orderIndex: 13,
    published: true,
  },
  {
    id: 'artikel-14',
    title: 'Cara Memilih Tenor KPR Optimal: 10, 15, 20, atau 25 Tahun?',
    category: 'Untung Rugi KPR',
    summary:
      'Tenor pendek hemat bunga tapi cicilan berat; tenor panjang cicilan ringan tapi total bunga besar. Temukan rumus keseimbangan terbaik untuk penghasilan Anda.',
    content: `Memilih jangka waktu (tenor) KPR ibarat mengatur kecepatan mobil dalam perjalanan panjang: terlalu cepat membuat mesin cepat panas, terlalu lambat membuat bahan bakar boros. Pilihan tenor 10, 15, 20, atau 25 tahun sangat menentukan kesehatan keuangan bulanan sekaligus total bunga yang Anda bayarkan.

Pada tenor pendek (10 tahun), porsi pokok utang menyusut sangat cepat sehingga total bunga yang dibayarkan ke bank jauh lebih hemat. Rumah pun lebih cepat bebas utang. Namun, minusnya adalah nominal cicilan bulanan sangat tinggi—sering kali memakan lebih dari 40% penghasilan—sehingga ruang napas keuangan keluarga menjadi sempit bila terjadi kebutuhan mendadak.

Sebaliknya, tenor panjang (20–25 tahun) menghadirkan cicilan bulanan paling ramah dan memperbesar peluang persetujuan bank (DSR/Debt Service Ratio lebih sehat). Minusnya, akumulasi bunga selama 20–25 tahun bisa menyamai bahkan melampaui harga asli rumah tersebut.

Strategi paling cerdas yang sering digunakan praktisi keuangan adalah "Ambil Tenor Aman, Lunasi Lebih Cepat". Artinya, ambil tenor 15 atau 20 tahun agar cicilan wajib bulanan tetap nyaman di bawah 30% gaji, lalu secara disiplin sisihkan bonus tahunan, THR, atau kenaikan penghasilan untuk melakukan pelunasan sebagian pokok (partial prepayment) setelah bebas masa penalti.`,
    pros: [
      'Tenor 15–20 tahun menjaga rasio cicilan sehat di bawah 30% penghasilan dan mempermudah approval bank.',
      'Tenor 10–15 tahun memangkas akumulasi bunga secara drastis dan mempercepat kepemilikan bebas utang.',
      'Strategi tenor panjang + pelunasan sebagian pokok memberi keamanan arus kas sekaligus penghematan bunga.',
    ],
    cons: [
      'Tenor terlalu pendek berisiko membuat arus kas keluarga ketat dan sulit menabung dana darurat.',
      'Tenor 20–25 tahun tanpa strategi pelunasan sebagian menghasilkan total bunga kumulatif yang sangat besar.',
    ],
    coverImage: '/assets/real/bedroom_vanity.jpg',
    readTime: '5 menit baca',
    publishedDate: 'April 2025',
    orderIndex: 14,
    published: true,
  },
  {
    id: 'artikel-15',
    title: 'Perbandingan Keunggulan KPR 6 Bank Besar: BTN, BSN, Bank DKI, BRI, Mandiri & BNI',
    category: 'Untung Rugi KPR',
    summary:
      'Mengenal karakter dan keunggulan masing-masing bank rekanan KPR agar Anda bisa mengajukan aplikasi ke bank yang paling cocok dengan profil penghasilan.',
    content: `Tidak semua bank memiliki selera risiko dan keunggulan promo KPR yang sama. Memiliki pilihan 6 bank rekanan resmi—BTN, BSN, Bank DKI, BRI, Mandiri, dan BNI—memberikan posisi tawar yang sangat menguntungkan bagi calon pembeli rumah di The Big Trees Residence.

Bank BTN dikenal luas sebagai spesialis pembiayaan perumahan di Indonesia dengan proses yang sangat berpengalaman, fleksibilitas tenor panjang hingga 25 tahun, serta jaringan appraisal yang memahami nilai properti residensial dengan baik. Sementara Bank BSN (Syariah) menjadi favorit nasabah yang mendambakan akad syariah murni dengan ketenangan angsuran pasti tanpa kekhawatiran suku bunga mengambang.

Bank DKI menawarkan daya tarik kuat terutama bagi ASN, pegawai BUMD/BUMN, dan pekerja profesional dengan suku bunga kompetitif serta proses yang personal. Di sisi lain, Bank BRI sangat unggul dengan jaringan luas dan program KPR suku bunga promo menarik untuk karyawan tetap maupun wiraswasta.

Adapun Bank Mandiri dan Bank BNI sering menjadi pilihan utama nasabah payroll perusahaan swasta nasional/multinasional dan profesional, berkat promo suku bunga fixed berjenjang (tiered rate) 3–10 tahun serta kemudahan pengajuan digital. Dengan membandingkan simulasi 6 bank sekaligus, Anda bisa memilih kombinasi suku bunga, biaya akad, dan plafon terbaik sesuai status pekerjaan Anda.`,
    pros: [
      'Bisa memilih promo bunga paling kompetitif sesuai bank payroll gaji atau preferensi syariah.',
      'Peluang persetujuan KPR jauh lebih tinggi karena tersedia 6 opsi bank rekanan resmi.',
      'Memungkinkan perbandingan transparan antara skema fixed pendek, berjenjang, dan syariah.',
    ],
    cons: [
      'Setiap bank menerapkan syarat dokumen, batas usia, dan ketentuan penalti pelunasan yang berbeda.',
      'Jangan mengajukan ke terlalu banyak bank secara bersamaan tanpa arahan marketing agar skor SLIK tetap rapi.',
    ],
    coverImage: '/assets/real/gate_entrance.jpg',
    readTime: '6 menit baca',
    publishedDate: 'Mei 2025',
    orderIndex: 15,
    published: true,
  },

  // =========================================================================
  // KATEGORI 4: PANDUAN & LEGALITAS (5 ARTIKEL)
  // =========================================================================
  {
    id: 'artikel-16',
    title: 'Checklist Legalitas Rumah Wajib Dicek: SHM, SHGB, PBG/IMB, dan Pecah Sertifikat',
    category: 'Panduan & Legalitas',
    summary:
      'Jangan tergiur harga murah sebelum memastikan 4 dokumen hukum utama ini aman. Panduan praktis melindungi transaksi properti Anda dari sengketa.',
    content: `Keindahan fasad dan kemewahan interior tidak akan ada artinya jika dokumen hukum rumah bermasalah. Dalam transaksi properti di Indonesia, pengecekan legalitas sebelum membayar uang muka besar atau tanda tangan PPJB adalah langkah yang tidak bisa ditawar.

Dokumen pertama dan terpenting adalah status sertifikat tanah. Untuk rumah tapak developer, umumnya developer memegang Sertifikat Induk (HGB) lalu melakukan pemecahan sertifikat (splitzing) per kavling. Pastikan status sertifikat sudah pecah atau dalam progres resmi BPN yang transparan, dan tanyakan prosedur peningkatan status dari SHGB menjadi SHM (Sertifikat Hak Milik) atas nama Anda.

Dokumen kedua adalah PBG (Persetujuan Bangunan Gedung) yang menggantikan IMB. PBG memastikan bahwa bangunan rumah didirikan sesuai tata ruang kota, memiliki garis sempadan bangunan (GSB) yang sah, dan bukan berdiri di zona hijau atau jalur sengketa.

Dokumen ketiga adalah bukti pembayaran PBB (Pajak Bumi dan Bangunan) tahun berjalan tanpa tunggakan. Dokumen keempat adalah penandatanganan AJB (Akta Jual Beli) yang sah di hadapan PPAT (Pejabat Pembuat Akta Tanah) resmi—bukan sekadar kuitansi bermeterai di bawah tangan.

Di The Big Trees Residence, legalitas SHM dan IMB/PBG disiapkan secara transparan serta telah melewati uji tuntas (due diligence) dari 6 bank nasional rekanan.`,
    pros: [
      'Menjamin kepemilikan rumah sah secara hukum negara dan bebas dari risiko sengketa di kemudian hari.',
      'Sertifikat SHM dan PBG lengkap mempermudah proses KPR, jual kembali, maupun agunan bisnis.',
      'Transaksi di hadapan PPAT resmi memberikan perlindungan hukum maksimal bagi pembeli.',
    ],
    cons: [
      'Memerlukan ketelitian membaca isi PPJB dan kesabaran mengikuti prosedur verifikasi BPN.',
      'Pengurusan peningkatan SHGB ke SHM dan balik nama memiliki komponen biaya resmi notaris/BPN.',
    ],
    coverImage: '/assets/real/row_houses_twilight.jpg',
    readTime: '5 menit baca',
    publishedDate: 'Mei 2025',
    orderIndex: 16,
    published: true,
  },
  {
    id: 'artikel-17',
    title: 'Biaya Tersembunyi Saat Beli Rumah yang Sering Dilupakan Pembeli Pemula',
    category: 'Panduan & Legalitas',
    summary:
      'Selain uang muka (DP), ada BPHTB, biaya akad KPR, asuransi, notaris, hingga dana pengisian rumah. Siapkan anggarannya agar tidak kaget saat serah terima.',
    content: `Banyak pembeli rumah pertama fokus 100% mengumpulkan dana DP (Down Payment), lalu terkejut ketika mendekati hari akad kredit ternyata masih dibutuhkan dana tambahan puluhan juta rupiah. Mengetahui seluruh komponen biaya sejak hari pertama membuat proses pembelian berjalan mulus tanpa stres.

Komponen pertama adalah BPHTB (Bea Perolehan Hak atas Tanah dan Bangunan), yaitu pajak pembeli yang besarnya 5% dari (Harga Transaksi dikurangi NPOPTKP daerah setempat). Komponen kedua adalah biaya notaris/PPAT untuk cek sertifikat, AJB, balik nama, dan pemasangan Hak Tanggungan (APHT).

Komponen ketiga adalah biaya akad KPR dari bank, meliputi biaya provisi (umumnya 0,5%–1% dari plafon kredit), biaya administrasi, biaya taksasi/appraisal, serta premi asuransi jiwa kredit dan asuransi kebakaran. Biasanya total biaya-biaya awal di luar DP ini berkisar 6% hingga 9% dari harga rumah—kecuali jika developer sedang memberikan promo khusus seperti Free BPHTB, Free AJB, atau subsidi biaya KPR.

Terakhir, jangan lupa menyisihkan dana pasca-serah terima: pemasangan kanopi carport, teralis pengaman, kitchen set, gorden, AC, serta biaya pindah. Memanfaatkan promo developer yang menanggung sebagian biaya legalitas dan akad sangat membantu menghemat uang tunai awal Anda.`,
    pros: [
      'Perencanaan anggaran sejak awal mencegah pembatalan akad mendadak akibat kekurangan biaya pajak/notaris.',
      'Memudahkan Anda menghitung nilai nyata dari promo developer seperti Free BPHTB atau Free Biaya KPR.',
    ],
    cons: [
      'Biaya pajak (BPHTB) dan asuransi KPR sifatnya wajib dibayar tunai sebelum akad berlangsung.',
      'Biaya pengisian interior (kitchen set, AC, kanopi) sering membengkak jika tidak dibatasi anggaran sejak awal.',
    ],
    coverImage: '/assets/real/living_room_kitchen.jpg',
    readTime: '5 menit baca',
    publishedDate: 'April 2025',
    orderIndex: 17,
    published: true,
  },
  {
    id: 'artikel-18',
    title: 'Cara Cek & Memperbaiki SLIK OJK (BI Checking) Agar Pengajuan KPR Anti Ditolak',
    category: 'Panduan & Legalitas',
    summary:
      'Tunggakan kecil di paylater atau kartu kredit bisa menggagalkan KPR rumah impian Anda. Pelajari cara membersihkan skor kredit sebelum mengajukan KPR.',
    content: `Tidak sedikit calon pembeli yang memiliki gaji besar dan DP cukup, namun pengajuan KPR-nya ditolak bank hanya karena satu hal: catatan kredit di SLIK OJK (dulu dikenal sebagai BI Checking). Di era layanan paylater dan pinjaman online yang serba instan, menjaga kebersihan riwayat kredit menjadi kunci utama lolos KPR.

SLIK OJK mengelompokkan kelancaran pembayaran nasabah dalam 5 tingkat kolektibilitas (Kol 1 hingga Kol 5). Bank umumnya hanya menyetujui pengajuan KPR dengan status Kol 1 (Lancar). Bahkan tunggakan kecil sebesar Rp 150.000 pada fitur paylater e-commerce yang terlupa beberapa bulan bisa membuat status turun ke Kol 2 atau Kol 3 dan menghambat persetujuan KPR.

Langkah pertama yang wajib Anda lakukan sebelum booking unit adalah mengecek status SLIK OJK secara mandiri melalui layanan iDebKu OJK secara gratis. Jika ditemukan tunggakan lama, segera lunasi seluruh pokok beserta dendanya, lalu mintalah Surat Keterangan Lunas (SKL) resmi dari lembaga keuangan terkait.

Selain membersihkan tunggakan, hindari mengambil cicilan konsumtif baru (seperti cicilan HP atau mobil) dalam 3–6 bulan menjelang pengajuan KPR agar Debt Service Ratio (DSR) Anda tetap rendah dan sangat disukai analis kredit bank.`,
    pros: [
      'Status SLIK OJK Kol 1 mempercepat proses persetujuan KPR (sering kali kurang dari 14 hari kerja).',
      'Profil kredit bersih memberi peluang mendapat plafon kredit maksimal dan promo bunga terbaik.',
    ],
    cons: [
      'Pembaruan data pelunasan di sistem SLIK OJK membutuhkan waktu 30–60 hari setelah pelunasan dilakukan.',
      'Keterlambatan ringan di aplikasi paylater atau kartu kredit tetap tercatat dan bisa menahan persetujuan bank.',
    ],
    coverImage: '/assets/real/living_room_high_angle.jpg',
    readTime: '5 menit baca',
    publishedDate: 'April 2025',
    orderIndex: 18,
    published: true,
  },
  {
    id: 'artikel-19',
    title: '7 Kriteria Rumah Bebas Banjir & Lingkungan Sejuk di Soreang – Banjaran',
    category: 'Panduan & Legalitas',
    summary:
      'Cara cerdas mensurvei lokasi perumahan secara langsung: mulai dari elevasi lahan, dimensi drainase, sumber air tanah, hingga aksesibilitas saat hujan deras.',
    content: `Bagi pencari hunian di kawasan Kabupaten Bandung dan sekitarnya, isu "bebas banjir" menempati urutan teratas dalam daftar syarat mutlak. Jangan hanya percaya brosur—lakukan pengecekan lapangan secara cerdas saat Anda berkunjung ke lokasi perumahan.

Pertama, perhatikan kontur dan elevasi (ketinggian) lahan perumahan dibanding jalan utama dan area sekitarnya. Kawasan yang lebih tinggi dengan aliran pembuangan air yang jelas menuju saluran makro memiliki risiko genangan jauh lebih rendah.

Kedua, periksa sistem drainase di dalam cluster. Perumahan berkualitas memiliki saluran got yang dalam, lebar, dan terhubung ke kolam retensi atau resapan (biopori/sumur resapan), bukan saluran dangkal yang buntu. Ketiga, lihat jejak bekas air pada bagian bawah pagar tembok atau dinding rumah warga sekitar—garis lumut atau bekas lumpur setinggi mata kaki adalah indikator paling jujur riwayat genangan di suatu wilayah.

Keempat, perhatikan kualitas jalan akses menuju pintu tol saat hujan lebat, bukan hanya kondisi di dalam gerbang cluster. Kelima, cek ketersediaan pepohonan peneduh dan ruang terbuka hijau yang membantu penyerapan air sekaligus menurunkan suhu mikroklimat perumahan hingga 2–3 derajat lebih sejuk.`,
    pros: [
      'Rumah di dataran tinggi bebas banjir memiliki stabilitas nilai jual kembali dan permintaan sewa tinggi.',
      'Menghindarkan keluarga dari kerusakan furnitur, kendaraan, serta biaya perbaikan dinding lembap.',
      'Lingkungan hijau dengan sumur resapan menciptakan udara sejuk dan cadangan air tanah bersih.',
    ],
    cons: [
      'Rumah di kawasan dataran tinggi bebas banjir umumnya memiliki harga tanah sedikit lebih premium.',
      'Memerlukan waktu survei lebih cermat (idealnya datang sekali lagi saat musim hujan atau sore hari).',
    ],
    coverImage: '/assets/real/courtyard_garden.jpg',
    readTime: '5 menit baca',
    publishedDate: 'Maret 2025',
    orderIndex: 19,
    published: true,
  },
  {
    id: 'artikel-20',
    title: 'Tips Survei Rumah Contoh (Show Unit) Agar Tidak Salah Pilih Denah & Spesifikasi',
    category: 'Panduan & Legalitas',
    summary:
      'Rumah contoh selalu tampil memukau berkat penataan interior. Pelajari cara menilai ukuran ruangan asli, pencahayaan alami, hingga spesifikasi bangunan standar.',
    content: `Mengunjungi rumah contoh (show unit) adalah momen paling menyenangkan dalam perjalanan membeli rumah. Namun, pembeli yang cerdas tahu bahwa show unit dirancang oleh desainer interior profesional menggunakan cermin besar, pencahayaan hangat, dan furnitur custom berukuran ramping agar ruangan terasa lebih lega.

Agar tidak salah menilai, fokuslah pada 5 hal objektif saat survei show unit:
1. Bandingkan denah 2D berdimensi (ukuran panjang × lebar dalam meter) dengan kondisi ruang nyata. Pastikan kamar tidur utama cukup menampung ranjang King/Queen plus lemari tanpa menghalangi pintu.
2. Matikan lampu sementara waktu di siang hari untuk menguji kualitas pencahayaan alami dan bukaan jendela di setiap kamar serta ruang keluarga.
3. Tanyakan dengan tegas mana item yang termasuk spesifikasi standar bangunan (seperti lantai granit, kusen aluminium, sanitair, tinggi plafon) dan mana yang merupakan tambahan interior show unit.
4. Uji jarak pandang dan sirkulasi di area dapur, ruang makan, serta carport—pastikan ukuran carport muat untuk dimensi mobil keluarga Anda ditambah ruang buka pintu.
5. Perhatikan kerapian finishing acian dinding, nat keramik, kemiringan lantai kamar mandi ke floor drain, dan kualitas pintu kayu.

Dengan survei yang terstruktur, Anda akan mendapatkan rumah yang bukan hanya cantik saat dilihat pertama kali, tetapi benar-benar fungsional untuk dihuni puluhan tahun.`,
    pros: [
      'Memberikan gambaran langsung skala ruang, tinggi plafon, dan sirkulasi udara rumah impian Anda.',
      'Membantu pasangan menyelaraskan kebutuhan kamar, ruang kerja WFH, dan area taman sebelum booking unit.',
      'Bisa langsung berkonsultasi mengenai opsi tata letak dan simulasi KPR di lokasi.',
    ],
    cons: [
      'Dekorasi interior show unit sering membuat pembeli lupa menanyakan daftar spesifikasi standar bangunan.',
      'Survei terlalu singkat tanpa mengecek orientasi matahari (hadap timur/barat) bisa membuat ruangan terasa panas.',
    ],
    coverImage: '/assets/real/bedroom_master.jpg',
    readTime: '5 menit baca',
    publishedDate: 'Maret 2025',
    orderIndex: 20,
    published: true,
  },
];
