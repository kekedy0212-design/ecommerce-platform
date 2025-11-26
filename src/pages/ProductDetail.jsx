// src/pages/ProductDetail.jsx - 修改图片部分
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Row, Col, Rate, Tabs, Spin, Button, message } from 'antd';
import { ArrowLeftOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/slices/cartSlice';
import { mockProducts } from '../mock/products';

const { TabPane } = Tabs;

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // 生成商品图片数据 - 使用本地图片
  const generateProductImages = (product) => {
    const imageMap = {
      1: ['iphone.png', 'iphone.png', 'iphone.png', 'iphone.png'], // 重复使用同一张图片作为不同角度
      2: ['macbook.png', 'macbook.png', 'macbook.png', 'macbook.png'],
      3: ['airpods.png', 'airpods.png', 'airpods.png', 'airpods.png'],
      4: ['ipad.png', 'ipad.png', 'ipad.png', 'ipad.png'],
      5: ['xiaomi.png', 'xiaomi.png', 'xiaomi.png', 'xiaomi.png'],
      6: ['thinkpad.png', 'thinkpad.png', 'thinkpad.png', 'thinkpad.png'],
      7: ['camera.png', 'camera.png', 'camera.png', 'camera.png'],
      8: ['monitor.png', 'monitor.png', 'monitor.png', 'monitor.png']
    };

    // 对于没有图片的商品，使用渐变背景
    const defaultImages = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    ];

    const images = imageMap[product.id];
    
    if (images) {
      // 有本地图片的商品
      return images.map((img, index) => ({
        id: index + 1,
        url: `/images/products/${img}`,
        title: `${product.name}`,
        description: `产品展示 ${index + 1}`,
        type: 'image'
      }));
    } else {
      // 没有本地图片的商品，使用渐变背景
      return defaultImages.map((bg, index) => ({
        id: index + 1,
        url: bg,
        title: `${product.name}`,
        description: `产品展示 ${index + 1}`,
        type: 'gradient'
      }));
    }
  };

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = () => {
    setLoading(true);
    
    setTimeout(() => {
      const foundProduct = mockProducts.find(p => p.id === parseInt(id));
      if (foundProduct) {
        setProduct(foundProduct);
      } else {
        message.error('商品不存在');
        navigate('/');
      }
      setLoading(false);
    }, 500);
  };

  const handleAddToCart = () => {
    if (!product) return;
    
    dispatch(addItem({
      product,
      quantity
    }));
    message.success(`已添加 ${product.name} 到购物车`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    message.info('购买功能开发中...');
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '400px' 
      }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>商品不存在</h2>
        <Button type="primary" onClick={() => navigate('/')}>
          返回首页
        </Button>
      </div>
    );
  }

  const productImages = product ? generateProductImages(product) : [];

  return (
    <div className="page-container" style={{ backgroundColor: 'white' }}>
      {/* 返回按钮 */}
      <Button 
        type="text" 
        icon={<ArrowLeftOutlined />} 
        onClick={() => navigate(-1)}
        style={{ marginBottom: '20px' }}
      >
        返回
      </Button>

      <Row gutter={[40, 20]}>
        {/* 商品图片 */}
        <Col xs={24} md={12}>
          <div style={{ textAlign: 'center' }}>
            {/* 主图展示 */}
            <div style={{
              background: productImages[selectedImage]?.type === 'image' ? '#f5f5f5' : productImages[selectedImage]?.url,
              height: '400px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '12px',
              color: productImages[selectedImage]?.type === 'image' ? 'transparent' : 'white',
              fontSize: '20px',
              fontWeight: 'bold',
              marginBottom: '16px',
              flexDirection: 'column',
              padding: '20px',
              textShadow: productImages[selectedImage]?.type === 'image' ? 'none' : '1px 1px 2px rgba(0,0,0,0.3)',
              overflow: 'hidden'
            }}>
              {productImages[selectedImage]?.type === 'image' ? (
                <img 
                  src={productImages[selectedImage]?.url} 
                  alt={productImages[selectedImage]?.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain'
                  }}
                />
              ) : (
                <>
                  <div>{productImages[selectedImage]?.title}</div>
                  <div style={{ 
                    fontSize: '14px', 
                    marginTop: '8px',
                    opacity: 0.9
                  }}>
                    {productImages[selectedImage]?.description}
                  </div>
                </>
              )}
            </div>
            
            {/* 缩略图列表 */}
            <div style={{ 
              display: 'flex', 
              gap: '12px', 
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              {productImages.map((image, index) => (
                <div
                  key={image.id}
                  style={{
                    width: '80px',
                    height: '80px',
                    background: image.type === 'image' ? '#f5f5f5' : image.url,
                    borderRadius: '8px',
                    cursor: 'pointer',
                    border: selectedImage === index ? '3px solid #1890ff' : '2px solid #e8e8e8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: image.type === 'image' ? 'transparent' : 'white',
                    fontSize: '10px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    padding: '4px',
                    transition: 'all 0.3s ease',
                    overflow: 'hidden'
                  }}
                  onClick={() => setSelectedImage(index)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  {image.type === 'image' ? (
                    <img 
                      src={image.url} 
                      alt={`${product.name} 缩略图`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  ) : (
                    `图${index + 1}`
                  )}
                </div>
              ))}
            </div>
            
            {/* 图片指示器 */}
            <div style={{ 
              marginTop: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              <span style={{ fontSize: '14px', color: '#666' }}>
                当前展示: {selectedImage + 1} / {productImages.length}
              </span>
            </div>
          </div>
        </Col>

        {/* 商品信息 - 保持不变 */}
        <Col xs={24} md={12}>
          <div style={{ padding: '0 20px' }}>
            <h1 style={{ 
              fontSize: '24px', 
              fontWeight: 'bold',
              marginBottom: '16px'
            }}>
              {product.name}
            </h1>
            
            <div style={{ marginBottom: '16px' }}>
              <Rate disabled value={product.rating} />
              <span style={{ marginLeft: '8px', color: '#666' }}>
                {product.rating}分 ({product.reviewCount}条评价)
              </span>
            </div>

            <div style={{ 
              fontSize: '12px', 
              color: '#666',
              marginBottom: '20px'
            }}>
              已售 {product.sales} 件
            </div>

            {/* 价格区域 */}
            <div style={{ 
              background: '#f8f9fa',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '20px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                <span style={{ 
                  fontSize: '28px', 
                  fontWeight: 'bold', 
                  color: '#ff4d4f'
                }}>
                  ¥{product.price}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span style={{ 
                    fontSize: '16px', 
                    color: '#999', 
                    textDecoration: 'line-through',
                    marginLeft: '8px'
                  }}>
                    ¥{product.originalPrice}
                  </span>
                )}
              </div>

              {/* 数量选择 */}
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                <span style={{ marginRight: '16px' }}>数量：</span>
                <Button 
                  disabled={quantity <= 1}
                  onClick={() => setQuantity(quantity - 1)}
                >
                  -
                </Button>
                <span style={{ 
                  margin: '0 16px', 
                  fontSize: '16px',
                  minWidth: '40px',
                  textAlign: 'center'
                }}>
                  {quantity}
                </span>
                <Button 
                  disabled={quantity >= product.stock}
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </Button>
                <span style={{ marginLeft: '16px', color: '#666' }}>
                  库存 {product.stock} 件
                </span>
              </div>

              {/* 操作按钮 */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <Button
                  type="primary"
                  size="large"
                  icon={<ShoppingCartOutlined />}
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  style={{ flex: 1 }}
                >
                  加入购物车
                </Button>
                <Button
                  type="default"
                  size="large"
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                  style={{ flex: 1 }}
                >
                  立即购买
                </Button>
              </div>
            </div>

            {/* 服务承诺 */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ color: '#52c41a' }}>✔</span>
                <span style={{ marginLeft: '4px' }}>正品保证</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ color: '#52c41a' }}>✔</span>
                <span style={{ marginLeft: '4px' }}>七天无理由退货</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ color: '#52c41a' }}>✔</span>
                <span style={{ marginLeft: '4px' }}>快速发货</span>
              </div>
            </div>
          </div>
        </Col>
      </Row>

      {/* 商品详情选项卡 - 保持不变 */}
      <div style={{ marginTop: '40px' }}>
        <Tabs defaultActiveKey="detail">
          <TabPane tab="商品详情" key="detail">
            <div style={{ 
              padding: '20px',
              background: '#f8f9fa',
              borderRadius: '8px',
              minHeight: '200px'
            }}>
              <h3>商品描述</h3>
              <p>{product.description}</p>
              <div style={{ marginTop: '20px' }}>
                <p>• 品牌: {product.tags?.[0] || '知名品牌'}</p>
                <p>• 产地: 中国</p>
                <p>• 保质期: 长期</p>
              </div>
            </div>
          </TabPane>
          <TabPane tab="规格参数" key="specs">
            <div style={{ 
              padding: '20px',
              background: '#f8f9fa',
              borderRadius: '8px',
              minHeight: '200px'
            }}>
              <h3>产品规格</h3>
              <div style={{ marginTop: '16px' }}>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '16px'
                }}>
                  <div>
                    <strong>产品名称</strong>
                    <p>{product.name}</p>
                  </div>
                  <div>
                    <strong>产品分类</strong>
                    <p>{
                      product.categoryId === 1 ? '手机数码' :
                      product.categoryId === 2 ? '电脑办公' :
                      product.categoryId === 3 ? '家用电器' :
                      product.categoryId === 4 ? '服装鞋帽' : '食品生鲜'
                    }</p>
                  </div>
                  <div>
                    <strong>商品评分</strong>
                    <p>{product.rating} 星</p>
                  </div>
                  <div>
                    <strong>累计销量</strong>
                    <p>{product.sales} 件</p>
                  </div>
                </div>
              </div>
            </div>
          </TabPane>
          <TabPane tab="用户评价" key="reviews">
            <div style={{ 
              padding: '20px',
              background: '#f8f9fa',
              borderRadius: '8px',
              minHeight: '200px'
            }}>
              <h3>用户评价 ({product.reviewCount})</h3>
              <div style={{ marginTop: '16px', textAlign: 'center', color: '#666' }}>
                <p>暂无评价</p>
                <p>此商品还没有用户评价</p>
              </div>
            </div>
          </TabPane>
        </Tabs>
      </div>
    </div>
  );
};

export default ProductDetail;