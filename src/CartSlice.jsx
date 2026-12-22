import { createSlice } from '@reduxjs/toolkit';

// The shopping cart lives in one Redux slice.
// `items` holds one entry per distinct plant, with the quantity on it,
// so adding the same plant twice raises a quantity instead of adding a row.
export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    // Put a plant in the cart. Payload is the plant object from ProductList.
    addItem: (state, action) => {
      const { name, image, cost, description } = action.payload;
      const existing = state.items.find((item) => item.name === name);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ name, image, cost, description, quantity: 1 });
      }
    },

    // Take a plant out of the cart entirely. Payload is the plant name.
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.name !== action.payload);
    },

    // Set a new quantity for one plant. Payload is { name, quantity }.
    // A quantity of zero or less drops the row, which is what the minus
    // button does when it reaches one.
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;
      const item = state.items.find((entry) => entry.name === name);
      if (!item) {
        return;
      }
      if (quantity <= 0) {
        state.items = state.items.filter((entry) => entry.name !== name);
      } else {
        item.quantity = quantity;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

// How many plants are in the cart, counting quantities.
// The cart icon in the navbar reads this.
export const selectTotalQuantity = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);

// What the whole cart costs.
export const selectTotalAmount = (state) =>
  state.cart.items.reduce((total, item) => total + item.cost * item.quantity, 0);

// The names already in the cart, so ProductList can disable their buttons.
export const selectItemNames = (state) =>
  state.cart.items.map((item) => item.name);

export default CartSlice.reducer;
