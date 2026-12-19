# ORIGIN POS Retail Edition v0.4 v0.2

Prototipe kasir warung kelontong untuk HP Android, tablet, dan komputer.

## Fitur prototipe
- Data barang: nama, barcode, harga modal, harga jual, stok, kategori.
- Tambah dan edit barang.
- Input barcode melalui kolom teks: cocok untuk barcode scanner USB/Bluetooth yang bertindak seperti keyboard.
- Pencarian manual berdasarkan nama/barcode.
- Pemindaian kamera jika browser mendukung BarcodeDetector dan halaman dibuka melalui HTTPS.
- Keranjang, validasi stok, pembayaran tunai/non-tunai (non-tunai hanya dicatat manual), kembalian.
- Stok berkurang setelah transaksi tersimpan.
- Stok masuk dan pembaruan harga modal.
- Laporan omzet, estimasi laba kotor, jumlah transaksi.
- Riwayat transaksi dan struk tampilan.
- Data disimpan pada localStorage perangkat dan aset dicache melalui service worker.

## Cara menjalankan
Upload isi folder ini ke Vercel sebagai static site, lalu buka URL HTTPS. Di Android Chrome, pilih menu browser > Tambahkan ke layar utama.

## Catatan pengujian
Gunakan hanya data contoh dahulu. Data hanya tersimpan pada browser/perangkat yang digunakan. Hapus data browser dapat menghapus data aplikasi. Belum ada backend/database cloud, login, multi-user, sinkronisasi antarperangkat, backup, integrasi pembayaran, cetak printer, atau audit log. Kamera barcode memerlukan dukungan BarcodeDetector di browser; bila tidak tersedia, gunakan scanner USB/Bluetooth atau pencarian manual.

## Perhitungan laba
Laba kotor prototipe = (harga jual saat transaksi - harga modal tersimpan pada produk) x jumlah. Ini bukan laba bersih; belum memasukkan biaya operasional, diskon, pajak, retur, dan perubahan harga modal historis yang lebih kompleks.


## v0.4 - Cetak struk (uji awal)
- Menambahkan tombol **Cetak struk** pada dialog transaksi selesai.
- Mengatur tata letak cetak untuk kertas thermal 58 mm melalui dialog cetak browser Android/desktop.
- Hasil cetak bergantung pada dukungan printer dan layanan cetak yang tersedia di perangkat.
- **Belum ada koneksi Bluetooth ESC/POS langsung dari halaman GitHub Pages.** Jika RPP02N tidak muncul pada dialog cetak Android, dibutuhkan aplikasi Android pembungkus/bridge khusus untuk koneksi Bluetooth.
- Tetap prototipe lokal: data tersimpan di browser/perangkat ini; belum ada cloud sync, login, backup otomatis, atau integrasi pembayaran.


## v0.5 — Pengaturan identitas toko
- Menu Pengaturan Toko untuk nama, alamat, nomor HP/WhatsApp, dan pesan penutup struk.
- Informasi toko disimpan di localStorage browser/perangkat yang digunakan.
- Informasi identitas ditampilkan pada struk transaksi dan pratinjau struk.
- Pratinjau dapat menggunakan contoh struk jika belum ada transaksi.

Catatan: data tetap lokal di browser. Belum ada sinkronisasi cloud atau backup otomatis. Fitur cetak menggunakan dialog cetak browser; koneksi Bluetooth ESC/POS langsung ke RPP02N belum tersedia pada versi ini.
