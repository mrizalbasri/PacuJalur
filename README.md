# Pacu Jalur — Preserving Heritage Through Design (Culture Verse)

> Sebuah landing page edukatif-promosional premium yang mengangkat **Pacu Jalur**, tradisi dayung perahu panjang bersejarah dari Kuantan Singingi, Riau — ditetapkan sebagai Warisan Budaya Takbenda (WBTb) Indonesia pada 2015 (SK 186/M/2015).

Dibuat khusus untuk **SDGs Creative Web Competition — BytesFest 2026**
* **Sub Tema:** *Culture Verse — Preserving Heritage Through Design* (SDG 11 - Kota dan Pemukiman yang Berkelanjutan)
* **Kategori:** Web Statis (Front-End Only)

---

## 🎨 Konsep Visual & Desain Premium

Desain landing page ini dirancang dengan gaya **Editorial Premium** menggunakan sentuhan budaya khas Melayu Riau:
- **Palet Warna Budaya:** Warna dasar krem hangat (`#F4F3EE`), emerald hijau tua khas Melayu (`#0C3E3B`), aksen merah berani (`#C83E4D`), dan emas kejayaan (`#E5A93B`).
- **Watermark Tenun Songket Riau:** Pola geometris Songket Melayu tradisional yang diintegrasikan secara elegan menggunakan data-URI SVG ringan sebagai latar belakang.
- **Ornamen Pucuk Rebung:** Ilustrasi ornamen tradisional Melayu *Pucuk Rebung* (simbol pertumbuhan dan kekuatan gotong royong) menjadi pembatas antarbagian.
- **Foto Asli:** Foto festival 2025 dan arsip KITLV 1927 berlisensi Creative Commons, dengan kredit di bagian Sumber.

---

## 🚀 Kepatuhan Regulasi & Kinerja Tinggi

Sesuai dengan **Ketentuan Karya Poin 5** kompetisi BytesFest 2026:
- **Bebas Penyimpanan Klien (LocalStorage/SessionStorage/Database):** Seluruh fungsionalitas web berjalan 100% statis. Fitur toggle bahasa dikontrol menggunakan *in-memory state* Javascript biasa (tanpa menyentuh `localStorage` atau `sessionStorage` untuk menghindari diskualifikasi).
- **Performa Ringkas & Modern (Tailwind CSS v4):** Terintegrasi penuh menggunakan **Tailwind CSS v4** melalui Vite plugin resmi Astro. Gaya visual dikompilasi secara ultra-cepat, menggabungkan kepraktisan *utility classes* dengan ornamen budaya tradisional yang tersemat rapi.

---

## ✨ Fitur Utama

- [x] **Akurasi Budaya:** Bebas dari kesalahan istilah populer (menggunakan "perahu panjang tradisional", bukan "perahu naga" yang merupakan tradisi lain).
- [x] **Bilingual Toggle (ID/EN):** Perpindahan bahasa instan menggunakan tombol geser *pill slider* yang interaktif.
- [x] **Jam Live WIB:** Penunjuk waktu lokal Tepian Narosa, Kuantan Singingi yang berjalan secara real-time.
- [x] **Lini Masa Sejarah:** Dari perahu angkut abad ke-17 sampai Pacu Jalur viral pada 2025.
- [x] **Enam Tahap Pembuatan Jalur:** Dari rapek banjar sampai turun mandi, dirangkum dari penelitian Universitas Riau.
- [x] **Penjelajah Peran:** Enam bagian jalur (Tukang Tari, Tukang Concang, Jalur, Anak Pacu, Dayung, Tukang Onjai) pada ilustrasi interaktif.
- [x] **Pantun Adat:** Pantun pembuatan jalur beserta maknanya.
- [x] **Dampak SDG:** Target 11.4 (warisan budaya), 8.9 (wisata berkelanjutan), dan 15.2 (hutan lestari).
- [x] **Sumber Terbuka:** Daftar rujukan tulisan dan kredit foto tercantum di halaman.

---

## 📁 Struktur Berkas Modular

Proyek ini telah direfaktorisasi dari berkas tunggal menjadi struktur komponen Astro yang bersih dan modular:

```
.
├── src/
│   ├── components/
│   │   ├── Hero.astro         # Navbar, jam WIB, bilingual toggle, & hero
│   │   ├── History.astro      # Fakta kunci & lini masa
│   │   ├── Making.astro       # Enam tahap pembuatan jalur
│   │   ├── Flight.astro       # Foto udara: menyusuri jalur & kaca pembesar
│   │   ├── Anatomy.astro      # Peran di atas jalur
│   │   ├── Philosophy.astro   # Pantun adat & nilai
│   │   ├── Benefits.astro     # Dampak terhadap SDG
│   │   ├── Footer.astro       # Tentang, sumber, & footer
│   │   ├── Logo.astro         # Logo anak coki di haluan
│   │   └── T.astro            # Teks dwibahasa ID/EN
│   ├── layouts/
│   │   └── Layout.astro       # Template HTML dasar & CSS Variables global
│   └── pages/
│       └── index.astro        # Berkas halaman utama (hanya mengimpor komponen)
├── public/
│   └── images/                # Foto Pacu Jalur (.webp)
├── astro.config.mjs           # Konfigurasi Astro
├── README.md
└── DESIGN.md                  # Dokumen konsep visual & filosofi detail
```

---

## 💻 Cara Menjalankan Proyek Secara Lokal

1. **Unduh Dependensi:**
   ```bash
   npm install
   ```

2. **Jalankan Server Development:**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:4321` di browser Anda.

3. **Build Kompilasi Produksi:**
   ```bash
   npm run build
   ```
   Kompilasi statis akan dihasilkan di folder `/dist` dalam waktu kurang dari 1 detik.

---

## 👤 Author

**Muhammad Rizal Basri**
*Informatics — President University (Pekanbaru Campus)*

*Dibuat dengan cinta untuk pelestarian budaya Kuantan Singingi, Riau.*