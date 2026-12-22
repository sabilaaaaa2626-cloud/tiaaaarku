# Mission: Mensive Day — Tiarku & Salsa 🖤

Website hadiah digital untuk mensive day Tiarku dari Salsa. Tema desainnya manly, lucu, sedikit jahil, dengan warna hitam, olive, krem, dan aksen oranye.

## Personalisasi yang sudah diterapkan
- Nama penerima: **Tiarku**
- Pengirim: **Salsa**
- Tanggal jadian: **23 Maret 2026**
- Pesan khusus: berharap bisa terus bersama hingga maut memisahkan — asekk!
- Durasi hubungan ditampilkan otomatis berdasarkan tanggal jadian dan tanggal saat website dibuka.

## Fitur
- Landing page Mission: Mensive Day.
- Surat ucapan personal.
- Mini game Quick Hands: tangkap ikon sebanyak mungkin dalam 15 detik.
- Relationship Quiz dengan empat pertanyaan.
- Bagian alasan dan apresiasi.
- Tombol kejutan untuk klaim peluk.
- Tampilan responsif untuk HP dan laptop.

## Cara upload ke GitHub Pages
1. Ekstrak file ZIP ini.
2. Login ke [GitHub](https://github.com/) dan buat repository baru, misalnya `mensive-day`.
3. Upload **isi folder** ini (`index.html`, `style.css`, `script.js`, dan `README.md`) ke root repository. Jangan hanya meng-upload ZIP.
4. Buka **Settings → Pages**.
5. Pada **Build and deployment**, pilih **Deploy from a branch**.
6. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
7. Tunggu GitHub Pages selesai menerbitkan website. Link biasanya berbentuk `https://USERNAME.github.io/mensive-day/`.

## Jika ingin mengedit lagi
- Ucapan, nama, dan tampilan kartu: edit `index.html`.
- Warna, ukuran, dan layout: edit `style.css`.
- Tanggal jadian dan interaksi game/quiz: edit `script.js`.

Tanggal jadian di JavaScript ditulis sebagai `new Date(2026, 2, 23)`. Angka bulan `2` berarti Maret karena hitungan bulan JavaScript dimulai dari 0.

Website ini berjalan langsung di browser, tanpa database, API key, atau backend. Google Fonts membutuhkan koneksi internet; jika tidak tersedia, font cadangan tetap digunakan.
