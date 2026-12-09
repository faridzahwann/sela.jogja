# SELA Website

Website media digital SELA menggunakan HTML, CSS, dan JavaScript murni. Tidak membutuhkan Node.js, npm, framework, atau database untuk menjalankan versi awal.

## 1. Menjalankan website di Visual Studio Code

1. Unduh dan ekstrak `sela-website-html-css-js.zip`.
2. Buka Visual Studio Code.
3. Pilih **File > Open Folder**.
4. Pilih folder `sela-website`.
5. Buka file `index.html`.

### Cara menjalankan

**Pilihan A: Live Server (disarankan)**

1. Buka menu Extensions di VS Code.
2. Cari ekstensi **Live Server**.
3. Instal ekstensi tersebut.
4. Klik kanan `index.html`.
5. Pilih **Open with Live Server**.

**Pilihan B: Tanpa ekstensi**

Jika Python tersedia di komputer, buka terminal VS Code di folder project, lalu jalankan:

```bash
python -m http.server 5500
```

Buka browser dan akses:

```text
http://localhost:5500
```

## 2. Struktur folder

```text
sela-website/
├── index.html
├── README.md
├── assets/
│   └── favicon.svg
├── css/
│   └── styles.css
└── js/
    ├── data.js
    └── app.js
```

## 3. Mengubah konten & menambah artikel manual

Buka `js/data.js`.

Di sana kamu dapat mengubah:
- Nama dan deskripsi SELA.
- Tautan Instagram.
- Email redaksi.
- Empat kategori konten.
- Daftar artikel lengkap maupun ide artikel (pada array `articles`).
- Foto ilustrasi setiap artikel.
- Nama anggota tim.

Untuk menambah artikel lengkap secara manual, tambahkan objek baru di awal array `articles` pada `js/data.js`:

```javascript
{
  slug: "judul-artikel-baru",
  category: "suara", // "cerita", "lokal", "suara", atau "report"
  label: "Artikel Opini",
  author: "Redaksi SELA",
  title: "Judul Artikel Baru",
  excerpt: "Subjudul atau ringkasan singkat artikel.",
  image: "assets/foto-artikel.jpg",
  content: [
    "Paragraf pertama artikel...",
    "Paragraf kedua artikel..."
  ],
  sourceNotes: [
    "Sumber fakta atau referensi (opsional)."
  ]
}
```

Entri tanpa properti `content` otomatis tetap ditampilkan sebagai **ide editorial**.

## 4. Mengatur Instagram dan email

Di bagian `site` dalam `js/data.js`, ubah:

```javascript
instagramUrl: "https://www.instagram.com/username/",
instagramHandle: "@username",
contactEmail: "alamat-email-redaksi"
```

Ganti dengan akun dan email resmi SELA. Jangan gunakan data contoh sebagai kontak publik.

## 5. Fitur yang sudah tersedia

- Homepage editorial.
- Navigasi desktop dan mobile.
- Halaman SELA Cerita, Lokal, Suara, dan Report.
- Halaman detail ide artikel.
- Halaman Tentang SELA.
- Halaman Kontak dengan validasi frontend.
- Pencarian artikel berdasarkan judul, deskripsi, dan kategori.
- Rekomendasi ide lain dalam kategori yang sama.
- Tombol salin judul.
- Responsive layout untuk mobile, tablet, dan desktop.
- Metadata dasar dan favicon.

## 6. Catatan teknis

- Foto menggunakan URL gambar Unsplash. Koneksi internet diperlukan agar foto eksternal tampil.
- Font menggunakan Google Fonts. Jika tidak tersedia, browser memakai font fallback.
- Formulir kontak belum mengirim data ke server.
- Belum ada CMS, login admin, database, atau penyimpanan artikel.
- Data artikel saat ini tersimpan lokal di `js/data.js`.
- Website menggunakan hash routing, sehingga navigasi dapat berjalan tanpa server backend.

## 7. Pengembangan berikutnya

Setelah tampilan awal disetujui, project dapat dikembangkan dengan:
1. CMS redaksi.
2. Login admin dan editor.
3. Database artikel.
4. Upload gambar.
5. Draft, review, dan publish.
6. Pengaturan SEO artikel.
7. Analytics pembaca.
8. Deployment ke hosting dan domain SELA.
