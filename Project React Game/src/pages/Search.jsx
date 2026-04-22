import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import GameCard from '../components/GameCard';
import { fetchStores, fetchDeals } from '../services/api';

function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [games, setGames] = useState([]);
  const [stores, setStores] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
    const search = async () => {
      console.log('Search query:', query);
      
      if (!query.trim()) {
        setGames([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      
      try {
        
        const params = {
          pageNumber: 0,
          pageSize: 60,
          onSale: 1,
          title: query.trim()
        };

        console.log('Search params:', params);
        
        const dealsData = await fetchDeals(params);
        console.log('Search results:', dealsData.length, 'deals found');
        
        setGames(dealsData);
      } catch (err) {
        setError('Failed to search games. Please try again.');
        console.error('Error searching games:', err);
      } finally {
        setLoading(false);
      }
    };

    search();
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
          Hasil Pencarian: "{query}"
        </h2>
        <p className="text-gray-400 mb-6">
          {games.length} game ditemukan
        </p>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-400 text-lg">{error}</p>
          </div>
        ) : games.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">Tidak ada game ditemukan untuk "{query}"</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {games.map((deal) => (
              <GameCard
                key={deal.dealID}
                deal={deal}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;
