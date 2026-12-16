# LegalitasAja

Website statis untuk layanan pendampingan administratif pengurusan Nomor Induk Berusaha (NIB). Dibuat dengan HTML, CSS, dan JavaScript murni tanpa backend atau database, sehingga dapat dipublikasikan melalui GitHub Pages.

## Menjalankan secara lokal

Buka `index.html` langsung di browser, atau jalankan server statis sederhana dari direktori repository, misalnya:

```bash
python3 -m http.server 8000
```

Kemudian kunjungi `http://localhost:8000`.

## Publikasi melalui GitHub Pages

1. Unggah file `index.html`, `style.css`, `script.js`, dan `README.md` ke root repository.
2. Buka **Settings → Pages** pada repository GitHub.
3. Pada **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch utama (misalnya `main`) dan folder `/(root)`, lalu tekan **Save**.
5. Setelah proses deployment selesai, buka URL GitHub Pages yang ditampilkan pada pengaturan Pages.

Tidak diperlukan build step, database, backend, atau konfigurasi server khusus.

## Privasi dan informasi layanan

Formulir konsultasi tidak menyimpan atau mengirim data ke server. Setelah dikirim, informasi formulir disusun menjadi pesan WhatsApp dan dibuka pada `wa.me/6281313956960`; pelanggan meninjau dan mengirim pesan dari WhatsApp. Website tidak meminta password atau OTP OSS.

LegalitasAja adalah layanan pendampingan administratif independen, bukan instansi pemerintah atau mitra resmi OSS. Penerbitan NIB oleh pemerintah melalui OSS tidak dipungut biaya. Harga Rp49.000 adalah biaya jasa pendampingan, dibayar setelah NIB terbit dan dokumen hasil diserahkan. Penerbitan mengikuti persyaratan dan proses sistem OSS; hasil dan waktu penerbitan tidak dijamin.
