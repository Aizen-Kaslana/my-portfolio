# Portofolio Zaky Rizzan Zain

Website portofolio dua bahasa (Indonesia dan Inggris). Semua isinya dikelola dari dashboard, tanpa mengubah kode.

## Fitur

- Halaman publik: profil, data GitHub, project, pengalaman, keahlian, kontak, dan unduh CV
- Dashboard admin dengan login Google, hanya untuk email yang terdaftar
- Unggah gambar dan CV ke repo GitHub khusus aset

## Teknologi

Next.js, TypeScript, tRPC, Drizzle ORM, Turso, Better Auth, Tailwind CSS, shadcn/ui, dan next-intl.

## Menjalankan di komputer sendiri

Butuh [Bun](https://bun.sh).

1. Pasang paket: `bun install`
2. Salin `.env.example` menjadi `.env`, lalu isi nilainya
3. Buat tabel dan isi awal: `bun run db:push`, lalu `bun run db:seed`
4. Jalankan: `bun run dev`, lalu buka <http://localhost:3000>

## Pemeriksaan

| Perintah | Fungsi |
| --- | --- |
| `bun run lint` | Memeriksa kerapihan kode |
| `bun run typecheck` | Memeriksa tipe TypeScript |
| `bun run test` | Tes aturan, keamanan, dan API |
| `bun run test:e2e` | Tes tampilan lewat Google Chrome |

Semua tes memakai database sementara dan tidak menyentuh data asli. Pemeriksaan yang sama berjalan di GitHub Actions pada setiap push.

## Struktur folder

| Folder | Isi |
| --- | --- |
| `src/app` | Halaman, API, dan komponen per fitur |
| `src/components` | Komponen yang dipakai di banyak tempat |
| `src/server` | Database, login, dan API |
| `messages` | Teks tombol dan label dua bahasa |
| `tests`, `e2e` | Tes otomatis |
