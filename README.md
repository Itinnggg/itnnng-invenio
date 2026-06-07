# itnnng-invenio 📦

Sistem manajemen inventaris berbasis web yang dibangun dengan Node.js, Express, Next.js, dan PostgreSQL.

## ✨ Fitur

- 🔐 Autentikasi user (login & register)
- 📦 Manajemen produk (tambah, edit, hapus)
- 🔍 Search produk by nama & SKU
- 🏷️ Kategori produk
- ⚠️ Indikator stok menipis

## 🛠️ Tech Stack

**Frontend:**
- Next.js 14
- Tailwind CSS
- Axios

**Backend:**
- Node.js
- Express.js
- JWT Authentication
- bcryptjs

**Database:**
- PostgreSQL (Neon)

## 🚀 Cara Menjalankan

### Backend
```bash
cd backend
npm install
cp .env.example .env
# isi .env dengan credentials kamu
npm start
```

### Frontend
```bash
cd frontend
npm install
# buat file .env.local dan isi NEXT_PUBLIC_API_URL
npm run dev
```

## ⚙️ Environment Variables

**Backend `.env`:**
