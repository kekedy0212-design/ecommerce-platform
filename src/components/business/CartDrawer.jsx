// src/components/business/CartDrawer.jsx
import React from 'react';
import { Drawer, Button, List, InputNumber, Empty } from 'antd';
import { DeleteOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { removeItem, updateQuantity, setCartVisible } from '../../store/slices/cartSlice';

const CartDrawer = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, totalCount, totalPrice, visible } = useSelector(state => state.cart);

  const handleClose = () => {
    dispatch(setCartVisible(false));
  };

  const handleQuantityChange = (cartId, quantity) => {
    if (quantity < 1) return;
    dispatch(updateQuantity({ cartId, quantity }));
  };

  const handleRemoveItem = (cartId) => {
    dispatch(removeItem(cartId));
  };

  const handleViewCart = () => {
    dispatch(setCartVisible(false));
    navigate('/cart');
  };

  const generateColor = (id) => {
    const colors = ['#667eea', '#f093fb', '#4facfe', '#43e97b'];
    return colors[id % colors.length];
  };

  return (
    <Drawer
      title={`购物车 (${totalCount} 件商品)`}
      placement="right"
      onClose={handleClose}
      open={visible}
      width={400}
    >
      {items.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <Empty
            image={<ShoppingCartOutlined style={{ fontSize: '48px', color: '#ccc' }} />}
            description="购物车为空"
          />
          <Button type="primary" onClick={() => navigate('/')}>
            去购物
          </Button>
        </div>
      ) : (
        <>
          <List
            dataSource={items}
            renderItem={item => (
              <List.Item>
                <div style={{ display: 'flex', width: '100%', alignItems: 'center' }}>
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      background: generateColor(item.id),
                      borderRadius: '4px',
                      marginRight: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '10px',
                      textAlign: 'center'
                    }}
                  >
                    {item.name}
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '14px', marginBottom: '4px' }}>
                      {item.name}
                    </div>
                    <div style={{ color: '#ff4d4f', fontWeight: 'bold' }}>
                      ¥{item.price}
                    </div>
                  </div>

                  <div style={{ margin: '0 8px' }}>
                    <InputNumber
                      size="small"
                      min={1}
                      max={99}
                      value={item.quantity}
                      onChange={(value) => handleQuantityChange(item.cartId, value)}
                      style={{ width: '60px' }}
                    />
                  </div>

                  <Button
                    type="text"
                    danger
                    size="small"
                    icon={<DeleteOutlined />}
                    onClick={() => handleRemoveItem(item.cartId)}
                  />
                </div>
              </List.Item>
            )}
          />

          <div style={{ 
            borderTop: '1px solid #f0f0f0', 
            paddingTop: '16px',
            marginTop: '16px'
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              fontSize: '16px',
              fontWeight: 'bold',
              marginBottom: '16px'
            }}>
              <span>总计:</span>
              <span style={{ color: '#ff4d4f' }}>¥{totalPrice.toFixed(2)}</span>
            </div>

            <Button
              type="primary"
              block
              size="large"
              onClick={handleViewCart}
              style={{ marginBottom: '8px' }}
            >
              查看购物车
            </Button>
            
            <Button block onClick={handleClose}>
              继续购物
            </Button>
          </div>
        </>
      )}
    </Drawer>
  );
};

export default CartDrawer;