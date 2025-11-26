// src/components/business/ProductCard.jsx
import React, { useState } from 'react';
import { Card, Rate, Button, Tag } from 'antd';
import { ShoppingCartOutlined, EyeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Meta } = Card;

const ProductCard = ({ product, onAddToCart }) => {
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);

  const getProductImage = (product) => {
    const imageMap = {
      1: 'iphone.png',
      2: 'macbook.png', 
      3: 'airpods.png',
      4: 'ipad.png',
      5: 'xiaomi.png',
      6: 'thinkpad.png',
      7: 'camera.png',
      8: 'monitor.png'
    };

    const fileName = imageMap[product.id];
    return fileName ? `./images/products/${fileName}` : null;
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  const handleViewDetail = () => {
    navigate(`/product/${product.id}`);
  };

  // 图片加载失败或没有图片时的备用内容
  const renderFallbackImage = () => {
    const categoryStyles = {
      1: { // 手机数码
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        icon: '📱'
      },
      2: { // 电脑办公
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        icon: '💻'
      },
      3: { // 家用电器
        background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        icon: '🏠'
      },
      4: { // 服装鞋帽
        background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        icon: '👕'
      },
      5: { // 食品生鲜
        background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        icon: '🍎'
      }
    };

    const style = categoryStyles[product.categoryId] || categoryStyles[1];
    
    return (
      <div style={{
        background: style.background,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        padding: '20px'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '12px' }}>
          {style.icon}
        </div>
        <div style={{ 
          fontSize: '16px', 
          fontWeight: 'bold',
          textAlign: 'center',
          textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
        }}>
          {product.name}
        </div>
      </div>
    );
  };

  const productImage = getProductImage(product);

  return (
    <Card
      style={{ 
        height: '100%',
        transition: 'all 0.3s ease',
        borderRadius: '8px',
        overflow: 'hidden'
      }}
      hoverable
      cover={
        <div 
          style={{ 
            position: 'relative', 
            height: '200px', 
            overflow: 'hidden',
            cursor: 'pointer',
            backgroundColor: '#f5f5f5'
          }}
          onClick={handleViewDetail}
        >
          {/* 如果有图片且没有加载错误，显示图片 */}
          {productImage && !imgError ? (
            <img 
              alt={product.name} 
              src={productImage}
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover'
              }}
              onError={() => setImgError(true)}
            />
          ) : (
            // 没有图片或图片加载失败，显示备用样式
            renderFallbackImage()
          )}
          
          {/* 售罄遮罩 */}
          {product.stock === 0 && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0,0,0,0.6)',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              fontWeight: 'bold'
            }}>
              售罄
            </div>
          )}
        </div>
      }
      actions={[
        <EyeOutlined key="view" onClick={handleViewDetail} />,
        <Button
          key="cart"
          type="primary"
          icon={<ShoppingCartOutlined />}
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          size="small"
        >
          加入购物车
        </Button>
      ]}
    >
      <Meta
        title={
          <div 
            style={{ cursor: 'pointer' }}
            onClick={handleViewDetail}
          >
            {product.name}
          </div>
        }
        description={
          <div>
            {/* 价格信息 */}
            <div style={{ margin: '8px 0' }}>
              <span style={{ 
                fontSize: '18px', 
                fontWeight: 'bold', 
                color: '#ff4d4f',
                marginRight: '8px'
              }}>
                ¥{product.price}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span style={{ 
                  fontSize: '14px', 
                  color: '#999', 
                  textDecoration: 'line-through' 
                }}>
                  ¥{product.originalPrice}
                </span>
              )}
            </div>

            {/* 评分信息 */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              margin: '8px 0' 
            }}>
              <Rate disabled value={product.rating} />
              <span style={{ 
                marginLeft: '8px', 
                color: '#666', 
                fontSize: '12px' 
              }}>
                ({product.reviewCount})
              </span>
            </div>

            {/* 标签 */}
            <div style={{ margin: '8px 0' }}>
              {product.tags?.map(tag => (
                <Tag key={tag} color="blue" style={{ marginBottom: '4px', fontSize: '10px' }}>
                  {tag}
                </Tag>
              ))}
            </div>

            {/* 库存信息 */}
            <div style={{ 
              color: product.stock > 10 ? '#666' : '#ff4d4f', 
              fontSize: '12px',
              fontWeight: product.stock <= 10 ? 'bold' : 'normal'
            }}>
              库存: {product.stock}件
              {product.stock <= 10 && product.stock > 0 && ' (库存紧张)'}
            </div>
          </div>
        }
      />
    </Card>
  );
};

export default ProductCard;