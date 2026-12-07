import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './features/products/productsSlice';
import cartReducer from './features/cart/cartSlice';
import authReducer from './features/auth/authSlice';
import ordersReducer from './features/orders/ordersSlice';

const actionLogger = () => next => action => {
  if (import.meta.env.DEV) console.info('[Redux action]', action.type);
  return next(action);
};

export const store = configureStore({
  reducer: { products: productsReducer, cart: cartReducer, auth: authReducer, orders: ordersReducer },
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(actionLogger)
});
