/**
 * RZ Group - File Konfigurasi Konten
 * Perbarui layanan, proyek, dokumentasi, katalog RZ Second, dan kontak di sini
 * tanpa perlu mengubah struktur HTML di index.html.
 */
window.RZ_DATA = {
  site: {
    name: 'RZ Group',
    domain: 'group.rz-af.web.id',
    url: 'https://group.rz-af.web.id',
    location: 'Subang, Jawa Barat',
    tagline: 'Commerce. Technology. Development.',
    logo: './assets/brand/logo-rz-group.jpg',
  },

  businessLines: [
    {
      id: 'rz-tech',
      code: '01',
      name: 'RZ Tech',
      subtitle: 'Layanan IT & Perbaikan Perangkat',
      priority: 'primary',
      statusLabel: 'Aktif dikembangkan',
      icon: 'laptop',
      logo: './assets/brand/logo-rz-tech.jpg',
      logoAlt: 'Logo resmi RZ Tech',
      surface: 'light',
      description:
        'Layanan perawatan, perbaikan hardware, dan penanganan sistem untuk laptop maupun smartphone harian agar kembali siap dipakai.',
      services: [
        'Perbaikan laptop dan smartphone',
        'Penggantian LCD',
        'Penggantian baterai',
        'Instalasi sistem operasi',
        'Instalasi software',
        'Troubleshooting komputer, laptop & software',
      ],
      pricingNote:
        'Patokan biaya: Cek dan diagnosa transparan sebelum pengerjaan (estimasi biaya disepakati di awal sebelum unit dikerjakan).',
      ctaLabel: 'Lihat dokumentasi servis',
      ctaHref: '#documentation',
    },
    {
      id: 'rz-dev',
      code: '02',
      name: 'RZ Dev',
      subtitle: 'Pembuatan Website & Sistem Bisnis',
      priority: 'primary',
      statusLabel: 'Aktif dikembangkan',
      icon: 'code',
      logo: './assets/brand/logo-rz-dev.png',
      logoAlt: 'Logo resmi RZ Dev',
      surface: 'dark',
      description:
        'Pengembangan website profil usaha, landing page UMKM, hingga aplikasi web pencatatan transaksi dan operasional bisnis.',
      services: [
        'Pembuatan website profil usaha',
        'Pembuatan landing page UMKM',
        'Pengembangan aplikasi berbasis web',
        'Sistem kasir / Point of Sale (POS)',
        'Sistem pencatatan & akuntansi usaha',
        'Sistem informasi operasional',
        'Pengembangan software sesuai kebutuhan',
      ],
      pricingNote:
        'Patokan biaya: Konsultasi kebutuhan gratis dan estimasi biaya transparan disepakati di awal sebelum pengerjaan dimulai.',
      ctaLabel: 'Lihat proyek RZ Dev',
      ctaHref: '#projects',
    },
    {
      id: 'rz-second',
      code: '03',
      name: 'RZ Second',
      subtitle: 'Jual Beli & Pencarian Unit Bekas',
      priority: 'secondary',
      statusLabel: 'Pre-Order & Jual Beli',
      icon: 'smartphone',
      logo: './assets/brand/logo-rz-second.png',
      logoAlt: 'Logo resmi RZ Second',
      surface: 'band',
      description:
        'Jual beli smartphone dan laptop bekas serta layanan pencarian unit sesuai kebutuhan dan anggaran pelanggan di Subang maupun sekitarnya.',
      services: [
        'Jual beli smartphone dan laptop bekas terkurasi',
        'Pencarian & pemesanan unit bekas sesuai bujet (Request Unit)',
      ],
      ctaLabel: 'Ajukan pencarian unit',
      ctaHref: '#rz-second',
    },
  ],

  /**
   * Daftar proyek nyata RZ Dev.
   * Simpan gambar di folder assets/img/ (disarankan format .webp agar ringan).
   * Isi `url: null` jika proyek belum dipublikasikan ke internet.
   */
  projects: [
    {
      id: 'pos-accounting-mang-odoy',
      name: 'Sistem POS & Akuntansi',
      client: 'Tahu Tempe Mang Odoy',
      category: 'Aplikasi Web',
      description:
        'Sistem pencatatan transaksi kasir, pembukuan kas harian, kontrol piutang warung langganan, dan manajemen bahan baku untuk usaha produksi tahu dan tempe.',
      techStack: ['Laravel', 'PHP', 'SQLite', 'Tailwind CSS'],
      image: './assets/img/pos-tahutempe.webp',
      imageWidth: 1024,
      imageHeight: 1024,
      imageAlt: 'Logo aplikasi Sistem POS dan Akuntansi Tahu Tempe Mang Odoy',
      imageFit: 'contain',
      imageNote:
        'Ikon aplikasi Sistem POS & Akuntansi untuk kasir harian, pembukuan kas, dan piutang warung.',
      url: 'https://github.com/Riza2803/Sistem-POS-TahuTempe',
      urlLabel: 'Lihat di GitHub',
      featured: true,
    },
    {
      id: 'business-landing-mang-odoy',
      name: 'Website Profil Usaha',
      client: 'Pabrik Tahu Tempe Mang Odoy',
      category: 'Website Usaha',
      description:
        'Website profil usaha produksi tahu dan tempe dengan katalog produk harian (tahu goreng, tempe plastik, tempe daun pisang), alur produksi dapur, dan pemesanan WhatsApp.',
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
      image: './assets/img/landing-tahutempe.webp',
      imageWidth: 1024,
      imageHeight: 640,
      imageAlt: 'Tangkapan layar website profil Pabrik Tahu Tempe Mang Odoy',
      imageFit: 'cover',
      url: 'https://tahutempe-mangodoy.web.id',
      urlLabel: 'Kunjungi Website',
    },
    {
      id: 'umkm-landing-heri-parabola',
      name: 'Website & Katalog UMKM',
      client: 'Heri Parabola Subang',
      category: 'Website Usaha',
      description:
        'Website profil usaha dan katalog perangkat parabola, receiver, STB, serta CCTV dengan galeri interaktif, pencari paket instalasi, pemesanan WhatsApp, dan panel admin produk.',
      techStack: ['Laravel', 'PHP', 'SQLite', 'JavaScript'],
      image: './assets/img/landing-parabolaheri.webp',
      imageWidth: 1024,
      imageHeight: 640,
      imageAlt: 'Tangkapan layar website profil dan katalog Heri Parabola Subang',
      imageFit: 'cover',
      url: null,
      statusNote: 'Proyek lokal (URL publik belum tersedia)',
    },
  ],

  /**
   * Dokumentasi pengerjaan RZ Tech.
   */
  serviceDocumentations: [
    {
      id: 'lcd-replacement',
      number: '01',
      title: 'Penggantian LCD',
      category: 'Perbaikan Layar',
      summary:
        'Penggantian panel layar laptop dan smartphone yang retak, bergaris, atau mati total, dilanjutkan uji kecerahan dan respons sentuh.',
      deviceExample: 'Laptop & Smartphone',
      icon: 'screen',
      image: './assets/img/doc-lcd.jpg',
      imageAlt: 'Penggantian panel LCD smartphone di meja servis RZ Tech',
      capturedAt: '',
    },
    {
      id: 'laptop-battery-replacement',
      number: '02',
      title: 'Penggantian Baterai Laptop',
      category: 'Daya & Baterai',
      summary:
        'Pembongkaran baterai lama yang drop atau kembung, pemasangan unit pengganti, serta pengecekan pengisian daya dan suhu kerja.',
      deviceExample: 'Laptop',
      icon: 'battery',
      image: './assets/img/doc-battery.jpg',
      imageAlt: 'Penggantian baterai internal laptop Lenovo dengan unit baru',
      capturedAt: '',
    },
    {
      id: 'os-installation',
      number: '03',
      title: 'Instalasi Sistem Operasi',
      category: 'Instalasi Sistem',
      summary:
        'Instalasi ulang sistem operasi, pemasangan driver, pengaturan partisi, serta instalasi aplikasi kerja dasar sesuai permintaan.',
      deviceExample: 'Windows, Linux & macOS',
      icon: 'os',
      image: './assets/img/doc-os.jpg',
      imageAlt: 'Proses instalasi sistem operasi pada laptop ThinkPad',
      capturedAt: '',
    },
    {
      id: 'it-troubleshooting',
      number: '04',
      title: 'Diagnosa & Troubleshooting IT',
      category: 'Diagnosa & Performa',
      summary:
        'Pemeriksaan kendala performa lambat, error aplikasi, boot bermasalah, pengujian hardware open-bench, dan diagnosa komponen dasar.',
      deviceExample: 'Laptop, PC & Software',
      icon: 'wrench',
      image: './assets/img/doc-troubleshooting.jpg',
      imageAlt: 'Pengujian open-bench motherboard ASUS, VGA, RAM, dan SSD PC desktop',
      capturedAt: '',
    },
  ],

  /**
   * Katalog perangkat RZ Second.
   * Tambahkan item ke array `products` saat unit ready tersedia.
   */
  rzSecond: {
    intro:
      'RZ Second melayani jual beli perangkat elektronik bekas serta pencarian laptop atau smartphone berdasarkan spesifikasi dan anggaran yang Anda tentukan.',
    offerings: [
      {
        title: 'Jual beli perangkat bekas',
        detail:
          'Smartphone dan laptop pilihan yang dicek kondisi fisik, layar, baterai, serta fungsi dasarnya.',
      },
      {
        title: 'Pencarian sesuai bujet (Request Unit)',
        detail:
          'Kirim kebutuhan pemakaian dan kisaran dana agar kami bantu mencarikan unit yang cocok sebelum transaksi.',
      },
    ],
    requestService: {
      badgeLabel: 'Pre-Order / Request Unit',
      heading: 'Pencarian & Pemesanan Unit Bekas Sesuai Bujet (Pre-Order / Request Unit)',
      description:
        'Stok unit siap kirim di katalog sedang menunggu pembaruan. Sambil menunggu stok ready masuk, Anda dapat langsung mengajukan pencarian laptop atau smartphone bekas sesuai kebutuhan dan anggaran.',
      steps: [
        'Sebutkan kebutuhan pemakaian, tipe perangkat, dan kisaran bujet Anda lewat WhatsApp.',
        'Tim kami mencarikan opsi unit yang sesuai dan melakukan cek fisik, layar, baterai, serta fungsi secara transparan.',
        'Unit yang sudah disetujui berlanjut ke serah terima langsung di area Subang atau pengiriman sesuai kesepakatan.',
      ],
      ctaLabel: 'Ajukan Pencarian Unit via WhatsApp',
      ctaHref:
        'https://wa.me/6285601546289?text=Halo%20RZ%20Second%2C%20saya%20ingin%20request%20pencarian%20unit%20bekas.%0APerangkat%3A%20%0AKebutuhan%2FBujet%3A%20',
    },
    products: [],
  },

  advantages: [
    {
      number: '01',
      title: 'Solusi Sesuai Kebutuhan',
      description:
        'Setiap perbaikan perangkat maupun pengembangan sistem disesuaikan dengan kebutuhan nyata, alur kerja usaha, dan prioritas pengguna.',
    },
    {
      number: '02',
      title: 'Biaya Terjangkau untuk UMKM',
      description:
        'Biaya pengerjaan disusun realistis agar dapat dijangkau oleh individu, mahasiswa, dan pelaku UMKM di Subang maupun daerah lain.',
    },
    {
      number: '03',
      title: 'Komunikasi & Diagnosa Terbuka',
      description:
        'Diagnosa kendala, estimasi biaya, dan progres pekerjaan disampaikan secara terbuka sebelum serta selama proses berlangsung.',
    },
    {
      number: '04',
      title: 'Siap Berkembang Bertahap',
      description:
        'Website dan aplikasi dirancang terstruktur sehingga fitur baru dapat ditambahkan bertahap saat skala usaha berkembang.',
    },
  ],

  about: {
    lead:
      'RZ Group adalah bisnis teknologi independen berbasis di Subang, Jawa Barat, yang melayani solusi IT dan pengembangan sistem digital untuk individu serta pelaku UMKM.',
    paragraphs: [
      'Kami melayani konsultasi tatap muka dan survei kebutuhan langsung di area Subang, sekaligus menerima pengerjaan secara remote untuk klien di luar kota.',
      'Saat ini kami memprioritaskan dua lini utama yang aktif dikembangkan: RZ Tech untuk perbaikan dan perawatan perangkat, serta RZ Dev untuk pembuatan website, landing page UMKM, dan aplikasi web bisnis.',
      'Di samping itu, RZ Second hadir sebagai layanan jual beli dan pencarian perangkat elektronik bekas agar kebutuhan hardware pelanggan tetap tertangani dalam satu pintu.',
    ],
    facts: [
      { label: 'Nama bisnis', value: 'RZ Group' },
      { label: 'Basis lokasi', value: 'Subang, Jawa Barat (tatap muka & remote)' },
      { label: 'Domain', value: 'group.rz-af.web.id' },
      { label: 'Fokus aktif', value: 'RZ Tech & RZ Dev' },
      { label: 'Layanan pendukung', value: 'RZ Second' },
      { label: 'Tagline', value: 'Commerce. Technology. Development.' },
    ],
  },

  contact: {
    headline: 'Punya kebutuhan servis, website, atau unit bekas? Mari diskusikan.',
    description:
      'Berbasis di Subang, Jawa Barat. Melayani konsultasi tatap muka atau survei di area Subang serta diskusi dan pengerjaan secara remote.',
    channels: [
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        displayValue: '0856-0154-6289',
        description:
          'Saluran cepat untuk tanya estimasi servis, konsultasi website/aplikasi RZ Dev, atau request unit RZ Second.',
        url: 'https://wa.me/6285601546289',
        actionLabel: 'Chat WhatsApp',
        isPlaceholder: false,
      },
      {
        id: 'instagram',
        label: 'Instagram',
        displayValue: '@rz.groupp_',
        description:
          'Dokumentasi pengerjaan harian, pembaruan proyek web, dan info unit bekas.',
        url: 'https://www.instagram.com/rz.groupp_/',
        actionLabel: 'Buka Instagram',
        isPlaceholder: false,
      },
      {
        id: 'portfolio',
        label: 'Portofolio Pengembang',
        displayValue: 'rz-af.web.id',
        description:
          'Kunjungi portofolio pribadi pengembang untuk melihat riwayat proyek lengkap.',
        url: 'https://rz-af.web.id',
        actionLabel: 'Kunjungi rz-af.web.id',
        isPlaceholder: false,
      },
    ],
  },
};
