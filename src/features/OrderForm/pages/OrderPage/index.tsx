import type React from 'react';
import { Provider } from 'react-redux';
import OrderPage from './OrderPage';
import { createOrderFormStore } from '../../store/orderFormStore';

const store = createOrderFormStore();

const ConnectedOrderPage: React.FC = () => {
  return (
    <Provider store={store}>
      <OrderPage />
    </Provider>
  );
};

export default ConnectedOrderPage;
