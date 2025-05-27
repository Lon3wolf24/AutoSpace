import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import WishlistPage from './pages/WishlistPage';
import AboutPage from './pages/AboutPage';
import HelpCenter from './pages/HelpCenter';
import Contact from './pages/Contact';
import FAQs from './pages/FAQs';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import DoNotSell from './pages/DoNotSell';
import Cookies from './pages/Cookies';
import Sitemap from './pages/Sitemap';
import { useWishlist } from './hooks/useWishlist';

function App() {
  const { wishlist, toggleWishlist } = useWishlist();
  
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header wishlistCount={wishlist.length} />
        
        <main className="flex-grow">
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  wishlist={wishlist} 
                  toggleWishlist={toggleWishlist} 
                />
              } 
            />
            <Route 
              path="/wishlist" 
              element={
                <WishlistPage 
                  wishlist={wishlist} 
                  toggleWishlist={toggleWishlist} 
                />
              } 
            />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/help" element={<HelpCenter />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faqs" element={<FAQs />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/do-not-sell" element={<DoNotSell />} />
            <Route path="/cookies" element={<Cookies />} />
            <Route path="/sitemap" element={<Sitemap />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;