import type React from 'react';
import OrderForm from '../../components/OrderForm/OrderForm';
import styles from './OrderPage.module.css';

const OrderPage: React.FC = () => {
  return (
    <div className={styles.Root}>
      <OrderForm />
    </div>
  );
};

export default OrderPage;
