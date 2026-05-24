import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { PurchasesProvider } from './context/PurchasesContext';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Toast from './components/Toast/Toast';
import PrivateRoute from './components/PrivateRoute/PrivateRoute';
import Home from './pages/Home/Home';
import Shop from './pages/Shop/Shop';
import MyBooks from './pages/MyBooks/MyBooks';
import Cart from './pages/Cart/Cart';
import Login from './pages/Login/Login';
import Profile from './pages/Profile/Profile';
import BookDetails from './pages/BookDetails/BookDetails';
import AdminLogin from './pages/Admin/AdminLogin';
import Dashboard from './pages/Admin/Dashboard';
import BooksManager from './pages/Admin/BooksManager';
import ReviewsManager from './pages/Admin/ReviewsManager';
import LogsViewer from './pages/Admin/LogsViewer';
import './index.css';

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="app">
      {!isAdminRoute && <Header />}
      {!isAdminRoute && <Toast />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/book/:id" element={<BookDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/books" element={<BooksManager />} />
          <Route path="/admin/reviews" element={<ReviewsManager />} />
          <Route path="/admin/logs" element={<LogsViewer />} />
          <Route 
            path="/mybooks" 
            element={
              <PrivateRoute>
                <MyBooks />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/cart" 
            element={
              <PrivateRoute>
                <Cart />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            } 
          />
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <FavoritesProvider>
          <PurchasesProvider>
            <Router>
              <AppContent />
            </Router>
          </PurchasesProvider>
        </FavoritesProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
