import type React from 'react';
import { Suspense, lazy } from 'react';
import Loader from '../../components/Loader/Loader';
import { delayPromise } from '../../utils/delay';

const OrderPage = lazy(delayPromise(() => import('./pages/OrderPage')));

const OrderForm: React.FC = () => {
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Suspense fallback={Loader as any}>
      <OrderPage />
    </Suspense>
  );
};

export default OrderForm;
