# Berkat Teknik - React E-Commerce Platform

Aplikasi e-commerce untuk katalog mesin pertanian modern dengan fitur admin dashboard yang lengkap.

## 🚀 Fitur Utama

### Public Features
- **Home Page** - Halaman depan dengan featured products
- **Product Catalog** - Daftar semua produk dengan search & filter
- **Product Details** - Halaman detail produk dengan spesifikasi lengkap
- **Contact via WhatsApp** - Link direct untuk hubungi admin

### Admin Dashboard
- **CRUD Produk** - Create, Read, Update, Delete produk
- **Search & Filter** - Cari produk berdasarkan nama/kategori
- **Statistics** - Dashboard stats (total produk, stok, nilai)
- **Data Persistence** - Simpan data di localStorage

### Authentication
- **Simple Login** - Login dengan username/password
- **Role-based Access** - Admin dan User roles
- **Session Management** - Simpan session di localStorage

## 📋 Tech Stack

- **React 18** - UI Library
- **Vite** - Build tool
- **React Router v6** - Navigation
- **CSS3** - Styling

## 📦 Installation

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Preview build
npm run preview
```

## 🔐 Demo Credentials

**Admin Account:**
- Username: `admin`
- Password: `admin`
- Access: Admin Dashboard

**User Account:**
- Username: `user`
- Password: `user`
- Access: Public features only

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   └── ProductCard.jsx
├── pages/              # Page components
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── ProductDetail.jsx
│   ├── Login.jsx
│   └── Admin.jsx
├── utils/              # Utility functions
│   ├── data.js         # Product data & storage
│   └── auth.js         # Authentication
├── App.jsx             # Main app component
└── index.css           # Global styles
```

## 📊 Sample Data

Project includes 14 agricultural machinery products across categories:
- Traktor Roda Dua & Roda Empat
- Cultivator & Mesin Panen
- Mesin Tanam & Mesin Pasca Panen
- Pompa & Irigasi
- dan lainnya...

Setiap produk memiliki:
- Informasi lengkap (nama, harga, stok)
- Rating & reviews
- Deskripsi detail
- Spesifikasi teknis
- Gambar (dengan fallback)

## 💾 Data Storage

Data disimpan menggunakan localStorage browser:
- `adminProducts` - Array produk yang dikelola
- `currentUser` - User yang sedang login

## 🎨 Styling

Menggunakan CSS3 modern dengan:
- CSS Grid & Flexbox untuk layout
- CSS Variables untuk tema warna
- Responsive design (mobile-first)
- Smooth animations & transitions

## 🚦 Routing

- `/` - Home page
- `/products` - Product catalog
- `/detail/:id` - Product details
- `/login` - Login page
- `/admin` - Admin dashboard (protected)

## 📱 Responsive

Fully responsive untuk:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🔄 CRUD Operations

### Create
- Form untuk tambah produk baru
- Auto-generate ID
- Validasi lengkap

### Read
- Display produk dalam table
- Search by name/category
- Filter by category
- Product details page

### Update
- Edit produk yang ada
- Form pre-fill dengan data lama
- Validasi before save

### Delete
- Hapus produk dengan konfirmasi
- Validation sebelum delete

## 📞 Contact

Admin WhatsApp: 085800166753

## 📄 License

Berkat Teknik © 2026
