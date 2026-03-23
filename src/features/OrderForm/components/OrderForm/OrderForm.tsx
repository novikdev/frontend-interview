import type React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Point from '../Point/Point';
import styles from './OrderForm.module.css';
import {
  type OrderFormState,
  createRequested,
  createSuccess,
} from '../../store/orderFormSlice';
import { createOrder } from '../../providers/orderProvider';

const OrderForm: React.FC = () => {
  const { isLoading, points, price } = useSelector((state: OrderFormState) => ({
    isLoading: state.isLoading,
    pointCount: state.points.length,
    price: state.price,
    points: state.points,
  }));
  const dispatch = useDispatch();

  const handleCreateOrder = () => {
    dispatch(createRequested());

    createOrder({ points }).then((response) => {
      const pointsText = response.points
        .map((point, index) => `${index}. ${point.address}`)
        .join('\n');

      alert(`Order created!\nPoints:\n${pointsText}\nPrice: ${response.price}`);
      dispatch(createSuccess());
    });
  };

  const pointElements: React.JSX.Element[] = [];
  for (let i = 0; i < points.length; i++) {
    pointElements.push(
      <div className={styles.Point} key={i}>
        <Point sequence={i} />
      </div>,
    );
  }

  return (
    <div className={styles.Root}>
      {pointElements}
      <button type="button" disabled={isLoading} onClick={handleCreateOrder}>
        Create order
      </button>
      {price !== '' && (
        <div className={styles.Price}>
          Price: <b>{price} RUB</b>
        </div>
      )}
    </div>
  );
};

export default OrderForm;
