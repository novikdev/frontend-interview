import { configureStore } from "@reduxjs/toolkit";
import orderFormReducer from "./orderFormSlice";
import calculateMiddleware from "./orderFormMiddleware";

export const createOrderFormStore = () =>
  configureStore({
    reducer: orderFormReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(calculateMiddleware),
  });
