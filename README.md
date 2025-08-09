# Harga Ticker - Real-Time Commodity Prices

A simple real-time web app that displays commodity prices like a stock ticker. Built with Node.js, Express and Socket.io.

## Cara menjalankan (lokal)
1. Pastikan Node.js terinstall (v14+ recommended).
2. Ekstrak project dan jalankan di folder project:
```bash
npm install
npm start
```
3. Buka browser ke `http://localhost:3000`

## Deploy ke Render.com (cepat)
1. Buat repository Git (atau zip upload) dari folder project.
2. Di Render.com -> New -> Web Service -> Connect repository (atau upload ZIP).
3. Pilih branch `main` (atau yang sesuai).
4. Build command: `npm install`
5. Start command: `npm start`
6. Environment: Render akan set `PORT` otomatis. Aplikasi sudah membaca `process.env.PORT`.

## Struktur file
- `server.js` - server Node.js + Socket.io
- `public/index.html` - frontend (form input + ticker)
- `package.json` - dependensi dan script

## Catatan
- Saat ini data disimpan di memory server (variabel `prices`). Jika ingin persistent, gunakan database (contoh: SQLite, PostgreSQL, MongoDB).
- Untuk menambah fitur: autentikasi, role admin, history, export CSV, visualisasi tren, dll.
