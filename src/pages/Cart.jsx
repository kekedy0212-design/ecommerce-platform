// src/pages/Cart.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Row, Col, Card, Button, InputNumber, message, Empty } from 'antd';
import { DeleteOutlined, ShoppingCartOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { removeItem, updateQuantity, clearCart } from '../store/slices/cartSlice';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, totalCount, totalPrice } = useSelector(state => state.cart);

  // 生成商品颜色
  const generateColor = (id) => {
    const colors = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    ];
    return colors[id % colors.length];
  };

  const handleQuantityChange = (cartId, quantity) => {
    if (quantity < 1) {
      message.warning('数量不能小于1');
      return;
    }
    dispatch(updateQuantity({ cartId, quantity }));
  };

  const handleRemoveItem = (cartId, productName) => {
    dispatch(removeItem(cartId));
    message.success(`已移除 ${productName}`);
  };

  const handleClearCart = () => {
    if (items.length === 0) return;
    dispatch(clearCart());
    message.success('购物车已清空');
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      message.warning('购物车为空');
      return;
    }
    message.info('结算功能开发中...');
  };

  if (items.length === 0) {
    return (
      <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <Button 
          type="text" 
          icon={<ArrowLeftOutlined />} 
          onClick={() => navigate('/')}
          style={{ marginBottom: '20px' }}
        >
          继续购物
        </Button>
        
        <div style={{ 
          textAlign: 'center', 
          padding: '60px 20px',
          backgroundColor: 'white',
          borderRadius: '8px'
        }}>
          <Empty
            image={<ShoppingCartOutlined style={{ fontSize: '64px', color: '#ccc' }} />}
            description="购物车为空"
          >
            <Button type="primary" onClick={() => navigate('/')}>
              去购物
            </Button>
          </Empty>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* 头部 */}
      <div style={{ marginBottom: '24px' }}>
        <Button 
          type="text" 
          icon={<ArrowLeftOutlined />} 
          onClick={() => navigate('/')}
          style={{ marginBottom: '16px' }}
        >
          继续购物
        </Button>
        <h1 style={{ margin: 0 }}>购物车 ({totalCount} 件商品)</h1>
      </div>

      <Row gutter={[24, 24]}>
        {/* 商品列表 */}
        <Col xs={24} lg={16}>
          <Card 
            title="商品列表"
            extra={
              <Button 
                type="link" 
                danger 
                icon={<DeleteOutlined />}
                onClick={handleClearCart}
              >
                清空购物车
              </Button>
            }
          >
            {items.map(item => (
              <div
                key={item.cartId}
                style={{
                  display: 'flex',
                  padding: '16px 0',
                  borderBottom: '1px solid #f0f0f0',
                  alignItems: 'center'
                }}
              >
                {/* 商品图片 */}
                <div
                  style={{
                    width: '80px',
                    height: '80px',
                    background: generateColor(item.id),
                    borderRadius: '6px',
                    marginRight: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '12px',
                    textAlign: 'center',
                    fontWeight: 'bold'
                  }}
                >
                  {item.name}
                </div>

                {/* 商品信息 */}
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: '0 0 8px 0', fontSize: '16px' }}>
                    {item.name}
                  </h4>
                  <div style={{ color: '#ff4d4f', fontSize: '18px', fontWeight: 'bold' }}>
                    ¥{item.price}
                  </div>
                </div>

                {/* 数量控制 */}
                <div style={{ margin: '0 20px' }}>
                  <InputNumber
                    min={1}
                    max={99}
                    value={item.quantity}
                    onChange={(value) => handleQuantityChange(item.cartId, value)}
                    style={{ width: '80px' }}
                  />
                </div>

                {/* 小计 */}
                <div style={{ margin: '0 20px', fontWeight: 'bold', fontSize: '16px' }}>
                  ¥{(item.price * item.quantity).toFixed(2)}
                </div>

                {/* 删除按钮 */}
                <Button
                  type="text"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => handleRemoveItem(item.cartId, item.name)}
                />
              </div>
            ))}
          </Card>
        </Col>

        {/* 订单摘要 */}
        <Col xs={24} lg={8}>
          <Card title="订单摘要">
            <div style={{ marginBottom: '16px' }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                marginBottom: '8px'
              }}>
                <span>商品总数:</span>
                <span>{totalCount} 件</span>
              </div>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                marginBottom: '8px'
              }}>
                <span>商品总价:</span>
                <span>¥{totalPrice.toFixed(2)}</span>
              </div>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                marginBottom: '8px'
              }}>
                <span>运费:</span>
                <span style={{ color: '#52c41a' }}>免费</span>
              </div>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                fontSize: '18px',
                fontWeight: 'bold',
                borderTop: '1px solid #f0f0f0',
                paddingTop: '12px',
                marginTop: '12px'
              }}>
                <span>应付总额:</span>
                <span style={{ color: '#ff4d4f' }}>¥{totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <Button
              type="primary"
              size="large"
              block
              onClick={handleCheckout}
              style={{ marginBottom: '12px' }}
            >
              立即结算
            </Button>
            
            <Button
              type="default"
              size="large"
              block
              onClick={() => navigate('/')}
            >
              继续购物
            </Button>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Cart;