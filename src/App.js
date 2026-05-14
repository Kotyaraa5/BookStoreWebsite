import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import LoginModal from './components/LoginModal';
import Home from './pages/Home';
import Shop from './pages/Shop';
import MyBooks from './pages/MyBooks';
import Delivery from './pages/Delivery';
import Cart from './pages/Cart';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/mybooks" element={<MyBooks />} />
            <Route path="/delivery" element={<Delivery />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
          <LoginModal />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;