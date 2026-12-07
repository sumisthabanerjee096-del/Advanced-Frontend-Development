import { createSlice } from '@reduxjs/toolkit';
const read = () => { try { return JSON.parse(localStorage.getItem('reduxcart-user') || 'null'); } catch { return null; } };
const slice = createSlice({ name: 'auth', initialState: { user: read() }, reducers: {
  login: (state, action) => { state.user = action.payload; },
  logout: state => { state.user = null; }
}});
export const { login, logout } = slice.actions;
export default slice.reducer;
