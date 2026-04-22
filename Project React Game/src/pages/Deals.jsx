import { useState, useEffect } from 'react';
import GameCard from '../components/GameCard';
import { fetchDeals } from '../services/api';

function Deals() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortType, setSortType] = useState('');

  useEffect(() => {
    const loadDeals = async () => {
      setLoading(true);
      try {
        const params = {
          pageNumber: 0,
          pageSize: 60,
          onSale: 1,
          title: search
        };

        const dealsData = await fetchDeals(params);
        
        // Sort deals berdasarkan sortType jika ada
        let sortedDeals = [...dealsData];
        if (sortType) {
          sortProductsLocal(sortedDeals, sortType);
        }
        
        setDeals(sortedDeals);
      } catch (err) {
        console.error('Error loading deals:', err);
      } finally {
        setLoading(false);
      }
    };

    loadDeals();
  }, [search, sortType]);

  const updateSearchValue = (value) => {
    setSearch(value);
  };

  
  const sortProductsLocal = (products, type) => {
    if (type === "harga termurah") {
      products.sort((a, b) => a.salePrice - b.salePrice);
    } else if (type === "harga termahal") {
      products.sort((a, b) => b.salePrice - a.salePrice);
    } else if (type === "alfabet a-z") {
      products.sort((a, b) => a.title.localeCompare(b.title));
    } else if (type === "alfabet z-a") {
      products.sort((a, b) => b.title.localeCompare(a.title));
    }
  };

  const sortProducts = (type) => {
    setSortType(type);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Semua Deals</h2>
        
        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Cari game..."
              value={search}
              onChange={(e) => updateSearchValue(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="md:w-48">
            <select
              value={sortType}
              onChange={(e) => sortProducts(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="">Urutkan</option>
              <option value="harga termurah">Harga Termurah</option>
              <option value="harga termahal">Harga Termahal</option>
              <option value="alfabet a-z">Alfabet A-Z</option>
              <option value="alfabet z-a">Alfabet Z-A</option>
            </select>
          </div>
        </div>
        
        {/* Game Grid */}
        <div>
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {deals.map((deal) => (
                  <GameCard
                    key={deal.dealID}
                    deal={deal}
                    storeName={'Unknown Store'}
                  />
                ))}
              </div>

              {deals.length === 0 && (
                <p className="text-center text-gray-500 py-8">Tidak ada deals ditemukan</p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Deals;
