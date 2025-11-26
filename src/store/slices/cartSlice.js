// src/store/slices/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

// 从本地存储加载初始状态
const loadCartFromStorage = () => {
  try {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      return JSON.parse(savedCart);
    }
  } catch (error) {
    console.error('Error loading cart from storage:', error);
  }
  return {
    items: [],
    totalCount: 0,
    totalPrice: 0,
    visible: false,
  };
};

// 保存到本地存储
const saveCartToStorage = (cartState) => {
  try {
    localStorage.setItem('cart', JSON.stringify(cartState));
  } catch (error) {
    console.error('Error saving cart to storage:', error);
  }
};

const initialState = loadCartFromStorage();

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const { product, quantity = 1 } = action.payload;
      
      const existingItemIndex = state.items.findIndex(item => 
        item.id === product.id
      );

      if (existingItemIndex >= 0) {
        state.items[existingItemIndex].quantity += quantity;
      } else {
        state.items.push({
          ...product,
          quantity,
          cartId: Date.now() + Math.random(),
        });
      }

      state.totalCount = state.items.reduce((total, item) => total + item.quantity, 0);
      state.totalPrice = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
      
      // 保存到本地存储
      saveCartToStorage(state);
    },
    
    removeItem: (state, action) => {
      const cartId = action.payload;
      state.items = state.items.filter(item => item.cartId !== cartId);
      
      state.totalCount = state.items.reduce((total, item) => total + item.quantity, 0);
      state.totalPrice = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
      
      saveCartToStorage(state);
    },
    
    updateQuantity: (state, action) => {
      const { cartId, quantity } = action.payload;
      const item = state.items.find(item => item.cartId === cartId);
      
      if (item && quantity > 0) {
        item.quantity = quantity;
        
        state.totalCount = state.items.reduce((total, item) => total + item.quantity, 0);
        state.totalPrice = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
        
        saveCartToStorage(state);
      }
    },
    
    clearCart: (state) => {
      state.items = [];
      state.totalCount = 0;
      state.totalPrice = 0;
      saveCartToStorage(state);
    },
    
    setCartVisible: (state, action) => {
      state.visible = action.payload;
    },
  },
});

export const {
  addItem,
  removeItem,
  updateQuantity,
  clearCart,
  setCartVisible,
} = cartSlice.actions;

export default cartSlice.reducer;