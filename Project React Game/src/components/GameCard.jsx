function GameCard({ deal, storeName, storeImage }) {
  const {
    title,       
    normalPrice, 
    salePrice,   
    thumb,       
    savings,     
    dealID       
  } = deal;


  const discount = Math.round(parseFloat(savings));
  const storeLink = `https://www.cheapshark.com/redirect?dealID=${dealID}`;

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 hover:transform hover:scale-105">
    
      <div className="relative">
        <img
          src={thumb}
          alt={title}
          className="w-full h-48 object-cover"
          loading="lazy"
        />
      </div>
      
      <div className="p-4">
        <h3 className="text-white font-semibold text-lg mb-2 truncate" title={title}>
          {title}
        </h3>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            {storeImage && (
              <img
                src={storeImage}
                alt={storeName}
                className="w-8 h-8 rounded"
              />
            )}
            <span className="text-gray-400 text-sm">{storeName}</span>
          </div>
        </div>
        
        {/* Section Harga dan Tombol Beli */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-gray-500 line-through text-sm">${normalPrice}</span>
            <span className="text-green-400 font-bold text-xl ml-2">${salePrice}</span>
          </div>
          <a
            href={storeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Beli
          </a>
        </div>
      </div>
    </div>
  );
}

export default GameCard;

