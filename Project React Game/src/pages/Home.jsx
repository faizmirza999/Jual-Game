import { useState, useEffect } from 'react';
import GameCard from '../components/GameCard';
import SearchBar from '../components/SearchBar';
import { fetchDeals, fetchStores } from '../services/api';

function Home() {
  const [deals, setDeals] = useState([]);
  const [stores, setStores] = useState({});
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const loadStores = async () => {
      try {
        const storesData = await fetchStores();
        const storeMap = {};
        storesData.forEach(store => {
          storeMap[store.storeID] = store;
        });
        setStores(storeMap);
      } catch (err) {
        console.error('Error loading stores:', err);
      }
    };
    loadStores();
  }, []);

  useEffect(() => {
    const loadDeals = async () => {
      setLoading(true);
      try {
        const params = {
          pageNumber: currentPage - 1,
          pageSize: 20,
          sortBy: 'Deal Rating',
          desc: 0,
          upperPrice: 50,
          onSale: 1
        };

        const dealsData = await fetchDeals(params);
        setDeals(dealsData);
      } catch (err) {
        console.error('Error loading deals:', err);
      } finally {
        setLoading(false);
      }
    };

    loadDeals();
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-gray-900">
    
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
            Temukan Game Dengan Harga Terbaik
          </h2>
          <p className="text-gray-300 text-center mb-8">
            Bandingkan harga dari berbagai toko online terpercaya
          </p>
          <SearchBar />
        </div>
      </div>


      <div className="max-w-7xl mx-auto px-4 py-8">

        <div>
            <h3 className="text-white text-xl font-semibold mb-6">
              Game Diskon Hari Ini
            </h3>
            
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {deals.map((deal) => (
                  <GameCard
                    key={deal.dealID}
                    deal={deal}
                    storeName={stores[deal.storeID]?.storeName || 'Unknown Store'}
                  />
                ))}
              </div>
            )}
        
           {/* ///pagination */}
            <div className="flex items-center justify-center mt-8 space-x-4">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              
              <span className="text-white">
                Page {currentPage} of 100
              </span>
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(100, prev + 1))}
                disabled={currentPage === 100}
                className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>

        </div>
      </div>
    </div>
  );
}

export default Home;
