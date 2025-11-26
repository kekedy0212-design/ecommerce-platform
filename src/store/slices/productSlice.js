import { createSlice } from '@reduxjs/toolkit';

// 初始状态
const initialState = {
  products: [],           // 商品列表
  loading: false,         // 加载状态
  pagination: {           // 分页信息
    current: 1,
    pageSize: 12,
    total: 0,
  },
  filters: {},            // 筛选条件
  sortBy: 'default',      // 排序方式
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    // 设置商品列表
    setProducts: (state, action) => {
      state.products = action.payload;
    },
    
    // 设置加载状态
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    
    // 设置分页信息
    setPagination: (state, action) => {
      state.pagination = { ...state.pagination, ...action.payload };
    },
    
    // 设置筛选条件
    setFilters: (state, action) => {
      state.filters = action.payload;
    },
    
    // 设置排序方式
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
  },
});

// 导出actions
export const {
  setProducts,
  setLoading,
  setPagination,
  setFilters,
  setSortBy,
} = productSlice.actions;

// 导出reducer
export default productSlice.reducer;