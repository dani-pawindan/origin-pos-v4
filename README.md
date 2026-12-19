# ORIGIN POS Retail Edition v0.6

Pembaruan dari v0.5 dengan fokus perbaikan identitas toko pada struk dan layout cetak thermal.

## Pembaruan v0.6
- Menormalkan data identitas toko yang tersimpan di localStorage agar nama, alamat, nomor HP/WhatsApp, dan pesan penutup tetap terbaca.
- Tombol Simpan menyimpan ulang data toko dan memuat kembali nilai tersimpan.
- Pratinjau struk memakai format ringkas dengan identitas toko.
- Cetak membuka dokumen struk terpisah dengan lebar 58 mm dan tinggi mengikuti jumlah item, untuk menghindari konten kecil di halaman A4.
- Cetak memakai dialog cetak Android/browser. Keberhasilan ukuran kertas tetap bergantung pada dukungan browser dan printer.

## Upload GitHub Pages
Ekstrak ZIP, lalu unggah semua file di dalam folder ini langsung ke root repository. Jangan unggah folder pembungkusnya.

## Catatan penting
- Data produk, transaksi, stok, dan pengaturan tetap tersimpan lokal di browser/perangkat ini.
- Tidak ada cloud sync, login, backup otomatis, atau integrasi pembayaran.
- Koneksi Bluetooth ESC/POS langsung ke RPP02N belum tersedia. Cetak v0.6 menggunakan dialog cetak Android/browser; jika printer Bluetooth tidak muncul di dialog, diperlukan bridge/aplikasi Android khusus.
- Cadangkan data lokal sebelum mengganti versi. Jangan hapus data situs/browser.
