import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Items from './pages/Items';
import Admin from './pages/Admin';
import Products from './pages/Products';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-amber-50">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/items" element={<Items />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/products" element={<Products />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;