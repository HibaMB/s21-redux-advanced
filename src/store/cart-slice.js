import { createSlice } from "@reduxjs/toolkit";
const initCartState = {
  items: [],
  totalQuantity: 0,
};
const cartSlice = createSlice({
  name: "cart",
  initialState: initCartState,
  reducers: {
    addItemToCart(state, action) {
      debugger;
      const newItem = action.payload;
      const existItem = state.items.find((i) => i.id === newItem.id);
      if (!existItem) {
        state.items.push({
          id: newItem.id,
          price: newItem.price,
          quantity: 1,
          totalPrice: newItem.price,
          name: newItem.title,
        });
      } else {
        existItem.quantity += 1;
        existItem.totalPrice = existItem.totalPrice + newItem.price;
      }
      state.totalQuantity += 1;
    },
    removeItemFromCart(state, action) {
      debugger;
      const id = action.payload;
      const existItem = state.items.find((i) => i.id === id);
      if (existItem.quantity === 1) {
        state.items = state.items.filter((i) => i.id !== id);
      } else {
        existItem.quantity -= 1;
        existItem.totalPrice = existItem.totalPrice - existItem.price;
      }
      state.totalQuantity -= 1;
    },
    clearCart(state) {
      state.items = [];
      state.totalQuantity = 0;
    },
  },
});

export default cartSlice.reducer;
export const cartActions = cartSlice.actions;
