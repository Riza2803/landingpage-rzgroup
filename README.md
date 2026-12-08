# RZ Group Landing Page

Website profil bisnis statis untuk **RZ Group** (`https://group.rz-af.web.id`) dengan tagline *Commerce. Technology. Development.*

## Lini Bisnis

- **RZ Tech** (prioritas aktif): perbaikan laptop dan smartphone, penggantian LCD dan baterai, instalasi sistem operasi/software, serta IT troubleshooting.
- **RZ Dev** (prioritas aktif): pembuatan website, landing page UMKM, web application, sistem Point of Sale (POS), sistem akuntansi, sistem informasi, dan custom software.
- **RZ Second** (layanan pendukung): jual beli smartphone dan laptop bekas serta pencarian perangkat berdasarkan kebutuhan pelanggan.

## Teknologi

- **HTML5 semantik** (`index.html`): metadata SEO, Open Graph, Twitter Card, JSON-LD `Organization`, dan skip link aksesibilitas.
- **CSS3** (`css/style.css`): palet monokrom penuh (`#F8F9FA` sampai `#212529`), layout mobile-first, kontras WCAG AA/AAA, dan dukungan `prefers-reduced-motion: reduce`.
- **Vanilla JavaScript** (`js/data.js`, `js/main.js`): arsitektur statis tanpa database, login, dashboard admin, atau build step.
- **Library animasi lokal** (`js/vendor/`, dimuat dengan `defer` tanpa CDN):
  - `gsap.min.js` dan `ScrollTrigger.min.js`: reveal saat scroll, progress bar, dan parallax transform.
  - `lenis.min.js`: smooth scroll yang tersinkron ke `gsap.ticker`.
  - `motion.min.js`: micro-interaction tombol, kartu cepat hero, dan menu mobile.

## Struktur Folder

```text
landingpage-rzgroup/
├── index.html                    # Halaman utama & metadata SEO
├── robots.txt                    # Aturan crawler mesin pencari
├── AGENTS.md                     # Rule workspace project
├── README.md                     # Dokumentasi project
├── anti-slop/
│   └── audit-001-2026-12-08.md   # Laporan audit copy dan UI
├── assets/
│   ├── brand/                    # Logo resmi RZ Group, sub-brand, dan favicon
│   │   ├── favicon-rz.png
│   │   ├── logo-rz-dev.png
│   │   ├── logo-rz-group.jpg
│   │   ├── logo-rz-second.png
│   │   └── logo-rz-tech.jpg
│   └── img/                      # Gambar proyek (.webp) & dokumentasi servis (.jpg)
│       ├── doc-battery.jpg
│       ├── doc-lcd.jpg
│       ├── doc-os.jpg
│       ├── doc-troubleshooting.jpg
│       ├── landing-parabolaheri.webp
│       ├── landing-tahutempe.webp
│       └── pos-tahutempe.webp
├── css/
│   └── style.css                 # Token desain & styling responsif
└── js/
    ├── data.js                   # Pusat data layanan, proyek, dokumentasi, produk, kontak
    ├── main.js                   # Render konten, navigasi mobile, Lenis, GSAP, Motion
    └── vendor/                   # Library animasi lokal (minified)
        ├── ScrollTrigger.min.js
        ├── gsap.min.js
        ├── lenis.min.js
        └── motion.min.js
```

## Instalasi

Project ini adalah website statis murni tanpa `npm install` dan tanpa `node_modules`.

```bash
git clone https://github.com/Riza2803/landingpage-rzgroup.git
cd landingpage-rzgroup
```

## Menjalankan Secara Lokal

Anda bisa membuka `index.html` langsung di browser atau memakai server lokal agar tampilan sama seperti di hosting.

**Python 3:**
```bash
python3 -m http.server 4321 --bind 127.0.0.1
```
Buka `http://127.0.0.1:4321/`.

**Node.js:**
```bash
npx serve . -l 4321
```

**VS Code:** klik kanan `index.html`, lalu pilih **Open with Live Server**.

## Memperbarui Konten

Seluruh konten bisnis berada di `js/data.js` (`window.RZ_DATA`) sehingga pembaruan tidak memerlukan perubahan struktur `index.html`.

- **Identitas & tagline**: ubah objek `site` di `js/data.js` (serta `<title>` dan meta tag di `index.html` jika nama/domain berubah).
- **Layanan tiap lini bisnis**: ubah array `businessLines` (`rz-tech`, `rz-dev`, `rz-second`).
- **Keunggulan (`Why RZ Group`)**: ubah array `advantages`.
- **Tentang kami (`About Us`)**: ubah objek `about`.
- **Kontak**: ubah array `contact.channels`. Isi `url: null` dan `isPlaceholder: true` jika salah satu saluran belum aktif agar tidak menjadi tautan mati.
- **Logo & favicon**: ganti file di `assets/brand/` atau ubah properti `logo` pada `businessLines` di `js/data.js`.

## Menambahkan Proyek, Dokumentasi, dan Produk

### 1. Proyek RZ Dev

