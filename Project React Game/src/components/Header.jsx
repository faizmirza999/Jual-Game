import { Link } from 'react-router-dom';

function Header() {
  // header
  return (
    <header className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          
          <Link to="/" className="flex items-center space-x-3">
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white to-white bg-clip-text text-transparent">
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
