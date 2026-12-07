import { describe, it, expect } from 'vitest';
import reducer, { addToCart, setQuantity, removeFromCart } from './cartSlice';
describe('cart reducer', () => {
  it('adds an item and increments its quantity', () => {
    let state = reducer(undefined, addToCart({ id: 1, title: 'Test', price: 10 }));
    state = reducer(state, addToCart({ id: 1, title: 'Test', price: 10 }));
    expect(state.items[0].quantity).toBe(2);
  });
  it('updates quantity and removes an item', () => {
    let state = { items: [{ id: 1, quantity: 1, price: 10 }] };
    state = reducer(state, setQuantity({ id: 1, quantity: 4 }));
    expect(state.items[0].quantity).toBe(4);
    state = reducer(state, removeFromCart(1));
    expect(state.items).toHaveLength(0);
  });
});
