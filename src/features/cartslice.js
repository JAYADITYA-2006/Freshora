
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    // Add item or increase its quantity
    addToCart: (state, action) => {
      const product = action.payload;

      const existingItem = state.items.find(
        (item) =>
          item.id === product.id &&
          item.category === product.category
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          ...product,
          quantity: 1,
        });
      }
    },

    // Decrease item quantity
    decreaseQuantity: (state, action) => {
      const { id, category } = action.payload;

      const existingItem = state.items.find(
        (item) =>
          item.id === id &&
          item.category === category
      );

      if (existingItem) {
        existingItem.quantity -= 1;

        // Remove item when quantity becomes zero
        if (existingItem.quantity <= 0) {
          state.items = state.items.filter(
            (item) =>
              !(
                item.id === id &&
                item.category === category
              )
          );
        }
      }
    },

    // Remove item completely
    removeFromCart: (state, action) => {
      const { id, category } = action.payload;

      state.items = state.items.filter(
        (item) =>
          !(
            item.id === id &&
            item.category === category
          )
      );
    },

    // Empty the entire cart
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
