import { configureStore } from '@reduxjs/toolkit';

import cartReducer from './CartSlice.jsx';

// One store for the whole app. The cart slice is mounted under `cart`,
// which is why selectors read state.cart.items.
const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default store;
