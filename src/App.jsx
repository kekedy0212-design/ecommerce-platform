// src/App.jsx
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom'; // 改为 HashRouter
import { useSelector } from 'react-redux';
import Navbar from './components/common/Navbar';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import CartDrawer from './components/business/CartDrawer';
import ErrorBoundary from './components/common/ErrorBoundary';
import './App.css';

function App() {
  const cartItems = useSelector(state => state.cart.items);
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <ErrorBoundary>
      <Router> {/* 现在使用的是 HashRouter */}
        <div className="app">
          <Navbar cartItemCount={cartItemCount} />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<ProductList />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </main>
          
          <CartDrawer />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;