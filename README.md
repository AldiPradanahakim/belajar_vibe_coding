# Belajar Vibe Coding

Fondasi project backend menggunakan **Bun**, **ElysiaJS**, **Drizzle ORM**, dan **MySQL**.

## Struktur Folder

```text
├── drizzle.config.ts     # Konfigurasi Drizzle Kit (MySQL)
├── .env.example          # Template environment variables
└── src/
    ├── index.ts          # Entry point server ElysiaJS
    ├── db/
    │   ├── index.ts      # Koneksi pool MySQL + instance Drizzle
    │   └── schema.ts     # Definisi schema tabel Drizzle
    └── routes/
        └── health.ts     # Endpoint health check (/health)
```

## Setup

1. Install dependencies:
   ```bash
   bun install
   ```

2. Salin `.env.example` menjadi `.env` dan sesuaikan `DATABASE_URL` ke instance MySQL Anda:
   ```bash
   cp .env.example .env
   ```

3. Generate atau push schema Drizzle ke MySQL:
   ```bash
   bun run db:generate
   bun run db:migrate
   # atau untuk sinkronisasi langsung saat development:
   bun run db:push
   ```

## Menjalankan Server

- Mode development (auto-reload):
  ```bash
  bun run dev
  ```
- Mode production:
  ```bash
  bun run start
  ```
- Type check:
  ```bash
  bun run typecheck
  ```

## Endpoint Tersedia

- `GET /` — Informasi dasar status aplikasi
- `GET /health` — Health check aplikasi dan koneksi database MySQL
