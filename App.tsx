import React, { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Contact from './pages/Contact';
import CartDrawer from './components/CartDrawer';
import AiAssistant from './components/AiAssistant';
import { CartItem, Bike } from './types';
import { BIKES } from './constants';

const App: React.FC = () => {
  const [products, setProducts] = useState<Bike[]>(BIKES);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // --- Cart Logic ---
  const addToCart = (bike: Bike) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === bike.id);
      if (existing) {
        return prev.map(item => 
          item.id === bike.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...bike, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  // --- Product Management Logic ---
  const addProduct = (newBike: Bike) => {
    setProducts(prev => [...prev, newBike]);
  };

  const updateProduct = (updatedBike: Bike) => {
    setProducts(prev => prev.map(p => p.id === updatedBike.id ? updatedBike : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <HashRouter>
      <div className="min-h-screen bg-white font-sans text-gray-900">
        <Navbar cart={cart} toggleCart={toggleCart} />
        
        <CartDrawer 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          cart={cart}
          removeFromCart={removeFromCart}
        />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/catalog" 
              element={
                <Catalog 
                  products={products}
                  addToCart={addToCart} 
                  onAddProduct={addProduct}
                  onUpdateProduct={updateProduct}
                  onDeleteProduct={deleteProduct}
                />
              } 
            />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Pass current products to AI so it knows about updates */}
        <AiAssistant products={products} />

        <footer className="bg-secondary text-white py-8 mt-auto">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p>&copy; 2024 CicloMundo. Todos los derechos reservados.</p>
            <div className="flex justify-center gap-4 mt-4 text-gray-400 text-sm">
              <a href="#" className="hover:text-white">Términos</a>
              <a href="#" className="hover:text-white">Privacidad</a>
              <a href="#" className="hover:text-white">Instagram</a>
            </div>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;