// src/components/common/Navbar.jsx
import React from 'react';
import { Badge } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setCartVisible } from '../../store/slices/cartSlice';

const Navbar = ({ cartItemCount }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleCartClick = () => {
    // 如果购物车有商品，显示弹窗；否则直接跳转到购物车页面
    if (cartItemCount > 0) {
      dispatch(setCartVisible(true));
    } else {
      navigate('/cart');
    }
  };

  return (
    <nav style={{
      backgroundColor: '#001529',
      color: 'white',
      padding: '0 20px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      {/* 网站Logo */}
      <div 
        style={{ 
          fontSize: '20px', 
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
        onClick={() => navigate('/')}
      >
        🛒 电商平台
      </div>

      {/* 购物车图标 */}
      <div 
        style={{ 
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center'
        }}
        onClick={handleCartClick}
      >
        <Badge count={cartItemCount} showZero>
          <ShoppingCartOutlined style={{ fontSize: '24px', color: 'white' }} />
        </Badge>
        <span style={{ marginLeft: '8px' }}>购物车</span>
      </div>
    </nav>
  );
};

export default Navbar;