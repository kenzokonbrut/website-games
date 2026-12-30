# riski.loc.cc

    index.html   halaman utama
    style.css    tampilan
    script.js    data (CONFIG, SKILLS, PROJECTS) dan fitur
    404.html     halaman tidak ditemukan
    favicon.svg  ikon

## Menjalankan lokal
Tanpa instalasi paket: `python -m http.server 8000`, lalu buka http://localhost:8000

## Deploy ke Cloudflare Pages
1. Workers & Pages > buat proyek Pages > Direct Upload.
2. Unggah folder hasil ekstrak ZIP, lalu deploy.
3. Custom domains > tambahkan riski.loc.cc. Jangan hapus record MX/TXT email.

## Mengubah isi
Edit bagian atas script.js. Formulir membuka aplikasi email pengunjung (tanpa server).
