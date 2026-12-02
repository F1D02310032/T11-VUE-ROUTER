# Tugas 11 - Front End Dasar (Vue)

## Identitas
- Nama: **ADITYA**
- NIM: **F1D02310032**
- Tema data: Koleksi buku

Identitas di atas juga ditampilkan pada aplikasi dan screenshot.

## Cara Menjalankan
1. Pastikan Node.js dan npm sudah terpasang.
2. Dari akar repository, jalankan `npm install`.
3. Jalankan `npm run dev`, lalu buka alamat lokal yang ditampilkan Vite (biasanya `http://localhost:5173`).
4. Untuk membuat build produksi, jalankan `npm run build`.

## Halaman dan Rute

| Rute | Halaman | Isi |
|---|---|---|
| `/` | Beranda | Sambutan dan tautan ke koleksi buku |
| `/buku` | Daftar buku | Delapan buku ditampilkan dengan `v-for`, `:key`, serta tautan ke detail |
| `/buku/:id` | Detail buku | Semua field buku berdasarkan ID; ID yang tidak tersedia menampilkan pesan dan tautan kembali |
| `/tentang` | Tentang | Identitas pembuat dan jumlah koleksi yang dihitung dari array |
| `/:pathMatch(.*)*` | 404 | Pesan halaman tidak ditemukan dan tautan kembali ke beranda |

## Pengujian

Semua skenario diuji: navigasi menu berpindah halaman tanpa reload, detail valid menampilkan data yang dipilih, `/buku/999` menampilkan pesan tidak ditemukan, dan `/asal-asalan` menampilkan halaman 404. `npm run build` berhasil.

Screenshot pengujian disimpan di folder `screenshot/`:

| Nama file | Keterangan |
|---|---|
| `01-beranda.png` | Beranda dan navigasi |
| `02-daftar-buku.png` | Daftar koleksi |
| `03-detail-buku.png` | Detail buku dari daftar |
| `04-detail-tidak-ditemukan.png` | Pesan untuk `/buku/999` |
| `05-tentang.png` | Identitas dan jumlah data |
| `06-halaman-404.png` | Halaman `/asal-asalan` |
| `07-build-berhasil.png` | Identitas aplikasi dan terminal setelah `npm run build` berhasil |

## Deklarasi Penggunaan AI

Saya menggunakan AI assistant melalui Copilot SDK di VS Code untuk membantu menyusun struktur awal aplikasi, contoh data buku, tampilan Vue, dan README. Contoh prompt: “Buat aplikasi Vue 3 dengan Vue Router bertema katalog buku, rute beranda/daftar/detail/tentang/404, dan delapan data buku dengan minimal empat field.”

| Bagian | Alat AI | Dipakai untuk apa | Cara saya memeriksa hasilnya |
|---|---|---|---|
| `src/data/buku.js` | Copilot SDK di VS Code | Menyusun delapan contoh data buku | Periksa setiap ID, judul, penulis, tahun, dan genre |
| `src/main.js`, `src/App.vue`, `src/views/`, `src/style.css`, `src/data/identitas.js` | Copilot SDK di VS Code | Membantu menyusun routing, tampilan, gaya, dan placeholder identitas | Jalankan aplikasi, uji setiap rute dan tautan, lalu periksa hasil build |
| `README.md` | Copilot SDK di VS Code | Membantu menyusun dokumentasi dan deklarasi | Cocokkan instruksi dengan file dan perintah proyek |

## Kesimpulan & Kendala

1. `RouterLink` berpindah rute di dalam aplikasi Vue tanpa memuat ulang seluruh dokumen. `<a href>` biasa melakukan navigasi browser dan memuat halaman kembali.
2. `route.params.id` adalah teks, sedangkan `id` pada data buku berupa angka. Karena itu parameter dikonversi dengan `Number()` sebelum dibandingkan.

Kendala: build awal belum mengenali komponen Vue karena plugin Vue belum dikonfigurasi di Vite. Masalah diselesaikan dengan menambahkan plugin Vue ke konfigurasi Vite, lalu build berhasil. Identitas ditampilkan di header agar terlihat pada screenshot.
