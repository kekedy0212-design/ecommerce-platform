// src/pages/ProductList.jsx
import React from 'react';
import { Row, Col, Select, Spin, Empty, message } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import ProductCard from '../components/business/ProductCard';
import Filter from '../components/common/Filter';
import Pagination from '../components/common/Pagination';
import { 
  setPagination, 
  setFilters,
  setSortBy 
} from '../store/slices/productSlice';
import { addItem } from '../store/slices/cartSlice';
import { useProducts } from '../hooks/useProducts';
import { mockCategories } from '../mock/products';

const { Option } = Select;

const ProductList = () => {
  const dispatch = useDispatch();
  
  // 从Redux store获取状态
  const { 
    pagination, 
    filters,
    sortBy 
  } = useSelector(state => state.products);

  // 使用自定义Hook获取商品数据
  const { products, loading, total } = useProducts(filters, sortBy, pagination);

  // 分页变化处理
  const handlePageChange = (page, pageSize) => {
    dispatch(setPagination({
      current: page,
      pageSize: pageSize
    }));
  };

  // 筛选条件变化处理
  const handleFilterChange = (newFilters) => {
    dispatch(setFilters(newFilters));
    dispatch(setPagination({ ...pagination, current: 1 }));
  };

  // 重置筛选条件
  const handleFilterReset = () => {
    dispatch(setFilters({}));
    dispatch(setPagination({ ...pagination, current: 1 }));
  };

  // 排序变化处理
  const handleSortChange = (value) => {
    dispatch(setSortBy(value));
  };

  // 添加到购物车
  const handleAddToCart = (product) => {
    dispatch(addItem({
      product,
      quantity: 1
    }));
    message.success(`已添加 ${product.name} 到购物车`);
  };

  return (
    <div className="page-container">
      {/* 筛选区域 */}
      <div style={{ marginBottom: '24px' }}>
        <Filter
          categories={mockCategories}
          onFilterChange={handleFilterChange}
          onReset={handleFilterReset}
        />
      </div>

      {/* 工具栏：排序和结果统计 */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '24px',
        flexWrap: 'wrap',
        gap: '16px',
        padding: '0 8px'
      }}>
        <div style={{ color: '#666', fontSize: '14px' }}>
          共找到 <strong style={{ color: '#1890ff' }}>{total}</strong> 件商品
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '14px' }}>排序：</span>
          <Select 
            value={sortBy} 
            onChange={handleSortChange}
            style={{ width: '120px' }}
            size="middle"
          >
            <Option value="default">默认</Option>
            <Option value="price_asc">价格从低到高</Option>
            <Option value="price_desc">价格从高到低</Option>
            <Option value="sales_desc">销量最高</Option>
            <Option value="rating_desc">评分最高</Option>
          </Select>
        </div>
      </div>

      {/* 商品列表 */}
      <div style={{ padding: '0 8px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <Spin size="large" />
            <div style={{ marginTop: '16px', color: '#666' }}>加载中...</div>
          </div>
        ) : products.length > 0 ? (
          <>
            <div className="products-grid">
              {products.map(product => (
                <ProductCard 
                  key={product.id}
                  product={product} 
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
            
            {/* 分页器 */}
            <div style={{ marginTop: '32px' }}>
              <Pagination
                current={pagination.current}
                pageSize={pagination.pageSize}
                total={total}
                onChange={handlePageChange}
                onShowSizeChange={handlePageChange}
              />
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <Empty 
              description={
                <div>
                  <div style={{ marginBottom: '8px' }}>暂无商品</div>
                  <div style={{ color: '#666', fontSize: '14px' }}>请尝试其他筛选条件</div>
                </div>
              } 
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;