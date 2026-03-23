import type { Middleware } from '@reduxjs/toolkit';
import type { OrderFormState } from './orderFormSlice';
import {
  addressChange,
  calculateRequested,
  calculateSuccess,
} from './orderFormSlice';
import { calculateOrder } from '../providers/orderProvider';

const calculateMiddleware: Middleware<object, OrderFormState> =
  (store) => (next) => (action) => {
    next(action);

    if (!addressChange.match(action)) {
      return;
    }

    const state = store.getState();

    next(calculateRequested());

    calculateOrder({
      points: state.points,
    }).then((response) => {
      next(calculateSuccess({ price: response.price }));
    });
  };

export default calculateMiddleware;
