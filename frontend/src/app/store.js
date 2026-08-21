import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
  reducer: {
    // Add your slice here as you build it, e.g.:
    // auth: authReducer,
    // products: productsReducer,
    // cart: cartReducer,
    // admin: adminReducer,
  },
});