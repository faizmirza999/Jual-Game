# 📚 Dokumentasi Proyek "Jual Game" - Aplikasi Web React

---

## 1️⃣ Overview Proyek

**Jual Game** adalah aplikasi web pencarian game dengan harga terbaik yang menggunakan API dari **CheapShark**. Aplikasi ini memungkinkan pengguna untuk:
- Mencari game dengan harga diskon dari berbagai toko online
- Memfilter berdasarkan toko tertentu
- Melihat detail deal dan langsung menuju ke toko untuk membeli

---

## 2️⃣ Teknologi yang Digunakan

| Kategori | Teknologi |
|----------|-----------|
| **Framework** | React 19 |
| **Routing** | React Router DOM v7 |
| **Styling** | Tailwind CSS v3 + Flowbite |
| **Build Tool** | Vite v7 |
| **API** | CheapShark API (https://www.cheapshark.com/api/1.0) |

---

## 3️⃣ Struktur Folder & File

```
Project React Game/
├── index.html                    # Entry point HTML
├── package.json                  # Konfigurasi dependencies & scripts
├── vite.config.js               # Konfigurasi Vite
├── tailwind.config.js           # Konfigurasi Tailwind CSS + Flowbite plugin  
├── postcss.config.js            # Konfigurasi PostCSS (autoprefixer)
├── src/
│   ├── main.jsx                 # Entry point React (render App)
│   ├── App.jsx                  # Komponen utama dengan Router setup  
│   ├── index.css                # Global styles (@tailwind directives)
│   ├── components/              # Komponen reusable UI  
│   │   ├── Header.jsx           # Navigasi header dengan logo & menu
│   │   ├── SearchBar.jsx        # Form pencarian game 
│   │   ├── StoreFilter.jsx      # Dropdown filter berdasarkan toko 
│   │   ├── GameCard.jsx         # Tampilkan kartu game dalam grid
│   │   └── GameList.jsx         # Wrapper untuk list of GameCard
│   ├── pages/                   # Halaman utama aplikasi
│   │   ├── Home.jsx             # Halaman utama dengan hero section
│   │   ├── Deals.jsx            # Halaman semua deals dengan filter
│   │   └── Search.jsx           # Halaman hasil pencarian
│   ├── routes/
│   │   └── index.jsx            # Konfigurasi routing semua halaman
│   └── services/
│       └── api.js               # Semua fungsi API calls ke CheapShark
```

---

## ⚡ Tahap Instalasi & Setup Project

### Step-by-Step:

#### ✅ Step 1: Buat Project Baru (Jika Belum Punya)

```bash
npm create vite@latest project-react-game -- --template react
```

#### ✅ Step 2: Install Dependencies
   
```bash
cd project-react-game
npm install
```

#### ✅ Step 3: Install Library Tambahan
   
```bash
npm install react-router-dom tailwindcss postcss autoprefixer flowbite flowbite-react
```

#### ✅ Step 4: Inisialisasi Tailwind CSS
   
```bash
npx tailwindcss init -p
```

#### ✅ Step 5: Update File `tailwind.config.js`

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/flowbite/**/*.js"
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('flowbite/plugin')
  ],
}
```

#### ✅ Step 6: Update File `src/index.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  background-color: #111827; /* bg-gray-900 */
}
```

#### ✅ Step 7: Jalankan Development Server

```bash
npm run dev
```

---

## 🛠️ Penjelasan Setiap File

### 📁 src/main.jsx

Merupakan entry point utama aplikasi dimana komponen `<App />` di-render ke elemen HTML dengan id `"root"`.

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

---

### 📁 src/App.jsx

Komponen utama aplikasi yang membungkus seluruh aplikasi dengan `<BrowserRouter>` sebagai router utama serta menampilkan `<Header />` pada setiap halaman.

```jsx
import { BrowserRouter as Router } from 'react-router-dom';
import Header from './components/Header';
import AppRoutes from './routes';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900">
        <Header />
        <AppRoutes />
      </div>
    </Router>
  );
}

export default App;
```

---

### 📁 src/routes/index.jsx

Konfigurasi routing semua halaman menggunakan React Router.

```jsx
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Deals from '../pages/Deals';
import Search from '../pages/Search';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/deals" element={<Deals />} />
      <Route path="/search" element={<Search />} />
    </Routes>
  );
}

