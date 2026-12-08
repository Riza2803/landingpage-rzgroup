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
    tagline: 'Commerce. Technology. Development.',
    logo: './assets/brand/logo-rz-group.jpg',
  },

  businessLines: [
    {
      id: 'rz-tech',
      code: '01',
      name: 'RZ Tech',
      subtitle: 'IT Services & Device Repair',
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
        'IT troubleshooting',
      ],
      ctaLabel: 'Lihat dokumentasi servis',
      ctaHref: '#documentation',
    },
    {
      id: 'rz-dev',
      code: '02',
      name: 'RZ Dev',
      subtitle: 'Web & Software Development',
      priority: 'primary',
      statusLabel: 'Aktif dikembangkan',
      icon: 'code',
      logo: './assets/brand/logo-rz-dev.png',
      logoAlt: 'Logo resmi RZ Dev',
      surface: 'dark',
      description:
        'Pengembangan website profil usaha, landing page UMKM, hingga aplikasi web pencatatan transaksi dan operasional bisnis.',
      services: [
        'Pembuatan website',
        'Pembuatan landing page UMKM',
        'Pengembangan web application',
        'Sistem Point of Sale (POS)',
        'Sistem akuntansi',
        'Sistem informasi',
        'Custom software development',
      ],
      ctaLabel: 'Lihat proyek RZ Dev',
      ctaHref: '#projects',
    },
    {
      id: 'rz-second',
      code: '03',
      name: 'RZ Second',
      subtitle: 'Pre-owned Devices & Marketplace',
      priority: 'secondary',
      statusLabel: 'Layanan pendukung',
      icon: 'smartphone',
      logo: './assets/brand/logo-rz-second.png',
      logoAlt: 'Logo resmi RZ Second',
      surface: 'band',
      description:
        'Jual beli smartphone dan laptop bekas serta pencarian unit berdasarkan kebutuhan dan anggaran pelanggan.',
      services: [
        'Jual beli smartphone dan laptop bekas',
        'Pencarian perangkat berdasarkan kebutuhan pelanggan',
      ],
      ctaLabel: 'Lihat katalog perangkat',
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
      name: 'POS & Accounting System',
      client: 'Tahu Tempe Mang Odoy',
      category: 'Web Application',
      description:
        'Sistem pencatatan transaksi kasir, pembukuan kas harian, kontrol piutang warung langganan, dan manajemen bahan baku untuk usaha produksi tahu dan tempe.',
      techStack: ['Laravel', 'PHP', 'SQLite', 'Tailwind CSS'],
      image: './assets/img/pos-tahutempe.webp',
      imageWidth: 1024,
      imageHeight: 1024,
      imageAlt: 'Logo aplikasi Sistem POS dan Akuntansi Tahu Tempe Mang Odoy',
      imageFit: 'contain',
      imageNote: 'Logo aplikasi (placeholder screenshot antarmuka POS)',
      url: 'https://github.com/Riza2803/Sistem-POS-TahuTempe',
      urlLabel: 'View Project',
      featured: true,
    },
    {
      id: 'business-landing-mang-odoy',
      name: 'Business Landing Page',
      client: 'Pabrik Tahu Tempe Mang Odoy',
      category: 'Web Development',
      description:
        'Website profil usaha produksi tahu dan tempe dengan katalog produk harian (tahu goreng, tempe plastik, tempe daun pisang), alur produksi dapur, dan pemesanan WhatsApp.',
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
      image: './assets/img/landing-tahutempe.webp',
      imageWidth: 1024,
      imageHeight: 640,
      imageAlt: 'Tangkapan layar website profil Pabrik Tahu Tempe Mang Odoy',
      imageFit: 'cover',
      url: 'https://tahutempe-mangodoy.web.id',
      urlLabel: 'View Project',
    },
    {
      id: 'umkm-landing-heri-parabola',
      name: 'UMKM Landing Page',
      client: 'Heri Parabola Subang',
      category: 'Web Development',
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
   * Untuk menambah foto asli, simpan gambar di assets/img/ lalu isi:
   * `image: './assets/img/nama-file.webp'`, `imageAlt: '...'`, `capturedAt: 'Des 2026'`
   */
  serviceDocumentations: [
    {
      id: 'lcd-replacement',
      number: '01',
      title: 'Penggantian LCD',
      category: 'Hardware Display',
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
      category: 'Power & Battery',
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
      category: 'System Setup',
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
      title: 'IT Troubleshooting',
      category: 'Diagnostics',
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
   * Tambahkan item ke array `products` saat unit tersedia.
   * Contoh item:
   * {
   *   id: 'thinkpad-t14-gen1',
   *   name: 'Lenovo ThinkPad T14 Gen 1',
   *   category: 'Laptop',
   *   condition: 'Bekas mulus, baterai normal',
   *   priceIdr: 4800000,
   *   specs: ['Core i5-10310U', 'RAM 16GB', 'SSD 256GB NVMe', '14" FHD'],
   *   description: 'Siap pakai untuk kuliah dan kerja kantoran. Unit dan charger original.',
   *   warrantyNote: 'Garansi cek personal 7 hari',
   *   image: './assets/img/thinkpad-t14.webp',
   *   imageAlt: 'Foto Lenovo ThinkPad T14 Gen 1 bekas',
   *   available: true,
   * }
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
        title: 'Pencarian sesuai kebutuhan',
        detail:
          'Kirim kebutuhan pemakaian dan kisaran dana agar kami bantu mencarikan unit yang cocok.',
      },
    ],
    emptyState: {
      heading: 'Stok perangkat saat ini sedang kosong',
      description:
        'Belum ada unit bekas yang tersedia di katalog sekarang. Hubungi RZ Second untuk meminta bantuan pencarian unit sesuai kebutuhan Anda.',
      ctaLabel: 'Hubungi RZ Second',
      ctaHref: '#contact',
    },
    products: [],
  },

  advantages: [
    {
      number: '01',
      title: 'Personalized Solutions',
      description:
        'Setiap perbaikan perangkat maupun pengembangan sistem disesuaikan dengan kebutuhan nyata, alur kerja, dan prioritas pengguna.',
    },
    {
      number: '02',
      title: 'Affordable Services',
      description:
        'Biaya pengerjaan disusun realistis agar dapat dijangkau oleh individu, mahasiswa, dan pelaku UMKM yang baru membangun sistem digital.',
    },
    {
      number: '03',
      title: 'Transparent Communication',
      description:
        'Diagnosa kendala, estimasi biaya, dan progres pekerjaan disampaikan secara terbuka sebelum serta selama proses berlangsung.',
    },
    {
      number: '04',
      title: 'Continuous Development',
      description:
        'Website dan aplikasi dirancang terstruktur sehingga fitur baru dapat ditambahkan bertahap saat skala usaha berkembang.',
    },
  ],

  about: {
    lead:
      'RZ Group adalah bisnis teknologi independen yang berfokus pada layanan IT dan pengembangan solusi digital untuk individu serta pelaku usaha.',
    paragraphs: [
      'Saat ini kami memprioritaskan dua lini utama yang aktif dikembangkan: RZ Tech untuk perbaikan dan perawatan perangkat, serta RZ Dev untuk pembuatan website, landing page UMKM, dan aplikasi web bisnis.',
      'Di samping itu, RZ Second hadir sebagai layanan jual beli dan pencarian perangkat elektronik bekas agar kebutuhan hardware pelanggan tetap tertangani dalam satu pintu.',
    ],
    facts: [
      { label: 'Nama bisnis', value: 'RZ Group' },
      { label: 'Domain', value: 'group.rz-af.web.id' },
      { label: 'Fokus aktif', value: 'RZ Tech & RZ Dev' },
      { label: 'Layanan pendukung', value: 'RZ Second' },
      { label: 'Tagline', value: 'Commerce. Technology. Development.' },
    ],
  },

  contact: {
    headline: "Have a project in mind? Let's talk.",
    description:
      'Diskusikan kebutuhan perbaikan perangkat, pembuatan website atau aplikasi bisnis, maupun pencarian unit elektronik bekas melalui saluran di bawah ini.',
    channels: [
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        displayValue: '0856-0154-6289',
        description:
          'Saluran cepat untuk tanya estimasi servis, proyek RZ Dev, atau pencarian unit RZ Second.',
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
        url: 'https://www.instagram.com/rz.groupp_?jplx=azdvNjYwanp1Zm02',
        actionLabel: 'Buka Instagram',
        isPlaceholder: false,
      },
      {
        id: 'portfolio',
        label: 'Personal Portfolio',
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