Simpan screenshot ke `assets/img/` (disarankan `.webp`, rasio `16:10`, lebar `1024px`), lalu tambahkan objek baru ke array `projects` di `js/data.js`:

```js
{
  id: 'nama-unik-proyek',
  name: 'Nama Proyek',
  client: 'Nama Usaha atau Klien',
  category: 'Web Development', // atau 'Web Application'
  description: 'Ringkasan fungsi proyek secara faktual.',
  techStack: ['HTML5', 'CSS3', 'JavaScript'],
  image: './assets/img/screenshot-baru.webp',
  imageWidth: 1024,
  imageHeight: 640,
  imageAlt: 'Tangkapan layar Nama Proyek',
  imageFit: 'cover', // gunakan 'contain' untuk logo persegi
  url: 'https://contoh-domain.web.id', // isi null jika proyek lokal
  urlLabel: 'View Project',
  statusNote: 'Proyek lokal (URL publik belum tersedia)',
}
```

### 2. Dokumentasi Servis RZ Tech

Simpan foto di `assets/img/` (rasio `4:3`), lalu isi `image`, `imageAlt`, dan `capturedAt` pada item di array `serviceDocumentations`:

```js
{
  id: 'lcd-replacement',
  number: '01',
  title: 'Penggantian LCD',
  category: 'Hardware Display',
  summary: 'Deskripsi pengerjaan...',
  deviceExample: 'Laptop & Smartphone',
  icon: 'screen',
  image: './assets/img/doc-lcd.webp',
  imageAlt: 'Penggantian panel LCD laptop 14 inci',
  capturedAt: 'Des 2026',
}
```

### 3. Produk Katalog RZ Second

Simpan foto unit di `assets/img/` (rasio `4:3`), lalu tambahkan objek ke `rzSecond.products`:

```js
{
  id: 'thinkpad-t14-gen1',
  name: 'Lenovo ThinkPad T14 Gen 1',
  category: 'Laptop', // 'Laptop', 'Smartphone', atau 'Elektronik Lainnya'
  condition: 'Bekas mulus, baterai normal',
  priceIdr: 4800000,
  specs: ['Core i5-10310U', 'RAM 16GB', 'SSD 256GB NVMe', '14" FHD'],
  description: 'Siap pakai untuk kuliah dan kerja. Unit dan charger original.',
  warrantyNote: 'Garansi cek personal 7 hari',
  image: './assets/img/thinkpad-t14.webp',
  imageAlt: 'Foto Lenovo ThinkPad T14 Gen 1 bekas',
  available: true,
}
```

Ubah `available: false` atau hapus item saat unit terjual. Jika tidak ada unit aktif, halaman otomatis menampilkan status stok kosong dengan tombol menuju bagian kontak.

## Build & Validasi

Website ini tidak membutuhkan proses build. Sebelum deploy:

1. Cek sintaks JavaScript (opsional jika Node.js terpasang):
   ```bash
   node --check js/data.js && node --check js/main.js
   ```
2. Kompres gambar baru ke `.webp` agar ukuran halaman tetap ringan.
3. Tambahkan file `og-image.png` (`1200x630`) di root jika ingin preview gambar saat link dibagikan di WhatsApp atau media sosial.

## Deployment

### Vercel

1. Push repository ini ke GitHub (`Riza2803/landingpage-rzgroup`).
2. Di dashboard **Vercel**, pilih **Add New** > **Project** > import repository.
3. Set **Framework Preset**: `Other`, kosongkan **Build Command**, isi **Output Directory**: `.`.
4. Klik **Deploy**.

### Cloudflare Pages

1. Di dashboard **Cloudflare**, buka **Workers & Pages** > **Create** > **Pages** > **Connect to Git**.
2. Pilih repository `landingpage-rzgroup`.
3. Set **Framework preset**: `None`, kosongkan **Build command**, isi **Build output directory**: `.`.
4. Klik **Save and Deploy**.

## Menghubungkan Custom Domain (`group.rz-af.web.id`)

**Vercel:**
1. Buka **Settings** > **Domains** > tambahkan `group.rz-af.web.id`.
2. Tambahkan record DNS di panel domain `rz-af.web.id`:
   - **Type**: `CNAME`
   - **Name**: `group`
   - **Target**: `cname.vercel-dns.com` (atau target spesifik yang ditampilkan Vercel)
3. Tunggu status **Valid Configuration** dan SSL HTTPS aktif otomatis.

**Cloudflare Pages:**
1. Buka tab **Custom domains** > **Set up a custom domain** > masukkan `group.rz-af.web.id`.
2. Jika DNS `rz-af.web.id` berada di Cloudflare yang sama, klik **Activate domain**. Jika di registrar lain, buat record `CNAME` `group` ke `<nama-project>.pages.dev`.

## Kontak

- Website: `https://group.rz-af.web.id`
- WhatsApp: `0856-0154-6289` (`https://wa.me/6285601546289`)
- Instagram: `@rz.groupp_` (`https://www.instagram.com/rz.groupp_?jplx=azdvNjYwanp1Zm02`)
- Personal Portfolio: `https://rz-af.web.id`
