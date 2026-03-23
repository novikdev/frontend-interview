import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type OrderPoint = {
  address: string;
};

export type OrderFormState = {
  isLoading: boolean;
  points: OrderPoint[];
  price: string;
  isCreated: boolean;
};

const initialState: OrderFormState = {
  isLoading: false,
  points: [{ address: '' }, { address: '' }],
  price: '',
  isCreated: false,
};

const orderFormSlice = createSlice({
  name: 'orderForm',
  initialState,
  reducers: {
    addressChange(
      state,
      action: PayloadAction<{ sequence: number; address: string }>,
    ) {
      const { sequence, address } = action.payload;
      state.points[sequence].address = address;
    },
    calculateRequested(state) {
      state.isLoading = true;
    },
    calculateSuccess(state, action: PayloadAction<{ price: number }>) {
      state.price = String(action.payload.price);
      state.isLoading = false;
    },
    createRequested(state) {
      state.isLoading = true;
    },
    createSuccess(state) {
      state.isCreated = true;
    },
  },
});

export const {
  addressChange,
  calculateRequested,
  calculateSuccess,
  createRequested,
  createSuccess,
} = orderFormSlice.actions;
export default orderFormSlice.reducer;
