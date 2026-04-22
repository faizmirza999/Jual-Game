import { useState, useEffect } from 'react';
import GameCard from './GameCard';
import { fetchDeals, fetchStores } from '../services/api';

function GameList() {
  const [deals, setDeals] = useState([]);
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
    const loadDeals = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = {
          pageNumber: 0,
          pageSize: 60,
          sortBy: 'Deal Rating',
          desc: 0,
          upperPrice: 50,
          onSale: 1
        };

        const dealsData = await fetchDeals(params);
        setDeals(dealsData);
      } catch (err) {
        setError('Failed to load deals. Please try again.');
        console.error('Error loading deals:', err);
      } finally {
        setLoading(false);
      }
    };

    loadDeals();
  }, []);

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-400 text-lg">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-4 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {deals.map((deal) => (
          <GameCard
            key={deal.dealID}
            deal={deal}
            storeName={stores[deal.storeID]?.storeName || 'Unknown Store'}
            storeImage={stores[deal.storeID]?.images?.icon}
          />
        ))}
      </div>

      {loading && (
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
        </div>
      )}
    </div>
  );
}

export default GameList;