export default AppRoutes;
```

**Route yang tersedia:**
| Path | Halaman |
|------|---------|
| `/` | Home - Tampil deal terbaik hari ini |
| `/deals` | Semua Deals - List lengkap dengan filter |
| `/search?q={query}` | Search - Hasil pencarian |

---

### 📁 src/services/api.js

Semua fungsi untuk memanggil API CheapShark. Menggunakan fetch API browser.

```javascript
const BASE_URL = 'https://www.cheapshark.com/api/1.0';

// Mengambil daftar deal dengan parameter opsional
export const fetchDeals = async (params = {}) => {
  const queryParams = new URLSearchParams();
  
  if (params.storeID) queryParams.append('storeID', params.storeID);
  if (params.upperPrice) queryParams.append('upperPrice', params.upperPrice);
  if (params.lowerPrice) queryParams.append('lowerPrice', params.lowerPrice);
  if (params.pageNumber !== undefined) queryParams.append('pageNumber', params.pageNumber);
  if (params.pageSize) queryParams.append('pageSize', params.pageSize);
  if (params.sortBy) queryParams.append('sortBy', params.sortBy);
  if (params.desc) queryParams.append('desc', params.desc);
  if (params.onSale) queryParams.append('onSale', params.onSale);
  if (params.title) queryParams.append('title', params.title);

  const response = await fetch(`${BASE_URL}/deals?${queryParams.toString()}`);
  return await response.json();
};

// Mengambil semua daftar toko game
export const fetchStores = async () => {
  const response = await fetch(`${BASE_URL}/stores`);
  return await response.json();
};

// Mencari game berdasarkan judul
export const searchGames = async (title) => {
  const response = await fetch(`${BASE_URL}/games?title=${encodeURIComponent(title)}&limit=60`);
  return await response.json();
};

// Mengambil detail game berdasarkan ID
export const getGameDetails = async (gameID) => {
  const response = await fetch(`${BASE_URL}/games/${gameID}`);
  return await response.json();
};

// Mengambil deal berdasarkan deal ID
export const getDealByID = async (dealID) => {
  const response = await fetch(`${BASE_URL}/deals?id=${dealID}`);
  return await response.json();
};
```

---

### 📁 src/components/Header.jsx

Komponen header/navigasi utama dengan logo dan menu.

```jsx
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Jual Game
            </h1>
          </Link>
          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="text-gray-300 hover:text-white transition-colors">
              Home
            </Link>
            <Link to="/deals" className="text-gray-300 hover:text-white transition-colors">
              Deals
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
```

---

### 📁 src/components/SearchBar.jsx

Form input pencarian dengan tombol submit. Menggunakan `useNavigate` untuk berpindah ke halaman search.

```jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SearchBar() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
    }
  };

  return (
    <form onSubmit={handleSearch} className="w-full max-w-xl mx-auto">
      <div className="relative">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Cari game..."
          className="w-full px-5 py-3 pr-12 rounded-full bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
        <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-purple-600 rounded-full hover:bg-purple-700">
          {/* Icon Search SVG */}
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
```

---

### 📁 src/components/StoreFilter.jsx

Dropdown untuk memfilter deals berdasarkan toko. Mengambil data toko dari API.

```jsx
import { useState, useEffect } from 'react';
import { fetchStores } from '../services/api';

function StoreFilter({ selectedStore, onStoreChange }) {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStores = async () => {
      const storesData = await fetchStores();
      setStores(storesData);
      setLoading(false);
    };
    loadStores();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <h3 className="text-white font-semibold mb-3">Filter Toko</h3>
      <select
        value={selectedStore || ''}
        onChange={(e) => onStoreChange(e.target.value || null)}
        className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 text-white"
      >
        <option value="">Semua Toko</option>
        {stores.map((store) => (
          <option key={store.storeID} value={store.storeID}>
            {store.storeName}
          </option>
        ))}
      </select>
    </div>
  );
}

export default StoreFilter;
```

---

### 📁 src/components/GameCard.jsx

Komponen untuk menampilkan satu kartu game dengan gambar, harga, diskon, dan tombol beli.

```jsx
function GameCard({ deal, storeName, storeImage }) {
  const { title, normalPrice, salePrice, thumb, savings, dealID } = deal;
  const discount = Math.round(parseFloat(savings));
  const storeLink = `https://www.cheapshark.com/redirect?dealID=${dealID}`;

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all hover:scale-105">
      <div className="relative">
        <img src={thumb} alt={title} className="w-full h-48 object-cover" />
        {discount > 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold">
            -{discount}%
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-white font-semibold text-lg mb-2 truncate">{title}</h3>
        <div className="flex items-center justify-between mb-3">
          {storeImage && <img src={storeImage} alt={storeName} className="w-8 h-8 rounded" />}
          <span className="text-gray-400 text-sm">{storeName}</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-gray-500 line-through text-sm">${normalPrice}</span>
            <span className="text-green-400 font-bold text-xl ml-2">${salePrice}</span>
          </div>
          <a href={storeLink} target="_blank" rel="noopener noreferrer" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg">
            Beli
          </a>
        </div>
      </div>
    </div>
  );
}

