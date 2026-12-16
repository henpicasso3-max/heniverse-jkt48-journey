# OshiVerse — My JKT48 Journey

Personal JKT48 fan portfolio berbasis HTML, CSS, dan JavaScript.

## Menjalankan project
1. Ekstrak ZIP.
2. Buka folder `OshiVerse_JKT48_Portfolio` di VS Code.
3. Buka `index.html` di browser, atau gunakan ekstensi Live Server.

## Struktur
- `index.html` — struktur halaman.
- `css/style.css` — tema light, layout, dan responsive design.
- `js/data.js` — data member, foto, event, dan akun sosial.
- `js/app.js` — navigasi dan interaksi.
- `assets/images/` — tempat menyimpan foto milikmu.

## Mengubah data
Buka `js/data.js`.
- Data lima oshi sudah diisi berdasarkan informasi yang diberikan.
- `photos` masih kosong. Tambahkan foto milikmu, misalnya:
  `{member:"gracie", title:"2-shot pertama", date:"2026-01-01", src:"assets/images/twoshot/gracie-01.jpg"}`
- `events` dapat diisi dengan objek:
  `{title:"Nama event", date:"Tanggal", description:"Cerita singkat"}`
- Isi `socials` dengan username dan URL TikTok asli. URL kosong membuat tombol profil belum aktif.

## Catatan
- Foto member dan foto 2-shot tidak disertakan. Placeholder dibuat agar layout dapat diuji sambil menunggu aset dari pemilik website.
- Gunakan foto yang kamu miliki atau yang penggunaannya diizinkan. Perhatikan persetujuan dan privasi orang lain yang muncul dalam foto.
- Website ini fan-made dan tidak berafiliasi dengan JKT48.
- Versi ini frontend statis; belum memiliki admin panel, database, atau penyimpanan foto melalui website.
