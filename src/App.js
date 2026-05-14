import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import AuthGuard from './components/AuthGuard';
import LoginModal from './components/LoginModal';
import ProfileModal from './components/ProfileModal';
import Home from './pages/Home';
import Shop from './pages/Shop';
import MyBooks from './pages/MyBooks';
import Cart from './pages/Cart';

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={
              <AuthGuard>
                <Shop />
                <LoginModal />
              </AuthGuard>
            } />
            <Route path="/mybooks" element={
              <AuthGuard>
                <MyBooks />
                <LoginModal />
              </AuthGuard>
            } />
            <Route path="/cart" element={
              <AuthGuard>
                <Cart />
                <LoginModal />
              </AuthGuard>
            } />
          </Routes>
          <ProfileModal />
        </AuthProvider>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;