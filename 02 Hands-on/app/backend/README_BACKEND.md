# Backend Website UTS

Backend ini menyimpan koleksi tontonan pada PostgreSQL dan menyediakan API untuk aplikasi React.

## Menjalankan

1. Salin `.env.example` menjadi `.env`, lalu isi `DATABASE_URL` sesuai database lokal.
2. Buat virtual environment dan pasang dependensi dari `requirements.txt`.
3. Jalankan migrasi: `alembic upgrade head`.
4. Jalankan data awal dari `seed.sql` di database yang sama.
5. Jalankan server: `python -m uvicorn app.main:app --reload --port 8001`.

Dokumentasi API tersedia di `http://127.0.0.1:8001/docs`.