export default GameCard;
```

---

### 📁 src/components/GameList.jsx

Wrapper component yang mengelola loading deals dan merender list of GameCard.

```jsx
import { useState, useEffect } from 'react';
import GameCard from './GameCard';
import { fetchDeals, fetchStores } from '../services/api';

function GameList({ storeFilter }) {
  const [deals, setDeals] = useState([]);
  const [stores, setStores] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStores = async () => {
      const storesData = await fetchStores();
      const storeMap = {};
      storesData.forEach(store => { storeMap[store.storeID] = store; });
      setStores(storeMap);
    };
    loadStores();
  }, []);

  useEffect(() => {
    const loadDeals = async () => {
      setLoading(true);
      const params = { pageNumber: 0, pageSize: 60, sortBy: 'Deal Rating', onSale: 1 };
      if (storeFilter) params.storeID = storeFilter;
      
      const dealsData = await fetchDeals(params);
      setDeals(dealsData);
      setLoading(false);
    };
    loadDeals();
  }, [storeFilter]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {deals.map((deal) => (
        <GameCard key={deal.dealID} deal={deal} storeName={stores[deal.storeID]?.storeName || 'Unknown'} />
      ))}
    </div>
  );
}

export default GameList;
```

---

### 📁 src/pages/Home.jsx

Halaman utama dengan Hero Section, SearchBar, StoreFilter, dan daftar deal terbaik (harga max $50).

**Fitur:**
- Menampilkan "Game Diskon Hari Ini"
- Filter berdasarkan toko
- Pagination (max 100 halaman)
- Link ke halaman Deals

---

### 📁 src/pages/Deals.jsx

Halaman semua deals dengan fitur:
- Search input untuk mencari judul game
- Dropdown sort (termurah, termahal, A-Z, Z-A)
- Grid tampilan deals tanpa batas harga

---

### 📁 src/pages/Search.jsx

Halaman hasil pencarian yang:
- Mengambil parameter `?q=` dari URL
- Menampilkan jumlah hasil ditemukan
- Grid daftar game yang match dengan query

---

## 🔧 Cara Kerja Aplikasi

```
User Action → React Component → API Service → CheapShark API → Response → State Update → UI Re-render
```

**Alur Lengkap:**

1. **User membuka aplikasi** → Load `App.jsx` → Router menentukan halaman
2. **Halaman Home** → Fetch deals dengan filter harga ≤$50 → Tampilkan dalam grid
3. **User klik "Deals"** → Navigasi ke `/deals` → Load semua deals tanpa batas harga
4. **User ketik di SearchBar** → Navigate ke `/search?q=game_name` → Fetch deals dengan title filter
5. **User klik "Beli"** → Redirect ke CheapShark dengan dealID → User bisa beli di toko asli

---

## 🎨 Desain UI (Tailwind CSS)

| Elemen | Styling |
|--------|---------|
| Background Utama | `bg-gray-900` |
| Card Game | `bg-gray-800` dengan hover `scale-105` |
| Tombol Beli | `bg-purple-600 hover:bg-purple-700` |
| Harga Normal | `text-gray-500 line-through` |
| Harga Sale | `text-green-400 font-bold` |
| Diskon Badge | `bg-red-500` rounded-full |
| Header | `bg-gradient-to-r from-indigo-900 via-purple-900` |

---

## 📦 Available Scripts

| Command | Fungsi |
|---------|--------|
| `npm run dev` | Start development server |
| `npm run build` | Build production version |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

---

## 🔗 Referensi Tambahan

- **CheapShark API Docs**: https://www.cheapshark.com/api-docs
- **React Router**: https://reactrouter.com/
- **Tailwind CSS**: https://tailwindcss.com/
- **Flowbite React**: https://flowbite-react.com/

---

*Dokumentasi ini dibuat untuk keperluan internal pengembangan aplikasi Jual Game.*

