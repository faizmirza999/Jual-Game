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
