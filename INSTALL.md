# Cara Pasang

## 1. Deploy endpoint jam (Vercel)
1. Buat akun di vercel.com, lalu klik Add New → Project.
2. Upload folder `api/` ke project Vercel baru (atau push ke repo GitHub baru lalu import).
3. Deploy. Catat URL-nya, misalnya `https://dinzz323-clock.vercel.app`.
4. Buka `https://URL-KAMU/api/clock?tz=Asia/Makassar` di browser untuk memastikan jam tampil.

## 2. Pasang README
1. Buka `README.md`, cari `YOUR-PROJECT`, lalu ganti dengan nama project Vercel kamu.
2. Upload `README.md` ke repo `dinzz323/dinzz323` (buat repo publik dengan nama itu).

## Ganti zona waktu
Ubah `tz=` di URL jam. Contoh: `Asia/Jakarta` (WIB), `Asia/Makassar` (WITA), `Asia/Jayapura` (WIT).

## Catatan
GitHub menyimpan cache gambar beberapa menit, jadi jam bisa tertinggal sedikit dari waktu asli. Ini batasan GitHub, bukan kesalahan pada kode.

## Gambar kereta + konsol
Endpoint kedua ada di `api/train.js`, otomatis ikut ter-deploy bersama `api/clock.js`.
Pakai URL: `https://URL-KAMU/api/train?tz=Asia/Makassar`
Ganti `YOUR-PROJECT` di README (ada dua tempat: jam dan kereta).
