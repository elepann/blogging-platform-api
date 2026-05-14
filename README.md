# Blogging Platform API

Ini adalah proyek API sederhana untuk platform blogging yang dibangun sebagai bagian dari *Project-Based Learning* berdasarkan [roadmap.sh](https://roadmap.sh/projects/blogging-platform-api). Proyek ini mencakup fitur CRUD dasar dan pencarian global.

## 🚀 Fitur
- **Create Blog**: Menambahkan blog baru dengan dukungan *timestamps* otomatis.
- **Get All Blogs**: Menampilkan semua daftar blog.
- **Search Blogs**: Pencarian blog berdasarkan kata kunci pada judul, konten, kategori, atau tags melalui query parameter `?term=...`.
- **Update Blog**: Memperbarui data blog secara dinamis (hanya kolom yang dikirim).
- **Validation**: Validasi input menggunakan Joi untuk menjaga integritas data.

## 🛠️ Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL (via XAMPP)
- **Validation**: Joi
- **Development**: Nodemon
