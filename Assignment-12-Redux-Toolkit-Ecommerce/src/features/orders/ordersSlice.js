import { createSlice } from '@reduxjs/toolkit';
const read = () => { try { return JSON.parse(localStorage.getItem('reduxcart-orders') || '[]'); } catch { return []; } };
const slice = createSlice({ name: 'orders', initialState: { items: read() }, reducers: {
  addOrder: (state, action) => { state.items.unshift(action.payload); }
}});
export const { addOrder } = slice.actions;
export default slice.reducer;
