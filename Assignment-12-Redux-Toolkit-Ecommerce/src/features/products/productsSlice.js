import { createAsyncThunk, createEntityAdapter, createSlice } from '@reduxjs/toolkit';
const productsAdapter = createEntityAdapter();
export const fetchProducts = createAsyncThunk('products/fetchProducts', async (_, { rejectWithValue }) => {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    if (!response.ok) throw new Error('Could not load products. Please try again.');
    return await response.json();
  } catch (error) { return rejectWithValue(error.message || 'Network error'); }
});
const initialState = productsAdapter.getInitialState({ status: 'idle', error: null, category: 'All', search: '', sort: 'featured' });
const slice = createSlice({
  name: 'products', initialState, reducers: {
    setCategory: (state, action) => { state.category = action.payload; },
    setSearch: (state, action) => { state.search = action.payload; },
    setSort: (state, action) => { state.sort = action.payload; }
  },
  extraReducers: builder => builder
    .addCase(fetchProducts.pending, state => { state.status = 'loading'; state.error = null; })
    .addCase(fetchProducts.fulfilled, (state, action) => { state.status = 'succeeded'; productsAdapter.setAll(state, action.payload); })
    .addCase(fetchProducts.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload || action.error.message; })
});
export const { setCategory, setSearch, setSort } = slice.actions;
export const productSelectors = productsAdapter.getSelectors(state => state.products);
export default slice.reducer;
