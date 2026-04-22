// ===== API SERVICE - Mengambil Data dari CheapShark API =====
// Base URL API CheapShark untuk mengambil data game dan harga

const BASE_URL = 'https://www.cheapshark.com/api/1.0';

/**
 * fetchDeals - Mengambil daftar deals/game diskon
 * @param {Object} params - Parameter filter untuk API
 * @param {string} params.storeID - Filter berdasarkan ID toko
 * @param {number} params.upperPrice - Harga maksimal
 * @param {number} params.lowerPrice - Harga minimal
 * @param {number} params.pageNumber - Nomor halaman (dimulai dari 0)
 * @param {number} params.pageSize - Jumlah data per halaman
 * @param {string} params.sortBy - Urutkan berdasarkan (Deal Rating, Price, dll)
 * @param {number} params.desc - Urutkan menurun (1) atau naik (0)
 * @param {number} params.onSale - Hanya yang diskon (1 = ya, 0 = tidak)
 * @param {string} params.title - Cari berdasarkan judul game
 */
export const fetchDeals = async (params = {}) => {
  try {
    // Membuat object URLSearchParams untuk query string
    const queryParams = new URLSearchParams();
    
    // Kondisi: Jika params ada, tambahkan ke query string
    if (params.storeID) queryParams.append('storeID', params.storeID);
    if (params.upperPrice) queryParams.append('upperPrice', params.upperPrice);
    if (params.lowerPrice) queryParams.append('lowerPrice', params.lowerPrice);
    if (params.pageNumber !== undefined) queryParams.append('pageNumber', params.pageNumber);
    if (params.pageSize) queryParams.append('pageSize', params.pageSize);
    if (params.sortBy) queryParams.append('sortBy', params.sortBy);
    if (params.desc) queryParams.append('desc', params.desc);
    if (params.onSale) queryParams.append('onSale', params.onSale);
    if (params.title) queryParams.append('title', params.title);

    // Fetch data dari API
    const response = await fetch(`${BASE_URL}/deals?${queryParams.toString()}`);
    // Kondisi: Jika response tidak ok, lempar error
    if (!response.ok) throw new Error('Failed to fetch deals');
    return await response.json();
  } catch (error) {
    console.error('Error fetching deals:', error);
    throw error;
  }
};

export const fetchStores = async () => {
  try {
    const response = await fetch(`${BASE_URL}/stores`);
    if (!response.ok) throw new Error('Failed to fetch stores');
    return await response.json();
  } catch (error) {
    console.error('Error fetching stores:', error);
    throw error;
  }
};

export const searchGames = async (title) => {
  try {
    const response = await fetch(`${BASE_URL}/games?title=${encodeURIComponent(title)}&limit=60`);
    if (!response.ok) throw new Error('Failed to search games');
    return await response.json();
  } catch (error) {
    console.error('Error searching games:', error);
    throw error;
  }
};

export const getGameDetails = async (gameID) => {
  try {
    const response = await fetch(`${BASE_URL}/games/${gameID}`);
    if (!response.ok) throw new Error('Failed to fetch game details');
    return await response.json();
  } catch (error) {
    console.error('Error fetching game details:', error);
    throw error;
  }
};

export const getDealByID = async (dealID) => {
  try {
    const response = await fetch(`${BASE_URL}/deals?id=${dealID}`);
    if (!response.ok) throw new Error('Failed to fetch deal');
    return await response.json();
  } catch (error) {
    console.error('Error fetching deal:', error);
    throw error;
  }
};
