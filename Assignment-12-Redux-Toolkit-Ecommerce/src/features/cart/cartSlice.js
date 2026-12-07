import { createSlice } from '@reduxjs/toolkit';
const loadCart = () => { try { return JSON.parse(localStorage.getItem('reduxcart-cart') || '[]'); } catch { return []; } };
const slice = createSlice({
  name: 'cart', initialState: { items: loadCart() },
  reducers: {
    addToCart: (state, action) => {
      const item = state.items.find(x => x.id === action.payload.id);
      if (item) item.quantity += 1;
      else state.items.push({ ...action.payload, quantity: 1 });
    },
    removeFromCart: (state, action) => { state.items = state.items.filter(x => x.id !== action.payload); },
    setQuantity: (state, action) => {
      const item = state.items.find(x => x.id === action.payload.id);
      if (item) item.quantity = Math.max(1, Number(action.payload.quantity) || 1);
    },
    clearCart: state => { state.items = []; }
  }
});
export const { addToCart, removeFromCart, setQuantity, clearCart } = slice.actions;
export default slice.reducer;
