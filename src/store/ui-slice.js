import { createSlice } from "@reduxjs/toolkit";

const initUISliceState = { cartIsVisible: false };
const uiSlice = createSlice({
  name: "ui",
  initialState: initUISliceState,
  reducers: {
    toggle(state) {
      state.cartIsVisible = !state.cartIsVisible;
    },
  },
});

export default uiSlice.reducer;
export const uiActions = uiSlice.actions;
