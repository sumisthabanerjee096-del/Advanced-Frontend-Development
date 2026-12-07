# Assignment 12 — Redux Toolkit E-Commerce Application

## Features
- Products loaded asynchronously from Fake Store API with loading, success, error and empty states.
- Redux Toolkit store with product and cart slices; products normalized with `createEntityAdapter`.
- Search, category filtering and sorting.
- Add/remove products, quantity updates, subtotal, discount, tax and final price.
- Simulated login/logout and protected checkout route.
- Checkout confirmation and order history.
- Cart and session persistence in localStorage.
- Memoized selectors, Redux middleware logging and a reducer test.

## Run
1. Extract the ZIP.
2. Open this folder in VS Code.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL shown by Vite.

The app uses the public Fake Store API (`https://fakestoreapi.com`). Internet access is needed to load products. Demo login accepts any non-empty name and email; it is not real authentication.
