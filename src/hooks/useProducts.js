// src/hooks/useProducts.js
import { useState, useEffect, useCallback } from 'react';
import { mockProducts } from '../mock/products';

export const useProducts = (filters = {}, sortBy = 'default', pagination = { current: 1, pageSize: 12 }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);

  const filterAndSortProducts = useCallback(() => {
    let filteredProducts = [...mockProducts];
    
    // 应用筛选条件
    if (filters.category) {
      filteredProducts = filteredProducts.filter(
        p => p.categoryId === parseInt(filters.category)
      );
    }
    
    if (filters.keyword) {
      filteredProducts = filteredProducts.filter(
        p => p.name.toLowerCase().includes(filters.keyword.toLowerCase())
      );
    }
    
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number);
      filteredProducts = filteredProducts.filter(
        p => p.price >= min && p.price <= max
      );
    }
    
    // 应用排序
    switch (sortBy) {
      case 'price_asc':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'sales_desc':
        filteredProducts.sort((a, b) => b.sales - a.sales);
        break;
      case 'rating_desc':
        filteredProducts.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // 默认按ID排序
        filteredProducts.sort((a, b) => a.id - b.id);
        break;
    }
    
    return filteredProducts;
  }, [filters, sortBy]);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      
      // 模拟API延迟
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const filteredProducts = filterAndSortProducts();
      const startIndex = (pagination.current - 1) * pagination.pageSize;
      const paginatedProducts = filteredProducts.slice(
        startIndex, 
        startIndex + pagination.pageSize
      );
      
      setProducts(paginatedProducts);
      setTotal(filteredProducts.length);
      setLoading(false);
    };

    loadProducts();
  }, [filters, sortBy, pagination, filterAndSortProducts]);

  return { products, loading, total };
};