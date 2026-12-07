import { createSelector } from '@reduxjs/toolkit';
import { productSelectors } from './features/products/productsSlice';
export const selectVisibleProducts = createSelector(
  [productSelectors.selectAll, state => state.products.category, state => state.products.search, state => state.products.sort],
  (products, category, search, sort) => {
    let result = products.filter(p => (category === 'All' || p.category === category) && p.title.toLowerCase().includes(search.toLowerCase()));
    if (sort === 'price-low') result = [...result].sort((a,b) => a.price-b.price);
    if (sort === 'price-high') result = [...result].sort((a,b) => b.price-a.price);
    if (sort === 'rating') result = [...result].sort((a,b) => b.rating.rate-a.rating.rate);
    return result;
  }
);
export const selectCartTotals = createSelector([state => state.cart.items], items => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal >= 100 ? subtotal * 0.05 : 0;
  const taxable = subtotal - discount;
  const tax = taxable * 0.08;
  return { subtotal, discount, tax, total: taxable + tax, count: items.reduce((n,x) => n+x.quantity,0) };
});
